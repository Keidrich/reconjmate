Config = {
	FrameworkExport = "qb-core", -- Set this too your core name, only change this if you have a custom version of QBCore. 
	DiscordWebhook = true, -- Set this too true if you want the cases to be posted in your discord channel, make sure to edit webhook in your server folder.
	CourtLocationName = "Los Santos District Court", -- This is preset, Change name to suit your server.
	Blip = {Active = false, Coords = vector3(-550.1532, -196.0362, 38.2270), Label = "Court", Sprite = 176, Display = 4, Scale = 0.60, Color = 0}, -- Blip settings for court.
	BarLicensePrice = 100, -- Set this to the cost you would like to charge for the bar license exam.
	NewIDCardCost = 5000, -- Set this to the cost you want players to pay if they require a new ID Card.
	JoinJuryPayment = 250, -- Set this to the amount you would like to give when a player signs up to the jury.
	JuryCasePayout = 250, -- Set this to the amount you would like to pay to a jury member for attending the court case.
	NoShowPenaltyAmount = 3000, -- Set this too the max amount a judge can charge a player for not showing up at the court case.
	MaxAddFee = 1000000, -- Set this too the max amount the judge can set the settlement fee too.
	Currency = '$', -- Set this to the currency your server uses.
	CourtJob = 'judge', -- This is the default job that comes with QBCore, Change if needed.
	lawyerID = 'lawyerpass', -- Set this to the item players need in order to show there ID Card.
	Phone = {GKSPhone = false, QBPhone = false, QuasarPhone = false, HighPhone = false, RoadPhone = false, LBPhone = true, Yseries = false, Custom = false}, -- Set to the phone you use to true, if you do not have one of these phones then set Custom to true and edit the function in webhooks.lua.
	Interactions = {qbTarget = false, qTarget = false, ox_target = true, drawText = false},
	Context = {QB = false, OX = true, AP = false}, -- Set this to to "QB", More added soon.
	Dialog = {QB = false, OX = true, AP = false}, -- Set this to to "QB", More added soon.
	useID_UI = true, -- Set to true if you want too use the UI Lawyer ID Card or false to use Advanced Notification.
	CriminalRecordArchives = true, -- Set this too true if you want to use the intergrated criminal record archives.
    ExportNames = {
	  menu = "ox-lib",
	  input = "ox-lib"
	}
}

Config.LawyerIDMetaData = {
	Enable = true, -- Enable if you have the latest version of the inventorys below.
	Inventory = {QB = false, OX = true} -- Set the inventory you use to true. QB to true works for QB & QS Inventory!
  }

