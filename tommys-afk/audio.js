// Audio management for Tommy's AFK Cinematics
import { guess } from "./beat.js";

class AFKAudioManager {
  constructor() {
    this.audioElement = document.getElementById("musicPlayer");
    this.audioContext = null;
    this.currentBeatData = null;
    this.fadeInterval = null;

    this.isPlaying = false;
    this.isAFK = false;
    this.currentVolume = 0;
    this.targetVolume = 0.2;
    this.fadeDuration = 2000;

    this.tracks = [];
    this.currentTrackIndex = -1;

    this.setupEventListeners();
  }

  setupEventListeners() {
    // Handle track ending
    this.audioElement.addEventListener("ended", () => {
      if (this.isAFK) {
        this.fadeOutAndPlayNext();
      }
    });

    // Handle errors
    this.audioElement.addEventListener("error", (e) => {
      console.error("Audio error:", e);
      if (this.isAFK) {
        this.playRandomTrack();
      }
    });

    // Handle messages from Lua
    window.addEventListener("message", (event) => {
      this.handleMessage(event.data);
    });
  }

  handleMessage(data) {
    switch (data.action) {
      case "startMusic":
        this.startMusic(data.tracks, data.volume);
        break;
      case "stopMusic":
        this.stopMusic();
        break;
      case "setVolume":
        this.setVolume(data.volume);
        break;
    }
  }

  startMusic(tracks, volume) {
    this.tracks = tracks || [];
    this.targetVolume = volume || 0.2;
    this.isAFK = true;

    if (this.tracks.length === 0) {
      console.warn("No music tracks provided");
      return;
    }

    this.playRandomTrack();
  }

  stopMusic() {
    this.isAFK = false;

    if (this.isPlaying) {
      this.fadeOut(() => {
        this.audioElement.pause();
        this.audioElement.currentTime = 0;
        this.isPlaying = false;
      });
    }
  }

  playRandomTrack() {
    if (this.tracks.length === 0) return;

    // Select random track, avoid repeating if possible
    let newIndex = 0;
    if (this.tracks.length > 1) {
      do {
        newIndex = Math.floor(Math.random() * this.tracks.length);
      } while (newIndex === this.currentTrackIndex);
    }

    this.currentTrackIndex = newIndex;
    this.audioElement.src = `music/${this.tracks[newIndex]}`;
    this.audioElement.load();

    // Wait for metadata and start playing
    this.audioElement.addEventListener(
      "loadedmetadata",
      async () => {
        await this.analyzeBeatData();
        this.startPlayback();
      },
      { once: true },
    );
  }

  async analyzeBeatData() {
    try {
      if (!this.audioContext) {
        this.audioContext = new (window.AudioContext ||
          window.webkitAudioContext)();
      }

      const response = await fetch(this.audioElement.src);
      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);

      this.currentBeatData = await guess(audioBuffer);
    } catch (error) {
      console.error("Error analyzing beat data:", error);
      this.currentBeatData = null;
    }
  }

  startPlayback() {
    this.audioElement.volume = 0;
    this.currentVolume = 0;

    this.audioElement
      .play()
      .then(() => {
        this.isPlaying = true;
        this.sendBeatDataToLua(this.audioElement.currentTime);
        this.fadeIn();
      })
      .catch((error) => {
        console.error("Play error:", error);
      });
  }

  sendBeatDataToLua(startTime = 0) {
    if (!this.currentBeatData) return;

    const data = {
      bpm: this.currentBeatData.bpm,
      offset: this.currentBeatData.offset,
      tempo: this.currentBeatData.tempo,
      startTime: startTime,
    };

    fetch(`https://${GetParentResourceName()}/beatData`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch((error) => {
      console.error("Error sending beat data:", error);
    });
  }

  fade(targetVolume, callback) {
    if (this.fadeInterval) {
      clearInterval(this.fadeInterval);
    }

    const startTime = Date.now();
    const startVolume = this.currentVolume;
    const volumeDelta = targetVolume - startVolume;

    this.fadeInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / this.fadeDuration, 1.0);
      const easedProgress = this.easeInOutCubic(progress);

      this.currentVolume = startVolume + volumeDelta * easedProgress;
      this.audioElement.volume = Math.max(0, Math.min(1, this.currentVolume));

      if (progress >= 1.0) {
        clearInterval(this.fadeInterval);
        this.fadeInterval = null;
        if (callback) callback();
      }
    }, 16);
  }

  fadeIn() {
    this.fade(this.targetVolume);
  }

  fadeOut(callback) {
    this.fade(0, callback);
  }

  fadeOutAndPlayNext() {
    this.fadeOut(() => {
      if (this.isAFK) {
        setTimeout(() => {
          if (this.isAFK) {
            this.playRandomTrack();
          }
        }, 500);
      }
    });
  }

  setVolume(volume) {
    this.targetVolume = Math.max(0, Math.min(1, volume));

    if (this.isPlaying && !this.fadeInterval) {
      this.currentVolume = this.targetVolume;
      this.audioElement.volume = this.targetVolume;
    }
  }

  easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }
}

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    new AFKAudioManager();
  });
} else {
  new AFKAudioManager();
}
