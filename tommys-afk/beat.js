/*
MIT License
Copyright (c) 2017 Chris Guttandin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/

var p7 = Object.create;
var {
  getPrototypeOf: d7,
  defineProperty: A8,
  getOwnPropertyNames: s7,
} = Object;
var u7 = Object.prototype.hasOwnProperty;
var $8 = ($, Q, J) => {
  J = $ != null ? p7(d7($)) : {};
  let K =
    Q || !$ || !$.__esModule
      ? A8(J, "default", { value: $, enumerable: !0 })
      : J;
  for (let Z of s7($))
    if (!u7.call(K, Z)) A8(K, Z, { get: () => $[Z], enumerable: !0 });
  return K;
};
var B0 = ($, Q) => () => (Q || $((Q = { exports: {} }).exports, Q), Q.exports);
var N8 = B0((C1, g8) => {
  (function ($, Q) {
    typeof C1 === "object" && typeof g8 < "u"
      ? Q(C1)
      : typeof define === "function" && define.amd
        ? define(["exports"], Q)
        : (($ = typeof globalThis < "u" ? globalThis : $ || self),
          Q(($.fastUniqueNumbers = {})));
  })(C1, function ($) {
    var Q = function (_) {
        return function (D) {
          var G = _(D);
          return (D.add(G), G);
        };
      },
      J = function (_) {
        return function (D, G) {
          return (_.set(D, G), G);
        };
      },
      K =
        Number.MAX_SAFE_INTEGER === void 0
          ? 9007199254740991
          : Number.MAX_SAFE_INTEGER,
      Z = 536870912,
      Y = Z * 2,
      q = function (_, D) {
        return function (G) {
          var F = D.get(G),
            B = F === void 0 ? G.size : F < Y ? F + 1 : 0;
          if (!G.has(B)) return _(G, B);
          if (G.size < Z) {
            while (G.has(B)) B = Math.floor(Math.random() * Y);
            return _(G, B);
          }
          if (G.size > K)
            throw Error(
              "Congratulations, you created a collection of unique numbers which uses all available integers!",
            );
          while (G.has(B)) B = Math.floor(Math.random() * K);
          return _(G, B);
        };
      },
      X = new WeakMap(),
      H = J(X),
      z = q(H, X),
      V = Q(z);
    (($.addUniqueNumber = V), ($.generateUniqueNumber = z));
  });
});
var c8 = B0((F5, B1) => {
  function i7($) {
    if (Array.isArray($)) return $;
  }
  ((B1.exports = i7),
    (B1.exports.__esModule = !0),
    (B1.exports.default = B1.exports));
});
var p8 = B0((B5, k1) => {
  function a7($, Q) {
    var J =
      $ == null
        ? null
        : (typeof Symbol < "u" && $[Symbol.iterator]) || $["@@iterator"];
    if (J != null) {
      var K,
        Z,
        Y,
        q,
        X = [],
        H = !0,
        z = !1;
      try {
        if (((Y = (J = J.call($)).next), Q === 0)) {
          if (Object(J) !== J) return;
          H = !1;
        } else
          for (
            ;
            !(H = (K = Y.call(J)).done) && (X.push(K.value), X.length !== Q);
            H = !0
          );
      } catch (V) {
        ((z = !0), (Z = V));
      } finally {
        try {
          if (!H && J.return != null && ((q = J.return()), Object(q) !== q))
            return;
        } finally {
          if (z) throw Z;
        }
      }
      return X;
    }
  }
  ((k1.exports = a7),
    (k1.exports.__esModule = !0),
    (k1.exports.default = k1.exports));
});
var d8 = B0((k5, w1) => {
  function n7($, Q) {
    (Q == null || Q > $.length) && (Q = $.length);
    for (var J = 0, K = Array(Q); J < Q; J++) K[J] = $[J];
    return K;
  }
  ((w1.exports = n7),
    (w1.exports.__esModule = !0),
    (w1.exports.default = w1.exports));
});
var u8 = B0((w5, b1) => {
  var s8 = d8();
  function t7($, Q) {
    if ($) {
      if (typeof $ == "string") return s8($, Q);
      var J = {}.toString.call($).slice(8, -1);
      return (
        J === "Object" && $.constructor && (J = $.constructor.name),
        J === "Map" || J === "Set"
          ? Array.from($)
          : J === "Arguments" ||
              /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(J)
            ? s8($, Q)
            : void 0
      );
    }
  }
  ((b1.exports = t7),
    (b1.exports.__esModule = !0),
    (b1.exports.default = b1.exports));
});
var r8 = B0((b5, I1) => {
  function o7() {
    throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  ((I1.exports = o7),
    (I1.exports.__esModule = !0),
    (I1.exports.default = I1.exports));
});
var i8 = B0((I5, P1) => {
  var e7 = c8(),
    $9 = p8(),
    J9 = u8(),
    Q9 = r8();
  function K9($, Q) {
    return e7($) || $9($, Q) || J9($, Q) || Q9();
  }
  ((P1.exports = K9),
    (P1.exports.__esModule = !0),
    (P1.exports.default = P1.exports));
});
var a8 = B0((P5, T1) => {
  function Z9($, Q) {
    if (!($ instanceof Q)) throw TypeError("Cannot call a class as a function");
  }
  ((T1.exports = Z9),
    (T1.exports.__esModule = !0),
    (T1.exports.default = T1.exports));
});
var Z8 = B0((T5, A0) => {
  function K8($) {
    return (
      (A0.exports = K8 =
        typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
          ? function (Q) {
              return typeof Q;
            }
          : function (Q) {
              return Q &&
                typeof Symbol == "function" &&
                Q.constructor === Symbol &&
                Q !== Symbol.prototype
                ? "symbol"
                : typeof Q;
            }),
      (A0.exports.__esModule = !0),
      (A0.exports.default = A0.exports),
      K8($)
    );
  }
  ((A0.exports = K8),
    (A0.exports.__esModule = !0),
    (A0.exports.default = A0.exports));
});
var t8 = B0((j5, j1) => {
  var n8 = Z8().default;
  function X9($, Q) {
    if (n8($) != "object" || !$) return $;
    var J = $[Symbol.toPrimitive];
    if (J !== void 0) {
      var K = J.call($, Q || "default");
      if (n8(K) != "object") return K;
      throw TypeError("@@toPrimitive must return a primitive value.");
    }
    return (Q === "string" ? String : Number)($);
  }
  ((j1.exports = X9),
    (j1.exports.__esModule = !0),
    (j1.exports.default = j1.exports));
});
var o8 = B0((E5, E1) => {
  var Y9 = Z8().default,
    H9 = t8();
  function z9($) {
    var Q = H9($, "string");
    return Y9(Q) == "symbol" ? Q : Q + "";
  }
  ((E1.exports = z9),
    (E1.exports.__esModule = !0),
    (E1.exports.default = E1.exports));
});
var $6 = B0((U5, U1) => {
  var q9 = o8();
  function e8($, Q) {
    for (var J = 0; J < Q.length; J++) {
      var K = Q[J];
      ((K.enumerable = K.enumerable || !1),
        (K.configurable = !0),
        "value" in K && (K.writable = !0),
        Object.defineProperty($, q9(K.key), K));
    }
  }
  function V9($, Q, J) {
    return (
      Q && e8($.prototype, Q),
      J && e8($, J),
      Object.defineProperty($, "prototype", { writable: !1 }),
      $
    );
  }
  ((U1.exports = V9),
    (U1.exports.__esModule = !0),
    (U1.exports.default = U1.exports));
});
var X8 = B0((A1, J6) => {
  (function ($, Q) {
    typeof A1 === "object" && typeof J6 < "u"
      ? Q(A1, i8(), a8(), $6())
      : typeof define === "function" && define.amd
        ? define(
            [
              "exports",
              "@babel/runtime/helpers/slicedToArray",
              "@babel/runtime/helpers/classCallCheck",
              "@babel/runtime/helpers/createClass",
            ],
            Q,
          )
        : (($ = typeof globalThis < "u" ? globalThis : $ || self),
          Q(
            ($.automationEvents = {}),
            $._slicedToArray,
            $._classCallCheck,
            $._createClass,
          ));
  })(A1, function ($, Q, J, K) {
    var Z = function (U, j, T) {
        return {
          endTime: j,
          insertTime: T,
          type: "exponentialRampToValue",
          value: U,
        };
      },
      Y = function (U, j, T) {
        return {
          endTime: j,
          insertTime: T,
          type: "linearRampToValue",
          value: U,
        };
      },
      q = function (U, j) {
        return { startTime: j, type: "setValue", value: U };
      },
      X = function (U, j, T) {
        return { duration: T, startTime: j, type: "setValueCurve", values: U };
      },
      H = function (U, j, T) {
        var { startTime: A, target: C, timeConstant: y } = T;
        return C + (j - C) * Math.exp((A - U) / y);
      },
      z = function (U) {
        return U.type === "exponentialRampToValue";
      },
      V = function (U) {
        return U.type === "linearRampToValue";
      },
      W = function (U) {
        return z(U) || V(U);
      },
      _ = function (U) {
        return U.type === "setValue";
      },
      D = function (U) {
        return U.type === "setValueCurve";
      },
      G = function (U, j, T, A) {
        var C = U[j];
        return C === void 0
          ? A
          : W(C) || _(C)
            ? C.value
            : D(C)
              ? C.values[C.values.length - 1]
              : H(T, G(U, j - 1, C.startTime, A), C);
      },
      F = function (U, j, T, A, C) {
        return T === void 0
          ? [A.insertTime, C]
          : W(T)
            ? [T.endTime, T.value]
            : _(T)
              ? [T.startTime, T.value]
              : D(T)
                ? [T.startTime + T.duration, T.values[T.values.length - 1]]
                : [T.startTime, G(U, j - 1, T.startTime, C)];
      },
      B = function (U) {
        return U.type === "cancelAndHold";
      },
      w = function (U) {
        return U.type === "cancelScheduledValues";
      },
      E = function (U) {
        if (B(U) || w(U)) return U.cancelTime;
        if (z(U) || V(U)) return U.endTime;
        return U.startTime;
      },
      h = function (U, j, T, A) {
        var { endTime: C, value: y } = A;
        if (T === y) return y;
        if ((0 < T && 0 < y) || (T < 0 && y < 0))
          return T * Math.pow(y / T, (U - j) / (C - j));
        return 0;
      },
      M = function (U, j, T, A) {
        var { endTime: C, value: y } = A;
        return T + ((U - j) / (C - j)) * (y - T);
      },
      k = function (U, j) {
        var T = Math.floor(j),
          A = Math.ceil(j);
        if (T === A) return U[T];
        return (1 - (j - T)) * U[T] + (1 - (A - j)) * U[A];
      },
      I = function (U, j) {
        var { duration: T, startTime: A, values: C } = j,
          y = ((U - A) / T) * (C.length - 1);
        return k(C, y);
      },
      P = function (U) {
        return U.type === "setTarget";
      },
      b = (function () {
        function L(U) {
          (J(this, L),
            (this._automationEvents = []),
            (this._currenTime = 0),
            (this._defaultValue = U));
        }
        return K(L, [
          {
            key: Symbol.iterator,
            value: function () {
              return this._automationEvents[Symbol.iterator]();
            },
          },
          {
            key: "add",
            value: function (j) {
              var T = E(j);
              if (B(j) || w(j)) {
                var A = this._automationEvents.findIndex(function (g) {
                    if (w(j) && D(g)) return g.startTime + g.duration >= T;
                    return E(g) >= T;
                  }),
                  C = this._automationEvents[A];
                if (A !== -1)
                  this._automationEvents = this._automationEvents.slice(0, A);
                if (B(j)) {
                  var y =
                    this._automationEvents[this._automationEvents.length - 1];
                  if (C !== void 0 && W(C)) {
                    if (y !== void 0 && P(y))
                      throw Error("The internal list is malformed.");
                    var f =
                        y === void 0
                          ? C.insertTime
                          : D(y)
                            ? y.startTime + y.duration
                            : E(y),
                      p =
                        y === void 0
                          ? this._defaultValue
                          : D(y)
                            ? y.values[y.values.length - 1]
                            : y.value,
                      z0 = z(C) ? h(T, f, p, C) : M(T, f, p, C),
                      q0 = z(C)
                        ? Z(z0, T, this._currenTime)
                        : Y(z0, T, this._currenTime);
                    this._automationEvents.push(q0);
                  }
                  if (y !== void 0 && P(y))
                    this._automationEvents.push(q(this.getValue(T), T));
                  if (y !== void 0 && D(y) && y.startTime + y.duration > T) {
                    var v = T - y.startTime,
                      i = (y.values.length - 1) / y.duration,
                      Q0 = Math.max(2, 1 + Math.ceil(v * i)),
                      m = (v / (Q0 - 1)) * i,
                      k0 = y.values.slice(0, Q0);
                    if (m < 1)
                      for (var _0 = 1; _0 < Q0; _0 += 1) {
                        var C0 = (m * _0) % 1;
                        k0[_0] =
                          y.values[_0 - 1] * (1 - C0) + y.values[_0] * C0;
                      }
                    this._automationEvents[this._automationEvents.length - 1] =
                      X(k0, y.startTime, v);
                  }
                }
              } else {
                var w0 = this._automationEvents.findIndex(function (g) {
                    return E(g) > T;
                  }),
                  n0 =
                    w0 === -1
                      ? this._automationEvents[
                          this._automationEvents.length - 1
                        ]
                      : this._automationEvents[w0 - 1];
                if (n0 !== void 0 && D(n0) && E(n0) + n0.duration > T)
                  return !1;
                var x1 = z(j)
                  ? Z(j.value, j.endTime, this._currenTime)
                  : V(j)
                    ? Y(j.value, T, this._currenTime)
                    : j;
                if (w0 === -1) this._automationEvents.push(x1);
                else {
                  if (D(j) && T + j.duration > E(this._automationEvents[w0]))
                    return !1;
                  this._automationEvents.splice(w0, 0, x1);
                }
              }
              return !0;
            },
          },
          {
            key: "flush",
            value: function (j) {
              var T = this._automationEvents.findIndex(function (y) {
                return E(y) > j;
              });
              if (T > 1) {
                var A = this._automationEvents.slice(T - 1),
                  C = A[0];
                if (P(C))
                  A.unshift(
                    q(
                      G(
                        this._automationEvents,
                        T - 2,
                        C.startTime,
                        this._defaultValue,
                      ),
                      C.startTime,
                    ),
                  );
                this._automationEvents = A;
              }
            },
          },
          {
            key: "getValue",
            value: function (j) {
              if (this._automationEvents.length === 0)
                return this._defaultValue;
              var T = this._automationEvents.findIndex(function (k0) {
                  return E(k0) > j;
                }),
                A = this._automationEvents[T],
                C = (T === -1 ? this._automationEvents.length : T) - 1,
                y = this._automationEvents[C];
              if (
                y !== void 0 &&
                P(y) &&
                (A === void 0 || !W(A) || A.insertTime > j)
              )
                return H(
                  j,
                  G(
                    this._automationEvents,
                    C - 1,
                    y.startTime,
                    this._defaultValue,
                  ),
                  y,
                );
              if (y !== void 0 && _(y) && (A === void 0 || !W(A)))
                return y.value;
              if (
                y !== void 0 &&
                D(y) &&
                (A === void 0 || !W(A) || y.startTime + y.duration > j)
              ) {
                if (j < y.startTime + y.duration) return I(j, y);
                return y.values[y.values.length - 1];
              }
              if (y !== void 0 && W(y) && (A === void 0 || !W(A)))
                return y.value;
              if (A !== void 0 && z(A)) {
                var f = F(this._automationEvents, C, y, A, this._defaultValue),
                  p = Q(f, 2),
                  z0 = p[0],
                  q0 = p[1];
                return h(j, z0, q0, A);
              }
              if (A !== void 0 && V(A)) {
                var v = F(this._automationEvents, C, y, A, this._defaultValue),
                  i = Q(v, 2),
                  Q0 = i[0],
                  m = i[1];
                return M(j, Q0, m, A);
              }
              return this._defaultValue;
            },
          },
        ]);
      })(),
      x = function (U) {
        return { cancelTime: U, type: "cancelAndHold" };
      },
      O = function (U) {
        return { cancelTime: U, type: "cancelScheduledValues" };
      },
      R = function (U, j) {
        return { endTime: j, type: "exponentialRampToValue", value: U };
      },
      S = function (U, j) {
        return { endTime: j, type: "linearRampToValue", value: U };
      },
      N = function (U, j, T) {
        return { startTime: j, target: U, timeConstant: T, type: "setTarget" };
      };
    (($.AutomationEventList = b),
      ($.createCancelAndHoldAutomationEvent = x),
      ($.createCancelScheduledValuesAutomationEvent = O),
      ($.createExponentialRampToValueAutomationEvent = R),
      ($.createLinearRampToValueAutomationEvent = S),
      ($.createSetTargetAutomationEvent = N),
      ($.createSetValueAutomationEvent = q),
      ($.createSetValueCurveAutomationEvent = X));
  });
});
var l8 = $8(N8(), 1);
var m8 = ($) => {
  return typeof $.start === "function";
};
var J8 = new WeakMap();
var f8 = ($) => ({
  ...$,
  connect: ({ call: Q }) => {
    return async () => {
      let { port1: J, port2: K } = new MessageChannel(),
        Z = await Q("connect", { port: J }, [J]);
      return (J8.set(K, Z), K);
    };
  },
  disconnect: ({ call: Q }) => {
    return async (J) => {
      let K = J8.get(J);
      if (K === void 0) throw Error("The given port is not connected.");
      await Q("disconnect", { portId: K });
    };
  },
  isSupported: ({ call: Q }) => {
    return () => Q("isSupported");
  },
});
var Q8 = new WeakMap(),
  r7 = ($) => {
    if (Q8.has($)) return Q8.get($);
    let Q = new Map();
    return (Q8.set($, Q), Q);
  },
  v8 = ($) => {
    let Q = f8($);
    return (J) => {
      let K = r7(J);
      if (
        (J.addEventListener("message", ({ data: X }) => {
          let { id: H } = X;
          if (H !== null && K.has(H)) {
            let { reject: z, resolve: V } = K.get(H);
            if ((K.delete(H), X.error === void 0)) V(X.result);
            else z(Error(X.error.message));
          }
        }),
        m8(J))
      )
        J.start();
      let Z = (X, H = null, z = []) => {
          return new Promise((V, W) => {
            let _ = l8.generateUniqueNumber(K);
            if ((K.set(_, { reject: W, resolve: V }), H === null))
              J.postMessage({ id: _, method: X }, z);
            else J.postMessage({ id: _, method: X, params: H }, z);
          });
        },
        Y = (X, H, z = []) => {
          J.postMessage({ id: null, method: X, params: H }, z);
        },
        q = {};
      for (let [X, H] of Object.entries(Q))
        q = { ...q, [X]: H({ call: Z, notify: Y }) };
      return { ...q };
    };
  };
var F0 = $8(X8(), 1);
var Q6 = () => new DOMException("", "AbortError");
var K6 = ($) => {
  return (Q, J, [K, Z, Y], q) => {
    $(Q[Z], [J, K, Y], (X) => X[0] === J && X[1] === K, q);
  };
};
var Z6 = ($) => {
  return (Q, J, K) => {
    let Z = [];
    for (let Y = 0; Y < K.numberOfInputs; Y += 1) Z.push(new Set());
    $.set(Q, {
      activeInputs: Z,
      outputs: new Set(),
      passiveInputs: new WeakMap(),
      renderer: J,
    });
  };
};
var X6 = ($) => {
  return (Q, J) => {
    $.set(Q, {
      activeInputs: new Set(),
      passiveInputs: new WeakMap(),
      renderer: J,
    });
  };
};
var S0 = new WeakSet(),
  g1 = new WeakMap(),
  t0 = new WeakMap(),
  N1 = new WeakMap(),
  h1 = new WeakMap(),
  o0 = new WeakMap(),
  m1 = new WeakMap(),
  y1 = new WeakMap(),
  S1 = new WeakMap(),
  M1 = new WeakMap();
var Y6 = {
    construct() {
      return Y6;
    },
  },
  H6 = ($) => {
    try {
      new new Proxy($, Y6)();
    } catch {
      return !1;
    }
    return !0;
  };
var z6 =
    /^import(?:(?:[\s]+[\w]+|(?:[\s]+[\w]+[\s]*,)?[\s]*\{[\s]*[\w]+(?:[\s]+as[\s]+[\w]+)?(?:[\s]*,[\s]*[\w]+(?:[\s]+as[\s]+[\w]+)?)*[\s]*}|(?:[\s]+[\w]+[\s]*,)?[\s]*\*[\s]+as[\s]+[\w]+)[\s]+from)?(?:[\s]*)("([^"\\]|\\.)+"|'([^'\\]|\\.)+')(?:[\s]*);?/,
  Y8 = ($, Q) => {
    let J = [],
      K = $.replace(/^[\s]+/, ""),
      Z = K.match(z6);
    while (Z !== null) {
      let Y = Z[1].slice(1, -1),
        q = Z[0]
          .replace(/([\s]+)?;?$/, "")
          .replace(Y, new URL(Y, Q).toString());
      (J.push(q),
        (K = K.slice(Z[0].length).replace(/^[\s]+/, "")),
        (Z = K.match(z6)));
    }
    return [J.join(";"), K];
  };
var q6 = ($) => {
    if ($ !== void 0 && !Array.isArray($))
      throw TypeError(
        "The parameterDescriptors property of given value for processorCtor is not an array.",
      );
  },
  V6 = ($) => {
    if (!H6($))
      throw TypeError(
        "The given value for processorCtor should be a constructor.",
      );
    if ($.prototype === null || typeof $.prototype !== "object")
      throw TypeError(
        "The given value for processorCtor should have a prototype.",
      );
  },
  W6 = ($, Q, J, K, Z, Y, q, X, H, z, V, W, _) => {
    let D = 0;
    return (G, F, B = { credentials: "omit" }) => {
      let w = V.get(G);
      if (w !== void 0 && w.has(F)) return Promise.resolve();
      let E = z.get(G);
      if (E !== void 0) {
        let k = E.get(F);
        if (k !== void 0) return k;
      }
      let h = Y(G),
        M =
          h.audioWorklet === void 0
            ? Z(F)
                .then(([k, I]) => {
                  let [P, b] = Y8(k, I),
                    x = `${P};((a,b)=>{(a[b]=a[b]||[]).push((AudioWorkletProcessor,global,registerProcessor,sampleRate,self,window)=>{${b}
})})(window,'_AWGS')`;
                  return J(x);
                })
                .then(() => {
                  let k = _._AWGS.pop();
                  if (k === void 0) throw SyntaxError();
                  K(h.currentTime, h.sampleRate, () =>
                    k(
                      class {},
                      void 0,
                      (I, P) => {
                        if (I.trim() === "") throw Q();
                        let b = S1.get(h);
                        if (b !== void 0) {
                          if (b.has(I)) throw Q();
                          (V6(P), q6(P.parameterDescriptors), b.set(I, P));
                        } else
                          (V6(P),
                            q6(P.parameterDescriptors),
                            S1.set(h, new Map([[I, P]])));
                      },
                      h.sampleRate,
                      void 0,
                      void 0,
                    ),
                  );
                })
            : Promise.all([Z(F), Promise.resolve($(W, W))]).then(
                ([[k, I], P]) => {
                  let b = D + 1;
                  D = b;
                  let [x, O] = Y8(k, I),
                    L = `${x};((AudioWorkletProcessor,registerProcessor)=>{${O}
})(${P ? "AudioWorkletProcessor" : "class extends AudioWorkletProcessor {__b=new WeakSet();constructor(){super();(p=>p.postMessage=(q=>(m,t)=>q.call(p,m,t?t.filter(u=>!this.__b.has(u)):t))(p.postMessage))(this.port)}}"},(n,p)=>registerProcessor(n,class extends p{${P ? "" : "__c = (a) => a.forEach(e=>this.__b.add(e.buffer));"}process(i,o,p){${P ? "" : "i.forEach(this.__c);o.forEach(this.__c);this.__c(Object.values(p));"}return super.process(i.map(j=>j.some(k=>k.length===0)?[]:j),o,p)}}));registerProcessor('__sac${b}',class extends AudioWorkletProcessor{process(){return !1}})`,
                    U = new Blob([L], {
                      type: "application/javascript; charset=utf-8",
                    }),
                    j = URL.createObjectURL(U);
                  return h.audioWorklet
                    .addModule(j, B)
                    .then(() => {
                      if (X(h)) return h;
                      let T = q(h);
                      return T.audioWorklet.addModule(j, B).then(() => T);
                    })
                    .then((T) => {
                      if (H === null) throw SyntaxError();
                      try {
                        new H(T, `__sac${b}`);
                      } catch {
                        throw SyntaxError();
                      }
                    })
                    .finally(() => URL.revokeObjectURL(j));
                },
              );
      if (E === void 0) z.set(G, new Map([[F, M]]));
      else E.set(F, M);
      return (
        M.then(() => {
          let k = V.get(G);
          if (k === void 0) V.set(G, new Set([F]));
          else k.add(F);
        }).finally(() => {
          let k = z.get(G);
          if (k !== void 0) k.delete(F);
        }),
        M
      );
    };
  };
var Z0 = ($, Q) => {
  let J = $.get(Q);
  if (J === void 0)
    throw Error("A value with the given key could not be found.");
  return J;
};
var f0 = ($, Q) => {
  let J = Array.from($).filter(Q);
  if (J.length > 1) throw Error("More than one element was found.");
  if (J.length === 0) throw Error("No element was found.");
  let [K] = J;
  return ($.delete(K), K);
};
var f1 = ($, Q, J, K) => {
  let Z = Z0($, Q),
    Y = f0(Z, (q) => q[0] === J && q[1] === K);
  if (Z.size === 0) $.delete(Q);
  return Y;
};
var M0 = ($) => {
  return Z0(m1, $);
};
var E0 = ($) => {
  if (S0.has($)) throw Error("The AudioNode is already stored.");
  (S0.add($), M0($).forEach((Q) => Q(!0)));
};
var l1 = ($) => {
  return "port" in $;
};
var R0 = ($) => {
  if (!S0.has($)) throw Error("The AudioNode is not stored.");
  (S0.delete($), M0($).forEach((Q) => Q(!1)));
};
var R1 = ($, Q) => {
  if (!l1($) && Q.every((J) => J.size === 0)) R0($);
};
var G6 = ($, Q, J, K, Z, Y, q, X, H, z, V, W, _) => {
  let D = new WeakMap();
  return (G, F, B, w, E) => {
    let { activeInputs: h, passiveInputs: M } = Y(F),
      { outputs: k } = Y(G),
      I = X(G),
      P = (b) => {
        let x = H(F),
          O = H(G);
        if (b) {
          let R = f1(M, G, B, w);
          if (($(h, G, R, !1), !E && !W(G))) J(O, x, B, w);
          if (_(F)) E0(F);
        } else {
          let R = K(h, G, B, w);
          if ((Q(M, w, R, !1), !E && !W(G))) Z(O, x, B, w);
          let S = q(F);
          if (S === 0) {
            if (V(F)) R1(F, h);
          } else {
            let N = D.get(F);
            if (N !== void 0) clearTimeout(N);
            D.set(
              F,
              setTimeout(() => {
                if (V(F)) R1(F, h);
              }, S * 1000),
            );
          }
        }
      };
    if (z(k, [F, B, w], (b) => b[0] === F && b[1] === B && b[2] === w, !0)) {
      if ((I.add(P), V(G))) $(h, G, [B, w, P], !0);
      else Q(M, w, [G, B, P], !0);
      return !0;
    }
    return !1;
  };
};
var D6 = ($) => {
  return (Q, J, [K, Z, Y], q) => {
    let X = Q.get(K);
    if (X === void 0) Q.set(K, new Set([[Z, J, Y]]));
    else $(X, [Z, J, Y], (H) => H[0] === Z && H[1] === J, q);
  };
};
var _6 = ($) => {
  return (Q, J) => {
    let K = $(Q, {
      channelCount: 1,
      channelCountMode: "explicit",
      channelInterpretation: "discrete",
      gain: 0,
    });
    J.connect(K).connect(Q.destination);
    let Z = () => {
      (J.removeEventListener("ended", Z), J.disconnect(K), K.disconnect());
    };
    J.addEventListener("ended", Z);
  };
};
var F6 = ($) => {
  return (Q, J) => {
    $(Q).add(J);
  };
};
var W9 = {
    channelCount: 2,
    channelCountMode: "max",
    channelInterpretation: "speakers",
    fftSize: 2048,
    maxDecibels: -30,
    minDecibels: -100,
    smoothingTimeConstant: 0.8,
  },
  B6 = ($, Q, J, K, Z, Y) => {
    return class extends $ {
      constructor(X, H) {
        let z = Z(X),
          V = { ...W9, ...H },
          W = K(z, V),
          _ = Y(z) ? Q() : null;
        super(X, !1, W, _);
        this._nativeAnalyserNode = W;
      }
      get fftSize() {
        return this._nativeAnalyserNode.fftSize;
      }
      set fftSize(X) {
        this._nativeAnalyserNode.fftSize = X;
      }
      get frequencyBinCount() {
        return this._nativeAnalyserNode.frequencyBinCount;
      }
      get maxDecibels() {
        return this._nativeAnalyserNode.maxDecibels;
      }
      set maxDecibels(X) {
        let H = this._nativeAnalyserNode.maxDecibels;
        if (
          ((this._nativeAnalyserNode.maxDecibels = X),
          !(X > this._nativeAnalyserNode.minDecibels))
        )
          throw ((this._nativeAnalyserNode.maxDecibels = H), J());
      }
      get minDecibels() {
        return this._nativeAnalyserNode.minDecibels;
      }
      set minDecibels(X) {
        let H = this._nativeAnalyserNode.minDecibels;
        if (
          ((this._nativeAnalyserNode.minDecibels = X),
          !(this._nativeAnalyserNode.maxDecibels > X))
        )
          throw ((this._nativeAnalyserNode.minDecibels = H), J());
      }
      get smoothingTimeConstant() {
        return this._nativeAnalyserNode.smoothingTimeConstant;
      }
      set smoothingTimeConstant(X) {
        this._nativeAnalyserNode.smoothingTimeConstant = X;
      }
      getByteFrequencyData(X) {
        this._nativeAnalyserNode.getByteFrequencyData(X);
      }
      getByteTimeDomainData(X) {
        this._nativeAnalyserNode.getByteTimeDomainData(X);
      }
      getFloatFrequencyData(X) {
        this._nativeAnalyserNode.getFloatFrequencyData(X);
      }
      getFloatTimeDomainData(X) {
        this._nativeAnalyserNode.getFloatTimeDomainData(X);
      }
    };
  };
var d = ($, Q) => {
  return $.context === Q;
};
var k6 = ($, Q, J) => {
  return () => {
    let K = new WeakMap(),
      Z = async (Y, q) => {
        let X = Q(Y);
        if (!d(X, q)) {
          let z = {
            channelCount: X.channelCount,
            channelCountMode: X.channelCountMode,
            channelInterpretation: X.channelInterpretation,
            fftSize: X.fftSize,
            maxDecibels: X.maxDecibels,
            minDecibels: X.minDecibels,
            smoothingTimeConstant: X.smoothingTimeConstant,
          };
          X = $(q, z);
        }
        return (K.set(q, X), await J(Y, q, X), X);
      };
    return {
      render(Y, q) {
        let X = K.get(q);
        if (X !== void 0) return Promise.resolve(X);
        return Z(Y, q);
      },
    };
  };
};
var e0 = ($) => {
  try {
    $.copyToChannel(new Float32Array(1), 0, -1);
  } catch {
    return !1;
  }
  return !0;
};
var I0 = () => new DOMException("", "IndexSizeError");
var $1 = ($) => {
  $.getChannelData = ((Q) => {
    return (J) => {
      try {
        return Q.call($, J);
      } catch (K) {
        if (K.code === 12) throw I0();
        throw K;
      }
    };
  })($.getChannelData);
};
var G9 = { numberOfChannels: 1 },
  w6 = ($, Q, J, K, Z, Y, q, X) => {
    let H = null;
    return class z {
      constructor(V) {
        if (Z === null)
          throw Error("Missing the native OfflineAudioContext constructor.");
        let { length: W, numberOfChannels: _, sampleRate: D } = { ...G9, ...V };
        if (H === null) H = new Z(1, 1, 44100);
        let G =
          K !== null && Q(Y, Y)
            ? new K({ length: W, numberOfChannels: _, sampleRate: D })
            : H.createBuffer(_, W, D);
        if (G.numberOfChannels === 0) throw J();
        if (typeof G.copyFromChannel !== "function") (q(G), $1(G));
        else if (!Q(e0, () => e0(G))) X(G);
        return ($.add(G), G);
      }
      static [Symbol.hasInstance](V) {
        return (
          (V !== null &&
            typeof V === "object" &&
            Object.getPrototypeOf(V) === z.prototype) ||
          $.has(V)
        );
      }
    };
  };
var X0 = -340282346638528860000000000000000000000,
  J0 = 340282346638528860000000000000000000000;
var G0 = ($) => S0.has($);
var D9 = {
    buffer: null,
    channelCount: 2,
    channelCountMode: "max",
    channelInterpretation: "speakers",
    loop: !1,
    loopEnd: 0,
    loopStart: 0,
    playbackRate: 1,
  },
  b6 = ($, Q, J, K, Z, Y, q, X) => {
    return class extends $ {
      constructor(z, V) {
        let W = Y(z),
          _ = { ...D9, ...V },
          D = Z(W, _),
          G = q(W),
          F = G ? Q() : null;
        super(z, !1, D, F);
        ((this._audioBufferSourceNodeRenderer = F),
          (this._isBufferNullified = !1),
          (this._isBufferSet = _.buffer !== null),
          (this._nativeAudioBufferSourceNode = D),
          (this._onended = null),
          (this._playbackRate = J(this, G, D.playbackRate, J0, X0)));
      }
      get buffer() {
        if (this._isBufferNullified) return null;
        return this._nativeAudioBufferSourceNode.buffer;
      }
      set buffer(z) {
        if (((this._nativeAudioBufferSourceNode.buffer = z), z !== null)) {
          if (this._isBufferSet) throw K();
          this._isBufferSet = !0;
        }
      }
      get loop() {
        return this._nativeAudioBufferSourceNode.loop;
      }
      set loop(z) {
        this._nativeAudioBufferSourceNode.loop = z;
      }
      get loopEnd() {
        return this._nativeAudioBufferSourceNode.loopEnd;
      }
      set loopEnd(z) {
        this._nativeAudioBufferSourceNode.loopEnd = z;
      }
      get loopStart() {
        return this._nativeAudioBufferSourceNode.loopStart;
      }
      set loopStart(z) {
        this._nativeAudioBufferSourceNode.loopStart = z;
      }
      get onended() {
        return this._onended;
      }
      set onended(z) {
        let V = typeof z === "function" ? X(this, z) : null;
        this._nativeAudioBufferSourceNode.onended = V;
        let W = this._nativeAudioBufferSourceNode.onended;
        this._onended = W !== null && W === V ? z : W;
      }
      get playbackRate() {
        return this._playbackRate;
      }
      start(z = 0, V = 0, W) {
        if (
          (this._nativeAudioBufferSourceNode.start(z, V, W),
          this._audioBufferSourceNodeRenderer !== null)
        )
          this._audioBufferSourceNodeRenderer.start =
            W === void 0 ? [z, V] : [z, V, W];
        if (this.context.state !== "closed") {
          E0(this);
          let _ = () => {
            if (
              (this._nativeAudioBufferSourceNode.removeEventListener(
                "ended",
                _,
              ),
              G0(this))
            )
              R0(this);
          };
          this._nativeAudioBufferSourceNode.addEventListener("ended", _);
        }
      }
      stop(z = 0) {
        if (
          (this._nativeAudioBufferSourceNode.stop(z),
          this._audioBufferSourceNodeRenderer !== null)
        )
          this._audioBufferSourceNodeRenderer.stop = z;
      }
    };
  };
var I6 = ($, Q, J, K, Z) => {
  return () => {
    let Y = new WeakMap(),
      q = null,
      X = null,
      H = async (z, V) => {
        let W = J(z),
          _ = d(W, V);
        if (!_) {
          let D = {
            buffer: W.buffer,
            channelCount: W.channelCount,
            channelCountMode: W.channelCountMode,
            channelInterpretation: W.channelInterpretation,
            loop: W.loop,
            loopEnd: W.loopEnd,
            loopStart: W.loopStart,
            playbackRate: W.playbackRate.value,
          };
          if (((W = Q(V, D)), q !== null)) W.start(...q);
          if (X !== null) W.stop(X);
        }
        if ((Y.set(V, W), !_)) await K(V, z.playbackRate, W.playbackRate);
        else await $(V, z.playbackRate, W.playbackRate);
        return (await Z(z, V, W), W);
      };
    return {
      set start(z) {
        q = z;
      },
      set stop(z) {
        X = z;
      },
      render(z, V) {
        let W = Y.get(V);
        if (W !== void 0) return Promise.resolve(W);
        return H(z, V);
      },
    };
  };
};
var P6 = ($) => {
  return "playbackRate" in $;
};
var T6 = ($) => {
  return "frequency" in $ && "gain" in $;
};
var j6 = ($) => {
  return "offset" in $;
};
var E6 = ($) => {
  return !("frequency" in $) && "gain" in $;
};
var U6 = ($) => {
  return "detune" in $ && "frequency" in $ && !("gain" in $);
};
var h6 = ($) => {
  return "pan" in $;
};
var H0 = ($) => {
  return Z0(g1, $);
};
var l0 = ($) => {
  return Z0(N1, $);
};
var v1 = ($, Q) => {
  let { activeInputs: J } = H0($);
  J.forEach((Z) =>
    Z.forEach(([Y]) => {
      if (!Q.includes($)) v1(Y, [...Q, $]);
    }),
  );
  let K = P6($)
    ? [$.playbackRate]
    : l1($)
      ? Array.from($.parameters.values())
      : T6($)
        ? [$.Q, $.detune, $.frequency, $.gain]
        : j6($)
          ? [$.offset]
          : E6($)
            ? [$.gain]
            : U6($)
              ? [$.detune, $.frequency]
              : h6($)
                ? [$.pan]
                : [];
  for (let Z of K) {
    let Y = l0(Z);
    if (Y !== void 0) Y.activeInputs.forEach(([q]) => v1(q, Q));
  }
  if (G0($)) R0($);
};
var v0 = ($) => {
  v1($.destination, []);
};
var c1 = ($) => {
  return (
    $ === void 0 ||
    typeof $ === "number" ||
    (typeof $ === "string" &&
      ($ === "balanced" || $ === "interactive" || $ === "playback"))
  );
};
var y6 = ($, Q, J, K, Z, Y, q, X, H) => {
  return class extends $ {
    constructor(V = {}) {
      if (H === null)
        throw Error("Missing the native AudioContext constructor.");
      let W;
      try {
        W = new H(V);
      } catch (G) {
        if (G.code === 12 && G.message === "sampleRate is not in range")
          throw J();
        throw G;
      }
      if (W === null) throw K();
      if (!c1(V.latencyHint))
        throw TypeError(
          `The provided value '${V.latencyHint}' is not a valid enum value of type AudioContextLatencyCategory.`,
        );
      if (V.sampleRate !== void 0 && W.sampleRate !== V.sampleRate) throw J();
      super(W, 2);
      let { latencyHint: _ } = V,
        { sampleRate: D } = W;
      if (
        ((this._baseLatency =
          typeof W.baseLatency === "number"
            ? W.baseLatency
            : _ === "balanced"
              ? 512 / D
              : _ === "interactive" || _ === void 0
                ? 256 / D
                : _ === "playback"
                  ? 1024 / D
                  : (Math.max(2, Math.min(128, Math.round((_ * D) / 128))) *
                      128) /
                    D),
        (this._nativeAudioContext = W),
        H.name === "webkitAudioContext")
      )
        ((this._nativeGainNode = W.createGain()),
          (this._nativeOscillatorNode = W.createOscillator()),
          (this._nativeGainNode.gain.value = 0.0000000000000000000000000000000000001),
          this._nativeOscillatorNode
            .connect(this._nativeGainNode)
            .connect(W.destination),
          this._nativeOscillatorNode.start());
      else ((this._nativeGainNode = null), (this._nativeOscillatorNode = null));
      if (((this._state = null), W.state === "running")) {
        this._state = "suspended";
        let G = () => {
          if (this._state === "suspended") this._state = null;
          W.removeEventListener("statechange", G);
        };
        W.addEventListener("statechange", G);
      }
    }
    get baseLatency() {
      return this._baseLatency;
    }
    get state() {
      return this._state !== null
        ? this._state
        : this._nativeAudioContext.state;
    }
    close() {
      if (this.state === "closed")
        return this._nativeAudioContext.close().then(() => {
          throw Q();
        });
      if (this._state === "suspended") this._state = null;
      return this._nativeAudioContext.close().then(() => {
        if (
          this._nativeGainNode !== null &&
          this._nativeOscillatorNode !== null
        )
          (this._nativeOscillatorNode.stop(),
            this._nativeGainNode.disconnect(),
            this._nativeOscillatorNode.disconnect());
        v0(this);
      });
    }
    createMediaElementSource(V) {
      return new Z(this, { mediaElement: V });
    }
    createMediaStreamDestination() {
      return new Y(this);
    }
    createMediaStreamSource(V) {
      return new q(this, { mediaStream: V });
    }
    createMediaStreamTrackSource(V) {
      return new X(this, { mediaStreamTrack: V });
    }
    resume() {
      if (this._state === "suspended")
        return new Promise((V, W) => {
          let _ = () => {
            if (
              (this._nativeAudioContext.removeEventListener("statechange", _),
              this._nativeAudioContext.state === "running")
            )
              V();
            else this.resume().then(V, W);
          };
          this._nativeAudioContext.addEventListener("statechange", _);
        });
      return this._nativeAudioContext.resume().catch((V) => {
        if (V === void 0 || V.code === 15) throw Q();
        throw V;
      });
    }
    suspend() {
      return this._nativeAudioContext.suspend().catch((V) => {
        if (V === void 0) throw Q();
        throw V;
      });
    }
  };
};
var S6 = ($, Q, J, K, Z, Y, q, X) => {
  return class extends $ {
    constructor(z, V) {
      let W = Y(z),
        _ = q(W),
        D = Z(W, V, _),
        G = _ ? Q(X) : null;
      super(z, !1, D, G);
      ((this._isNodeOfNativeOfflineAudioContext = _),
        (this._nativeAudioDestinationNode = D));
    }
    get channelCount() {
      return this._nativeAudioDestinationNode.channelCount;
    }
    set channelCount(z) {
      if (this._isNodeOfNativeOfflineAudioContext) throw K();
      if (z > this._nativeAudioDestinationNode.maxChannelCount) throw J();
      this._nativeAudioDestinationNode.channelCount = z;
    }
    get channelCountMode() {
      return this._nativeAudioDestinationNode.channelCountMode;
    }
    set channelCountMode(z) {
      if (this._isNodeOfNativeOfflineAudioContext) throw K();
      this._nativeAudioDestinationNode.channelCountMode = z;
    }
    get maxChannelCount() {
      return this._nativeAudioDestinationNode.maxChannelCount;
    }
  };
};
var M6 = ($) => {
  let Q = new WeakMap(),
    J = async (K, Z) => {
      let Y = Z.destination;
      return (Q.set(Z, Y), await $(K, Z, Y), Y);
    };
  return {
    render(K, Z) {
      let Y = Q.get(Z);
      if (Y !== void 0) return Promise.resolve(Y);
      return J(K, Z);
    },
  };
};
var R6 = ($, Q, J, K, Z, Y, q, X) => {
  return (H, z) => {
    let V = z.listener,
      W = () => {
        let k = new Float32Array(1),
          I = Q(z, {
            channelCount: 1,
            channelCountMode: "explicit",
            channelInterpretation: "speakers",
            numberOfInputs: 9,
          }),
          P = q(z),
          b = !1,
          x = [0, 0, -1, 0, 1, 0],
          O = [0, 0, 0],
          R = () => {
            if (b) return;
            b = !0;
            let U = K(z, 256, 9, 0);
            ((U.onaudioprocess = ({ inputBuffer: j }) => {
              let T = [
                Y(j, k, 0),
                Y(j, k, 1),
                Y(j, k, 2),
                Y(j, k, 3),
                Y(j, k, 4),
                Y(j, k, 5),
              ];
              if (T.some((C, y) => C !== x[y]))
                (V.setOrientation(...T), (x = T));
              let A = [Y(j, k, 6), Y(j, k, 7), Y(j, k, 8)];
              if (A.some((C, y) => C !== O[y])) (V.setPosition(...A), (O = A));
            }),
              I.connect(U));
          },
          S = (U) => (j) => {
            if (j !== x[U]) ((x[U] = j), V.setOrientation(...x));
          },
          N = (U) => (j) => {
            if (j !== O[U]) ((O[U] = j), V.setPosition(...O));
          },
          L = (U, j, T) => {
            let A = J(z, {
              channelCount: 1,
              channelCountMode: "explicit",
              channelInterpretation: "discrete",
              offset: j,
            });
            (A.connect(I, 0, U),
              A.start(),
              Object.defineProperty(A.offset, "defaultValue", {
                get() {
                  return j;
                },
              }));
            let C = $({ context: H }, P, A.offset, J0, X0);
            return (
              X(
                C,
                "value",
                (y) => () => y.call(C),
                (y) => (f) => {
                  try {
                    y.call(C, f);
                  } catch (p) {
                    if (p.code !== 9) throw p;
                  }
                  if ((R(), P)) T(f);
                },
              ),
              (C.cancelAndHoldAtTime = ((y) => {
                if (P)
                  return () => {
                    throw Z();
                  };
                return (...f) => {
                  let p = y.apply(C, f);
                  return (R(), p);
                };
              })(C.cancelAndHoldAtTime)),
              (C.cancelScheduledValues = ((y) => {
                if (P)
                  return () => {
                    throw Z();
                  };
                return (...f) => {
                  let p = y.apply(C, f);
                  return (R(), p);
                };
              })(C.cancelScheduledValues)),
              (C.exponentialRampToValueAtTime = ((y) => {
                if (P)
                  return () => {
                    throw Z();
                  };
                return (...f) => {
                  let p = y.apply(C, f);
                  return (R(), p);
                };
              })(C.exponentialRampToValueAtTime)),
              (C.linearRampToValueAtTime = ((y) => {
                if (P)
                  return () => {
                    throw Z();
                  };
                return (...f) => {
                  let p = y.apply(C, f);
                  return (R(), p);
                };
              })(C.linearRampToValueAtTime)),
              (C.setTargetAtTime = ((y) => {
                if (P)
                  return () => {
                    throw Z();
                  };
                return (...f) => {
                  let p = y.apply(C, f);
                  return (R(), p);
                };
              })(C.setTargetAtTime)),
              (C.setValueAtTime = ((y) => {
                if (P)
                  return () => {
                    throw Z();
                  };
                return (...f) => {
                  let p = y.apply(C, f);
                  return (R(), p);
                };
              })(C.setValueAtTime)),
              (C.setValueCurveAtTime = ((y) => {
                if (P)
                  return () => {
                    throw Z();
                  };
                return (...f) => {
                  let p = y.apply(C, f);
                  return (R(), p);
                };
              })(C.setValueCurveAtTime)),
              C
            );
          };
        return {
          forwardX: L(0, 0, S(0)),
          forwardY: L(1, 0, S(1)),
          forwardZ: L(2, -1, S(2)),
          positionX: L(6, 0, N(0)),
          positionY: L(7, 0, N(1)),
          positionZ: L(8, 0, N(2)),
          upX: L(3, 0, S(3)),
          upY: L(4, 1, S(4)),
          upZ: L(5, 0, S(5)),
        };
      },
      {
        forwardX: _,
        forwardY: D,
        forwardZ: G,
        positionX: F,
        positionY: B,
        positionZ: w,
        upX: E,
        upY: h,
        upZ: M,
      } = V.forwardX === void 0 ? W() : V;
    return {
      get forwardX() {
        return _;
      },
      get forwardY() {
        return D;
      },
      get forwardZ() {
        return G;
      },
      get positionX() {
        return F;
      },
      get positionY() {
        return B;
      },
      get positionZ() {
        return w;
      },
      get upX() {
        return E;
      },
      get upY() {
        return h;
      },
      get upZ() {
        return M;
      },
    };
  };
};
var s0 = ($) => {
  return "context" in $;
};
var c0 = ($) => {
  return s0($[0]);
};
var U0 = ($, Q, J, K) => {
  for (let Z of $)
    if (J(Z)) {
      if (K) return !1;
      throw Error("The set contains at least one similar element.");
    }
  return ($.add(Q), !0);
};
var H8 = ($, Q, [J, K], Z) => {
  U0($, [Q, J, K], (Y) => Y[0] === Q && Y[1] === J, Z);
};
var z8 = ($, [Q, J, K], Z) => {
  let Y = $.get(Q);
  if (Y === void 0) $.set(Q, new Set([[J, K]]));
  else U0(Y, [J, K], (q) => q[0] === J, Z);
};
var P0 = ($) => {
  return "inputs" in $;
};
var J1 = ($, Q, J, K) => {
  if (P0(Q)) {
    let Z = Q.inputs[K];
    return ($.connect(Z, J, 0), [Z, J, 0]);
  }
  return ($.connect(Q, J, K), [Q, J, K]);
};
var q8 = ($, Q, J) => {
  for (let K of $) if (K[0] === Q && K[1] === J) return ($.delete(K), K);
  return null;
};
var O6 = ($, Q, J) => {
  return f0($, (K) => K[0] === Q && K[1] === J);
};
var V8 = ($, Q) => {
  if (!M0($).delete(Q)) throw Error("Missing the expected event listener.");
};
var W8 = ($, Q, J) => {
  let K = Z0($, Q),
    Z = f0(K, (Y) => Y[0] === J);
  if (K.size === 0) $.delete(Q);
  return Z;
};
var Q1 = ($, Q, J, K) => {
  if (P0(Q)) $.disconnect(Q.inputs[K], J, 0);
  else $.disconnect(Q, J, K);
};
var a = ($) => {
  return Z0(t0, $);
};
var u0 = ($) => {
  return Z0(h1, $);
};
var g0 = ($) => {
  return y1.has($);
};
var K1 = ($) => {
  return !S0.has($);
};
var G8 = ($, Q) => {
  return new Promise((J) => {
    if (Q !== null) J(!0);
    else {
      let K = $.createScriptProcessor(256, 1, 1),
        Z = $.createGain(),
        Y = $.createBuffer(1, 2, 44100),
        q = Y.getChannelData(0);
      ((q[0] = 1), (q[1] = 1));
      let X = $.createBufferSource();
      ((X.buffer = Y),
        (X.loop = !0),
        X.connect(K).connect($.destination),
        X.connect(Z),
        X.disconnect(Z),
        (K.onaudioprocess = (H) => {
          let z = H.inputBuffer.getChannelData(0);
          if (Array.prototype.some.call(z, (V) => V === 1)) J(!0);
          else J(!1);
          (X.stop(),
            (K.onaudioprocess = null),
            X.disconnect(K),
            K.disconnect($.destination));
        }),
        X.start());
    }
  });
};
var p1 = ($, Q) => {
  let J = new Map();
  for (let K of $)
    for (let Z of K) {
      let Y = J.get(Z);
      J.set(Z, Y === void 0 ? 1 : Y + 1);
    }
  J.forEach((K, Z) => Q(Z, K));
};
var r0 = ($) => {
  return "context" in $;
};
var L6 = ($) => {
  let Q = new Map();
  (($.connect = ((J) => {
    return (K, Z = 0, Y = 0) => {
      let q = r0(K) ? J(K, Z, Y) : J(K, Z),
        X = Q.get(K);
      if (X === void 0) Q.set(K, [{ input: Y, output: Z }]);
      else if (X.every((H) => H.input !== Y || H.output !== Z))
        X.push({ input: Y, output: Z });
      return q;
    };
  })($.connect.bind($))),
    ($.disconnect = ((J) => {
      return (K, Z, Y) => {
        if ((J.apply($), K === void 0)) Q.clear();
        else if (typeof K === "number")
          for (let [q, X] of Q) {
            let H = X.filter((z) => z.output !== K);
            if (H.length === 0) Q.delete(q);
            else Q.set(q, H);
          }
        else if (Q.has(K))
          if (Z === void 0) Q.delete(K);
          else {
            let q = Q.get(K);
            if (q !== void 0) {
              let X = q.filter(
                (H) => H.output !== Z && (H.input !== Y || Y === void 0),
              );
              if (X.length === 0) Q.delete(K);
              else Q.set(K, X);
            }
          }
        for (let [q, X] of Q)
          X.forEach((H) => {
            if (r0(q)) $.connect(q, H.output, H.input);
            else $.connect(q, H.output);
          });
      };
    })($.disconnect)));
};
var _9 = ($, Q, J, K) => {
    let { activeInputs: Z, passiveInputs: Y } = l0(Q),
      { outputs: q } = H0($),
      X = M0($),
      H = (z) => {
        let V = a($),
          W = u0(Q);
        if (z) {
          let _ = W8(Y, $, J);
          if ((H8(Z, $, _, !1), !K && !g0($))) V.connect(W, J);
        } else {
          let _ = O6(Z, $, J);
          if ((z8(Y, _, !1), !K && !g0($))) V.disconnect(W, J);
        }
      };
    if (U0(q, [Q, J], (z) => z[0] === Q && z[1] === J, !0)) {
      if ((X.add(H), G0($))) H8(Z, $, [J, H], !0);
      else z8(Y, [$, J, H], !0);
      return !0;
    }
    return !1;
  },
  F9 = ($, Q, J, K) => {
    let { activeInputs: Z, passiveInputs: Y } = H0(Q),
      q = q8(Z[K], $, J);
    if (q === null) return [f1(Y, $, J, K)[2], !1];
    return [q[2], !0];
  },
  B9 = ($, Q, J) => {
    let { activeInputs: K, passiveInputs: Z } = l0(Q),
      Y = q8(K, $, J);
    if (Y === null) return [W8(Z, $, J)[1], !1];
    return [Y[2], !0];
  },
  D8 = ($, Q, J, K, Z) => {
    let [Y, q] = F9($, J, K, Z);
    if (Y !== null) {
      if ((V8($, Y), q && !Q && !g0($))) Q1(a($), a(J), K, Z);
    }
    if (G0(J)) {
      let { activeInputs: X } = H0(J);
      R1(J, X);
    }
  },
  _8 = ($, Q, J, K) => {
    let [Z, Y] = B9($, J, K);
    if (Z !== null) {
      if ((V8($, Z), Y && !Q && !g0($))) a($).disconnect(u0(J), K);
    }
  },
  k9 = ($, Q) => {
    let J = H0($),
      K = [];
    for (let Z of J.outputs) {
      if (c0(Z)) D8($, Q, ...Z);
      else _8($, Q, ...Z);
      K.push(Z[0]);
    }
    return (J.outputs.clear(), K);
  },
  w9 = ($, Q, J) => {
    let K = H0($),
      Z = [];
    for (let Y of K.outputs)
      if (Y[1] === J) {
        if (c0(Y)) D8($, Q, ...Y);
        else _8($, Q, ...Y);
        (Z.push(Y[0]), K.outputs.delete(Y));
      }
    return Z;
  },
  b9 = ($, Q, J, K, Z) => {
    let Y = H0($);
    return Array.from(Y.outputs)
      .filter(
        (q) =>
          q[0] === J &&
          (K === void 0 || q[1] === K) &&
          (Z === void 0 || q[2] === Z),
      )
      .map((q) => {
        if (c0(q)) D8($, Q, ...q);
        else _8($, Q, ...q);
        return (Y.outputs.delete(q), q[0]);
      });
  },
  x6 = ($, Q, J, K, Z, Y, q, X, H, z, V, W, _, D, G, F) => {
    return class extends z {
      constructor(w, E, h, M) {
        super(h);
        ((this._context = w), (this._nativeAudioNode = h));
        let k = V(w);
        if (
          W(k) &&
          J(G8, () => {
            return G8(k, F);
          }) !== !0
        )
          L6(h);
        if (
          (t0.set(this, h), m1.set(this, new Set()), w.state !== "closed" && E)
        )
          E0(this);
        $(this, M, h);
      }
      get channelCount() {
        return this._nativeAudioNode.channelCount;
      }
      set channelCount(w) {
        this._nativeAudioNode.channelCount = w;
      }
      get channelCountMode() {
        return this._nativeAudioNode.channelCountMode;
      }
      set channelCountMode(w) {
        this._nativeAudioNode.channelCountMode = w;
      }
      get channelInterpretation() {
        return this._nativeAudioNode.channelInterpretation;
      }
      set channelInterpretation(w) {
        this._nativeAudioNode.channelInterpretation = w;
      }
      get context() {
        return this._context;
      }
      get numberOfInputs() {
        return this._nativeAudioNode.numberOfInputs;
      }
      get numberOfOutputs() {
        return this._nativeAudioNode.numberOfOutputs;
      }
      connect(w, E = 0, h = 0) {
        if (E < 0 || E >= this._nativeAudioNode.numberOfOutputs) throw Z();
        let M = V(this._context),
          k = G(M);
        if (_(w) || D(w)) throw Y();
        if (s0(w)) {
          let b = a(w);
          try {
            let O = J1(this._nativeAudioNode, b, E, h),
              R = K1(this);
            if (k || R) this._nativeAudioNode.disconnect(...O);
            if (this.context.state !== "closed" && !R && K1(w)) E0(w);
          } catch (O) {
            if (O.code === 12) throw Y();
            throw O;
          }
          if (Q(this, w, E, h, k)) {
            let O = H([this], w);
            p1(O, K(k));
          }
          return w;
        }
        let I = u0(w);
        if (I.name === "playbackRate" && I.maxValue === 1024) throw q();
        try {
          if ((this._nativeAudioNode.connect(I, E), k || K1(this)))
            this._nativeAudioNode.disconnect(I, E);
        } catch (b) {
          if (b.code === 12) throw Y();
          throw b;
        }
        if (_9(this, w, E, k)) {
          let b = H([this], w);
          p1(b, K(k));
        }
      }
      disconnect(w, E, h) {
        let M,
          k = V(this._context),
          I = G(k);
        if (w === void 0) M = k9(this, I);
        else if (typeof w === "number") {
          if (w < 0 || w >= this.numberOfOutputs) throw Z();
          M = w9(this, I, w);
        } else {
          if (E !== void 0 && (E < 0 || E >= this.numberOfOutputs)) throw Z();
          if (s0(w) && h !== void 0 && (h < 0 || h >= w.numberOfInputs))
            throw Z();
          if (((M = b9(this, I, w, E, h)), M.length === 0)) throw Y();
        }
        for (let P of M) {
          let b = H([this], P);
          p1(b, X);
        }
      }
    };
  };
var C6 = $8(X8(), 1),
  A6 = ($, Q, J, K, Z, Y, q, X, H, z, V, W, _) => {
    return (D, G, F, B = null, w = null) => {
      let E = F.value,
        h = new C6.AutomationEventList(E),
        M = G ? K(h) : null,
        k = {
          get defaultValue() {
            return E;
          },
          get maxValue() {
            return B === null ? F.maxValue : B;
          },
          get minValue() {
            return w === null ? F.minValue : w;
          },
          get value() {
            return F.value;
          },
          set value(I) {
            ((F.value = I), k.setValueAtTime(I, D.context.currentTime));
          },
          cancelAndHoldAtTime(I) {
            if (typeof F.cancelAndHoldAtTime === "function") {
              if (M === null) h.flush(D.context.currentTime);
              (h.add(Z(I)), F.cancelAndHoldAtTime(I));
            } else {
              let P = Array.from(h).pop();
              if (M === null) h.flush(D.context.currentTime);
              h.add(Z(I));
              let b = Array.from(h).pop();
              if ((F.cancelScheduledValues(I), P !== b && b !== void 0)) {
                if (b.type === "exponentialRampToValue")
                  F.exponentialRampToValueAtTime(b.value, b.endTime);
                else if (b.type === "linearRampToValue")
                  F.linearRampToValueAtTime(b.value, b.endTime);
                else if (b.type === "setValue")
                  F.setValueAtTime(b.value, b.startTime);
                else if (b.type === "setValueCurve")
                  F.setValueCurveAtTime(b.values, b.startTime, b.duration);
              }
            }
            return k;
          },
          cancelScheduledValues(I) {
            if (M === null) h.flush(D.context.currentTime);
            return (h.add(Y(I)), F.cancelScheduledValues(I), k);
          },
          exponentialRampToValueAtTime(I, P) {
            if (I === 0) throw RangeError();
            if (!Number.isFinite(P) || P < 0) throw RangeError();
            let b = D.context.currentTime;
            if (M === null) h.flush(b);
            if (Array.from(h).length === 0)
              (h.add(z(E, b)), F.setValueAtTime(E, b));
            return (h.add(q(I, P)), F.exponentialRampToValueAtTime(I, P), k);
          },
          linearRampToValueAtTime(I, P) {
            let b = D.context.currentTime;
            if (M === null) h.flush(b);
            if (Array.from(h).length === 0)
              (h.add(z(E, b)), F.setValueAtTime(E, b));
            return (h.add(X(I, P)), F.linearRampToValueAtTime(I, P), k);
          },
          setTargetAtTime(I, P, b) {
            if (M === null) h.flush(D.context.currentTime);
            return (h.add(H(I, P, b)), F.setTargetAtTime(I, P, b), k);
          },
          setValueAtTime(I, P) {
            if (M === null) h.flush(D.context.currentTime);
            return (h.add(z(I, P)), F.setValueAtTime(I, P), k);
          },
          setValueCurveAtTime(I, P, b) {
            let x = I instanceof Float32Array ? I : new Float32Array(I);
            if (W !== null && W.name === "webkitAudioContext") {
              let O = P + b,
                R = D.context.sampleRate,
                S = Math.ceil(P * R),
                N = Math.floor(O * R),
                L = N - S,
                U = new Float32Array(L);
              for (let T = 0; T < L; T += 1) {
                let A = ((x.length - 1) / b) * ((S + T) / R - P),
                  C = Math.floor(A),
                  y = Math.ceil(A);
                U[T] =
                  C === y ? x[C] : (1 - (A - C)) * x[C] + (1 - (y - A)) * x[y];
              }
              if (M === null) h.flush(D.context.currentTime);
              (h.add(V(U, P, b)), F.setValueCurveAtTime(U, P, b));
              let j = N / R;
              if (j < O) _(k, U[U.length - 1], j);
              _(k, x[x.length - 1], O);
            } else {
              if (M === null) h.flush(D.context.currentTime);
              (h.add(V(x, P, b)), F.setValueCurveAtTime(x, P, b));
            }
            return k;
          },
        };
      return (J.set(k, F), Q.set(k, D), $(k, M), k);
    };
  };
var g6 = ($) => {
  return {
    replay(Q) {
      for (let J of $)
        if (J.type === "exponentialRampToValue") {
          let { endTime: K, value: Z } = J;
          Q.exponentialRampToValueAtTime(Z, K);
        } else if (J.type === "linearRampToValue") {
          let { endTime: K, value: Z } = J;
          Q.linearRampToValueAtTime(Z, K);
        } else if (J.type === "setTarget") {
          let { startTime: K, target: Z, timeConstant: Y } = J;
          Q.setTargetAtTime(Z, K, Y);
        } else if (J.type === "setValue") {
          let { startTime: K, value: Z } = J;
          Q.setValueAtTime(Z, K);
        } else if (J.type === "setValueCurve") {
          let { duration: K, startTime: Z, values: Y } = J;
          Q.setValueCurveAtTime(Y, Z, K);
        } else throw Error("Can't apply an unknown automation.");
    },
  };
};
class O1 {
  constructor($) {
    this._map = new Map($);
  }
  get size() {
    return this._map.size;
  }
  entries() {
    return this._map.entries();
  }
  forEach($, Q = null) {
    return this._map.forEach((J, K) => $.call(Q, J, K, this));
  }
  get($) {
    return this._map.get($);
  }
  has($) {
    return this._map.has($);
  }
  keys() {
    return this._map.keys();
  }
  values() {
    return this._map.values();
  }
}
var I9 = {
    channelCount: 2,
    channelCountMode: "explicit",
    channelInterpretation: "speakers",
    numberOfInputs: 1,
    numberOfOutputs: 1,
    parameterData: {},
    processorOptions: {},
  },
  N6 = ($, Q, J, K, Z, Y, q, X, H, z, V, W, _, D) => {
    return class extends Q {
      constructor(F, B, w) {
        var E;
        let h = X(F),
          M = H(h),
          k = V({ ...I9, ...w });
        _(k);
        let I = S1.get(h),
          P = I === null || I === void 0 ? void 0 : I.get(B),
          b =
            M || h.state !== "closed"
              ? h
              : (E = q(h)) !== null && E !== void 0
                ? E
                : h,
          x = Z(b, M ? null : F.baseLatency, z, B, P, k),
          O = M ? K(B, k, P) : null;
        super(F, !0, x, O);
        let R = [];
        if (
          (x.parameters.forEach((N, L) => {
            let U = J(this, M, N);
            R.push([L, U]);
          }),
          (this._nativeAudioWorkletNode = x),
          (this._onprocessorerror = null),
          (this._parameters = new O1(R)),
          M)
        )
          $(h, this);
        let { activeInputs: S } = Y(this);
        W(x, S);
      }
      get onprocessorerror() {
        return this._onprocessorerror;
      }
      set onprocessorerror(F) {
        let B = typeof F === "function" ? D(this, F) : null;
        this._nativeAudioWorkletNode.onprocessorerror = B;
        let w = this._nativeAudioWorkletNode.onprocessorerror;
        this._onprocessorerror = w !== null && w === B ? F : w;
      }
      get parameters() {
        if (this._parameters === null)
          return this._nativeAudioWorkletNode.parameters;
        return this._parameters;
      }
      get port() {
        return this._nativeAudioWorkletNode.port;
      }
    };
  };
function Z1($, Q, J, K, Z) {
  if (typeof $.copyFromChannel === "function") {
    if (Q[J].byteLength === 0) Q[J] = new Float32Array(128);
    $.copyFromChannel(Q[J], K, Z);
  } else {
    let Y = $.getChannelData(K);
    if (Q[J].byteLength === 0) Q[J] = Y.slice(Z, Z + 128);
    else {
      let q = new Float32Array(
        Y.buffer,
        Z * Float32Array.BYTES_PER_ELEMENT,
        128,
      );
      Q[J].set(q);
    }
  }
}
var d1 = ($, Q, J, K, Z) => {
  if (typeof $.copyToChannel === "function") {
    if (Q[J].byteLength !== 0) $.copyToChannel(Q[J], K, Z);
  } else if (Q[J].byteLength !== 0) $.getChannelData(K).set(Q[J], Z);
};
var X1 = ($, Q) => {
  let J = [];
  for (let K = 0; K < $; K += 1) {
    let Z = [],
      Y = typeof Q === "number" ? Q : Q[K];
    for (let q = 0; q < Y; q += 1) Z.push(new Float32Array(128));
    J.push(Z);
  }
  return J;
};
var m6 = ($, Q) => {
  let J = Z0(M1, $),
    K = a(Q);
  return Z0(J, K);
};
var P9 = async ($, Q, J, K, Z, Y, q) => {
    let X = Q === null ? Math.ceil($.context.length / 128) * 128 : Q.length,
      H = K.channelCount * K.numberOfInputs,
      z = Z.reduce((B, w) => B + w, 0),
      V = z === 0 ? null : J.createBuffer(z, X, J.sampleRate);
    if (Y === void 0) throw Error("Missing the processor constructor.");
    let W = H0($),
      _ = await m6(J, $),
      D = X1(K.numberOfInputs, K.channelCount),
      G = X1(K.numberOfOutputs, Z),
      F = Array.from($.parameters.keys()).reduce(
        (B, w) => ({ ...B, [w]: new Float32Array(128) }),
        {},
      );
    for (let B = 0; B < X; B += 128) {
      if (K.numberOfInputs > 0 && Q !== null)
        for (let w = 0; w < K.numberOfInputs; w += 1)
          for (let E = 0; E < K.channelCount; E += 1) Z1(Q, D[w], E, E, B);
      if (Y.parameterDescriptors !== void 0 && Q !== null)
        Y.parameterDescriptors.forEach(({ name: w }, E) => {
          Z1(Q, F, w, H + E, B);
        });
      for (let w = 0; w < K.numberOfInputs; w += 1)
        for (let E = 0; E < Z[w]; E += 1)
          if (G[w][E].byteLength === 0) G[w][E] = new Float32Array(128);
      try {
        let w = D.map((h, M) => {
            if (W.activeInputs[M].size === 0) return [];
            return h;
          }),
          E = q(B / J.sampleRate, J.sampleRate, () => _.process(w, G, F));
        if (V !== null)
          for (let h = 0, M = 0; h < K.numberOfOutputs; h += 1) {
            for (let k = 0; k < Z[h]; k += 1) d1(V, G[h], k, M + k, B);
            M += Z[h];
          }
        if (!E) break;
      } catch (w) {
        $.dispatchEvent(
          new ErrorEvent("processorerror", {
            colno: w.colno,
            filename: w.filename,
            lineno: w.lineno,
            message: w.message,
          }),
        );
        break;
      }
    }
    return V;
  },
  f6 = ($, Q, J, K, Z, Y, q, X, H, z, V, W, _, D, G, F) => {
    return (B, w, E) => {
      let h = new WeakMap(),
        M = null,
        k = async (I, P) => {
          let b = V(I),
            x = null,
            O = d(b, P),
            R = Array.isArray(w.outputChannelCount)
              ? w.outputChannelCount
              : Array.from(w.outputChannelCount);
          if (W === null) {
            let S = R.reduce((j, T) => j + T, 0),
              N = Z(P, {
                channelCount: Math.max(1, S),
                channelCountMode: "explicit",
                channelInterpretation: "discrete",
                numberOfOutputs: Math.max(1, S),
              }),
              L = [];
            for (let j = 0; j < I.numberOfOutputs; j += 1)
              L.push(
                K(P, {
                  channelCount: 1,
                  channelCountMode: "explicit",
                  channelInterpretation: "speakers",
                  numberOfInputs: R[j],
                }),
              );
            let U = q(P, {
              channelCount: w.channelCount,
              channelCountMode: w.channelCountMode,
              channelInterpretation: w.channelInterpretation,
              gain: 1,
            });
            ((U.connect = Q.bind(null, L)),
              (U.disconnect = H.bind(null, L)),
              (x = [N, L, U]));
          } else if (!O) b = new W(P, B);
          if ((h.set(P, x === null ? b : x[2]), x !== null)) {
            if (M === null) {
              if (E === void 0)
                throw Error("Missing the processor constructor.");
              if (_ === null)
                throw Error(
                  "Missing the native OfflineAudioContext constructor.",
                );
              let T = I.channelCount * I.numberOfInputs,
                A =
                  E.parameterDescriptors === void 0
                    ? 0
                    : E.parameterDescriptors.length,
                C = T + A;
              M = P9(
                I,
                C === 0
                  ? null
                  : await (async () => {
                      let f = new _(
                          C,
                          Math.ceil(I.context.length / 128) * 128,
                          P.sampleRate,
                        ),
                        p = [],
                        z0 = [];
                      for (let i = 0; i < w.numberOfInputs; i += 1)
                        (p.push(
                          q(f, {
                            channelCount: w.channelCount,
                            channelCountMode: w.channelCountMode,
                            channelInterpretation: w.channelInterpretation,
                            gain: 1,
                          }),
                        ),
                          z0.push(
                            Z(f, {
                              channelCount: w.channelCount,
                              channelCountMode: "explicit",
                              channelInterpretation: "discrete",
                              numberOfOutputs: w.channelCount,
                            }),
                          ));
                      let q0 = await Promise.all(
                          Array.from(I.parameters.values()).map(async (i) => {
                            let Q0 = Y(f, {
                              channelCount: 1,
                              channelCountMode: "explicit",
                              channelInterpretation: "discrete",
                              offset: i.value,
                            });
                            return (await D(f, i, Q0.offset), Q0);
                          }),
                        ),
                        v = K(f, {
                          channelCount: 1,
                          channelCountMode: "explicit",
                          channelInterpretation: "speakers",
                          numberOfInputs: Math.max(1, T + A),
                        });
                      for (let i = 0; i < w.numberOfInputs; i += 1) {
                        p[i].connect(z0[i]);
                        for (let Q0 = 0; Q0 < w.channelCount; Q0 += 1)
                          z0[i].connect(v, Q0, i * w.channelCount + Q0);
                      }
                      for (let [i, Q0] of q0.entries())
                        (Q0.connect(v, 0, T + i), Q0.start(0));
                      return (
                        v.connect(f.destination),
                        await Promise.all(p.map((i) => G(I, f, i))),
                        F(f)
                      );
                    })(),
                P,
                w,
                R,
                E,
                z,
              );
            }
            let S = await M,
              N = J(P, {
                buffer: null,
                channelCount: 2,
                channelCountMode: "max",
                channelInterpretation: "speakers",
                loop: !1,
                loopEnd: 0,
                loopStart: 0,
                playbackRate: 1,
              }),
              [L, U, j] = x;
            if (S !== null) ((N.buffer = S), N.start(0));
            N.connect(L);
            for (let T = 0, A = 0; T < I.numberOfOutputs; T += 1) {
              let C = U[T];
              for (let y = 0; y < R[T]; y += 1) L.connect(C, A + y, y);
              A += R[T];
            }
            return j;
          }
          if (!O)
            for (let [S, N] of I.parameters.entries())
              await D(P, N, b.parameters.get(S));
          else
            for (let [S, N] of I.parameters.entries())
              await $(P, N, b.parameters.get(S));
          return (await G(I, P, b), b);
        };
      return {
        render(I, P) {
          X(P, I);
          let b = h.get(P);
          if (b !== void 0) return Promise.resolve(b);
          return k(I, P);
        },
      };
    };
  };
var l6 = ($, Q, J, K, Z, Y, q, X, H, z, V, W, _, D, G, F, B, w, E, h) => {
  return class extends G {
    constructor(k, I) {
      super(k, I);
      ((this._nativeContext = k),
        (this._audioWorklet =
          $ === void 0
            ? void 0
            : {
                addModule: (P, b) => {
                  return $(this, P, b);
                },
              }));
    }
    get audioWorklet() {
      return this._audioWorklet;
    }
    createAnalyser() {
      return new Q(this);
    }
    createBiquadFilter() {
      return new Z(this);
    }
    createBuffer(k, I, P) {
      return new J({ length: I, numberOfChannels: k, sampleRate: P });
    }
    createBufferSource() {
      return new K(this);
    }
    createChannelMerger(k = 6) {
      return new Y(this, { numberOfInputs: k });
    }
    createChannelSplitter(k = 6) {
      return new q(this, { numberOfOutputs: k });
    }
    createConstantSource() {
      return new X(this);
    }
    createConvolver() {
      return new H(this);
    }
    createDelay(k = 1) {
      return new V(this, { maxDelayTime: k });
    }
    createDynamicsCompressor() {
      return new W(this);
    }
    createGain() {
      return new _(this);
    }
    createIIRFilter(k, I) {
      return new D(this, { feedback: I, feedforward: k });
    }
    createOscillator() {
      return new F(this);
    }
    createPanner() {
      return new B(this);
    }
    createPeriodicWave(k, I, P = { disableNormalization: !1 }) {
      return new w(this, { ...P, imag: I, real: k });
    }
    createStereoPanner() {
      return new E(this);
    }
    createWaveShaper() {
      return new h(this);
    }
    decodeAudioData(k, I, P) {
      return z(this._nativeContext, k).then(
        (b) => {
          if (typeof I === "function") I(b);
          return b;
        },
        (b) => {
          if (typeof P === "function") P(b);
          throw b;
        },
      );
    }
  };
};
var T9 = {
    Q: 1,
    channelCount: 2,
    channelCountMode: "max",
    channelInterpretation: "speakers",
    detune: 0,
    frequency: 350,
    gain: 0,
    type: "lowpass",
  },
  v6 = ($, Q, J, K, Z, Y, q, X) => {
    return class extends $ {
      constructor(z, V) {
        let W = Y(z),
          _ = { ...T9, ...V },
          D = Z(W, _),
          G = q(W),
          F = G ? J() : null;
        super(z, !1, D, F);
        ((this._Q = Q(this, G, D.Q, J0, X0)),
          (this._detune = Q(
            this,
            G,
            D.detune,
            1200 * Math.log2(J0),
            -1200 * Math.log2(J0),
          )),
          (this._frequency = Q(this, G, D.frequency, z.sampleRate / 2, 0)),
          (this._gain = Q(this, G, D.gain, 40 * Math.log10(J0), X0)),
          (this._nativeBiquadFilterNode = D),
          X(this, 1));
      }
      get detune() {
        return this._detune;
      }
      get frequency() {
        return this._frequency;
      }
      get gain() {
        return this._gain;
      }
      get Q() {
        return this._Q;
      }
      get type() {
        return this._nativeBiquadFilterNode.type;
      }
      set type(z) {
        this._nativeBiquadFilterNode.type = z;
      }
      getFrequencyResponse(z, V, W) {
        try {
          this._nativeBiquadFilterNode.getFrequencyResponse(z, V, W);
        } catch (_) {
          if (_.code === 11) throw K();
          throw _;
        }
        if (z.length !== V.length || V.length !== W.length) throw K();
      }
    };
  };
var c6 = ($, Q, J, K, Z) => {
  return () => {
    let Y = new WeakMap(),
      q = async (X, H) => {
        let z = J(X),
          V = d(z, H);
        if (!V) {
          let W = {
            Q: z.Q.value,
            channelCount: z.channelCount,
            channelCountMode: z.channelCountMode,
            channelInterpretation: z.channelInterpretation,
            detune: z.detune.value,
            frequency: z.frequency.value,
            gain: z.gain.value,
            type: z.type,
          };
          z = Q(H, W);
        }
        if ((Y.set(H, z), !V))
          (await K(H, X.Q, z.Q),
            await K(H, X.detune, z.detune),
            await K(H, X.frequency, z.frequency),
            await K(H, X.gain, z.gain));
        else
          (await $(H, X.Q, z.Q),
            await $(H, X.detune, z.detune),
            await $(H, X.frequency, z.frequency),
            await $(H, X.gain, z.gain));
        return (await Z(X, H, z), z);
      };
    return {
      render(X, H) {
        let z = Y.get(H);
        if (z !== void 0) return Promise.resolve(z);
        return q(X, H);
      },
    };
  };
};
var p6 = ($, Q) => {
  return (J, K) => {
    let Z = Q.get(J);
    if (Z !== void 0) return Z;
    let Y = $.get(J);
    if (Y !== void 0) return Y;
    try {
      let q = K();
      if (q instanceof Promise)
        return (
          $.set(J, q),
          q
            .catch(() => !1)
            .then((X) => {
              return ($.delete(J), Q.set(J, X), X);
            })
        );
      return (Q.set(J, q), q);
    } catch {
      return (Q.set(J, !1), !1);
    }
  };
};
var j9 = {
    channelCount: 1,
    channelCountMode: "explicit",
    channelInterpretation: "speakers",
    numberOfInputs: 6,
  },
  d6 = ($, Q, J, K, Z) => {
    return class extends $ {
      constructor(q, X) {
        let H = K(q),
          z = { ...j9, ...X },
          V = J(H, z),
          W = Z(H) ? Q() : null;
        super(q, !1, V, W);
      }
    };
  };
var s6 = ($, Q, J) => {
  return () => {
    let K = new WeakMap(),
      Z = async (Y, q) => {
        let X = Q(Y);
        if (!d(X, q)) {
          let z = {
            channelCount: X.channelCount,
            channelCountMode: X.channelCountMode,
            channelInterpretation: X.channelInterpretation,
            numberOfInputs: X.numberOfInputs,
          };
          X = $(q, z);
        }
        return (K.set(q, X), await J(Y, q, X), X);
      };
    return {
      render(Y, q) {
        let X = K.get(q);
        if (X !== void 0) return Promise.resolve(X);
        return Z(Y, q);
      },
    };
  };
};
var E9 = {
    channelCount: 6,
    channelCountMode: "explicit",
    channelInterpretation: "discrete",
    numberOfOutputs: 6,
  },
  u6 = ($, Q, J, K, Z, Y) => {
    return class extends $ {
      constructor(X, H) {
        let z = K(X),
          V = Y({ ...E9, ...H }),
          W = J(z, V),
          _ = Z(z) ? Q() : null;
        super(X, !1, W, _);
      }
    };
  };
var r6 = ($, Q, J) => {
  return () => {
    let K = new WeakMap(),
      Z = async (Y, q) => {
        let X = Q(Y);
        if (!d(X, q)) {
          let z = {
            channelCount: X.channelCount,
            channelCountMode: X.channelCountMode,
            channelInterpretation: X.channelInterpretation,
            numberOfOutputs: X.numberOfOutputs,
          };
          X = $(q, z);
        }
        return (K.set(q, X), await J(Y, q, X), X);
      };
    return {
      render(Y, q) {
        let X = K.get(q);
        if (X !== void 0) return Promise.resolve(X);
        return Z(Y, q);
      },
    };
  };
};
var i6 = ($) => {
  return (Q, J, K) => {
    return $(J, Q, K);
  };
};
var a6 = ($) => {
  return (Q, J, K = 0, Z = 0) => {
    let Y = Q[K];
    if (Y === void 0) throw $();
    if (r0(J)) return Y.connect(J, 0, Z);
    return Y.connect(J, 0);
  };
};
var n6 = ($) => {
  return (Q, J) => {
    let K = $(Q, {
        buffer: null,
        channelCount: 2,
        channelCountMode: "max",
        channelInterpretation: "speakers",
        loop: !1,
        loopEnd: 0,
        loopStart: 0,
        playbackRate: 1,
      }),
      Z = Q.createBuffer(1, 2, 44100);
    return (
      (K.buffer = Z),
      (K.loop = !0),
      K.connect(J),
      K.start(),
      () => {
        (K.stop(), K.disconnect(J));
      }
    );
  };
};
var U9 = {
    channelCount: 2,
    channelCountMode: "max",
    channelInterpretation: "speakers",
    offset: 1,
  },
  t6 = ($, Q, J, K, Z, Y, q) => {
    return class extends $ {
      constructor(H, z) {
        let V = Z(H),
          W = { ...U9, ...z },
          _ = K(V, W),
          D = Y(V),
          G = D ? J() : null;
        super(H, !1, _, G);
        ((this._constantSourceNodeRenderer = G),
          (this._nativeConstantSourceNode = _),
          (this._offset = Q(this, D, _.offset, J0, X0)),
          (this._onended = null));
      }
      get offset() {
        return this._offset;
      }
      get onended() {
        return this._onended;
      }
      set onended(H) {
        let z = typeof H === "function" ? q(this, H) : null;
        this._nativeConstantSourceNode.onended = z;
        let V = this._nativeConstantSourceNode.onended;
        this._onended = V !== null && V === z ? H : V;
      }
      start(H = 0) {
        if (
          (this._nativeConstantSourceNode.start(H),
          this._constantSourceNodeRenderer !== null)
        )
          this._constantSourceNodeRenderer.start = H;
        if (this.context.state !== "closed") {
          E0(this);
          let z = () => {
            if (
              (this._nativeConstantSourceNode.removeEventListener("ended", z),
              G0(this))
            )
              R0(this);
          };
          this._nativeConstantSourceNode.addEventListener("ended", z);
        }
      }
      stop(H = 0) {
        if (
          (this._nativeConstantSourceNode.stop(H),
          this._constantSourceNodeRenderer !== null)
        )
          this._constantSourceNodeRenderer.stop = H;
      }
    };
  };
var o6 = ($, Q, J, K, Z) => {
  return () => {
    let Y = new WeakMap(),
      q = null,
      X = null,
      H = async (z, V) => {
        let W = J(z),
          _ = d(W, V);
        if (!_) {
          let D = {
            channelCount: W.channelCount,
            channelCountMode: W.channelCountMode,
            channelInterpretation: W.channelInterpretation,
            offset: W.offset.value,
          };
          if (((W = Q(V, D)), q !== null)) W.start(q);
          if (X !== null) W.stop(X);
        }
        if ((Y.set(V, W), !_)) await K(V, z.offset, W.offset);
        else await $(V, z.offset, W.offset);
        return (await Z(z, V, W), W);
      };
    return {
      set start(z) {
        q = z;
      },
      set stop(z) {
        X = z;
      },
      render(z, V) {
        let W = Y.get(V);
        if (W !== void 0) return Promise.resolve(W);
        return H(z, V);
      },
    };
  };
};
var e6 = ($) => {
  return (Q) => {
    return (($[0] = Q), $[0]);
  };
};
var h9 = {
    buffer: null,
    channelCount: 2,
    channelCountMode: "clamped-max",
    channelInterpretation: "speakers",
    disableNormalization: !1,
  },
  $$ = ($, Q, J, K, Z, Y) => {
    return class extends $ {
      constructor(X, H) {
        let z = K(X),
          V = { ...h9, ...H },
          W = J(z, V),
          D = Z(z) ? Q() : null;
        super(X, !1, W, D);
        if (
          ((this._isBufferNullified = !1),
          (this._nativeConvolverNode = W),
          V.buffer !== null)
        )
          Y(this, V.buffer.duration);
      }
      get buffer() {
        if (this._isBufferNullified) return null;
        return this._nativeConvolverNode.buffer;
      }
      set buffer(X) {
        if (
          ((this._nativeConvolverNode.buffer = X),
          X === null && this._nativeConvolverNode.buffer !== null)
        ) {
          let H = this._nativeConvolverNode.context;
          ((this._nativeConvolverNode.buffer = H.createBuffer(
            1,
            1,
            H.sampleRate,
          )),
            (this._isBufferNullified = !0),
            Y(this, 0));
        } else
          ((this._isBufferNullified = !1),
            Y(
              this,
              this._nativeConvolverNode.buffer === null
                ? 0
                : this._nativeConvolverNode.buffer.duration,
            ));
      }
      get normalize() {
        return this._nativeConvolverNode.normalize;
      }
      set normalize(X) {
        this._nativeConvolverNode.normalize = X;
      }
    };
  };
var J$ = ($, Q, J) => {
  return () => {
    let K = new WeakMap(),
      Z = async (Y, q) => {
        let X = Q(Y);
        if (!d(X, q)) {
          let z = {
            buffer: X.buffer,
            channelCount: X.channelCount,
            channelCountMode: X.channelCountMode,
            channelInterpretation: X.channelInterpretation,
            disableNormalization: !X.normalize,
          };
          X = $(q, z);
        }
        if ((K.set(q, X), P0(X))) await J(Y, q, X.inputs[0]);
        else await J(Y, q, X);
        return X;
      };
    return {
      render(Y, q) {
        let X = K.get(q);
        if (X !== void 0) return Promise.resolve(X);
        return Z(Y, q);
      },
    };
  };
};
var Q$ = ($, Q) => {
  return (J, K, Z) => {
    if (Q === null)
      throw Error("Missing the native OfflineAudioContext constructor.");
    try {
      return new Q(J, K, Z);
    } catch (Y) {
      if (Y.name === "SyntaxError") throw $();
      throw Y;
    }
  };
};
var K$ = () => new DOMException("", "DataCloneError");
var F8 = ($) => {
  let { port1: Q, port2: J } = new MessageChannel();
  return new Promise((K) => {
    let Z = () => {
      ((J.onmessage = null), Q.close(), J.close(), K());
    };
    J.onmessage = () => Z();
    try {
      Q.postMessage($, [$]);
    } catch {
    } finally {
      Z();
    }
  });
};
var Z$ = ($, Q, J, K, Z, Y, q, X, H, z, V) => {
  return (W, _) => {
    let D = q(W) ? W : Y(W);
    if (Z.has(_)) {
      let G = J();
      return Promise.reject(G);
    }
    try {
      Z.add(_);
    } catch {}
    if (Q(H, () => H(D)))
      return D.decodeAudioData(_).then((G) => {
        if ((F8(_).catch(() => {}), !Q(X, () => X(G)))) V(G);
        return ($.add(G), G);
      });
    return new Promise((G, F) => {
      let B = async () => {
          try {
            await F8(_);
          } catch {}
        },
        w = (E) => {
          (F(E), B());
        };
      try {
        D.decodeAudioData(
          _,
          (E) => {
            if (typeof E.copyFromChannel !== "function") (z(E), $1(E));
            ($.add(E), B().then(() => G(E)));
          },
          (E) => {
            if (E === null) w(K());
            else w(E);
          },
        );
      } catch (E) {
        w(E);
      }
    });
  };
};
var X$ = ($, Q, J, K, Z, Y, q, X) => {
  return (H, z) => {
    let V = Q.get(H);
    if (V === void 0) throw Error("Missing the expected cycle count.");
    let W = Y(H.context),
      _ = X(W);
    if (V === z) {
      if ((Q.delete(H), !_ && q(H))) {
        let D = K(H),
          { outputs: G } = J(H);
        for (let F of G)
          if (c0(F)) {
            let B = K(F[0]);
            $(D, B, F[1], F[2]);
          } else {
            let B = Z(F[0]);
            D.connect(B, F[1]);
          }
      }
    } else Q.set(H, V - z);
  };
};
var y9 = {
    channelCount: 2,
    channelCountMode: "max",
    channelInterpretation: "speakers",
    delayTime: 0,
    maxDelayTime: 1,
  },
  Y$ = ($, Q, J, K, Z, Y, q) => {
    return class extends $ {
      constructor(H, z) {
        let V = Z(H),
          W = { ...y9, ...z },
          _ = K(V, W),
          D = Y(V),
          G = D ? J(W.maxDelayTime) : null;
        super(H, !1, _, G);
        ((this._delayTime = Q(this, D, _.delayTime)), q(this, W.maxDelayTime));
      }
      get delayTime() {
        return this._delayTime;
      }
    };
  };
var H$ = ($, Q, J, K, Z) => {
  return (Y) => {
    let q = new WeakMap(),
      X = async (H, z) => {
        let V = J(H),
          W = d(V, z);
        if (!W) {
          let _ = {
            channelCount: V.channelCount,
            channelCountMode: V.channelCountMode,
            channelInterpretation: V.channelInterpretation,
            delayTime: V.delayTime.value,
            maxDelayTime: Y,
          };
          V = Q(z, _);
        }
        if ((q.set(z, V), !W)) await K(z, H.delayTime, V.delayTime);
        else await $(z, H.delayTime, V.delayTime);
        return (await Z(H, z, V), V);
      };
    return {
      render(H, z) {
        let V = q.get(z);
        if (V !== void 0) return Promise.resolve(V);
        return X(H, z);
      },
    };
  };
};
var z$ = ($) => {
  return (Q, J, K, Z) => {
    return $(Q[Z], (Y) => Y[0] === J && Y[1] === K);
  };
};
var q$ = ($) => {
  return (Q, J) => {
    $(Q).delete(J);
  };
};
var V$ = ($) => {
  return "delayTime" in $;
};
var W$ = ($, Q, J) => {
  return function K(Z, Y) {
    let q = s0(Y) ? Y : J($, Y);
    if (V$(q)) return [];
    if (Z[0] === q) return [Z];
    if (Z.includes(q)) return [];
    let { outputs: X } = Q(q);
    return Array.from(X)
      .map((H) => K([...Z, q], H[0]))
      .reduce((H, z) => H.concat(z), []);
  };
};
var s1 = ($, Q, J) => {
    let K = Q[J];
    if (K === void 0) throw $();
    return K;
  },
  G$ = ($) => {
    return (Q, J = void 0, K = void 0, Z = 0) => {
      if (J === void 0) return Q.forEach((Y) => Y.disconnect());
      if (typeof J === "number") return s1($, Q, J).disconnect();
      if (r0(J)) {
        if (K === void 0) return Q.forEach((Y) => Y.disconnect(J));
        if (Z === void 0) return s1($, Q, K).disconnect(J, 0);
        return s1($, Q, K).disconnect(J, 0, Z);
      }
      if (K === void 0) return Q.forEach((Y) => Y.disconnect(J));
      return s1($, Q, K).disconnect(J, 0);
    };
  };
var S9 = {
    attack: 0.003,
    channelCount: 2,
    channelCountMode: "clamped-max",
    channelInterpretation: "speakers",
    knee: 30,
    ratio: 12,
    release: 0.25,
    threshold: -24,
  },
  D$ = ($, Q, J, K, Z, Y, q, X) => {
    return class extends $ {
      constructor(z, V) {
        let W = Y(z),
          _ = { ...S9, ...V },
          D = K(W, _),
          G = q(W),
          F = G ? J() : null;
        super(z, !1, D, F);
        ((this._attack = Q(this, G, D.attack)),
          (this._knee = Q(this, G, D.knee)),
          (this._nativeDynamicsCompressorNode = D),
          (this._ratio = Q(this, G, D.ratio)),
          (this._release = Q(this, G, D.release)),
          (this._threshold = Q(this, G, D.threshold)),
          X(this, 0.006));
      }
      get attack() {
        return this._attack;
      }
      get channelCount() {
        return this._nativeDynamicsCompressorNode.channelCount;
      }
      set channelCount(z) {
        let V = this._nativeDynamicsCompressorNode.channelCount;
        if (((this._nativeDynamicsCompressorNode.channelCount = z), z > 2))
          throw ((this._nativeDynamicsCompressorNode.channelCount = V), Z());
      }
      get channelCountMode() {
        return this._nativeDynamicsCompressorNode.channelCountMode;
      }
      set channelCountMode(z) {
        let V = this._nativeDynamicsCompressorNode.channelCountMode;
        if (
          ((this._nativeDynamicsCompressorNode.channelCountMode = z),
          z === "max")
        )
          throw (
            (this._nativeDynamicsCompressorNode.channelCountMode = V),
            Z()
          );
      }
      get knee() {
        return this._knee;
      }
      get ratio() {
        return this._ratio;
      }
      get reduction() {
        if (
          typeof this._nativeDynamicsCompressorNode.reduction.value === "number"
        )
          return this._nativeDynamicsCompressorNode.reduction.value;
        return this._nativeDynamicsCompressorNode.reduction;
      }
      get release() {
        return this._release;
      }
      get threshold() {
        return this._threshold;
      }
    };
  };
var _$ = ($, Q, J, K, Z) => {
  return () => {
    let Y = new WeakMap(),
      q = async (X, H) => {
        let z = J(X),
          V = d(z, H);
        if (!V) {
          let W = {
            attack: z.attack.value,
            channelCount: z.channelCount,
            channelCountMode: z.channelCountMode,
            channelInterpretation: z.channelInterpretation,
            knee: z.knee.value,
            ratio: z.ratio.value,
            release: z.release.value,
            threshold: z.threshold.value,
          };
          z = Q(H, W);
        }
        if ((Y.set(H, z), !V))
          (await K(H, X.attack, z.attack),
            await K(H, X.knee, z.knee),
            await K(H, X.ratio, z.ratio),
            await K(H, X.release, z.release),
            await K(H, X.threshold, z.threshold));
        else
          (await $(H, X.attack, z.attack),
            await $(H, X.knee, z.knee),
            await $(H, X.ratio, z.ratio),
            await $(H, X.release, z.release),
            await $(H, X.threshold, z.threshold));
        return (await Z(X, H, z), z);
      };
    return {
      render(X, H) {
        let z = Y.get(H);
        if (z !== void 0) return Promise.resolve(z);
        return q(X, H);
      },
    };
  };
};
var F$ = () => new DOMException("", "EncodingError");
var B$ = ($) => {
  return (Q) =>
    new Promise((J, K) => {
      if ($ === null) {
        K(SyntaxError());
        return;
      }
      let Z = $.document.head;
      if (Z === null) K(SyntaxError());
      else {
        let Y = $.document.createElement("script"),
          q = new Blob([Q], { type: "application/javascript" }),
          X = URL.createObjectURL(q),
          H = $.onerror,
          z = () => {
            (($.onerror = H), URL.revokeObjectURL(X));
          };
        (($.onerror = (V, W, _, D, G) => {
          if (W === X || (W === $.location.href && _ === 1 && D === 1))
            return (z(), K(G), !1);
          if (H !== null) return H(V, W, _, D, G);
        }),
          (Y.onerror = () => {
            (z(), K(SyntaxError()));
          }),
          (Y.onload = () => {
            (z(), J());
          }),
          (Y.src = X),
          (Y.type = "module"),
          Z.appendChild(Y));
      }
    });
};
var k$ = ($) => {
  return class {
    constructor(J) {
      ((this._nativeEventTarget = J), (this._listeners = new WeakMap()));
    }
    addEventListener(J, K, Z) {
      if (K !== null) {
        let Y = this._listeners.get(K);
        if (Y === void 0) {
          if (((Y = $(this, K)), typeof K === "function"))
            this._listeners.set(K, Y);
        }
        this._nativeEventTarget.addEventListener(J, Y, Z);
      }
    }
    dispatchEvent(J) {
      return this._nativeEventTarget.dispatchEvent(J);
    }
    removeEventListener(J, K, Z) {
      let Y = K === null ? void 0 : this._listeners.get(K);
      this._nativeEventTarget.removeEventListener(
        J,
        Y === void 0 ? null : Y,
        Z,
      );
    }
  };
};
var w$ = ($) => {
  return (Q, J, K) => {
    Object.defineProperties($, {
      currentFrame: {
        configurable: !0,
        get() {
          return Math.round(Q * J);
        },
      },
      currentTime: {
        configurable: !0,
        get() {
          return Q;
        },
      },
    });
    try {
      return K();
    } finally {
      if ($ !== null) (delete $.currentFrame, delete $.currentTime);
    }
  };
};
var b$ = ($) => {
  return async (Q) => {
    try {
      let J = await fetch(Q);
      if (J.ok) return [await J.text(), J.url];
    } catch {}
    throw $();
  };
};
var M9 = {
    channelCount: 2,
    channelCountMode: "max",
    channelInterpretation: "speakers",
    gain: 1,
  },
  I$ = ($, Q, J, K, Z, Y) => {
    return class extends $ {
      constructor(X, H) {
        let z = Z(X),
          V = { ...M9, ...H },
          W = K(z, V),
          _ = Y(z),
          D = _ ? J() : null;
        super(X, !1, W, D);
        this._gain = Q(this, _, W.gain, J0, X0);
      }
      get gain() {
        return this._gain;
      }
    };
  };
var P$ = ($, Q, J, K, Z) => {
  return () => {
    let Y = new WeakMap(),
      q = async (X, H) => {
        let z = J(X),
          V = d(z, H);
        if (!V) {
          let W = {
            channelCount: z.channelCount,
            channelCountMode: z.channelCountMode,
            channelInterpretation: z.channelInterpretation,
            gain: z.gain.value,
          };
          z = Q(H, W);
        }
        if ((Y.set(H, z), !V)) await K(H, X.gain, z.gain);
        else await $(H, X.gain, z.gain);
        return (await Z(X, H, z), z);
      };
    return {
      render(X, H) {
        let z = Y.get(H);
        if (z !== void 0) return Promise.resolve(z);
        return q(X, H);
      },
    };
  };
};
var T$ = ($, Q) => {
  return (J) => Q($, J);
};
var j$ = ($) => {
  return (Q) => {
    let J = $(Q);
    if (J.renderer === null)
      throw Error(
        "Missing the renderer of the given AudioNode in the audio graph.",
      );
    return J.renderer;
  };
};
var E$ = ($) => {
  return (Q) => {
    var J;
    return (J = $.get(Q)) !== null && J !== void 0 ? J : 0;
  };
};
var U$ = ($) => {
  return (Q) => {
    let J = $(Q);
    if (J.renderer === null)
      throw Error(
        "Missing the renderer of the given AudioParam in the audio graph.",
      );
    return J.renderer;
  };
};
var h$ = ($) => {
  return (Q) => {
    return $.get(Q);
  };
};
var o = () => new DOMException("", "InvalidStateError");
var y$ = ($) => {
  return (Q) => {
    let J = $.get(Q);
    if (J === void 0) throw o();
    return J;
  };
};
var S$ = ($, Q) => {
  return (J) => {
    let K = $.get(J);
    if (K !== void 0) return K;
    if (Q === null)
      throw Error("Missing the native OfflineAudioContext constructor.");
    return ((K = new Q(1, 1, 44100)), $.set(J, K), K);
  };
};
var M$ = ($) => {
  return (Q) => {
    let J = $.get(Q);
    if (J === void 0)
      throw Error("The context has no set of AudioWorkletNodes.");
    return J;
  };
};
var Y1 = () => new DOMException("", "InvalidAccessError");
var R$ = ($) => {
  $.getFrequencyResponse = ((Q) => {
    return (J, K, Z) => {
      if (J.length !== K.length || K.length !== Z.length) throw Y1();
      return Q.call($, J, K, Z);
    };
  })($.getFrequencyResponse);
};
var R9 = {
    channelCount: 2,
    channelCountMode: "max",
    channelInterpretation: "speakers",
  },
  O$ = ($, Q, J, K, Z, Y) => {
    return class extends $ {
      constructor(X, H) {
        let z = K(X),
          V = Z(z),
          W = { ...R9, ...H },
          _ = Q(z, V ? null : X.baseLatency, W),
          D = V ? J(W.feedback, W.feedforward) : null;
        super(X, !1, _, D);
        (R$(_), (this._nativeIIRFilterNode = _), Y(this, 1));
      }
      getFrequencyResponse(X, H, z) {
        return this._nativeIIRFilterNode.getFrequencyResponse(X, H, z);
      }
    };
  };
var u1 = ($, Q, J, K, Z, Y, q, X, H, z, V) => {
  let W = z.length,
    _ = X;
  for (let D = 0; D < W; D += 1) {
    let G = J[0] * z[D];
    for (let F = 1; F < Z; F += 1) {
      let B = (_ - F) & (H - 1);
      ((G += J[F] * Y[B]), (G -= $[F] * q[B]));
    }
    for (let F = Z; F < K; F += 1) G += J[F] * Y[(_ - F) & (H - 1)];
    for (let F = Z; F < Q; F += 1) G -= $[F] * q[(_ - F) & (H - 1)];
    ((Y[_] = z[D]), (q[_] = G), (_ = (_ + 1) & (H - 1)), (V[D] = G));
  }
  return _;
};
var O9 = ($, Q, J, K) => {
    let Z = J instanceof Float64Array ? J : new Float64Array(J),
      Y = K instanceof Float64Array ? K : new Float64Array(K),
      q = Z.length,
      X = Y.length,
      H = Math.min(q, X);
    if (Z[0] !== 1) {
      for (let G = 0; G < q; G += 1) Y[G] /= Z[0];
      for (let G = 1; G < X; G += 1) Z[G] /= Z[0];
    }
    let z = 32,
      V = new Float32Array(z),
      W = new Float32Array(z),
      _ = Q.createBuffer($.numberOfChannels, $.length, $.sampleRate),
      D = $.numberOfChannels;
    for (let G = 0; G < D; G += 1) {
      let F = $.getChannelData(G),
        B = _.getChannelData(G);
      (V.fill(0), W.fill(0), u1(Z, q, Y, X, H, V, W, 0, z, F, B));
    }
    return _;
  },
  L$ = ($, Q, J, K, Z) => {
    return (Y, q) => {
      let X = new WeakMap(),
        H = null,
        z = async (V, W) => {
          let _ = null,
            D = Q(V),
            G = d(D, W);
          if (W.createIIRFilter === void 0)
            _ = $(W, {
              buffer: null,
              channelCount: 2,
              channelCountMode: "max",
              channelInterpretation: "speakers",
              loop: !1,
              loopEnd: 0,
              loopStart: 0,
              playbackRate: 1,
            });
          else if (!G) D = W.createIIRFilter(q, Y);
          if ((X.set(W, _ === null ? D : _), _ !== null)) {
            if (H === null) {
              if (J === null)
                throw Error(
                  "Missing the native OfflineAudioContext constructor.",
                );
              let B = new J(
                V.context.destination.channelCount,
                V.context.length,
                W.sampleRate,
              );
              H = (async () => {
                await K(V, B, B.destination);
                let w = await Z(B);
                return O9(w, W, Y, q);
              })();
            }
            let F = await H;
            return ((_.buffer = F), _.start(0), _);
          }
          return (await K(V, W, D), D);
        };
      return {
        render(V, W) {
          let _ = X.get(W);
          if (_ !== void 0) return Promise.resolve(_);
          return z(V, W);
        },
      };
    };
  };
var x$ = ($, Q, J, K, Z, Y) => {
  return (q) => {
    return (X, H) => {
      let z = $.get(X);
      if (z === void 0) {
        if (!q && Y(X)) {
          let V = K(X),
            { outputs: W } = J(X);
          for (let _ of W)
            if (c0(_)) {
              let D = K(_[0]);
              Q(V, D, _[1], _[2]);
            } else {
              let D = Z(_[0]);
              V.disconnect(D, _[1]);
            }
        }
        $.set(X, H);
      } else $.set(X, z + H);
    };
  };
};
var C$ = ($, Q) => {
  return (J) => {
    let K = $.get(J);
    return Q(K) || Q(J);
  };
};
var A$ = ($, Q) => {
  return (J) => $.has(J) || Q(J);
};
var g$ = ($, Q) => {
  return (J) => $.has(J) || Q(J);
};
var N$ = ($, Q) => {
  return (J) => {
    let K = $.get(J);
    return Q(K) || Q(J);
  };
};
var m$ = ($) => {
  return (Q) => {
    return $ !== null && Q instanceof $;
  };
};
var f$ = ($) => {
  return (Q) => {
    return (
      $ !== null &&
      typeof $.AudioNode === "function" &&
      Q instanceof $.AudioNode
    );
  };
};
var l$ = ($) => {
  return (Q) => {
    return (
      $ !== null &&
      typeof $.AudioParam === "function" &&
      Q instanceof $.AudioParam
    );
  };
};
var v$ = ($, Q) => {
  return (J) => {
    return $(J) || Q(J);
  };
};
var c$ = ($) => {
  return (Q) => {
    return $ !== null && Q instanceof $;
  };
};
var p$ = ($) => $ !== null && $.isSecureContext;
var d$ = ($, Q, J, K) => {
  return class extends $ {
    constructor(Y, q) {
      let X = J(Y),
        H = Q(X, q);
      if (K(X)) throw TypeError();
      super(Y, !0, H, null);
      this._nativeMediaElementAudioSourceNode = H;
    }
    get mediaElement() {
      return this._nativeMediaElementAudioSourceNode.mediaElement;
    }
  };
};
var L9 = {
    channelCount: 2,
    channelCountMode: "explicit",
    channelInterpretation: "speakers",
  },
  s$ = ($, Q, J, K) => {
    return class extends $ {
      constructor(Y, q) {
        let X = J(Y);
        if (K(X)) throw TypeError();
        let H = { ...L9, ...q },
          z = Q(X, H);
        super(Y, !1, z, null);
        this._nativeMediaStreamAudioDestinationNode = z;
      }
      get stream() {
        return this._nativeMediaStreamAudioDestinationNode.stream;
      }
    };
  };
var u$ = ($, Q, J, K) => {
  return class extends $ {
    constructor(Y, q) {
      let X = J(Y),
        H = Q(X, q);
      if (K(X)) throw TypeError();
      super(Y, !0, H, null);
      this._nativeMediaStreamAudioSourceNode = H;
    }
    get mediaStream() {
      return this._nativeMediaStreamAudioSourceNode.mediaStream;
    }
  };
};
var r$ = ($, Q, J) => {
  return class extends $ {
    constructor(Z, Y) {
      let q = J(Z),
        X = Q(q, Y);
      super(Z, !0, X, null);
    }
  };
};
var i$ = ($, Q, J, K, Z) => {
  return class extends K {
    constructor(q = {}) {
      if (Z === null)
        throw Error("Missing the native AudioContext constructor.");
      let X;
      try {
        X = new Z(q);
      } catch (V) {
        if (V.code === 12 && V.message === "sampleRate is not in range")
          throw Q();
        throw V;
      }
      if (X === null) throw J();
      if (!c1(q.latencyHint))
        throw TypeError(
          `The provided value '${q.latencyHint}' is not a valid enum value of type AudioContextLatencyCategory.`,
        );
      if (q.sampleRate !== void 0 && X.sampleRate !== q.sampleRate) throw Q();
      super(X, 2);
      let { latencyHint: H } = q,
        { sampleRate: z } = X;
      if (
        ((this._baseLatency =
          typeof X.baseLatency === "number"
            ? X.baseLatency
            : H === "balanced"
              ? 512 / z
              : H === "interactive" || H === void 0
                ? 256 / z
                : H === "playback"
                  ? 1024 / z
                  : (Math.max(2, Math.min(128, Math.round((H * z) / 128))) *
                      128) /
                    z),
        (this._nativeAudioContext = X),
        Z.name === "webkitAudioContext")
      )
        ((this._nativeGainNode = X.createGain()),
          (this._nativeOscillatorNode = X.createOscillator()),
          (this._nativeGainNode.gain.value = 0.0000000000000000000000000000000000001),
          this._nativeOscillatorNode
            .connect(this._nativeGainNode)
            .connect(X.destination),
          this._nativeOscillatorNode.start());
      else ((this._nativeGainNode = null), (this._nativeOscillatorNode = null));
      if (((this._state = null), X.state === "running")) {
        this._state = "suspended";
        let V = () => {
          if (this._state === "suspended") this._state = null;
          X.removeEventListener("statechange", V);
        };
        X.addEventListener("statechange", V);
      }
    }
    get baseLatency() {
      return this._baseLatency;
    }
    get state() {
      return this._state !== null
        ? this._state
        : this._nativeAudioContext.state;
    }
    close() {
      if (this.state === "closed")
        return this._nativeAudioContext.close().then(() => {
          throw $();
        });
      if (this._state === "suspended") this._state = null;
      return this._nativeAudioContext.close().then(() => {
        if (
          this._nativeGainNode !== null &&
          this._nativeOscillatorNode !== null
        )
          (this._nativeOscillatorNode.stop(),
            this._nativeGainNode.disconnect(),
            this._nativeOscillatorNode.disconnect());
        v0(this);
      });
    }
    resume() {
      if (this._state === "suspended")
        return new Promise((q, X) => {
          let H = () => {
            if (
              (this._nativeAudioContext.removeEventListener("statechange", H),
              this._nativeAudioContext.state === "running")
            )
              q();
            else this.resume().then(q, X);
          };
          this._nativeAudioContext.addEventListener("statechange", H);
        });
      return this._nativeAudioContext.resume().catch((q) => {
        if (q === void 0 || q.code === 15) throw $();
        throw q;
      });
    }
    suspend() {
      return this._nativeAudioContext.suspend().catch((q) => {
        if (q === void 0) throw $();
        throw q;
      });
    }
  };
};
var a$ = ($, Q, J, K, Z, Y) => {
  return class extends J {
    constructor(X, H) {
      super(X);
      if (((this._nativeContext = X), o0.set(this, X), K(X)))
        Z.set(X, new Set());
      ((this._destination = new $(this, H)),
        (this._listener = Q(this, X)),
        (this._onstatechange = null));
    }
    get currentTime() {
      return this._nativeContext.currentTime;
    }
    get destination() {
      return this._destination;
    }
    get listener() {
      return this._listener;
    }
    get onstatechange() {
      return this._onstatechange;
    }
    set onstatechange(X) {
      let H = typeof X === "function" ? Y(this, X) : null;
      this._nativeContext.onstatechange = H;
      let z = this._nativeContext.onstatechange;
      this._onstatechange = z !== null && z === H ? X : z;
    }
    get sampleRate() {
      return this._nativeContext.sampleRate;
    }
    get state() {
      return this._nativeContext.state;
    }
  };
};
var h0 = ($) => {
  let Q = new Uint32Array([
    1179011410, 40, 1163280727, 544501094, 16, 131073, 44100, 176400, 1048580,
    1635017060, 4, 0,
  ]);
  try {
    let J = $.decodeAudioData(Q.buffer, () => {});
    if (J === void 0) return !1;
    return (J.catch(() => {}), !0);
  } catch {}
  return !1;
};
var x9 = { numberOfChannels: 1 },
  n$ = ($, Q, J, K, Z) => {
    return class extends K {
      constructor(q) {
        let { length: X, numberOfChannels: H, sampleRate: z } = { ...x9, ...q },
          V = J(H, X, z);
        if (!$(h0, () => h0(V)))
          V.addEventListener(
            "statechange",
            (() => {
              let W = 0,
                _ = (D) => {
                  if (this._state === "running")
                    if (W > 0)
                      (V.removeEventListener("statechange", _),
                        D.stopImmediatePropagation(),
                        this._waitForThePromiseToSettle(D));
                    else W += 1;
                };
              return _;
            })(),
          );
        super(V, H);
        ((this._length = X),
          (this._nativeOfflineAudioContext = V),
          (this._state = null));
      }
      get length() {
        if (this._nativeOfflineAudioContext.length === void 0)
          return this._length;
        return this._nativeOfflineAudioContext.length;
      }
      get state() {
        return this._state === null
          ? this._nativeOfflineAudioContext.state
          : this._state;
      }
      startRendering() {
        if (this._state === "running") return Promise.reject(Q());
        return (
          (this._state = "running"),
          Z(this.destination, this._nativeOfflineAudioContext).finally(() => {
            ((this._state = null), v0(this));
          })
        );
      }
      _waitForThePromiseToSettle(q) {
        if (this._state === null)
          this._nativeOfflineAudioContext.dispatchEvent(q);
        else setTimeout(() => this._waitForThePromiseToSettle(q));
      }
    };
  };
var t$ = ($, Q) => {
  return (J, K, Z) => {
    let Y = new Set();
    return (
      (J.connect = ((q) => {
        return (X, H = 0, z = 0) => {
          let V = Y.size === 0;
          if (Q(X)) {
            if (
              (q.call(J, X, H, z),
              $(
                Y,
                [X, H, z],
                (W) => W[0] === X && W[1] === H && W[2] === z,
                !0,
              ),
              V)
            )
              K();
            return X;
          }
          if (
            (q.call(J, X, H),
            $(Y, [X, H], (W) => W[0] === X && W[1] === H, !0),
            V)
          )
            K();
          return;
        };
      })(J.connect)),
      (J.disconnect = ((q) => {
        return (X, H, z) => {
          let V = Y.size > 0;
          if (X === void 0) (q.apply(J), Y.clear());
          else if (typeof X === "number") {
            q.call(J, X);
            for (let _ of Y) if (_[1] === X) Y.delete(_);
          } else {
            if (Q(X)) q.call(J, X, H, z);
            else q.call(J, X, H);
            for (let _ of Y)
              if (
                _[0] === X &&
                (H === void 0 || _[1] === H) &&
                (z === void 0 || _[2] === z)
              )
                Y.delete(_);
          }
          let W = Y.size === 0;
          if (V && W) Z();
        };
      })(J.disconnect)),
      J
    );
  };
};
var s = ($, Q, J) => {
  let K = Q[J];
  if (K !== void 0 && K !== $[J]) $[J] = K;
};
var c = ($, Q) => {
  (s($, Q, "channelCount"),
    s($, Q, "channelCountMode"),
    s($, Q, "channelInterpretation"));
};
var B8 = ($) => {
  return typeof $.getFloatTimeDomainData === "function";
};
var o$ = ($) => {
  $.getFloatTimeDomainData = (Q) => {
    let J = new Uint8Array(Q.length);
    $.getByteTimeDomainData(J);
    let K = Math.max(J.length, $.fftSize);
    for (let Z = 0; Z < K; Z += 1) Q[Z] = (J[Z] - 128) * 0.0078125;
    return Q;
  };
};
var e$ = ($, Q) => {
  return (J, K) => {
    let Z = J.createAnalyser();
    if ((c(Z, K), !(K.maxDecibels > K.minDecibels))) throw Q();
    if (
      (s(Z, K, "fftSize"),
      s(Z, K, "maxDecibels"),
      s(Z, K, "minDecibels"),
      s(Z, K, "smoothingTimeConstant"),
      !$(B8, () => B8(Z)))
    )
      o$(Z);
    return Z;
  };
};
var $J = ($) => {
  if ($ === null) return null;
  if ($.hasOwnProperty("AudioBuffer")) return $.AudioBuffer;
  return null;
};
var r = ($, Q, J) => {
  let K = Q[J];
  if (K !== void 0 && K !== $[J].value) $[J].value = K;
};
var JJ = ($) => {
  $.start = ((Q) => {
    let J = !1;
    return (K = 0, Z = 0, Y) => {
      if (J) throw o();
      (Q.call($, K, Z, Y), (J = !0));
    };
  })($.start);
};
var H1 = ($) => {
  $.start = ((Q) => {
    return (J = 0, K = 0, Z) => {
      if ((typeof Z === "number" && Z < 0) || K < 0 || J < 0)
        throw RangeError("The parameters can't be negative.");
      Q.call($, J, K, Z);
    };
  })($.start);
};
var z1 = ($) => {
  $.stop = ((Q) => {
    return (J = 0) => {
      if (J < 0) throw RangeError("The parameter can't be negative.");
      Q.call($, J);
    };
  })($.stop);
};
var QJ = ($, Q, J, K, Z, Y, q, X, H, z, V) => {
  return (W, _) => {
    let D = W.createBufferSource();
    if (
      (c(D, _),
      r(D, _, "playbackRate"),
      s(D, _, "buffer"),
      s(D, _, "loop"),
      s(D, _, "loopEnd"),
      s(D, _, "loopStart"),
      !Q(J, () => J(W)))
    )
      JJ(D);
    if (!Q(K, () => K(W))) H(D);
    if (!Q(Z, () => Z(W))) z(D, W);
    if (!Q(Y, () => Y(W))) H1(D);
    if (!Q(q, () => q(W))) V(D, W);
    if (!Q(X, () => X(W))) z1(D);
    return ($(W, D), D);
  };
};
var KJ = ($) => {
  if ($ === null) return null;
  if ($.hasOwnProperty("AudioContext")) return $.AudioContext;
  return $.hasOwnProperty("webkitAudioContext") ? $.webkitAudioContext : null;
};
var ZJ = ($, Q) => {
  return (J, K, Z) => {
    let Y = J.destination;
    if (Y.channelCount !== K)
      try {
        Y.channelCount = K;
      } catch {}
    if (Z && Y.channelCountMode !== "explicit") Y.channelCountMode = "explicit";
    if (Y.maxChannelCount === 0)
      Object.defineProperty(Y, "maxChannelCount", { value: K });
    let q = $(J, {
      channelCount: K,
      channelCountMode: Y.channelCountMode,
      channelInterpretation: Y.channelInterpretation,
      gain: 1,
    });
    return (
      Q(
        q,
        "channelCount",
        (X) => () => X.call(q),
        (X) => (H) => {
          X.call(q, H);
          try {
            Y.channelCount = H;
          } catch (z) {
            if (H > Y.maxChannelCount) throw z;
          }
        },
      ),
      Q(
        q,
        "channelCountMode",
        (X) => () => X.call(q),
        (X) => (H) => {
          (X.call(q, H), (Y.channelCountMode = H));
        },
      ),
      Q(
        q,
        "channelInterpretation",
        (X) => () => X.call(q),
        (X) => (H) => {
          (X.call(q, H), (Y.channelInterpretation = H));
        },
      ),
      Object.defineProperty(q, "maxChannelCount", {
        get: () => Y.maxChannelCount,
      }),
      q.connect(Y),
      q
    );
  };
};
var XJ = ($) => {
  if ($ === null) return null;
  return $.hasOwnProperty("AudioWorkletNode") ? $.AudioWorkletNode : null;
};
var YJ = ($) => {
  let { port1: Q } = new MessageChannel();
  try {
    Q.postMessage($);
  } finally {
    Q.close();
  }
};
var HJ = ($, Q, J, K, Z) => {
  return (Y, q, X, H, z, V) => {
    if (X !== null)
      try {
        let W = new X(Y, H, V),
          _ = new Map(),
          D = null;
        if (
          (Object.defineProperties(W, {
            channelCount: {
              get: () => V.channelCount,
              set: () => {
                throw $();
              },
            },
            channelCountMode: {
              get: () => "explicit",
              set: () => {
                throw $();
              },
            },
            onprocessorerror: {
              get: () => D,
              set: (G) => {
                if (typeof D === "function")
                  W.removeEventListener("processorerror", D);
                if (
                  ((D = typeof G === "function" ? G : null),
                  typeof D === "function")
                )
                  W.addEventListener("processorerror", D);
              },
            },
          }),
          (W.addEventListener = ((G) => {
            return (...F) => {
              if (F[0] === "processorerror") {
                let B =
                  typeof F[1] === "function"
                    ? F[1]
                    : typeof F[1] === "object" &&
                        F[1] !== null &&
                        typeof F[1].handleEvent === "function"
                      ? F[1].handleEvent
                      : null;
                if (B !== null) {
                  let w = _.get(F[1]);
                  if (w !== void 0) F[1] = w;
                  else
                    ((F[1] = (E) => {
                      if (E.type === "error")
                        (Object.defineProperties(E, {
                          type: { value: "processorerror" },
                        }),
                          B(E));
                      else B(new ErrorEvent(F[0], { ...E }));
                    }),
                      _.set(B, F[1]));
                }
              }
              return (G.call(W, "error", F[1], F[2]), G.call(W, ...F));
            };
          })(W.addEventListener)),
          (W.removeEventListener = ((G) => {
            return (...F) => {
              if (F[0] === "processorerror") {
                let B = _.get(F[1]);
                if (B !== void 0) (_.delete(F[1]), (F[1] = B));
              }
              return (
                G.call(W, "error", F[1], F[2]),
                G.call(W, F[0], F[1], F[2])
              );
            };
          })(W.removeEventListener)),
          V.numberOfOutputs !== 0)
        ) {
          let G = J(Y, {
            channelCount: 1,
            channelCountMode: "explicit",
            channelInterpretation: "discrete",
            gain: 0,
          });
          return (
            W.connect(G).connect(Y.destination),
            Z(
              W,
              () => G.disconnect(),
              () => G.connect(Y.destination),
            )
          );
        }
        return W;
      } catch (W) {
        if (W.code === 11) throw K();
        throw W;
      }
    if (z === void 0) throw K();
    return (YJ(V), Q(Y, q, z, V));
  };
};
var r1 = ($, Q) => {
  if ($ === null) return 512;
  return Math.max(
    512,
    Math.min(16384, Math.pow(2, Math.round(Math.log2($ * Q)))),
  );
};
var zJ = ($) => {
  return new Promise((Q, J) => {
    let { port1: K, port2: Z } = new MessageChannel();
    ((K.onmessage = ({ data: Y }) => {
      (K.close(), Z.close(), Q(Y));
    }),
      (K.onmessageerror = ({ data: Y }) => {
        (K.close(), Z.close(), J(Y));
      }),
      Z.postMessage($));
  });
};
var qJ = async ($, Q) => {
  let J = await zJ(Q);
  return new $(J);
};
var VJ = ($, Q, J, K) => {
  let Z = M1.get($);
  if (Z === void 0) ((Z = new WeakMap()), M1.set($, Z));
  let Y = qJ(J, K);
  return (Z.set(Q, Y), Y);
};
var WJ = ($, Q, J, K, Z, Y, q, X, H, z, V, W, _) => {
  return (D, G, F, B) => {
    if (B.numberOfInputs === 0 && B.numberOfOutputs === 0) throw H();
    let w = Array.isArray(B.outputChannelCount)
      ? B.outputChannelCount
      : Array.from(B.outputChannelCount);
    if (w.some((g) => g < 1)) throw H();
    if (w.length !== B.numberOfOutputs) throw Q();
    if (B.channelCountMode !== "explicit") throw H();
    let E = B.channelCount * B.numberOfInputs,
      h = w.reduce((g, l) => g + l, 0),
      M = F.parameterDescriptors === void 0 ? 0 : F.parameterDescriptors.length;
    if (E + M > 6 || h > 6) throw H();
    let k = new MessageChannel(),
      I = [],
      P = [];
    for (let g = 0; g < B.numberOfInputs; g += 1)
      (I.push(
        q(D, {
          channelCount: B.channelCount,
          channelCountMode: B.channelCountMode,
          channelInterpretation: B.channelInterpretation,
          gain: 1,
        }),
      ),
        P.push(
          Z(D, {
            channelCount: B.channelCount,
            channelCountMode: "explicit",
            channelInterpretation: "discrete",
            numberOfOutputs: B.channelCount,
          }),
        ));
    let b = [];
    if (F.parameterDescriptors !== void 0)
      for (let {
        defaultValue: g,
        maxValue: l,
        minValue: Y0,
        name: e,
      } of F.parameterDescriptors) {
        let u = Y(D, {
          channelCount: 1,
          channelCountMode: "explicit",
          channelInterpretation: "discrete",
          offset:
            B.parameterData[e] !== void 0
              ? B.parameterData[e]
              : g === void 0
                ? 0
                : g,
        });
        (Object.defineProperties(u.offset, {
          defaultValue: { get: () => (g === void 0 ? 0 : g) },
          maxValue: { get: () => (l === void 0 ? J0 : l) },
          minValue: { get: () => (Y0 === void 0 ? X0 : Y0) },
        }),
          b.push(u));
      }
    let x = K(D, {
        channelCount: 1,
        channelCountMode: "explicit",
        channelInterpretation: "speakers",
        numberOfInputs: Math.max(1, E + M),
      }),
      O = r1(G, D.sampleRate),
      R = X(D, O, E + M, Math.max(1, h)),
      S = Z(D, {
        channelCount: Math.max(1, h),
        channelCountMode: "explicit",
        channelInterpretation: "discrete",
        numberOfOutputs: Math.max(1, h),
      }),
      N = [];
    for (let g = 0; g < B.numberOfOutputs; g += 1)
      N.push(
        K(D, {
          channelCount: 1,
          channelCountMode: "explicit",
          channelInterpretation: "speakers",
          numberOfInputs: w[g],
        }),
      );
    for (let g = 0; g < B.numberOfInputs; g += 1) {
      I[g].connect(P[g]);
      for (let l = 0; l < B.channelCount; l += 1)
        P[g].connect(x, l, g * B.channelCount + l);
    }
    let L = new O1(
      F.parameterDescriptors === void 0
        ? []
        : F.parameterDescriptors.map(({ name: g }, l) => {
            let Y0 = b[l];
            return (Y0.connect(x, 0, E + l), Y0.start(0), [g, Y0.offset]);
          }),
    );
    x.connect(R);
    let U = B.channelInterpretation,
      j = null,
      T = B.numberOfOutputs === 0 ? [R] : N,
      A = {
        get bufferSize() {
          return O;
        },
        get channelCount() {
          return B.channelCount;
        },
        set channelCount(g) {
          throw J();
        },
        get channelCountMode() {
          return B.channelCountMode;
        },
        set channelCountMode(g) {
          throw J();
        },
        get channelInterpretation() {
          return U;
        },
        set channelInterpretation(g) {
          for (let l of I) l.channelInterpretation = g;
          U = g;
        },
        get context() {
          return R.context;
        },
        get inputs() {
          return I;
        },
        get numberOfInputs() {
          return B.numberOfInputs;
        },
        get numberOfOutputs() {
          return B.numberOfOutputs;
        },
        get onprocessorerror() {
          return j;
        },
        set onprocessorerror(g) {
          if (typeof j === "function")
            A.removeEventListener("processorerror", j);
          if (
            ((j = typeof g === "function" ? g : null), typeof j === "function")
          )
            A.addEventListener("processorerror", j);
        },
        get parameters() {
          return L;
        },
        get port() {
          return k.port2;
        },
        addEventListener(...g) {
          return R.addEventListener(g[0], g[1], g[2]);
        },
        connect: $.bind(null, T),
        disconnect: z.bind(null, T),
        dispatchEvent(...g) {
          return R.dispatchEvent(g[0]);
        },
        removeEventListener(...g) {
          return R.removeEventListener(g[0], g[1], g[2]);
        },
      },
      C = new Map();
    ((k.port1.addEventListener = ((g) => {
      return (...l) => {
        if (l[0] === "message") {
          let Y0 =
            typeof l[1] === "function"
              ? l[1]
              : typeof l[1] === "object" &&
                  l[1] !== null &&
                  typeof l[1].handleEvent === "function"
                ? l[1].handleEvent
                : null;
          if (Y0 !== null) {
            let e = C.get(l[1]);
            if (e !== void 0) l[1] = e;
            else
              ((l[1] = (u) => {
                V(D.currentTime, D.sampleRate, () => Y0(u));
              }),
                C.set(Y0, l[1]));
          }
        }
        return g.call(k.port1, l[0], l[1], l[2]);
      };
    })(k.port1.addEventListener)),
      (k.port1.removeEventListener = ((g) => {
        return (...l) => {
          if (l[0] === "message") {
            let Y0 = C.get(l[1]);
            if (Y0 !== void 0) (C.delete(l[1]), (l[1] = Y0));
          }
          return g.call(k.port1, l[0], l[1], l[2]);
        };
      })(k.port1.removeEventListener)));
    let y = null;
    (Object.defineProperty(k.port1, "onmessage", {
      get: () => y,
      set: (g) => {
        if (typeof y === "function") k.port1.removeEventListener("message", y);
        if (((y = typeof g === "function" ? g : null), typeof y === "function"))
          (k.port1.addEventListener("message", y), k.port1.start());
      },
    }),
      (F.prototype.port = k.port1));
    let f = null;
    VJ(D, A, F, B).then((g) => (f = g));
    let z0 = X1(B.numberOfInputs, B.channelCount),
      q0 = X1(B.numberOfOutputs, w),
      v =
        F.parameterDescriptors === void 0
          ? []
          : F.parameterDescriptors.reduce(
              (g, { name: l }) => ({ ...g, [l]: new Float32Array(128) }),
              {},
            ),
      i = !0,
      Q0 = () => {
        if (B.numberOfOutputs > 0) R.disconnect(S);
        for (let g = 0, l = 0; g < B.numberOfOutputs; g += 1) {
          let Y0 = N[g];
          for (let e = 0; e < w[g]; e += 1) S.disconnect(Y0, l + e, e);
          l += w[g];
        }
      },
      m = new Map();
    R.onaudioprocess = ({ inputBuffer: g, outputBuffer: l }) => {
      if (f !== null) {
        let Y0 = W(A);
        for (let e = 0; e < O; e += 128) {
          for (let u = 0; u < B.numberOfInputs; u += 1)
            for (let $0 = 0; $0 < B.channelCount; $0 += 1)
              Z1(g, z0[u], $0, $0, e);
          if (F.parameterDescriptors !== void 0)
            F.parameterDescriptors.forEach(({ name: u }, $0) => {
              Z1(g, v, u, E + $0, e);
            });
          for (let u = 0; u < B.numberOfInputs; u += 1)
            for (let $0 = 0; $0 < w[u]; $0 += 1)
              if (q0[u][$0].byteLength === 0) q0[u][$0] = new Float32Array(128);
          try {
            let u = z0.map((b0, m0) => {
              if (Y0[m0].size > 0) return (m.set(m0, O / 128), b0);
              let e1 = m.get(m0);
              if (e1 === void 0) return [];
              if (b0.every((v7) => v7.every((c7) => c7 === 0)))
                if (e1 === 1) m.delete(m0);
                else m.set(m0, e1 - 1);
              return b0;
            });
            i = V(D.currentTime + e / D.sampleRate, D.sampleRate, () =>
              f.process(u, q0, v),
            );
            for (let b0 = 0, m0 = 0; b0 < B.numberOfOutputs; b0 += 1) {
              for (let F1 = 0; F1 < w[b0]; F1 += 1)
                d1(l, q0[b0], F1, m0 + F1, e);
              m0 += w[b0];
            }
          } catch (u) {
            ((i = !1),
              A.dispatchEvent(
                new ErrorEvent("processorerror", {
                  colno: u.colno,
                  filename: u.filename,
                  lineno: u.lineno,
                  message: u.message,
                }),
              ));
          }
          if (!i) {
            for (let u = 0; u < B.numberOfInputs; u += 1) {
              I[u].disconnect(P[u]);
              for (let $0 = 0; $0 < B.channelCount; $0 += 1)
                P[e].disconnect(x, $0, u * B.channelCount + $0);
            }
            if (F.parameterDescriptors !== void 0) {
              let u = F.parameterDescriptors.length;
              for (let $0 = 0; $0 < u; $0 += 1) {
                let b0 = b[$0];
                (b0.disconnect(x, 0, E + $0), b0.stop());
              }
            }
            if ((x.disconnect(R), (R.onaudioprocess = null), k0)) Q0();
            else w0();
            break;
          }
        }
      }
    };
    let k0 = !1,
      _0 = q(D, {
        channelCount: 1,
        channelCountMode: "explicit",
        channelInterpretation: "discrete",
        gain: 0,
      }),
      C0 = () => R.connect(_0).connect(D.destination),
      w0 = () => {
        (R.disconnect(_0), _0.disconnect());
      },
      n0 = () => {
        if (i) {
          if ((w0(), B.numberOfOutputs > 0)) R.connect(S);
          for (let g = 0, l = 0; g < B.numberOfOutputs; g += 1) {
            let Y0 = N[g];
            for (let e = 0; e < w[g]; e += 1) S.connect(Y0, l + e, e);
            l += w[g];
          }
        }
        k0 = !0;
      },
      x1 = () => {
        if (i) (C0(), Q0());
        k0 = !1;
      };
    return (C0(), _(A, n0, x1));
  };
};
var k8 = ($, Q) => {
  let J = $.createBiquadFilter();
  return (
    c(J, Q),
    r(J, Q, "Q"),
    r(J, Q, "detune"),
    r(J, Q, "frequency"),
    r(J, Q, "gain"),
    s(J, Q, "type"),
    J
  );
};
var GJ = ($, Q) => {
  return (J, K) => {
    let Z = J.createChannelMerger(K.numberOfInputs);
    if ($ !== null && $.name === "webkitAudioContext") Q(J, Z);
    return (c(Z, K), Z);
  };
};
var DJ = ($) => {
  let Q = $.numberOfOutputs;
  (Object.defineProperty($, "channelCount", {
    get: () => Q,
    set: (J) => {
      if (J !== Q) throw o();
    },
  }),
    Object.defineProperty($, "channelCountMode", {
      get: () => "explicit",
      set: (J) => {
        if (J !== "explicit") throw o();
      },
    }),
    Object.defineProperty($, "channelInterpretation", {
      get: () => "discrete",
      set: (J) => {
        if (J !== "discrete") throw o();
      },
    }));
};
var q1 = ($, Q) => {
  let J = $.createChannelSplitter(Q.numberOfOutputs);
  return (c(J, Q), DJ(J), J);
};
var _J = ($, Q, J, K, Z) => {
  return (Y, q) => {
    if (Y.createConstantSource === void 0) return J(Y, q);
    let X = Y.createConstantSource();
    if ((c(X, q), r(X, q, "offset"), !Q(K, () => K(Y)))) H1(X);
    if (!Q(Z, () => Z(Y))) z1(X);
    return ($(Y, X), X);
  };
};
var T0 = ($, Q) => {
  return (
    ($.connect = Q.connect.bind(Q)),
    ($.disconnect = Q.disconnect.bind(Q)),
    $
  );
};
var FJ = ($, Q, J, K) => {
  return (Z, { offset: Y, ...q }) => {
    let X = Z.createBuffer(1, 2, 44100),
      H = Q(Z, {
        buffer: null,
        channelCount: 2,
        channelCountMode: "max",
        channelInterpretation: "speakers",
        loop: !1,
        loopEnd: 0,
        loopStart: 0,
        playbackRate: 1,
      }),
      z = J(Z, { ...q, gain: Y }),
      V = X.getChannelData(0);
    ((V[0] = 1), (V[1] = 1), (H.buffer = X), (H.loop = !0));
    let W = {
        get bufferSize() {
          return;
        },
        get channelCount() {
          return z.channelCount;
        },
        set channelCount(G) {
          z.channelCount = G;
        },
        get channelCountMode() {
          return z.channelCountMode;
        },
        set channelCountMode(G) {
          z.channelCountMode = G;
        },
        get channelInterpretation() {
          return z.channelInterpretation;
        },
        set channelInterpretation(G) {
          z.channelInterpretation = G;
        },
        get context() {
          return z.context;
        },
        get inputs() {
          return [];
        },
        get numberOfInputs() {
          return H.numberOfInputs;
        },
        get numberOfOutputs() {
          return z.numberOfOutputs;
        },
        get offset() {
          return z.gain;
        },
        get onended() {
          return H.onended;
        },
        set onended(G) {
          H.onended = G;
        },
        addEventListener(...G) {
          return H.addEventListener(G[0], G[1], G[2]);
        },
        dispatchEvent(...G) {
          return H.dispatchEvent(G[0]);
        },
        removeEventListener(...G) {
          return H.removeEventListener(G[0], G[1], G[2]);
        },
        start(G = 0) {
          H.start.call(H, G);
        },
        stop(G = 0) {
          H.stop.call(H, G);
        },
      },
      _ = () => H.connect(z),
      D = () => H.disconnect(z);
    return ($(Z, H), K(T0(W, z), _, D));
  };
};
var BJ = ($, Q) => {
  return (J, K) => {
    let Z = J.createConvolver();
    if ((c(Z, K), K.disableNormalization === Z.normalize))
      Z.normalize = !K.disableNormalization;
    if ((s(Z, K, "buffer"), K.channelCount > 2)) throw $();
    if (
      (Q(
        Z,
        "channelCount",
        (Y) => () => Y.call(Z),
        (Y) => (q) => {
          if (q > 2) throw $();
          return Y.call(Z, q);
        },
      ),
      K.channelCountMode === "max")
    )
      throw $();
    return (
      Q(
        Z,
        "channelCountMode",
        (Y) => () => Y.call(Z),
        (Y) => (q) => {
          if (q === "max") throw $();
          return Y.call(Z, q);
        },
      ),
      Z
    );
  };
};
var w8 = ($, Q) => {
  let J = $.createDelay(Q.maxDelayTime);
  return (c(J, Q), r(J, Q, "delayTime"), J);
};
var kJ = ($) => {
  return (Q, J) => {
    let K = Q.createDynamicsCompressor();
    if ((c(K, J), J.channelCount > 2)) throw $();
    if (J.channelCountMode === "max") throw $();
    return (
      r(K, J, "attack"),
      r(K, J, "knee"),
      r(K, J, "ratio"),
      r(K, J, "release"),
      r(K, J, "threshold"),
      K
    );
  };
};
var D0 = ($, Q) => {
  let J = $.createGain();
  return (c(J, Q), r(J, Q, "gain"), J);
};
var wJ = ($) => {
  return (Q, J, K) => {
    if (Q.createIIRFilter === void 0) return $(Q, J, K);
    let Z = Q.createIIRFilter(K.feedforward, K.feedback);
    return (c(Z, K), Z);
  };
};
function C9($, Q) {
  let J = Q[0] * Q[0] + Q[1] * Q[1];
  return [($[0] * Q[0] + $[1] * Q[1]) / J, ($[1] * Q[0] - $[0] * Q[1]) / J];
}
function A9($, Q) {
  return [$[0] * Q[0] - $[1] * Q[1], $[0] * Q[1] + $[1] * Q[0]];
}
function bJ($, Q) {
  let J = [0, 0];
  for (let K = $.length - 1; K >= 0; K -= 1) ((J = A9(J, Q)), (J[0] += $[K]));
  return J;
}
var IJ = ($, Q, J, K) => {
  return (
    Z,
    Y,
    {
      channelCount: q,
      channelCountMode: X,
      channelInterpretation: H,
      feedback: z,
      feedforward: V,
    },
  ) => {
    let W = r1(Y, Z.sampleRate),
      _ = z instanceof Float64Array ? z : new Float64Array(z),
      D = V instanceof Float64Array ? V : new Float64Array(V),
      G = _.length,
      F = D.length,
      B = Math.min(G, F);
    if (G === 0 || G > 20) throw K();
    if (_[0] === 0) throw Q();
    if (F === 0 || F > 20) throw K();
    if (D[0] === 0) throw Q();
    if (_[0] !== 1) {
      for (let b = 0; b < F; b += 1) D[b] /= _[0];
      for (let b = 1; b < G; b += 1) _[b] /= _[0];
    }
    let w = J(Z, W, q, q);
    ((w.channelCount = q),
      (w.channelCountMode = X),
      (w.channelInterpretation = H));
    let E = 32,
      h = [],
      M = [],
      k = [];
    for (let b = 0; b < q; b += 1) {
      h.push(0);
      let x = new Float32Array(E),
        O = new Float32Array(E);
      (x.fill(0), O.fill(0), M.push(x), k.push(O));
    }
    w.onaudioprocess = (b) => {
      let { inputBuffer: x, outputBuffer: O } = b,
        R = x.numberOfChannels;
      for (let S = 0; S < R; S += 1) {
        let N = x.getChannelData(S),
          L = O.getChannelData(S);
        h[S] = u1(_, G, D, F, B, M[S], k[S], h[S], E, N, L);
      }
    };
    let I = Z.sampleRate / 2;
    return T0(
      {
        get bufferSize() {
          return W;
        },
        get channelCount() {
          return w.channelCount;
        },
        set channelCount(b) {
          w.channelCount = b;
        },
        get channelCountMode() {
          return w.channelCountMode;
        },
        set channelCountMode(b) {
          w.channelCountMode = b;
        },
        get channelInterpretation() {
          return w.channelInterpretation;
        },
        set channelInterpretation(b) {
          w.channelInterpretation = b;
        },
        get context() {
          return w.context;
        },
        get inputs() {
          return [w];
        },
        get numberOfInputs() {
          return w.numberOfInputs;
        },
        get numberOfOutputs() {
          return w.numberOfOutputs;
        },
        addEventListener(...b) {
          return w.addEventListener(b[0], b[1], b[2]);
        },
        dispatchEvent(...b) {
          return w.dispatchEvent(b[0]);
        },
        getFrequencyResponse(b, x, O) {
          if (b.length !== x.length || x.length !== O.length) throw $();
          let R = b.length;
          for (let S = 0; S < R; S += 1) {
            let N = -Math.PI * (b[S] / I),
              L = [Math.cos(N), Math.sin(N)],
              U = bJ(D, L),
              j = bJ(_, L),
              T = C9(U, j);
            ((x[S] = Math.sqrt(T[0] * T[0] + T[1] * T[1])),
              (O[S] = Math.atan2(T[1], T[0])));
          }
        },
        removeEventListener(...b) {
          return w.removeEventListener(b[0], b[1], b[2]);
        },
      },
      w,
    );
  };
};
var PJ = ($, Q) => {
  return $.createMediaElementSource(Q.mediaElement);
};
var TJ = ($, Q) => {
  let J = $.createMediaStreamDestination();
  if ((c(J, Q), J.numberOfOutputs === 1))
    Object.defineProperty(J, "numberOfOutputs", { get: () => 0 });
  return J;
};
var jJ = ($, { mediaStream: Q }) => {
  let J = Q.getAudioTracks();
  J.sort((Y, q) => (Y.id < q.id ? -1 : Y.id > q.id ? 1 : 0));
  let K = J.slice(0, 1),
    Z = $.createMediaStreamSource(new MediaStream(K));
  return (Object.defineProperty(Z, "mediaStream", { value: Q }), Z);
};
var EJ = ($, Q) => {
  return (J, { mediaStreamTrack: K }) => {
    if (typeof J.createMediaStreamTrackSource === "function")
      return J.createMediaStreamTrackSource(K);
    let Z = new MediaStream([K]),
      Y = J.createMediaStreamSource(Z);
    if (K.kind !== "audio") throw $();
    if (Q(J)) throw TypeError();
    return Y;
  };
};
var UJ = ($) => {
  if ($ === null) return null;
  if ($.hasOwnProperty("OfflineAudioContext")) return $.OfflineAudioContext;
  return $.hasOwnProperty("webkitOfflineAudioContext")
    ? $.webkitOfflineAudioContext
    : null;
};
var hJ = ($, Q, J, K, Z, Y) => {
  return (q, X) => {
    let H = q.createOscillator();
    if (
      (c(H, X),
      r(H, X, "detune"),
      r(H, X, "frequency"),
      X.periodicWave !== void 0)
    )
      H.setPeriodicWave(X.periodicWave);
    else s(H, X, "type");
    if (!Q(J, () => J(q))) H1(H);
    if (!Q(K, () => K(q))) Y(H, q);
    if (!Q(Z, () => Z(q))) z1(H);
    return ($(q, H), H);
  };
};
var yJ = ($) => {
  return (Q, J) => {
    let K = Q.createPanner();
    if (K.orientationX === void 0) return $(Q, J);
    return (
      c(K, J),
      r(K, J, "orientationX"),
      r(K, J, "orientationY"),
      r(K, J, "orientationZ"),
      r(K, J, "positionX"),
      r(K, J, "positionY"),
      r(K, J, "positionZ"),
      s(K, J, "coneInnerAngle"),
      s(K, J, "coneOuterAngle"),
      s(K, J, "coneOuterGain"),
      s(K, J, "distanceModel"),
      s(K, J, "maxDistance"),
      s(K, J, "panningModel"),
      s(K, J, "refDistance"),
      s(K, J, "rolloffFactor"),
      K
    );
  };
};
var SJ = ($, Q, J, K, Z, Y, q, X, H, z) => {
  return (
    V,
    {
      coneInnerAngle: W,
      coneOuterAngle: _,
      coneOuterGain: D,
      distanceModel: G,
      maxDistance: F,
      orientationX: B,
      orientationY: w,
      orientationZ: E,
      panningModel: h,
      positionX: M,
      positionY: k,
      positionZ: I,
      refDistance: P,
      rolloffFactor: b,
      ...x
    },
  ) => {
    let O = V.createPanner();
    if (x.channelCount > 2) throw q();
    if (x.channelCountMode === "max") throw q();
    c(O, x);
    let R = {
        channelCount: 1,
        channelCountMode: "explicit",
        channelInterpretation: "discrete",
      },
      S = J(V, { ...R, channelInterpretation: "speakers", numberOfInputs: 6 }),
      N = K(V, { ...x, gain: 1 }),
      L = K(V, { ...R, gain: 1 }),
      U = K(V, { ...R, gain: 0 }),
      j = K(V, { ...R, gain: 0 }),
      T = K(V, { ...R, gain: 0 }),
      A = K(V, { ...R, gain: 0 }),
      C = K(V, { ...R, gain: 0 }),
      y = Z(V, 256, 6, 1),
      f = Y(V, { ...R, curve: new Float32Array([1, 1]), oversample: "none" }),
      p = [B, w, E],
      z0 = [M, k, I],
      q0 = new Float32Array(1);
    ((y.onaudioprocess = ({ inputBuffer: m }) => {
      let k0 = [H(m, q0, 0), H(m, q0, 1), H(m, q0, 2)];
      if (k0.some((C0, w0) => C0 !== p[w0]))
        (O.setOrientation(...k0), (p = k0));
      let _0 = [H(m, q0, 3), H(m, q0, 4), H(m, q0, 5)];
      if (_0.some((C0, w0) => C0 !== z0[w0])) (O.setPosition(..._0), (z0 = _0));
    }),
      Object.defineProperty(U.gain, "defaultValue", { get: () => 0 }),
      Object.defineProperty(j.gain, "defaultValue", { get: () => 0 }),
      Object.defineProperty(T.gain, "defaultValue", { get: () => 0 }),
      Object.defineProperty(A.gain, "defaultValue", { get: () => 0 }),
      Object.defineProperty(C.gain, "defaultValue", { get: () => 0 }));
    let v = {
      get bufferSize() {
        return;
      },
      get channelCount() {
        return O.channelCount;
      },
      set channelCount(m) {
        if (m > 2) throw q();
        ((N.channelCount = m), (O.channelCount = m));
      },
      get channelCountMode() {
        return O.channelCountMode;
      },
      set channelCountMode(m) {
        if (m === "max") throw q();
        ((N.channelCountMode = m), (O.channelCountMode = m));
      },
      get channelInterpretation() {
        return O.channelInterpretation;
      },
      set channelInterpretation(m) {
        ((N.channelInterpretation = m), (O.channelInterpretation = m));
      },
      get coneInnerAngle() {
        return O.coneInnerAngle;
      },
      set coneInnerAngle(m) {
        O.coneInnerAngle = m;
      },
      get coneOuterAngle() {
        return O.coneOuterAngle;
      },
      set coneOuterAngle(m) {
        O.coneOuterAngle = m;
      },
      get coneOuterGain() {
        return O.coneOuterGain;
      },
      set coneOuterGain(m) {
        if (m < 0 || m > 1) throw Q();
        O.coneOuterGain = m;
      },
      get context() {
        return O.context;
      },
      get distanceModel() {
        return O.distanceModel;
      },
      set distanceModel(m) {
        O.distanceModel = m;
      },
      get inputs() {
        return [N];
      },
      get maxDistance() {
        return O.maxDistance;
      },
      set maxDistance(m) {
        if (m < 0) throw RangeError();
        O.maxDistance = m;
      },
      get numberOfInputs() {
        return O.numberOfInputs;
      },
      get numberOfOutputs() {
        return O.numberOfOutputs;
      },
      get orientationX() {
        return L.gain;
      },
      get orientationY() {
        return U.gain;
      },
      get orientationZ() {
        return j.gain;
      },
      get panningModel() {
        return O.panningModel;
      },
      set panningModel(m) {
        O.panningModel = m;
      },
      get positionX() {
        return T.gain;
      },
      get positionY() {
        return A.gain;
      },
      get positionZ() {
        return C.gain;
      },
      get refDistance() {
        return O.refDistance;
      },
      set refDistance(m) {
        if (m < 0) throw RangeError();
        O.refDistance = m;
      },
      get rolloffFactor() {
        return O.rolloffFactor;
      },
      set rolloffFactor(m) {
        if (m < 0) throw RangeError();
        O.rolloffFactor = m;
      },
      addEventListener(...m) {
        return N.addEventListener(m[0], m[1], m[2]);
      },
      dispatchEvent(...m) {
        return N.dispatchEvent(m[0]);
      },
      removeEventListener(...m) {
        return N.removeEventListener(m[0], m[1], m[2]);
      },
    };
    if (W !== v.coneInnerAngle) v.coneInnerAngle = W;
    if (_ !== v.coneOuterAngle) v.coneOuterAngle = _;
    if (D !== v.coneOuterGain) v.coneOuterGain = D;
    if (G !== v.distanceModel) v.distanceModel = G;
    if (F !== v.maxDistance) v.maxDistance = F;
    if (B !== v.orientationX.value) v.orientationX.value = B;
    if (w !== v.orientationY.value) v.orientationY.value = w;
    if (E !== v.orientationZ.value) v.orientationZ.value = E;
    if (h !== v.panningModel) v.panningModel = h;
    if (M !== v.positionX.value) v.positionX.value = M;
    if (k !== v.positionY.value) v.positionY.value = k;
    if (I !== v.positionZ.value) v.positionZ.value = I;
    if (P !== v.refDistance) v.refDistance = P;
    if (b !== v.rolloffFactor) v.rolloffFactor = b;
    if (p[0] !== 1 || p[1] !== 0 || p[2] !== 0) O.setOrientation(...p);
    if (z0[0] !== 0 || z0[1] !== 0 || z0[2] !== 0) O.setPosition(...z0);
    let i = () => {
        (N.connect(O),
          $(N, f, 0, 0),
          f.connect(L).connect(S, 0, 0),
          f.connect(U).connect(S, 0, 1),
          f.connect(j).connect(S, 0, 2),
          f.connect(T).connect(S, 0, 3),
          f.connect(A).connect(S, 0, 4),
          f.connect(C).connect(S, 0, 5),
          S.connect(y).connect(V.destination));
      },
      Q0 = () => {
        (N.disconnect(O),
          X(N, f, 0, 0),
          f.disconnect(L),
          L.disconnect(S),
          f.disconnect(U),
          U.disconnect(S),
          f.disconnect(j),
          j.disconnect(S),
          f.disconnect(T),
          T.disconnect(S),
          f.disconnect(A),
          A.disconnect(S),
          f.disconnect(C),
          C.disconnect(S),
          S.disconnect(y),
          y.disconnect(V.destination));
      };
    return z(T0(v, O), i, Q0);
  };
};
var MJ = ($) => {
  return (Q, { disableNormalization: J, imag: K, real: Z }) => {
    let Y = K instanceof Float32Array ? K : new Float32Array(K),
      q = Z instanceof Float32Array ? Z : new Float32Array(Z),
      X = Q.createPeriodicWave(q, Y, { disableNormalization: J });
    if (Array.from(K).length < 2) throw $();
    return X;
  };
};
var V1 = ($, Q, J, K) => {
  return $.createScriptProcessor(Q, J, K);
};
var RJ = ($, Q) => {
  return (J, K) => {
    let Z = K.channelCountMode;
    if (Z === "clamped-max") throw Q();
    if (J.createStereoPanner === void 0) return $(J, K);
    let Y = J.createStereoPanner();
    return (
      c(Y, K),
      r(Y, K, "pan"),
      Object.defineProperty(Y, "channelCountMode", {
        get: () => Z,
        set: (q) => {
          if (q !== Z) throw Q();
        },
      }),
      Y
    );
  };
};
var OJ = ($, Q, J, K, Z, Y) => {
  let X = new Float32Array([1, 1]),
    H = Math.PI / 2,
    z = {
      channelCount: 1,
      channelCountMode: "explicit",
      channelInterpretation: "discrete",
    },
    V = { ...z, oversample: "none" },
    W = (G, F, B, w) => {
      let E = new Float32Array(16385),
        h = new Float32Array(16385);
      for (let x = 0; x < 16385; x += 1) {
        let O = (x / 16384) * H;
        ((E[x] = Math.cos(O)), (h[x] = Math.sin(O)));
      }
      let M = J(G, { ...z, gain: 0 }),
        k = K(G, { ...V, curve: E }),
        I = K(G, { ...V, curve: X }),
        P = J(G, { ...z, gain: 0 }),
        b = K(G, { ...V, curve: h });
      return {
        connectGraph() {
          (F.connect(M),
            F.connect(I.inputs === void 0 ? I : I.inputs[0]),
            F.connect(P),
            I.connect(B),
            B.connect(k.inputs === void 0 ? k : k.inputs[0]),
            B.connect(b.inputs === void 0 ? b : b.inputs[0]),
            k.connect(M.gain),
            b.connect(P.gain),
            M.connect(w, 0, 0),
            P.connect(w, 0, 1));
        },
        disconnectGraph() {
          (F.disconnect(M),
            F.disconnect(I.inputs === void 0 ? I : I.inputs[0]),
            F.disconnect(P),
            I.disconnect(B),
            B.disconnect(k.inputs === void 0 ? k : k.inputs[0]),
            B.disconnect(b.inputs === void 0 ? b : b.inputs[0]),
            k.disconnect(M.gain),
            b.disconnect(P.gain),
            M.disconnect(w, 0, 0),
            P.disconnect(w, 0, 1));
        },
      };
    },
    _ = (G, F, B, w) => {
      let E = new Float32Array(16385),
        h = new Float32Array(16385),
        M = new Float32Array(16385),
        k = new Float32Array(16385),
        I = Math.floor(8192.5);
      for (let T = 0; T < 16385; T += 1)
        if (T > I) {
          let A = ((T - I) / (16384 - I)) * H;
          ((E[T] = Math.cos(A)), (h[T] = Math.sin(A)), (M[T] = 0), (k[T] = 1));
        } else {
          let A = (T / (16384 - I)) * H;
          ((E[T] = 1), (h[T] = 0), (M[T] = Math.cos(A)), (k[T] = Math.sin(A)));
        }
      let P = Q(G, {
          channelCount: 2,
          channelCountMode: "explicit",
          channelInterpretation: "discrete",
          numberOfOutputs: 2,
        }),
        b = J(G, { ...z, gain: 0 }),
        x = K(G, { ...V, curve: E }),
        O = J(G, { ...z, gain: 0 }),
        R = K(G, { ...V, curve: h }),
        S = K(G, { ...V, curve: X }),
        N = J(G, { ...z, gain: 0 }),
        L = K(G, { ...V, curve: M }),
        U = J(G, { ...z, gain: 0 }),
        j = K(G, { ...V, curve: k });
      return {
        connectGraph() {
          (F.connect(P),
            F.connect(S.inputs === void 0 ? S : S.inputs[0]),
            P.connect(b, 0),
            P.connect(O, 0),
            P.connect(N, 1),
            P.connect(U, 1),
            S.connect(B),
            B.connect(x.inputs === void 0 ? x : x.inputs[0]),
            B.connect(R.inputs === void 0 ? R : R.inputs[0]),
            B.connect(L.inputs === void 0 ? L : L.inputs[0]),
            B.connect(j.inputs === void 0 ? j : j.inputs[0]),
            x.connect(b.gain),
            R.connect(O.gain),
            L.connect(N.gain),
            j.connect(U.gain),
            b.connect(w, 0, 0),
            N.connect(w, 0, 0),
            O.connect(w, 0, 1),
            U.connect(w, 0, 1));
        },
        disconnectGraph() {
          (F.disconnect(P),
            F.disconnect(S.inputs === void 0 ? S : S.inputs[0]),
            P.disconnect(b, 0),
            P.disconnect(O, 0),
            P.disconnect(N, 1),
            P.disconnect(U, 1),
            S.disconnect(B),
            B.disconnect(x.inputs === void 0 ? x : x.inputs[0]),
            B.disconnect(R.inputs === void 0 ? R : R.inputs[0]),
            B.disconnect(L.inputs === void 0 ? L : L.inputs[0]),
            B.disconnect(j.inputs === void 0 ? j : j.inputs[0]),
            x.disconnect(b.gain),
            R.disconnect(O.gain),
            L.disconnect(N.gain),
            j.disconnect(U.gain),
            b.disconnect(w, 0, 0),
            N.disconnect(w, 0, 0),
            O.disconnect(w, 0, 1),
            U.disconnect(w, 0, 1));
        },
      };
    },
    D = (G, F, B, w, E) => {
      if (F === 1) return W(G, B, w, E);
      if (F === 2) return _(G, B, w, E);
      throw Z();
    };
  return (G, { channelCount: F, channelCountMode: B, pan: w, ...E }) => {
    if (B === "max") throw Z();
    let h = $(G, {
        ...E,
        channelCount: 1,
        channelCountMode: B,
        numberOfInputs: 2,
      }),
      M = J(G, { ...E, channelCount: F, channelCountMode: B, gain: 1 }),
      k = J(G, {
        channelCount: 1,
        channelCountMode: "explicit",
        channelInterpretation: "discrete",
        gain: w,
      }),
      { connectGraph: I, disconnectGraph: P } = D(G, F, M, k, h);
    (Object.defineProperty(k.gain, "defaultValue", { get: () => 0 }),
      Object.defineProperty(k.gain, "maxValue", { get: () => 1 }),
      Object.defineProperty(k.gain, "minValue", { get: () => -1 }));
    let b = {
        get bufferSize() {
          return;
        },
        get channelCount() {
          return M.channelCount;
        },
        set channelCount(S) {
          if (M.channelCount !== S) {
            if (x) P();
            if (
              (({ connectGraph: I, disconnectGraph: P } = D(G, S, M, k, h)), x)
            )
              I();
          }
          M.channelCount = S;
        },
        get channelCountMode() {
          return M.channelCountMode;
        },
        set channelCountMode(S) {
          if (S === "clamped-max" || S === "max") throw Z();
          M.channelCountMode = S;
        },
        get channelInterpretation() {
          return M.channelInterpretation;
        },
        set channelInterpretation(S) {
          M.channelInterpretation = S;
        },
        get context() {
          return M.context;
        },
        get inputs() {
          return [M];
        },
        get numberOfInputs() {
          return M.numberOfInputs;
        },
        get numberOfOutputs() {
          return M.numberOfOutputs;
        },
        get pan() {
          return k.gain;
        },
        addEventListener(...S) {
          return M.addEventListener(S[0], S[1], S[2]);
        },
        dispatchEvent(...S) {
          return M.dispatchEvent(S[0]);
        },
        removeEventListener(...S) {
          return M.removeEventListener(S[0], S[1], S[2]);
        },
      },
      x = !1,
      O = () => {
        (I(), (x = !0));
      },
      R = () => {
        (P(), (x = !1));
      };
    return Y(T0(b, h), O, R);
  };
};
var LJ = ($, Q, J, K, Z, Y, q) => {
  return (X, H) => {
    let z = X.createWaveShaper();
    if (
      Y !== null &&
      Y.name === "webkitAudioContext" &&
      X.createGain().gain.automationRate === void 0
    )
      return J(X, H);
    c(z, H);
    let V =
      H.curve === null || H.curve instanceof Float32Array
        ? H.curve
        : new Float32Array(H.curve);
    if (V !== null && V.length < 2) throw Q();
    (s(z, { curve: V }, "curve"), s(z, H, "oversample"));
    let W = null,
      _ = !1;
    return (
      q(
        z,
        "curve",
        (F) => () => F.call(z),
        (F) => (B) => {
          if ((F.call(z, B), _)) {
            if (K(B) && W === null) W = $(X, z);
            else if (!K(B) && W !== null) (W(), (W = null));
          }
          return B;
        },
      ),
      Z(
        z,
        () => {
          if (((_ = !0), K(z.curve))) W = $(X, z);
        },
        () => {
          if (((_ = !1), W !== null)) (W(), (W = null));
        },
      )
    );
  };
};
var xJ = ($, Q, J, K, Z) => {
  return (Y, { curve: q, oversample: X, ...H }) => {
    let z = Y.createWaveShaper(),
      V = Y.createWaveShaper();
    (c(z, H), c(V, H));
    let W = J(Y, { ...H, gain: 1 }),
      _ = J(Y, { ...H, gain: -1 }),
      D = J(Y, { ...H, gain: 1 }),
      G = J(Y, { ...H, gain: -1 }),
      F = null,
      B = !1,
      w = null,
      E = {
        get bufferSize() {
          return;
        },
        get channelCount() {
          return z.channelCount;
        },
        set channelCount(k) {
          ((W.channelCount = k),
            (_.channelCount = k),
            (z.channelCount = k),
            (D.channelCount = k),
            (V.channelCount = k),
            (G.channelCount = k));
        },
        get channelCountMode() {
          return z.channelCountMode;
        },
        set channelCountMode(k) {
          ((W.channelCountMode = k),
            (_.channelCountMode = k),
            (z.channelCountMode = k),
            (D.channelCountMode = k),
            (V.channelCountMode = k),
            (G.channelCountMode = k));
        },
        get channelInterpretation() {
          return z.channelInterpretation;
        },
        set channelInterpretation(k) {
          ((W.channelInterpretation = k),
            (_.channelInterpretation = k),
            (z.channelInterpretation = k),
            (D.channelInterpretation = k),
            (V.channelInterpretation = k),
            (G.channelInterpretation = k));
        },
        get context() {
          return z.context;
        },
        get curve() {
          return w;
        },
        set curve(k) {
          if (k !== null && k.length < 2) throw Q();
          if (k === null) ((z.curve = k), (V.curve = k));
          else {
            let I = k.length,
              P = new Float32Array(I + 2 - (I % 2)),
              b = new Float32Array(I + 2 - (I % 2));
            ((P[0] = k[0]), (b[0] = -k[I - 1]));
            let x = Math.ceil((I + 1) / 2),
              O = (I + 1) / 2 - 1;
            for (let R = 1; R < x; R += 1) {
              let S = (R / x) * O,
                N = Math.floor(S),
                L = Math.ceil(S);
              ((P[R] =
                N === L ? k[N] : (1 - (S - N)) * k[N] + (1 - (L - S)) * k[L]),
                (b[R] =
                  N === L
                    ? -k[I - 1 - N]
                    : -((1 - (S - N)) * k[I - 1 - N]) -
                      (1 - (L - S)) * k[I - 1 - L]));
            }
            ((P[x] = I % 2 === 1 ? k[x - 1] : (k[x - 2] + k[x - 1]) / 2),
              (z.curve = P),
              (V.curve = b));
          }
          if (((w = k), B)) {
            if (K(w) && F === null) F = $(Y, W);
            else if (F !== null) (F(), (F = null));
          }
        },
        get inputs() {
          return [W];
        },
        get numberOfInputs() {
          return z.numberOfInputs;
        },
        get numberOfOutputs() {
          return z.numberOfOutputs;
        },
        get oversample() {
          return z.oversample;
        },
        set oversample(k) {
          ((z.oversample = k), (V.oversample = k));
        },
        addEventListener(...k) {
          return W.addEventListener(k[0], k[1], k[2]);
        },
        dispatchEvent(...k) {
          return W.dispatchEvent(k[0]);
        },
        removeEventListener(...k) {
          return W.removeEventListener(k[0], k[1], k[2]);
        },
      };
    if (q !== null)
      E.curve = q instanceof Float32Array ? q : new Float32Array(q);
    if (X !== E.oversample) E.oversample = X;
    let h = () => {
        if (
          (W.connect(z).connect(D),
          W.connect(_).connect(V).connect(G).connect(D),
          (B = !0),
          K(w))
        )
          F = $(Y, W);
      },
      M = () => {
        if (
          (W.disconnect(z),
          z.disconnect(D),
          W.disconnect(_),
          _.disconnect(V),
          V.disconnect(G),
          G.disconnect(D),
          (B = !1),
          F !== null)
        )
          (F(), (F = null));
      };
    return Z(T0(E, D), h, M);
  };
};
var V0 = () => new DOMException("", "NotSupportedError");
var g9 = { numberOfChannels: 1 },
  CJ = ($, Q, J, K, Z) => {
    return class extends $ {
      constructor(q, X, H) {
        let z;
        if (typeof q === "number" && X !== void 0 && H !== void 0)
          z = { length: X, numberOfChannels: q, sampleRate: H };
        else if (typeof q === "object") z = q;
        else throw Error("The given parameters are not valid.");
        let { length: V, numberOfChannels: W, sampleRate: _ } = { ...g9, ...z },
          D = K(W, V, _);
        if (!Q(h0, () => h0(D)))
          D.addEventListener(
            "statechange",
            (() => {
              let G = 0,
                F = (B) => {
                  if (this._state === "running")
                    if (G > 0)
                      (D.removeEventListener("statechange", F),
                        B.stopImmediatePropagation(),
                        this._waitForThePromiseToSettle(B));
                    else G += 1;
                };
              return F;
            })(),
          );
        super(D, W);
        ((this._length = V),
          (this._nativeOfflineAudioContext = D),
          (this._state = null));
      }
      get length() {
        if (this._nativeOfflineAudioContext.length === void 0)
          return this._length;
        return this._nativeOfflineAudioContext.length;
      }
      get state() {
        return this._state === null
          ? this._nativeOfflineAudioContext.state
          : this._state;
      }
      startRendering() {
        if (this._state === "running") return Promise.reject(J());
        return (
          (this._state = "running"),
          Z(this.destination, this._nativeOfflineAudioContext).finally(() => {
            ((this._state = null), v0(this));
          })
        );
      }
      _waitForThePromiseToSettle(q) {
        if (this._state === null)
          this._nativeOfflineAudioContext.dispatchEvent(q);
        else setTimeout(() => this._waitForThePromiseToSettle(q));
      }
    };
  };
var N9 = {
    channelCount: 2,
    channelCountMode: "max",
    channelInterpretation: "speakers",
    detune: 0,
    frequency: 440,
    periodicWave: void 0,
    type: "sine",
  },
  AJ = ($, Q, J, K, Z, Y, q) => {
    return class extends $ {
      constructor(H, z) {
        let V = Z(H),
          W = { ...N9, ...z },
          _ = J(V, W),
          D = Y(V),
          G = D ? K() : null,
          F = H.sampleRate / 2;
        super(H, !1, _, G);
        if (
          ((this._detune = Q(this, D, _.detune, 153600, -153600)),
          (this._frequency = Q(this, D, _.frequency, F, -F)),
          (this._nativeOscillatorNode = _),
          (this._onended = null),
          (this._oscillatorNodeRenderer = G),
          this._oscillatorNodeRenderer !== null && W.periodicWave !== void 0)
        )
          this._oscillatorNodeRenderer.periodicWave = W.periodicWave;
      }
      get detune() {
        return this._detune;
      }
      get frequency() {
        return this._frequency;
      }
      get onended() {
        return this._onended;
      }
      set onended(H) {
        let z = typeof H === "function" ? q(this, H) : null;
        this._nativeOscillatorNode.onended = z;
        let V = this._nativeOscillatorNode.onended;
        this._onended = V !== null && V === z ? H : V;
      }
      get type() {
        return this._nativeOscillatorNode.type;
      }
      set type(H) {
        if (
          ((this._nativeOscillatorNode.type = H),
          this._oscillatorNodeRenderer !== null)
        )
          this._oscillatorNodeRenderer.periodicWave = null;
      }
      setPeriodicWave(H) {
        if (
          (this._nativeOscillatorNode.setPeriodicWave(H),
          this._oscillatorNodeRenderer !== null)
        )
          this._oscillatorNodeRenderer.periodicWave = H;
      }
      start(H = 0) {
        if (
          (this._nativeOscillatorNode.start(H),
          this._oscillatorNodeRenderer !== null)
        )
          this._oscillatorNodeRenderer.start = H;
        if (this.context.state !== "closed") {
          E0(this);
          let z = () => {
            if (
              (this._nativeOscillatorNode.removeEventListener("ended", z),
              G0(this))
            )
              R0(this);
          };
          this._nativeOscillatorNode.addEventListener("ended", z);
        }
      }
      stop(H = 0) {
        if (
          (this._nativeOscillatorNode.stop(H),
          this._oscillatorNodeRenderer !== null)
        )
          this._oscillatorNodeRenderer.stop = H;
      }
    };
  };
var gJ = ($, Q, J, K, Z) => {
  return () => {
    let Y = new WeakMap(),
      q = null,
      X = null,
      H = null,
      z = async (V, W) => {
        let _ = J(V),
          D = d(_, W);
        if (!D) {
          let G = {
            channelCount: _.channelCount,
            channelCountMode: _.channelCountMode,
            channelInterpretation: _.channelInterpretation,
            detune: _.detune.value,
            frequency: _.frequency.value,
            periodicWave: q === null ? void 0 : q,
            type: _.type,
          };
          if (((_ = Q(W, G)), X !== null)) _.start(X);
          if (H !== null) _.stop(H);
        }
        if ((Y.set(W, _), !D))
          (await K(W, V.detune, _.detune),
            await K(W, V.frequency, _.frequency));
        else
          (await $(W, V.detune, _.detune),
            await $(W, V.frequency, _.frequency));
        return (await Z(V, W, _), _);
      };
    return {
      set periodicWave(V) {
        q = V;
      },
      set start(V) {
        X = V;
      },
      set stop(V) {
        H = V;
      },
      render(V, W) {
        let _ = Y.get(W);
        if (_ !== void 0) return Promise.resolve(_);
        return z(V, W);
      },
    };
  };
};
var m9 = {
    channelCount: 2,
    channelCountMode: "clamped-max",
    channelInterpretation: "speakers",
    coneInnerAngle: 360,
    coneOuterAngle: 360,
    coneOuterGain: 0,
    distanceModel: "inverse",
    maxDistance: 1e4,
    orientationX: 1,
    orientationY: 0,
    orientationZ: 0,
    panningModel: "equalpower",
    positionX: 0,
    positionY: 0,
    positionZ: 0,
    refDistance: 1,
    rolloffFactor: 1,
  },
  NJ = ($, Q, J, K, Z, Y, q) => {
    return class extends $ {
      constructor(H, z) {
        let V = Z(H),
          W = { ...m9, ...z },
          _ = J(V, W),
          D = Y(V),
          G = D ? K() : null;
        super(H, !1, _, G);
        ((this._nativePannerNode = _),
          (this._orientationX = Q(this, D, _.orientationX, J0, X0)),
          (this._orientationY = Q(this, D, _.orientationY, J0, X0)),
          (this._orientationZ = Q(this, D, _.orientationZ, J0, X0)),
          (this._positionX = Q(this, D, _.positionX, J0, X0)),
          (this._positionY = Q(this, D, _.positionY, J0, X0)),
          (this._positionZ = Q(this, D, _.positionZ, J0, X0)),
          q(this, 1));
      }
      get coneInnerAngle() {
        return this._nativePannerNode.coneInnerAngle;
      }
      set coneInnerAngle(H) {
        this._nativePannerNode.coneInnerAngle = H;
      }
      get coneOuterAngle() {
        return this._nativePannerNode.coneOuterAngle;
      }
      set coneOuterAngle(H) {
        this._nativePannerNode.coneOuterAngle = H;
      }
      get coneOuterGain() {
        return this._nativePannerNode.coneOuterGain;
      }
      set coneOuterGain(H) {
        this._nativePannerNode.coneOuterGain = H;
      }
      get distanceModel() {
        return this._nativePannerNode.distanceModel;
      }
      set distanceModel(H) {
        this._nativePannerNode.distanceModel = H;
      }
      get maxDistance() {
        return this._nativePannerNode.maxDistance;
      }
      set maxDistance(H) {
        this._nativePannerNode.maxDistance = H;
      }
      get orientationX() {
        return this._orientationX;
      }
      get orientationY() {
        return this._orientationY;
      }
      get orientationZ() {
        return this._orientationZ;
      }
      get panningModel() {
        return this._nativePannerNode.panningModel;
      }
      set panningModel(H) {
        this._nativePannerNode.panningModel = H;
      }
      get positionX() {
        return this._positionX;
      }
      get positionY() {
        return this._positionY;
      }
      get positionZ() {
        return this._positionZ;
      }
      get refDistance() {
        return this._nativePannerNode.refDistance;
      }
      set refDistance(H) {
        this._nativePannerNode.refDistance = H;
      }
      get rolloffFactor() {
        return this._nativePannerNode.rolloffFactor;
      }
      set rolloffFactor(H) {
        this._nativePannerNode.rolloffFactor = H;
      }
    };
  };
var mJ = ($, Q, J, K, Z, Y, q, X, H, z) => {
  return () => {
    let V = new WeakMap(),
      W = null,
      _ = async (D, G) => {
        let F = null,
          B = Y(D),
          w = {
            channelCount: B.channelCount,
            channelCountMode: B.channelCountMode,
            channelInterpretation: B.channelInterpretation,
          },
          E = {
            ...w,
            coneInnerAngle: B.coneInnerAngle,
            coneOuterAngle: B.coneOuterAngle,
            coneOuterGain: B.coneOuterGain,
            distanceModel: B.distanceModel,
            maxDistance: B.maxDistance,
            panningModel: B.panningModel,
            refDistance: B.refDistance,
            rolloffFactor: B.rolloffFactor,
          },
          h = d(B, G);
        if ("bufferSize" in B) F = K(G, { ...w, gain: 1 });
        else if (!h) {
          let M = {
            ...E,
            orientationX: B.orientationX.value,
            orientationY: B.orientationY.value,
            orientationZ: B.orientationZ.value,
            positionX: B.positionX.value,
            positionY: B.positionY.value,
            positionZ: B.positionZ.value,
          };
          B = Z(G, M);
        }
        if ((V.set(G, F === null ? B : F), F !== null)) {
          if (W === null) {
            if (q === null)
              throw Error(
                "Missing the native OfflineAudioContext constructor.",
              );
            let R = new q(6, D.context.length, G.sampleRate),
              S = Q(R, {
                channelCount: 1,
                channelCountMode: "explicit",
                channelInterpretation: "speakers",
                numberOfInputs: 6,
              });
            (S.connect(R.destination),
              (W = (async () => {
                let N = await Promise.all(
                  [
                    D.orientationX,
                    D.orientationY,
                    D.orientationZ,
                    D.positionX,
                    D.positionY,
                    D.positionZ,
                  ].map(async (L, U) => {
                    let j = J(R, {
                      channelCount: 1,
                      channelCountMode: "explicit",
                      channelInterpretation: "discrete",
                      offset: U === 0 ? 1 : 0,
                    });
                    return (await X(R, L, j.offset), j);
                  }),
                );
                for (let L = 0; L < 6; L += 1)
                  (N[L].connect(S, 0, L), N[L].start(0));
                return z(R);
              })()));
          }
          let M = await W,
            k = K(G, { ...w, gain: 1 });
          await H(D, G, k);
          let I = [];
          for (let R = 0; R < M.numberOfChannels; R += 1)
            I.push(M.getChannelData(R));
          let P = [I[0][0], I[1][0], I[2][0]],
            b = [I[3][0], I[4][0], I[5][0]],
            x = K(G, { ...w, gain: 1 }),
            O = Z(G, {
              ...E,
              orientationX: P[0],
              orientationY: P[1],
              orientationZ: P[2],
              positionX: b[0],
              positionY: b[1],
              positionZ: b[2],
            });
          (k.connect(x).connect(O.inputs[0]), O.connect(F));
          for (let R = 128; R < M.length; R += 128) {
            let S = [I[0][R], I[1][R], I[2][R]],
              N = [I[3][R], I[4][R], I[5][R]];
            if (S.some((L, U) => L !== P[U]) || N.some((L, U) => L !== b[U])) {
              ((P = S), (b = N));
              let L = R / G.sampleRate;
              (x.gain.setValueAtTime(0, L),
                (x = K(G, { ...w, gain: 0 })),
                (O = Z(G, {
                  ...E,
                  orientationX: P[0],
                  orientationY: P[1],
                  orientationZ: P[2],
                  positionX: b[0],
                  positionY: b[1],
                  positionZ: b[2],
                })),
                x.gain.setValueAtTime(1, L),
                k.connect(x).connect(O.inputs[0]),
                O.connect(F));
            }
          }
          return F;
        }
        if (!h)
          (await X(G, D.orientationX, B.orientationX),
            await X(G, D.orientationY, B.orientationY),
            await X(G, D.orientationZ, B.orientationZ),
            await X(G, D.positionX, B.positionX),
            await X(G, D.positionY, B.positionY),
            await X(G, D.positionZ, B.positionZ));
        else
          (await $(G, D.orientationX, B.orientationX),
            await $(G, D.orientationY, B.orientationY),
            await $(G, D.orientationZ, B.orientationZ),
            await $(G, D.positionX, B.positionX),
            await $(G, D.positionY, B.positionY),
            await $(G, D.positionZ, B.positionZ));
        if (P0(B)) await H(D, G, B.inputs[0]);
        else await H(D, G, B);
        return B;
      };
    return {
      render(D, G) {
        let F = V.get(G);
        if (F !== void 0) return Promise.resolve(F);
        return _(D, G);
      },
    };
  };
};
var f9 = { disableNormalization: !1 },
  fJ = ($, Q, J, K) => {
    return class Z {
      constructor(Y, q) {
        let X = Q(Y),
          H = K({ ...f9, ...q }),
          z = $(X, H);
        return (J.add(z), z);
      }
      static [Symbol.hasInstance](Y) {
        return (
          (Y !== null &&
            typeof Y === "object" &&
            Object.getPrototypeOf(Y) === Z.prototype) ||
          J.has(Y)
        );
      }
    };
  };
var lJ = ($, Q) => {
  return (J, K, Z) => {
    return ($(K).replay(Z), Q(K, J, Z));
  };
};
var vJ = ($, Q, J) => {
  return async (K, Z, Y) => {
    let q = $(K);
    await Promise.all(
      q.activeInputs
        .map((X, H) =>
          Array.from(X).map(async ([z, V]) => {
            let _ = await Q(z).render(z, Z),
              D = K.context.destination;
            if (!J(z) && (K !== D || !J(K))) _.connect(Y, V, H);
          }),
        )
        .reduce((X, H) => [...X, ...H], []),
    );
  };
};
var cJ = ($, Q, J) => {
  return async (K, Z, Y) => {
    let q = Q(K);
    await Promise.all(
      Array.from(q.activeInputs).map(async ([X, H]) => {
        let V = await $(X).render(X, Z);
        if (!J(X)) V.connect(Y, H);
      }),
    );
  };
};
var pJ = ($, Q, J, K) => {
  return (Z) => {
    if ($(h0, () => h0(Z)))
      return Promise.resolve($(K, K)).then((Y) => {
        if (!Y) {
          let q = J(Z, 512, 0, 1);
          ((Z.oncomplete = () => {
            ((q.onaudioprocess = null), q.disconnect());
          }),
            (q.onaudioprocess = () => Z.currentTime),
            q.connect(Z.destination));
        }
        return Z.startRendering();
      });
    return new Promise((Y) => {
      let q = Q(Z, {
        channelCount: 1,
        channelCountMode: "explicit",
        channelInterpretation: "discrete",
        gain: 0,
      });
      ((Z.oncomplete = (X) => {
        (q.disconnect(), Y(X.renderedBuffer));
      }),
        q.connect(Z.destination),
        Z.startRendering());
    });
  };
};
var dJ = ($) => {
  return (Q, J) => {
    $.set(Q, J);
  };
};
var sJ = ($) => {
  return (Q, J) => $.set(Q, J);
};
var uJ = ($, Q, J, K, Z, Y, q, X) => {
  return (H, z) =>
    J(H)
      .render(H, z)
      .then(() => Promise.all(Array.from(K(z)).map((V) => J(V).render(V, z))))
      .then(() => Z(z))
      .then((V) => {
        if (typeof V.copyFromChannel !== "function") (q(V), $1(V));
        else if (!Q(Y, () => Y(V))) X(V);
        return ($.add(V), V);
      });
};
var l9 = {
    channelCount: 2,
    channelCountMode: "explicit",
    channelInterpretation: "speakers",
    pan: 0,
  },
  rJ = ($, Q, J, K, Z, Y) => {
    return class extends $ {
      constructor(X, H) {
        let z = Z(X),
          V = { ...l9, ...H },
          W = J(z, V),
          _ = Y(z),
          D = _ ? K() : null;
        super(X, !1, W, D);
        this._pan = Q(this, _, W.pan);
      }
      get pan() {
        return this._pan;
      }
    };
  };
var iJ = ($, Q, J, K, Z) => {
  return () => {
    let Y = new WeakMap(),
      q = async (X, H) => {
        let z = J(X),
          V = d(z, H);
        if (!V) {
          let W = {
            channelCount: z.channelCount,
            channelCountMode: z.channelCountMode,
            channelInterpretation: z.channelInterpretation,
            pan: z.pan.value,
          };
          z = Q(H, W);
        }
        if ((Y.set(H, z), !V)) await K(H, X.pan, z.pan);
        else await $(H, X.pan, z.pan);
        if (P0(z)) await Z(X, H, z.inputs[0]);
        else await Z(X, H, z);
        return z;
      };
    return {
      render(X, H) {
        let z = Y.get(H);
        if (z !== void 0) return Promise.resolve(z);
        return q(X, H);
      },
    };
  };
};
var aJ = ($) => {
  return () => {
    if ($ === null) return !1;
    try {
      new $({ length: 1, sampleRate: 44100 });
    } catch {
      return !1;
    }
    return !0;
  };
};
var nJ = ($, Q) => {
  return async () => {
    if ($ === null) return !0;
    if (Q === null) return !1;
    let J = new Blob(
        [
          'class A extends AudioWorkletProcessor{process(i){this.port.postMessage(i,[i[0][0].buffer])}}registerProcessor("a",A)',
        ],
        { type: "application/javascript; charset=utf-8" },
      ),
      K = new Q(1, 128, 44100),
      Z = URL.createObjectURL(J),
      Y = !1,
      q = !1;
    try {
      await K.audioWorklet.addModule(Z);
      let X = new $(K, "a", { numberOfOutputs: 0 }),
        H = K.createOscillator();
      ((X.port.onmessage = () => (Y = !0)),
        (X.onprocessorerror = () => (q = !0)),
        H.connect(X),
        H.start(0),
        await K.startRendering(),
        await new Promise((z) => setTimeout(z)));
    } catch {
    } finally {
      URL.revokeObjectURL(Z);
    }
    return Y && !q;
  };
};
var tJ = ($, Q) => {
  return () => {
    if (Q === null) return Promise.resolve(!1);
    let J = new Q(1, 1, 44100),
      K = $(J, {
        channelCount: 1,
        channelCountMode: "explicit",
        channelInterpretation: "discrete",
        gain: 0,
      });
    return new Promise((Z) => {
      ((J.oncomplete = () => {
        (K.disconnect(), Z(J.currentTime !== 0));
      }),
        J.startRendering());
    });
  };
};
var b8 = () => new DOMException("", "UnknownError");
var v9 = {
    channelCount: 2,
    channelCountMode: "max",
    channelInterpretation: "speakers",
    curve: null,
    oversample: "none",
  },
  oJ = ($, Q, J, K, Z, Y, q) => {
    return class extends $ {
      constructor(H, z) {
        let V = Z(H),
          W = { ...v9, ...z },
          _ = J(V, W),
          G = Y(V) ? K() : null;
        super(H, !0, _, G);
        ((this._isCurveNullified = !1),
          (this._nativeWaveShaperNode = _),
          q(this, 1));
      }
      get curve() {
        if (this._isCurveNullified) return null;
        return this._nativeWaveShaperNode.curve;
      }
      set curve(H) {
        if (H === null)
          ((this._isCurveNullified = !0),
            (this._nativeWaveShaperNode.curve = new Float32Array([0, 0])));
        else {
          if (H.length < 2) throw Q();
          ((this._isCurveNullified = !1),
            (this._nativeWaveShaperNode.curve = H));
        }
      }
      get oversample() {
        return this._nativeWaveShaperNode.oversample;
      }
      set oversample(H) {
        this._nativeWaveShaperNode.oversample = H;
      }
    };
  };
var eJ = ($, Q, J) => {
  return () => {
    let K = new WeakMap(),
      Z = async (Y, q) => {
        let X = Q(Y);
        if (!d(X, q)) {
          let z = {
            channelCount: X.channelCount,
            channelCountMode: X.channelCountMode,
            channelInterpretation: X.channelInterpretation,
            curve: X.curve,
            oversample: X.oversample,
          };
          X = $(q, z);
        }
        if ((K.set(q, X), P0(X))) await J(Y, q, X.inputs[0]);
        else await J(Y, q, X);
        return X;
      };
    return {
      render(Y, q) {
        let X = K.get(q);
        if (X !== void 0) return Promise.resolve(X);
        return Z(Y, q);
      },
    };
  };
};
var $7 = () => (typeof window > "u" ? null : window);
var J7 = ($, Q) => {
  return (J) => {
    ((J.copyFromChannel = (K, Z, Y = 0) => {
      let q = $(Y),
        X = $(Z);
      if (X >= J.numberOfChannels) throw Q();
      let H = J.length,
        z = J.getChannelData(X),
        V = K.length;
      for (let W = q < 0 ? -q : 0; W + q < H && W < V; W += 1) K[W] = z[W + q];
    }),
      (J.copyToChannel = (K, Z, Y = 0) => {
        let q = $(Y),
          X = $(Z);
        if (X >= J.numberOfChannels) throw Q();
        let H = J.length,
          z = J.getChannelData(X),
          V = K.length;
        for (let W = q < 0 ? -q : 0; W + q < H && W < V; W += 1)
          z[W + q] = K[W];
      }));
  };
};
var Q7 = ($) => {
  return (Q) => {
    ((Q.copyFromChannel = ((J) => {
      return (K, Z, Y = 0) => {
        let q = $(Y),
          X = $(Z);
        if (q < Q.length) return J.call(Q, K, X, q);
      };
    })(Q.copyFromChannel)),
      (Q.copyToChannel = ((J) => {
        return (K, Z, Y = 0) => {
          let q = $(Y),
            X = $(Z);
          if (q < Q.length) return J.call(Q, K, X, q);
        };
      })(Q.copyToChannel)));
  };
};
var K7 = ($) => {
  return (Q, J) => {
    let K = J.createBuffer(1, 1, 44100);
    if (Q.buffer === null) Q.buffer = K;
    $(
      Q,
      "buffer",
      (Z) => () => {
        let Y = Z.call(Q);
        return Y === K ? null : Y;
      },
      (Z) => (Y) => {
        return Z.call(Q, Y === null ? K : Y);
      },
    );
  };
};
var Z7 = ($, Q) => {
  return (J, K) => {
    ((K.channelCount = 1),
      (K.channelCountMode = "explicit"),
      Object.defineProperty(K, "channelCount", {
        get: () => 1,
        set: () => {
          throw $();
        },
      }),
      Object.defineProperty(K, "channelCountMode", {
        get: () => "explicit",
        set: () => {
          throw $();
        },
      }));
    let Z = J.createBufferSource();
    Q(
      K,
      () => {
        let X = K.numberOfInputs;
        for (let H = 0; H < X; H += 1) Z.connect(K, 0, H);
      },
      () => Z.disconnect(K),
    );
  };
};
var I8 = ($, Q, J) => {
  if ($.copyFromChannel === void 0) return $.getChannelData(J)[0];
  return ($.copyFromChannel(Q, J), Q[0]);
};
var P8 = ($) => {
  if ($ === null) return !1;
  let Q = $.length;
  if (Q % 2 !== 0) return $[Math.floor(Q / 2)] !== 0;
  return $[Q / 2 - 1] + $[Q / 2] !== 0;
};
var W1 = ($, Q, J, K) => {
  let Z = $;
  while (!Z.hasOwnProperty(Q)) Z = Object.getPrototypeOf(Z);
  let { get: Y, set: q } = Object.getOwnPropertyDescriptor(Z, Q);
  Object.defineProperty($, Q, { get: J(Y), set: K(q) });
};
var X7 = ($) => {
  return {
    ...$,
    outputChannelCount:
      $.outputChannelCount !== void 0
        ? $.outputChannelCount
        : $.numberOfInputs === 1 && $.numberOfOutputs === 1
          ? [$.channelCount]
          : Array.from({ length: $.numberOfOutputs }, () => 1),
  };
};
var Y7 = ($) => {
  return { ...$, channelCount: $.numberOfOutputs };
};
var H7 = ($) => {
  let { imag: Q, real: J } = $;
  if (Q === void 0) {
    if (J === void 0) return { ...$, imag: [0, 0], real: [0, 0] };
    return { ...$, imag: Array.from(J, () => 0), real: J };
  }
  if (J === void 0) return { ...$, imag: Q, real: Array.from(Q, () => 0) };
  return { ...$, imag: Q, real: J };
};
var T8 = ($, Q, J) => {
  try {
    $.setValueAtTime(Q, J);
  } catch (K) {
    if (K.code !== 9) throw K;
    T8($, Q, J + 0.0000001);
  }
};
var z7 = ($) => {
  let Q = $.createBufferSource();
  Q.start();
  try {
    Q.start();
  } catch {
    return !0;
  }
  return !1;
};
var q7 = ($) => {
  let Q = $.createBufferSource(),
    J = $.createBuffer(1, 1, 44100);
  Q.buffer = J;
  try {
    Q.start(0, 1);
  } catch {
    return !1;
  }
  return !0;
};
var V7 = ($) => {
  let Q = $.createBufferSource();
  Q.start();
  try {
    Q.stop();
  } catch {
    return !1;
  }
  return !0;
};
var i1 = ($) => {
  let Q = $.createOscillator();
  try {
    Q.start(-1);
  } catch (J) {
    return J instanceof RangeError;
  }
  return !1;
};
var j8 = ($) => {
  let Q = $.createBuffer(1, 1, 44100),
    J = $.createBufferSource();
  ((J.buffer = Q), J.start(), J.stop());
  try {
    return (J.stop(), !0);
  } catch {
    return !1;
  }
};
var a1 = ($) => {
  let Q = $.createOscillator();
  try {
    Q.stop(-1);
  } catch (J) {
    return J instanceof RangeError;
  }
  return !1;
};
var W7 = ($) => {
  let { port1: Q, port2: J } = new MessageChannel();
  try {
    Q.postMessage($);
  } finally {
    (Q.close(), J.close());
  }
};
var G7 = ($) => {
  $.start = ((Q) => {
    return (J = 0, K = 0, Z) => {
      let Y = $.buffer,
        q = Y === null ? K : Math.min(Y.duration, K);
      if (Y !== null && q > Y.duration - 0.5 / $.context.sampleRate)
        Q.call($, J, 0, 0);
      else Q.call($, J, q, Z);
    };
  })($.start);
};
var E8 = ($, Q) => {
  let J = Q.createGain();
  $.connect(J);
  let K = ((Z) => {
    return () => {
      (Z.call($, J), $.removeEventListener("ended", K));
    };
  })($.disconnect);
  ($.addEventListener("ended", K),
    T0($, J),
    ($.stop = ((Z) => {
      let Y = !1;
      return (q = 0) => {
        if (Y)
          try {
            Z.call($, q);
          } catch {
            J.gain.setValueAtTime(0, q);
          }
        else (Z.call($, q), (Y = !0));
      };
    })($.stop)));
};
var i0 = ($, Q) => {
  return (J) => {
    let K = { value: $ };
    if (
      (Object.defineProperties(J, { currentTarget: K, target: K }),
      typeof Q === "function")
    )
      return Q.call($, J);
    return Q.handleEvent.call($, J);
  };
};
var c9 = K6(U0),
  p9 = D6(U0),
  d9 = z$(f0),
  _7 = new WeakMap(),
  s9 = E$(_7),
  j0 = p6(new Map(), new WeakMap()),
  O0 = $7(),
  F7 = e$(j0, I0),
  U8 = j$(H0),
  W0 = vJ(H0, U8, g0),
  u9 = k6(F7, a, W0),
  t = y$(o0),
  N0 = UJ(O0),
  n = c$(N0),
  B7 = new WeakMap(),
  k7 = k$(i0),
  G1 = KJ(O0),
  h8 = m$(G1),
  y8 = f$(O0),
  w7 = l$(O0),
  L1 = XJ(O0),
  K0 = x6(
    Z6(g1),
    G6(c9, p9, J1, d9, Q1, H0, s9, M0, a, U0, G0, g0, K1),
    j0,
    x$(y1, Q1, H0, a, u0, G0),
    I0,
    Y1,
    V0,
    X$(J1, y1, H0, a, u0, t, G0, n),
    W$(B7, H0, Z0),
    k7,
    t,
    h8,
    y8,
    w7,
    n,
    L1,
  ),
  r9 = B6(K0, u9, I0, F7, t, n);
var S8 = new WeakSet(),
  D7 = $J(O0),
  b7 = e6(new Uint32Array(1)),
  M8 = J7(b7, I0),
  R8 = Q7(b7),
  i9 = w6(S8, j0, V0, D7, N0, aJ(D7), M8, R8);
var n1 = _6(D0),
  I7 = cJ(U8, l0, g0),
  L0 = i6(I7),
  D1 = QJ(n1, j0, z7, q7, V7, i1, j8, a1, G7, K7(W1), E8),
  x0 = lJ(U$(l0), I7),
  a9 = I6(L0, D1, a, x0, W0),
  y0 = A6(
    X6(N1),
    B7,
    h1,
    g6,
    F0.createCancelAndHoldAutomationEvent,
    F0.createCancelScheduledValuesAutomationEvent,
    F0.createExponentialRampToValueAutomationEvent,
    F0.createLinearRampToValueAutomationEvent,
    F0.createSetTargetAutomationEvent,
    F0.createSetValueAutomationEvent,
    F0.createSetValueCurveAutomationEvent,
    G1,
    T8,
  ),
  n9 = b6(K0, a9, y0, o, D1, t, n, i0);
var t9 = S6(K0, M6, I0, o, ZJ(D0, W1), t, n, W0),
  o9 = c6(L0, k8, a, x0, W0),
  a0 = sJ(_7),
  e9 = v6(K0, y0, o9, Y1, k8, t, n, a0),
  p0 = t$(U0, y8),
  $Q = Z7(o, p0),
  d0 = GJ(G1, $Q),
  JQ = s6(d0, a, W0),
  QQ = d6(K0, JQ, d0, t, n),
  KQ = r6(q1, a, W0),
  ZQ = u6(K0, KQ, q1, t, n, Y7),
  XQ = FJ(n1, D1, D0, p0),
  _1 = _J(n1, j0, XQ, i1, a1),
  YQ = o6(L0, _1, a, x0, W0),
  HQ = t6(K0, y0, YQ, _1, t, n, i0),
  P7 = BJ(V0, W1),
  zQ = J$(P7, a, W0),
  qQ = $$(K0, zQ, P7, t, n, a0),
  VQ = H$(L0, w8, a, x0, W0),
  WQ = Y$(K0, y0, VQ, w8, t, n, a0),
  T7 = kJ(V0),
  GQ = _$(L0, T7, a, x0, W0),
  DQ = D$(K0, y0, GQ, T7, V0, t, n, a0),
  _Q = P$(L0, D0, a, x0, W0),
  FQ = I$(K0, y0, _Q, D0, t, n),
  BQ = IJ(Y1, o, V1, V0),
  t1 = pJ(j0, D0, V1, tJ(D0, N0)),
  kQ = L$(D1, a, N0, W0, t1),
  wQ = wJ(BQ),
  bQ = O$(K0, wQ, kQ, t, n, a0),
  IQ = R6(y0, d0, _1, V1, V0, I8, n, W1),
  j7 = new WeakMap(),
  O8 = a$(t9, IQ, k7, n, j7, i0),
  E7 = hJ(n1, j0, i1, j8, a1, E8),
  PQ = gJ(L0, E7, a, x0, W0),
  TQ = AJ(K0, y0, E7, PQ, t, n, i0),
  U7 = n6(D1),
  jQ = xJ(U7, o, D0, P8, p0),
  o1 = LJ(U7, o, jQ, P8, p0, G1, W1),
  EQ = SJ(J1, o, d0, D0, V1, o1, V0, Q1, I8, p0),
  h7 = yJ(EQ),
  UQ = mJ(L0, d0, _1, D0, h7, a, N0, x0, W0, t1),
  hQ = NJ(K0, y0, h7, UQ, t, n, a0),
  yQ = MJ(I0),
  SQ = fJ(yQ, t, new WeakSet(), H7),
  MQ = OJ(d0, q1, D0, o1, V0, p0),
  y7 = RJ(MQ, V0),
  RQ = iJ(L0, y7, a, x0, W0),
  OQ = rJ(K0, y0, y7, RQ, t, n),
  LQ = eJ(o1, a, W0),
  xQ = oJ(K0, o, o1, LQ, t, n, a0),
  S7 = p$(O0),
  L8 = w$(O0),
  M7 = new WeakMap(),
  CQ = S$(M7, N0),
  AQ = S7
    ? W6(
        j0,
        V0,
        B$(O0),
        L8,
        b$(Q6),
        t,
        CQ,
        n,
        L1,
        new WeakMap(),
        new WeakMap(),
        nJ(L1, N0),
        O0,
      )
    : void 0,
  gQ = v$(h8, n),
  NQ = Z$(S8, j0, K$, F$, new WeakSet(), t, gQ, e0, h0, M8, R8),
  R7 = l6(
    AQ,
    r9,
    i9,
    n9,
    e9,
    QQ,
    ZQ,
    HQ,
    qQ,
    NQ,
    WQ,
    DQ,
    FQ,
    bQ,
    O8,
    TQ,
    hQ,
    SQ,
    OQ,
    xQ,
  ),
  mQ = d$(K0, PJ, t, n),
  fQ = s$(K0, TJ, t, n),
  lQ = u$(K0, jJ, t, n),
  vQ = EJ(o, n),
  cQ = r$(K0, vQ, t),
  eI = y6(R7, o, V0, b8, mQ, fQ, lQ, cQ, G1);
var x8 = M$(j7),
  pQ = F6(x8),
  O7 = a6(I0),
  dQ = q$(x8),
  L7 = G$(I0),
  x7 = new WeakMap(),
  sQ = T$(x7, Z0),
  uQ = WJ(O7, I0, o, d0, q1, _1, D0, V1, V0, L7, L8, sQ, p0),
  rQ = HJ(o, uQ, D0, V0, p0),
  iQ = f6(L0, O7, D1, d0, q1, _1, D0, dQ, L7, L8, a, L1, N0, x0, W0, t1),
  aQ = h$(M7),
  nQ = dJ(x7),
  $P = S7 ? N6(pQ, K0, y0, iQ, rQ, H0, aQ, t, n, L1, X7, nQ, W7, i0) : void 0;
var JP = i$(o, V0, b8, O8, G1);
var C7 = Q$(V0, N0),
  A7 = uJ(S8, j0, U8, x8, t1, e0, M8, R8),
  QP = n$(j0, o, C7, O8, A7);
var g7 = CJ(R7, j0, o, C7, A7);
var KP = C$(o0, h8),
  ZP = A$(t0, y8),
  XP = g$(h1, w7),
  YP = N$(o0, n);
var C8 = ($, Q, J) => {
  let K = new g7(
      $.numberOfChannels,
      Math.round(J * $.sampleRate),
      $.sampleRate,
    ),
    Z = K.createBiquadFilter(),
    Y = K.createBufferSource();
  return (
    (Z.frequency.value = 240),
    (Z.type = "lowpass"),
    (Y.buffer = $),
    Y.connect(Z).connect(K.destination),
    Y.start(0, Q, J),
    K.startRendering().then((q) => {
      let X = q.getChannelData(0),
        H = q.sampleRate;
      return { channelData: X, sampleRate: H };
    })
  );
};
var tQ = v8({
    analyze: ({ call: $ }) => {
      return async (...Q) => {
        var J;
        let [K, Z, Y] = Q,
          q = typeof Z === "number" ? Z : 0,
          X = typeof Y === "number" ? Y : K.duration - q,
          { channelData: H, sampleRate: z } = await C8(K, q, X),
          V =
            typeof Z === "object"
              ? Z
              : typeof Y === "object"
                ? Y
                : (J = Q[3]) !== null && J !== void 0
                  ? J
                  : null;
        return $(
          "analyze",
          {
            channelData: H,
            sampleRate: z,
            ...(V === null ? V : { tempoSettings: V }),
          },
          [H.buffer],
        );
      };
    },
    guess: ({ call: $ }) => {
      return async (...Q) => {
        var J;
        let [K, Z, Y] = Q,
          q = typeof Z === "number" ? Z : 0,
          X = typeof Y === "number" ? Y : K.duration - q,
          { channelData: H, sampleRate: z } = await C8(K, q, X),
          V =
            typeof Z === "object"
              ? Z
              : typeof Y === "object"
                ? Y
                : (J = Q[3]) !== null && J !== void 0
                  ? J
                  : null;
        return $(
          "guess",
          {
            channelData: H,
            sampleRate: z,
            ...(V === null ? V : { tempoSettings: V }),
          },
          [H.buffer],
        );
      };
    },
  }),
  N7 = ($) => {
    let Q = new Worker($);
    return tQ(Q);
  };
var m7 = ($, Q) => {
  let J = null;
  return () => {
    if (J !== null) return J;
    let K = new Blob([Q], { type: "application/javascript; charset=utf-8" }),
      Z = URL.createObjectURL(K);
    return ((J = $(Z)), setTimeout(() => URL.revokeObjectURL(Z)), J);
  };
};
var f7 = `(()=>{var e={455:function(e,t){!function(e){"use strict";var t=function(e){return function(t){var r=e(t);return t.add(r),r}},r=function(e){return function(t,r){return e.set(t,r),r}},n=void 0===Number.MAX_SAFE_INTEGER?9007199254740991:Number.MAX_SAFE_INTEGER,o=536870912,s=2*o,a=function(e,t){return function(r){var a=t.get(r),i=void 0===a?r.size:a<s?a+1:0;if(!r.has(i))return e(r,i);if(r.size<o){for(;r.has(i);)i=Math.floor(Math.random()*s);return e(r,i)}if(r.size>n)throw new Error("Congratulations, you created a collection of unique numbers which uses all available integers!");for(;r.has(i);)i=Math.floor(Math.random()*n);return e(r,i)}},i=new WeakMap,c=r(i),u=a(c,i),l=t(u);e.addUniqueNumber=l,e.generateUniqueNumber=u}(t)}},t={};function r(n){var o=t[n];if(void 0!==o)return o.exports;var s=t[n]={exports:{}};return e[n].call(s.exports,s,s.exports,r),s.exports}(()=>{"use strict";const e=-32603,t=-32602,n=-32601,o=(e,t)=>Object.assign(new Error(e),{status:t}),s=t=>o('The handler of the method called "'.concat(t,'" returned an unexpected result.'),e),a=(t,r)=>async({data:{id:a,method:i,params:c}})=>{const u=r[i];try{if(void 0===u)throw(e=>o('The requested method called "'.concat(e,'" is not supported.'),n))(i);const r=void 0===c?u():u(c);if(void 0===r)throw(t=>o('The handler of the method called "'.concat(t,'" returned no required result.'),e))(i);const l=r instanceof Promise?await r:r;if(null===a){if(void 0!==l.result)throw s(i)}else{if(void 0===l.result)throw s(i);const{result:e,transferables:r=[]}=l;t.postMessage({id:a,result:e},r)}}catch(e){const{message:r,status:n=-32603}=e;t.postMessage({error:{code:n,message:r},id:a})}};var i=r(455);const c=new Map,u=(e,r,n)=>({...r,connect:({port:t})=>{t.start();const n=e(t,r),o=(0,i.generateUniqueNumber)(c);return c.set(o,()=>{n(),t.close(),c.delete(o)}),{result:o}},disconnect:({portId:e})=>{const r=c.get(e);if(void 0===r)throw(e=>o('The specified parameter called "portId" with the given value "'.concat(e,'" does not identify a port connected to this worker.'),t))(e);return r(),{result:null}},isSupported:async()=>{if(await new Promise(e=>{const t=new ArrayBuffer(0),{port1:r,port2:n}=new MessageChannel;r.onmessage=({data:t})=>e(null!==t),n.postMessage(t,[t])})){const e=n();return{result:e instanceof Promise?await e:e}}return{result:!1}}}),l=(e,t,r=()=>!0)=>{const n=u(l,t,r),o=a(e,n);return e.addEventListener("message",o),()=>e.removeEventListener("message",o)},h=(e,t,r)=>{const n=e.length,o=[];let s=!1;for(let a=0;a<n;a+=1)e[a]>t?s=!0:s&&(s=!1,o.push(a-1),a+=r/4-1);return s&&o.push(n-1),o},d=(e,t,r)=>{const n=(e=>{let t=0;const r=e.length;for(let n=0;n<r;n+=1)e[n]>t&&(t=e[n]);return t})(e),o=.3*n;let s=[],a=n-.05*n;if(n>.25)for(;s.length<30&&a>=o;)s=h(e,a,t),a-=.05*n;const i=(e=>{const t=[];return e.forEach((r,n)=>{const o=Math.min(e.length-n,10);for(let s=1;s<o;s+=1){const o=e[n+s]-r;t.some(e=>e.interval===o&&(e.peaks.push(r),!0))||t.push({interval:o,peaks:[r]})}}),t})(s),c=((e,t,r={})=>{var n,o;const s=Math.max(0,null!==(n=r.maxTempo)&&void 0!==n?n:180),a=Math.max(0,null!==(o=r.minTempo)&&void 0!==o?o:90),i=[];return e.forEach(e=>{let r=60/(e.interval/t);for(;r<a;)r*=2;for(;r>s;)r/=2;if(r<a)return;let n=!1,o=e.peaks.length;i.forEach(t=>{if(t.tempo===r&&(t.score+=e.peaks.length,t.peaks=[...t.peaks,...e.peaks],n=!0),t.tempo>r-.5&&t.tempo<r+.5){const n=2*Math.abs(t.tempo-r);o+=(1-n)*t.peaks.length,t.score+=(1-n)*e.peaks.length}}),n||i.push({peaks:e.peaks,score:o,tempo:r})}),i})(i,t,r);return c.sort((e,t)=>t.score-e.score),c},p=(e,t,r)=>{const n=d(e,t,r);if(0===n.length)throw new Error("The given channelData does not contain any detectable beats.");return n[0].tempo},f=(e,t,r)=>{const n=d(e,t,r);if(0===n.length)throw new Error("The given channelData does not contain any detectable beats.");const{peaks:o,tempo:s}=n[0],a=Math.round(s),i=60/a;o.sort((e,t)=>e-t);let c=o[0]/t;for(;c>i;)c-=i;return{bpm:a,offset:c,tempo:s}};l(self,{analyze:({channelData:e,sampleRate:t,tempoSettings:r})=>({result:p(e,t,r)}),guess:({channelData:e,sampleRate:t,tempoSettings:r})=>({result:f(e,t,r)})})})()})();`;
var l7 = m7(N7, f7),
  oQ = (...$) => l7().analyze(...$),
  eQ = (...$) => l7().guess(...$);
export { eQ as guess, oQ as analyze };