Config.Target = { -- QB-TARGET & QTARGET BOTH PRESETUP FOR GABZ CITY HALL.
	['qb-target'] = {
        ['bar'] = {
            active = true,
            ped = {model = "a_m_y_business_02"},
            coords = vector4(-540.5, -194.65, 37.23, 303.13),
            minusOne = true,
            freeze = true,
            invincible = true,
            blockevents = true

        },
        ['court'] = {
            active = true,
            ped = {model = "a_f_y_business_02"},
            coords = vector4(-553.85, -202.74, 38.23, 288.22),
            minusOne = true,
            freeze = true,
            invincible = true,
            blockevents = true
        },
        ['juryCourt'] = {
            active = true,
            boxzone = {
                name = "juryCourt",
                coords = vector3(-580.94, -216.71, 38.23),
                length = 6.2,
                width = 1.4,
                heading = 30,
                debugPoly = false,
                minZ = 38.03,
                maxZ = 38.63
            }
        },
        ['judge'] = {
            active = true,
            boxzone = {
                name = "judge",
                coords = vector3(-586.96, -205.97, 39.1166),
                length = 0.8,
                width = 0.8,
                heading = 30.0471,
                debugPoly = false,
                minZ = 38,
                maxZ = 39
            },
            job = {name = Config.CourtJob, grade = 0}
        },
        ['tableCourt'] = {
            active = true,
            boxzone = {
                name = "tableCourt",
                coords = vector3(-576.0, -209.9, 38.77),
                length = 2.45,
                width = 0.8,
                heading = 30,
                debugPoly = false,
                minZ = 38.47,
                maxZ = 38.92
            },
            job = {name = Config.CourtJob, grade = 0}
        }
    },
    ['qtarget'] = {
        ['bar'] = {
            active = true,
            ped = {model = 'a_m_y_business_02', sex = 'male'},
            coords = {x = -536.52, y = -174.89, z = 37.23, h = 195.75}
        },
        ['court'] = {
            active = true,
            ped = {model = 'a_f_y_business_02', sex = 'female'},
            coords = {x = -554.04, y = -200.01, z = 37.23, h = 313.04}
        },
        ['juryCourt'] = {
            active = true,
            boxzone = {
                name = "juryCourt",
                coords = vector3(-580.94, -216.71, 38.23),
                length = 6.2,
                width = 1.4,
                heading = 30,
                debugPoly = false,
                minZ = 38.03,
                maxZ = 38.63
            }
        },
        ['judge'] = {
            active = true,
            boxzone = {
                name = "judge",
                coords = vector3(-583.12, -211.19, 37.7),
                length = 0.8,
                width = 0.8,
                heading = 30.0471,
                debugPoly = false,
                minZ = 38,
                maxZ = 39
            },
            job = {name = Config.CourtJob, grade = 0}
        },
        ['tableCourt'] = {
            active = true,
            boxzone = {
                name = "tableCourt",
                coords = vector3(-576.0, -209.9, 38.77),
                length = 2.45,
                width = 0.8,
                heading = 30,
                debugPoly = false,
                minZ = 38.47,
                maxZ = 38.92
            },
            job = {name = Config.CourtJob, grade = 0}
        }
    },
	['ox-target'] = {
		['bar'] = {
            active = true,
            ped = 'a_m_y_business_02',
            coords = vector4(-536.52, -174.89, 37.23, 195.75)
        },
        ['court'] = {
            active = true,
            ped = 'a_f_y_business_02',
            coords = vector4(-554.04, -200.01, 37.23, 313.04)
        },
        ['juryCourt'] = {
            active = true,
            name = "jury_zone_doj",
            coords = vector3(-580.94, -216.71, 38.23),
			size = vector3(1.4, 6.2, 1.2),
            rotation = 30
        },
        ['judge'] = {
            active = true,
            name = "judge_zone_doj",
            coords = vector3(-583.12, -211.19, 37.7),
            size = vector3(0.8, 0.8, 1.1),
            rotation = 30.0471,
            job = Config.CourtJob
        },
        ['tableCourt'] = {
            active = true,
            name = "judge_tablecourt_doj",
            coords = vector3(-576.0, -209.9, 38.77),
            size = vector3(0.8, 2.45, 0.95),
            rotation = 30,
            job = Config.CourtJob
        }
    },
	['DrawText'] = { -- Preset for Gabz Townhall
	  ['points'] = {
		['bar'] = {
			enable = true,
		    text = '[E] National Bar Association',
			pos = {x = -543.64, y = -197.0, z = 38.23},
			length = 2.2, width = 4, heading = 255,
			job = {check = false},
			trigger = 'ap-court:target:getBarStatus', isServer = false
		},
		['court'] = {
			enable = true,
		    text = '[E] Public Court',
			pos = {x = -552.18, y = -201.89, z = 38.23},
			length = 2, width = 4, heading = 345,
			job = {check = false},
			trigger = 'ap-court:client:drawtext:court', isServer = false
		},
		['jury'] = {
			enable = true,
		    text = '[E] Jury Vote',
			pos = {x = -581.12, y = -217.03, z = 38.23},
			length = 8, width = 3.8, heading = 30,
			job = {check = false},
			trigger = 'ap-court:client:verdictMenu', isServer = false
		},
		['judge'] = {
			enable = true,
		    text = '[E] Judge Menu',
			pos = {x = -583.43, y = -210.64, z = 38.23},
			length = 4, width = 4, heading = 30,
			job = {check = true, name = Config.CourtJob, grade = 0},
			trigger = 'ap-court:client:drawtext:judge', isServer = false
		},
		['tablecourt'] = {
			enable = true,
		    text = '[E] Judge Table',
			pos = {x = -576.9, y = -210.38, z = 38.23},
			length = 2.8, width = 3, heading = 210,
			job = {check = true, name = Config.CourtJob, grade = 0},
			trigger = 'ap-court:client:proManagement', isServer = false
		}
	  }
	}
}

Config.ExamScript = {AP = true, BCS = false}

Config.ExamQuestions = {
    [1] = { Question = 'What are the Two Types of Court Cases available in the State of San Andreas?:', 
        Answer = 'c', a = 'Personal and Felony', b = 'Police And Criminal', c = 'Civil And Criminal', d = 'Criminal and Personal' 
    },
    [2] = { Question = 'What are the types of damages you can claim in a Civil Suit?:', 
        Answer = 'b', a = 'Criminal,General,Obligatory', b = 'General,Punative,Compensatory', c = 'Obligatory,Compensatory,Punative', d = 'Criminal,Obligatory,Compensatory' 
    },
    [3] = { Question = 'What are the categories of Criminal Charges in the State of San Andreas?:', 
        Answer = 'b', a = 'Class Action,Infraction,Warning,Misdemeanor', b = 'Capital,Infraction,Felony,Misdemeanor', c = 'Check the Penal codes yourself', d = 'I\'m not sure' 
    },
    [4] = { Question = 'Which Amendment gives the defendant the right to remain silent during any criminal investigation, interrogation or questioning?:', 
        Answer = 'd', a = '49th', b = '3rd', c = '22nd', d = '5th' 
    },
    [5] = { Question = 'Which Amendment affords the right to the assistance of an Attorney during any Criminal Proceeding?:', 
        Answer = 'd', a = '1st', b = '3rd', c = '5th', d = '6th' 
    },
    [6] = { Question = 'You have been approached by a client, stating they have been criminally wronged, present you with evidence, and want to press charges. What do you do?:', 
        Answer = 'd', a = 'Notify a Judge of the San Andreas District Court.', b = 'File a civil suit on the Government Website.', c = 'Go to your local police precinct and file charges with an officer of the peace.', d = 'Notify the SAO\'s office and forward your client\'s case.' 
    },
    [7] = { Question = 'A client approaches you saying that the Police have illegally searched and impounded their vehicle and they wish to pursue damages. What is the next step to prove the legitimacy of this claim?:', 
        Answer = 'b', a = 'File a Civil Suit through the government website.', b = 'Request documentation concerning the event through the County Clerk', c = 'File a Civil suit against the police for theft.', d = 'Tell the client there is nothing you can do.' 
    },
    [8] = { Question = 'An officer apprehends a suspect of an armed robbery, and before being questioned the officer reads them their rights. What case law requires an officer to read a suspect  their rights before being questioned?:', 
        Answer = 'c', a = 'Carrol v. U.S.', b = 'Pennsylvania v. Mimms', c = 'Miranda v. Arizona', d = 'Tennessee v. Garner' 
    },
    [9] = { Question = 'During a standard patrol a police officer hears shots fired and sees an individual running away from what looks like another person laying on the ground. Which example of case law gives the officer the right to frisk the suspects under that suspicion?:', 
        Answer = 'a', a = 'Terry v. Ohio', b = 'Tennessee v. Garner', c = 'Miranda v. Arizona', d = 'Pennsylvania v. Mimms.' 
    },
}

Config.ExamOptions = {
	title = 'Bar Exam',
	description = 'Complete this test to get your Bar License, you need this in order to practise law.',
	image = 'https://www.policeinspire.co.uk/wp-content/uploads/2020/11/online-study-platform-vector.svg',
	minQuestions = 8,
	AmountOfQuestionsToShow = 8,
}

Config.ExamJudgeOptions = {
	title = 'Retake Bar Exam',
	description = 'This is your last chance to retake the bar exam, fail do so will restrict you from retaking the exam for 28 days. If you compleate you background checks will be undertaken.',
	image = 'https://www.policeinspire.co.uk/wp-content/uploads/2020/11/online-study-platform-vector.svg',
	minQuestions = 5,
	AmountOfQuestionsToShow = 8,
}

Config.PhoneSettings = {
	['GKS-QSR'] = { -- USE THIS FOR GKSPHONE / QUASAR-PHONE / QBPHONE / HIGH-PHONE
		['jury_summons'] = {
			['title'] = "Mail",
			['msg'] = " Email received from the court",
			['sender'] = "Court",
			['subject'] = "Jury Service",
			['image'] = "/html/static/img/icons/mail.png",
			['mail'] = "Dear %s, <br /><br /> You have been summoned to the court for jury service. <br /><br /> Case Name: %s <br />Time & Date %s <br /><br /> Please make sure you attend the court 10 minutes prior to the case start time.<br /><br /> Thank you,<br />"..Config.CourtLocationName..".",
			['button'] = '{"buttonEvent":"ap-court:client:setCourtWaypoint","buttonData":"test","buttonname":"Directions To Court"}',
			--HIGH PHONE ONLY BELOW 
			['email'] = "jury@gov.com",
			['photo'] = "",
			['photoattachment'] = ""
		}, 
		['jury_summons_remove'] = {
			['title'] = "Mail",
			['msg'] = " Email received from the court",
			['sender'] = "Court",
			['subject'] = "Jury Service",
			['image'] = "/html/static/img/icons/mail.png",
			['mail'] = "Dear %s, <br /><br /> You have been removed as jury from %s. <br /><br /> Time & Date %s <br /><br /> You are no longer required to attend to this case.<br /><br /> Thank you,<br />"..Config.CourtLocationName..".",
			['button'] = '{"buttonEvent":"ap-court:client:setCourtWaypoint","buttonData":"test","buttonname":"Directions To Court"}',
			--HIGH PHONE ONLY BELOW 
			['email'] = "jury@gov.com",
			['photo'] = "",
			['photoattachment'] = ""
		}, 
		['court_summons'] = {
			['title'] = "Mail",
			['msg'] = " Email received from the court",
			['sender'] = "Court",
			['subject'] = "Subpoena",
			['image'] = "/html/static/img/icons/mail.png",
			['mail'] = "This message serves as official written notice, %s is to appear in court on %s in the case of %s.<br /><br /> If for any reason you can not make the scheduled court date, contact a court administrator a soon as possible.<br /><br /> Failure to appear could result in legal actions taken against you.<br /><br />Thank you for your cooperation,<br />"..Config.CourtLocationName..".",
			['button'] = '{"buttonEvent":"ap-court:client:setCourtWaypoint","buttonData":"test","buttonname":"Directions To Court"}',
			--HIGH PHONE ONLY BELOW 
			['email'] = "court@gov.com",
			['photo'] = "",
			['photoattachment'] = ""
		},
		['bar_approve'] = {
			['title'] = "Mail",
			['msg'] = " Email received from the National Bar Association",
			['sender'] = "National Bar Association",
			['subject'] = "Application",
			['image'] = "/html/static/img/icons/mail.png",
			['mail'] = "Dear %s,<br /><br /> We are delighted to inform you that your background checks have passed.<br /><br /> Your bar application is now completed, please visit the court to collect your bar license card.<br /><br /> Kind Regards, <br />National Bar Association",
			['button'] = '{"buttonEvent":"ap-court:client:setCourtWaypoint","buttonData":"test","buttonname":"Directions To Court"}',
			--HIGH PHONE ONLY BELOW 
			['email'] = "bar@gov.com",
			['photo'] = "",
			['photoattachment'] = ""
		},
		['bar_deny'] = {
			['title'] = "Mail",
			['msg'] = " Email received from the National Bar Association",
			['sender'] = "National Bar Association",
			['subject'] = "Application",
			['image'] = "/html/static/img/icons/mail.png",
			['mail'] = "Dear %s,<br /><br /> We regret to inform you that your background checks have failed.<br /><br /> The Reason for this is %s.<br /><br /> Kind Regards, <br />National Bar Association",
			['button'] = '{"buttonEvent":"ap-court:client:setCourtWaypoint","buttonData":"test","buttonname":"Directions To Court"}',
			--HIGH PHONE ONLY BELOW 
			['email'] = "bar@gov.com",
			['photo'] = "",
			['photoattachment'] = ""
		},
		['bar_remove'] = {
			['title'] = "Mail",
			['msg'] = " Email received from the National Bar Association",
			['sender'] = "National Bar Association",
			['subject'] = "Application",
			['image'] = "/html/static/img/icons/mail.png",
			['mail'] = "Dear %s,<br /><br /> We regret to inform you that your bar membership has been removed.<br /><br /> The Reason for this is %s.<br /><br /> Kind Regards, <br />National Bar Association",
			['button'] = '{"buttonEvent":"ap-court:client:setCourtWaypoint","buttonData":"test","buttonname":"Directions To Court"}',
			--HIGH PHONE ONLY BELOW 
			['email'] = "bar@gov.com",
			['photo'] = "",
			['photoattachment'] = ""
		},
		['bar_exam_retake'] = {
			['title'] = "Mail",
			['msg'] = " Email received from the National Bar Association",
			['sender'] = "National Bar Association",
			['subject'] = "Application",
			['image'] = "/html/static/img/icons/mail.png",
			['mail'] = "Dear %s,<br /><br /> We are delighted to inform you that you can now retake the exam.<br /><br /> Please visit the court to retake the exam.<br /><br /> Kind Regards, <br />National Bar Association",
			['button'] = '{"buttonEvent":"ap-court:client:setCourtWaypoint","buttonData":"test","buttonname":"Directions To Court"}',
			--HIGH PHONE ONLY BELOW 
			['email'] = "bar@gov.com",
			['photo'] = "",
			['photoattachment'] = ""
		},
		['appointment_update'] = {
			['title'] = "Mail",
			['msg'] = " Email received from the court",
			['sender'] = "Court",
			['subject'] = "Appointment Request",
			['image'] = "/html/static/img/icons/mail.png",
			['mail'] = "We have received your request and scheduled you as followed.<br /><br /> %s at the "..Config.CourtLocationName..".<br /><br /> Please arrive at least 5 minutes early to your appointment.<br /><br /> Thank you,<br />"..Config.CourtLocationName..".",
			['button'] = '{"buttonEvent":"ap-court:client:setCourtWaypoint","buttonData":"test","buttonname":"Directions To Court"}',
			--HIGH PHONE ONLY BELOW 
			['email'] = "appointment@gov.com",
			['photo'] = "",
			['photoattachment'] = ""
		}
	}
}

usingCriminalRecord = function()
  return Config.CriminalRecordArchives
end
