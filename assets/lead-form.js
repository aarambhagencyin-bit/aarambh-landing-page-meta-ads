var Es = { exports: {} }, an = {};
var id;
function Mh() {
  if (id) return an;
  id = 1;
  var m = /* @__PURE__ */ Symbol.for("react.transitional.element"), E = /* @__PURE__ */ Symbol.for("react.fragment");
  function D(r, q, $) {
    var dl = null;
    if ($ !== void 0 && (dl = "" + $), q.key !== void 0 && (dl = "" + q.key), "key" in q) {
      $ = {};
      for (var Xl in q)
        Xl !== "key" && ($[Xl] = q[Xl]);
    } else $ = q;
    return q = $.ref, {
      $$typeof: m,
      type: r,
      key: dl,
      ref: q !== void 0 ? q : null,
      props: $
    };
  }
  return an.Fragment = E, an.jsx = D, an.jsxs = D, an;
}
var fd;
function Uh() {
  return fd || (fd = 1, Es.exports = Mh()), Es.exports;
}
var A = Uh(), zs = { exports: {} }, nn = {}, Os = { exports: {} }, Ns = {};
var cd;
function Ch() {
  return cd || (cd = 1, (function(m) {
    function E(N, Y) {
      var Q = N.length;
      N.push(Y);
      l: for (; 0 < Q; ) {
        var nl = Q - 1 >>> 1, K = N[nl];
        if (0 < q(K, Y))
          N[nl] = Y, N[Q] = K, Q = nl;
        else break l;
      }
    }
    function D(N) {
      return N.length === 0 ? null : N[0];
    }
    function r(N) {
      if (N.length === 0) return null;
      var Y = N[0], Q = N.pop();
      if (Q !== Y) {
        N[0] = Q;
        l: for (var nl = 0, K = N.length, x = K >>> 1; nl < x; ) {
          var Hl = 2 * (nl + 1) - 1, Ll = N[Hl], o = Hl + 1, z = N[o];
          if (0 > q(Ll, Q))
            o < K && 0 > q(z, Ll) ? (N[nl] = z, N[o] = Q, nl = o) : (N[nl] = Ll, N[Hl] = Q, nl = Hl);
          else if (o < K && 0 > q(z, Q))
            N[nl] = z, N[o] = Q, nl = o;
          else break l;
        }
      }
      return Y;
    }
    function q(N, Y) {
      var Q = N.sortIndex - Y.sortIndex;
      return Q !== 0 ? Q : N.id - Y.id;
    }
    if (m.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var $ = performance;
      m.unstable_now = function() {
        return $.now();
      };
    } else {
      var dl = Date, Xl = dl.now();
      m.unstable_now = function() {
        return dl.now() - Xl;
      };
    }
    var _l = [], P = [], j = 1, _ = null, B = 3, El = !1, ut = !1, zl = !1, sl = !1, Pl = typeof setTimeout == "function" ? setTimeout : null, lt = typeof clearTimeout == "function" ? clearTimeout : null, pt = typeof setImmediate < "u" ? setImmediate : null;
    function Zl(N) {
      for (var Y = D(P); Y !== null; ) {
        if (Y.callback === null) r(P);
        else if (Y.startTime <= N)
          r(P), Y.sortIndex = Y.expirationTime, E(_l, Y);
        else break;
        Y = D(P);
      }
    }
    function yt(N) {
      if (zl = !1, Zl(N), !ut)
        if (D(_l) !== null)
          ut = !0, Vl || (Vl = !0, Bl());
        else {
          var Y = D(P);
          Y !== null && Al(yt, Y.startTime - N);
        }
    }
    var Vl = !1, J = -1, tl = 5, Dt = -1;
    function et() {
      return sl ? !0 : !(m.unstable_now() - Dt < tl);
    }
    function Dl() {
      if (sl = !1, Vl) {
        var N = m.unstable_now();
        Dt = N;
        var Y = !0;
        try {
          l: {
            ut = !1, zl && (zl = !1, lt(J), J = -1), El = !0;
            var Q = B;
            try {
              t: {
                for (Zl(N), _ = D(_l); _ !== null && !(_.expirationTime > N && et()); ) {
                  var nl = _.callback;
                  if (typeof nl == "function") {
                    _.callback = null, B = _.priorityLevel;
                    var K = nl(
                      _.expirationTime <= N
                    );
                    if (N = m.unstable_now(), typeof K == "function") {
                      _.callback = K, Zl(N), Y = !0;
                      break t;
                    }
                    _ === D(_l) && r(_l), Zl(N);
                  } else r(_l);
                  _ = D(_l);
                }
                if (_ !== null) Y = !0;
                else {
                  var x = D(P);
                  x !== null && Al(
                    yt,
                    x.startTime - N
                  ), Y = !1;
                }
              }
              break l;
            } finally {
              _ = null, B = Q, El = !1;
            }
            Y = void 0;
          }
        } finally {
          Y ? Bl() : Vl = !1;
        }
      }
    }
    var Bl;
    if (typeof pt == "function")
      Bl = function() {
        pt(Dl);
      };
    else if (typeof MessageChannel < "u") {
      var ct = new MessageChannel(), xt = ct.port2;
      ct.port1.onmessage = Dl, Bl = function() {
        xt.postMessage(null);
      };
    } else
      Bl = function() {
        Pl(Dl, 0);
      };
    function Al(N, Y) {
      J = Pl(function() {
        N(m.unstable_now());
      }, Y);
    }
    m.unstable_IdlePriority = 5, m.unstable_ImmediatePriority = 1, m.unstable_LowPriority = 4, m.unstable_NormalPriority = 3, m.unstable_Profiling = null, m.unstable_UserBlockingPriority = 2, m.unstable_cancelCallback = function(N) {
      N.callback = null;
    }, m.unstable_forceFrameRate = function(N) {
      0 > N || 125 < N ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : tl = 0 < N ? Math.floor(1e3 / N) : 5;
    }, m.unstable_getCurrentPriorityLevel = function() {
      return B;
    }, m.unstable_next = function(N) {
      switch (B) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = B;
      }
      var Q = B;
      B = Y;
      try {
        return N();
      } finally {
        B = Q;
      }
    }, m.unstable_requestPaint = function() {
      sl = !0;
    }, m.unstable_runWithPriority = function(N, Y) {
      switch (N) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          N = 3;
      }
      var Q = B;
      B = N;
      try {
        return Y();
      } finally {
        B = Q;
      }
    }, m.unstable_scheduleCallback = function(N, Y, Q) {
      var nl = m.unstable_now();
      switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? nl + Q : nl) : Q = nl, N) {
        case 1:
          var K = -1;
          break;
        case 2:
          K = 250;
          break;
        case 5:
          K = 1073741823;
          break;
        case 4:
          K = 1e4;
          break;
        default:
          K = 5e3;
      }
      return K = Q + K, N = {
        id: j++,
        callback: Y,
        priorityLevel: N,
        startTime: Q,
        expirationTime: K,
        sortIndex: -1
      }, Q > nl ? (N.sortIndex = Q, E(P, N), D(_l) === null && N === D(P) && (zl ? (lt(J), J = -1) : zl = !0, Al(yt, Q - nl))) : (N.sortIndex = K, E(_l, N), ut || El || (ut = !0, Vl || (Vl = !0, Bl()))), N;
    }, m.unstable_shouldYield = et, m.unstable_wrapCallback = function(N) {
      var Y = B;
      return function() {
        var Q = B;
        B = Y;
        try {
          return N.apply(this, arguments);
        } finally {
          B = Q;
        }
      };
    };
  })(Ns)), Ns;
}
var sd;
function Rh() {
  return sd || (sd = 1, Os.exports = Ch()), Os.exports;
}
var As = { exports: {} }, Z = {};
var od;
function Hh() {
  if (od) return Z;
  od = 1;
  var m = /* @__PURE__ */ Symbol.for("react.transitional.element"), E = /* @__PURE__ */ Symbol.for("react.portal"), D = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), q = /* @__PURE__ */ Symbol.for("react.profiler"), $ = /* @__PURE__ */ Symbol.for("react.consumer"), dl = /* @__PURE__ */ Symbol.for("react.context"), Xl = /* @__PURE__ */ Symbol.for("react.forward_ref"), _l = /* @__PURE__ */ Symbol.for("react.suspense"), P = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), _ = /* @__PURE__ */ Symbol.for("react.activity"), B = /* @__PURE__ */ Symbol.for("react.view_transition"), El = Symbol.iterator;
  function ut(o) {
    return o === null || typeof o != "object" ? null : (o = El && o[El] || o["@@iterator"], typeof o == "function" ? o : null);
  }
  var zl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, sl = Object.assign, Pl = {};
  function lt(o, z, C) {
    this.props = o, this.context = z, this.refs = Pl, this.updater = C || zl;
  }
  lt.prototype.isReactComponent = {}, lt.prototype.setState = function(o, z) {
    if (typeof o != "object" && typeof o != "function" && o != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, o, z, "setState");
  }, lt.prototype.forceUpdate = function(o) {
    this.updater.enqueueForceUpdate(this, o, "forceUpdate");
  };
  function pt() {
  }
  pt.prototype = lt.prototype;
  function Zl(o, z, C) {
    this.props = o, this.context = z, this.refs = Pl, this.updater = C || zl;
  }
  var yt = Zl.prototype = new pt();
  yt.constructor = Zl, sl(yt, lt.prototype), yt.isPureReactComponent = !0;
  var Vl = Array.isArray;
  function J() {
  }
  var tl = { H: null, A: null, T: null, S: null }, Dt = Object.prototype.hasOwnProperty;
  function et(o, z, C) {
    var R = C.ref;
    return {
      $$typeof: m,
      type: o,
      key: z,
      ref: R !== void 0 ? R : null,
      props: C
    };
  }
  function Dl(o, z) {
    return et(o.type, z, o.props);
  }
  function Bl(o) {
    return typeof o == "object" && o !== null && o.$$typeof === m;
  }
  function ct(o) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + o.replace(/[=:]/g, function(C) {
      return z[C];
    });
  }
  var xt = /\/+/g;
  function Al(o, z) {
    return typeof o == "object" && o !== null && o.key != null ? ct("" + o.key) : z.toString(36);
  }
  function N(o) {
    switch (o.status) {
      case "fulfilled":
        return o.value;
      case "rejected":
        throw o.reason;
      default:
        switch (typeof o.status == "string" ? o.then(J, J) : (o.status = "pending", o.then(
          function(z) {
            o.status === "pending" && (o.status = "fulfilled", o.value = z);
          },
          function(z) {
            o.status === "pending" && (o.status = "rejected", o.reason = z);
          }
        )), o.status) {
          case "fulfilled":
            return o.value;
          case "rejected":
            throw o.reason;
        }
    }
    throw o;
  }
  function Y(o, z, C, R, ul) {
    var el = typeof o;
    (el === "undefined" || el === "boolean") && (o = null);
    var il = !1;
    if (o === null) il = !0;
    else
      switch (el) {
        case "bigint":
        case "string":
        case "number":
          il = !0;
          break;
        case "object":
          switch (o.$$typeof) {
            case m:
            case E:
              il = !0;
              break;
            case j:
              return il = o._init, Y(
                il(o._payload),
                z,
                C,
                R,
                ul
              );
          }
      }
    if (il)
      return ul = ul(o), il = R === "" ? "." + Al(o, 0) : R, Vl(ul) ? (C = "", il != null && (C = il.replace(xt, "$&/") + "/"), Y(ul, z, C, "", function(au) {
        return au;
      })) : ul != null && (Bl(ul) && (ul = Dl(
        ul,
        C + (ul.key == null || o && o.key === ul.key ? "" : ("" + ul.key).replace(
          xt,
          "$&/"
        ) + "/") + il
      )), z.push(ul)), 1;
    il = 0;
    var U = R === "" ? "." : R + ":";
    if (Vl(o))
      for (var X = 0; X < o.length; X++)
        R = o[X], el = U + Al(R, X), il += Y(
          R,
          z,
          C,
          el,
          ul
        );
    else if (X = ut(o), typeof X == "function")
      for (o = X.call(o), X = 0; !(R = o.next()).done; )
        R = R.value, el = U + Al(R, X++), il += Y(
          R,
          z,
          C,
          el,
          ul
        );
    else if (el === "object") {
      if (typeof o.then == "function")
        return Y(
          N(o),
          z,
          C,
          R,
          ul
        );
      throw z = String(o), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return il;
  }
  function Q(o, z, C) {
    if (o == null) return o;
    var R = [], ul = 0;
    return Y(o, R, "", "", function(el) {
      return z.call(C, el, ul++);
    }), R;
  }
  function nl(o) {
    if (o._status === -1) {
      var z = o._result, C = z();
      C.then(
        function(R) {
          (o._status === 0 || o._status === -1) && (o._status = 1, o._result = R, C.status === void 0 && (C.status = "fulfilled", C.value = R));
        },
        function(R) {
          (o._status === 0 || o._status === -1) && (o._status = 2, o._result = R, C.status === void 0 && (C.status = "rejected", C.reason = R));
        }
      ), o._status === -1 && (o._status = 0, o._result = C);
    }
    if (o._status === 1) return o._result.default;
    throw o._result;
  }
  var K = typeof reportError == "function" ? reportError : function(o) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof o == "object" && o !== null && typeof o.message == "string" ? String(o.message) : String(o),
        error: o
      });
      if (!window.dispatchEvent(z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", o);
      return;
    }
    console.error(o);
  };
  function x(o) {
    var z = tl.T, C = {};
    C.types = z !== null ? z.types : null, tl.T = C;
    try {
      var R = o(), ul = tl.S;
      ul !== null && ul(C, R), typeof R == "object" && R !== null && typeof R.then == "function" && R.then(J, K);
    } catch (el) {
      K(el);
    } finally {
      z !== null && C.types !== null && (z.types = C.types), tl.T = z;
    }
  }
  function Hl(o) {
    var z = tl.T;
    if (z !== null) {
      var C = z.types;
      C === null ? z.types = [o] : C.indexOf(o) === -1 && C.push(o);
    } else x(Hl.bind(null, o));
  }
  var Ll = {
    map: Q,
    forEach: function(o, z, C) {
      Q(
        o,
        function() {
          z.apply(this, arguments);
        },
        C
      );
    },
    count: function(o) {
      var z = 0;
      return Q(o, function() {
        z++;
      }), z;
    },
    toArray: function(o) {
      return Q(o, function(z) {
        return z;
      }) || [];
    },
    only: function(o) {
      if (!Bl(o))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return o;
    }
  };
  return Z.Activity = _, Z.Children = Ll, Z.Component = lt, Z.Fragment = D, Z.Profiler = q, Z.PureComponent = Zl, Z.StrictMode = r, Z.Suspense = _l, Z.ViewTransition = B, Z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = tl, Z.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(o) {
      return tl.H.useMemoCache(o);
    }
  }, Z.addTransitionType = Hl, Z.cache = function(o) {
    return function() {
      return o.apply(null, arguments);
    };
  }, Z.cacheSignal = function() {
    return null;
  }, Z.cloneElement = function(o, z, C) {
    if (o == null)
      throw Error(
        "The argument must be a React element, but you passed " + o + "."
      );
    var R = sl({}, o.props), ul = o.key;
    if (z != null)
      for (el in z.key !== void 0 && (ul = "" + z.key), z)
        !Dt.call(z, el) || el === "key" || el === "__self" || el === "__source" || el === "ref" && z.ref === void 0 || (R[el] = z[el]);
    var el = arguments.length - 2;
    if (el === 1) R.children = C;
    else if (1 < el) {
      for (var il = Array(el), U = 0; U < el; U++)
        il[U] = arguments[U + 2];
      R.children = il;
    }
    return et(o.type, ul, R);
  }, Z.createContext = function(o) {
    return o = {
      $$typeof: dl,
      _currentValue: o,
      _currentValue2: o,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, o.Provider = o, o.Consumer = {
      $$typeof: $,
      _context: o
    }, o;
  }, Z.createElement = function(o, z, C) {
    var R, ul = {}, el = null;
    if (z != null)
      for (R in z.key !== void 0 && (el = "" + z.key), z)
        Dt.call(z, R) && R !== "key" && R !== "__self" && R !== "__source" && (ul[R] = z[R]);
    var il = arguments.length - 2;
    if (il === 1) ul.children = C;
    else if (1 < il) {
      for (var U = Array(il), X = 0; X < il; X++)
        U[X] = arguments[X + 2];
      ul.children = U;
    }
    if (o && o.defaultProps)
      for (R in il = o.defaultProps, il)
        ul[R] === void 0 && (ul[R] = il[R]);
    return et(o, el, ul);
  }, Z.createRef = function() {
    return { current: null };
  }, Z.forwardRef = function(o) {
    return { $$typeof: Xl, render: o };
  }, Z.isValidElement = Bl, Z.lazy = function(o) {
    return {
      $$typeof: j,
      _payload: { _status: -1, _result: o },
      _init: nl
    };
  }, Z.memo = function(o, z) {
    return {
      $$typeof: P,
      type: o,
      compare: z === void 0 ? null : z
    };
  }, Z.startTransition = x, Z.unstable_useCacheRefresh = function() {
    return tl.H.useCacheRefresh();
  }, Z.use = function(o) {
    return tl.H.use(o);
  }, Z.useActionState = function(o, z, C) {
    return tl.H.useActionState(o, z, C);
  }, Z.useCallback = function(o, z) {
    return tl.H.useCallback(o, z);
  }, Z.useContext = function(o) {
    return tl.H.useContext(o);
  }, Z.useDebugValue = function() {
  }, Z.useDeferredValue = function(o, z) {
    return tl.H.useDeferredValue(o, z);
  }, Z.useEffect = function(o, z) {
    return tl.H.useEffect(o, z);
  }, Z.useEffectEvent = function(o) {
    return tl.H.useEffectEvent(o);
  }, Z.useId = function() {
    return tl.H.useId();
  }, Z.useImperativeHandle = function(o, z, C) {
    return tl.H.useImperativeHandle(o, z, C);
  }, Z.useInsertionEffect = function(o, z) {
    return tl.H.useInsertionEffect(o, z);
  }, Z.useLayoutEffect = function(o, z) {
    return tl.H.useLayoutEffect(o, z);
  }, Z.useMemo = function(o, z) {
    return tl.H.useMemo(o, z);
  }, Z.useOptimistic = function(o, z) {
    return tl.H.useOptimistic(o, z);
  }, Z.useReducer = function(o, z, C) {
    return tl.H.useReducer(o, z, C);
  }, Z.useRef = function(o) {
    return tl.H.useRef(o);
  }, Z.useState = function(o) {
    return tl.H.useState(o);
  }, Z.useSyncExternalStore = function(o, z, C) {
    return tl.H.useSyncExternalStore(
      o,
      z,
      C
    );
  }, Z.useTransition = function() {
    return tl.H.useTransition();
  }, Z.version = "19.3.1", Z;
}
var rd;
function Rs() {
  return rd || (rd = 1, As.exports = Hh()), As.exports;
}
var ps = { exports: {} }, kl = {};
var md;
function jh() {
  if (md) return kl;
  md = 1;
  var m = Rs();
  function E(j) {
    var _ = "https://react.dev/errors/" + j;
    if (1 < arguments.length) {
      _ += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var B = 2; B < arguments.length; B++)
        _ += "&args[]=" + encodeURIComponent(arguments[B]);
    }
    return "Minified React error #" + j + "; visit " + _ + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function D() {
  }
  var r = {
    d: {
      f: D,
      r: function() {
        throw Error(E(522));
      },
      D,
      C: D,
      L: D,
      m: D,
      X: D,
      S: D,
      M: D
    },
    p: 0,
    findDOMNode: null
  }, q = /* @__PURE__ */ Symbol.for("react.portal"), $ = /* @__PURE__ */ Symbol.for("react.recoverable"), dl = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function Xl(j, _, B) {
    var El = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: q,
      key: El == null ? null : El === dl ? dl : "" + El,
      children: j,
      containerInfo: _,
      implementation: B
    };
  }
  var _l = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function P(j, _) {
    if (j === "font") return "";
    if (typeof _ == "string")
      return _ === "use-credentials" ? _ : "";
  }
  return kl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, kl.browser = function(j) {
    return { $$typeof: $, _reason: j };
  }, kl.createPortal = function(j, _) {
    var B = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!_ || _.nodeType !== 1 && _.nodeType !== 9 && _.nodeType !== 11)
      throw Error(E(299));
    return Xl(j, _, null, B);
  }, kl.flushSync = function(j) {
    var _ = _l.T, B = r.p;
    try {
      if (_l.T = null, r.p = 2, j) return j();
    } finally {
      _l.T = _, r.p = B, r.d.f();
    }
  }, kl.preconnect = function(j, _) {
    typeof j == "string" && (_ ? (_ = _.crossOrigin, _ = typeof _ == "string" ? _ === "use-credentials" ? _ : "" : void 0) : _ = null, r.d.C(j, _));
  }, kl.prefetchDNS = function(j) {
    typeof j == "string" && r.d.D(j);
  }, kl.preinit = function(j, _) {
    if (typeof j == "string" && _ && typeof _.as == "string") {
      var B = _.as, El = P(B, _.crossOrigin), ut = typeof _.integrity == "string" ? _.integrity : void 0, zl = typeof _.fetchPriority == "string" ? _.fetchPriority : void 0;
      B === "style" ? r.d.S(
        j,
        typeof _.precedence == "string" ? _.precedence : void 0,
        {
          crossOrigin: El,
          integrity: ut,
          fetchPriority: zl
        }
      ) : B === "script" && r.d.X(j, {
        crossOrigin: El,
        integrity: ut,
        fetchPriority: zl,
        nonce: typeof _.nonce == "string" ? _.nonce : void 0
      });
    }
  }, kl.preinitModule = function(j, _) {
    if (typeof j == "string")
      if (typeof _ == "object" && _ !== null) {
        if (_.as == null || _.as === "script") {
          var B = P(
            _.as,
            _.crossOrigin
          );
          r.d.M(j, {
            crossOrigin: B,
            integrity: typeof _.integrity == "string" ? _.integrity : void 0,
            nonce: typeof _.nonce == "string" ? _.nonce : void 0,
            fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0
          });
        }
      } else _ == null && r.d.M(j);
  }, kl.preload = function(j, _) {
    if (typeof j == "string" && typeof _ == "object" && _ !== null && typeof _.as == "string") {
      var B = _.as, El = P(B, _.crossOrigin);
      r.d.L(j, B, {
        crossOrigin: El,
        integrity: typeof _.integrity == "string" ? _.integrity : void 0,
        nonce: typeof _.nonce == "string" ? _.nonce : void 0,
        type: typeof _.type == "string" ? _.type : void 0,
        fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0,
        referrerPolicy: typeof _.referrerPolicy == "string" ? _.referrerPolicy : void 0,
        imageSrcSet: typeof _.imageSrcSet == "string" ? _.imageSrcSet : void 0,
        imageSizes: typeof _.imageSizes == "string" ? _.imageSizes : void 0,
        media: typeof _.media == "string" ? _.media : void 0
      });
    }
  }, kl.preloadModule = function(j, _) {
    if (typeof j == "string")
      if (_) {
        var B = P(_.as, _.crossOrigin);
        r.d.m(j, {
          as: typeof _.as == "string" && _.as !== "script" ? _.as : void 0,
          crossOrigin: B,
          integrity: typeof _.integrity == "string" ? _.integrity : void 0,
          nonce: typeof _.nonce == "string" ? _.nonce : void 0,
          fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0
        });
      } else r.d.m(j);
  }, kl.requestFormReset = function(j) {
    r.d.r(j);
  }, kl.unstable_batchedUpdates = function(j, _) {
    return j(_);
  }, kl.useFormState = function(j, _, B) {
    return _l.H.useFormState(j, _, B);
  }, kl.useFormStatus = function() {
    return _l.H.useHostTransitionStatus();
  }, kl.version = "19.3.1", kl;
}
var dd;
function qh() {
  if (dd) return ps.exports;
  dd = 1;
  function m() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m);
      } catch (E) {
        console.error(E);
      }
  }
  return m(), ps.exports = jh(), ps.exports;
}
var vd;
function Bh() {
  if (vd) return nn;
  vd = 1;
  var m = Rh(), E = Rs(), D = qh();
  function r(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var u = 2; u < arguments.length; u++)
        t += "&args[]=" + encodeURIComponent(arguments[u]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function q(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function $(l) {
    for (var t = l, u = t; u && !u.alternate; )
      t = u, (t.flags & 4098) !== 0 && (l = t.return), u = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function dl(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Xl(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function _l(l) {
    if ($(l) !== l)
      throw Error(r(188));
  }
  function P(l) {
    var t = l.alternate;
    if (!t) {
      if (t = $(l), t === null) throw Error(r(188));
      return t !== l ? null : l;
    }
    for (var u = l, e = t; ; ) {
      var a = u.return;
      if (a === null) break;
      var n = a.alternate;
      if (n === null) {
        if (e = a.return, e !== null) {
          u = e;
          continue;
        }
        break;
      }
      if (a.child === n.child) {
        for (n = a.child; n; ) {
          if (n === u) return _l(a), l;
          if (n === e) return _l(a), t;
          n = n.sibling;
        }
        throw Error(r(188));
      }
      if (u.return !== e.return) u = a, e = n;
      else {
        for (var i = !1, f = a.child; f; ) {
          if (f === u) {
            i = !0, u = a, e = n;
            break;
          }
          if (f === e) {
            i = !0, e = a, u = n;
            break;
          }
          f = f.sibling;
        }
        if (!i) {
          for (f = n.child; f; ) {
            if (f === u) {
              i = !0, u = n, e = a;
              break;
            }
            if (f === e) {
              i = !0, e = n, u = a;
              break;
            }
            f = f.sibling;
          }
          if (!i) throw Error(r(189));
        }
      }
      if (u.alternate !== e) throw Error(r(190));
    }
    if (u.tag !== 3) throw Error(r(188));
    return u.stateNode.current === u ? l : t;
  }
  function j(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = j(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function _(l, t, u, e, a, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && u(l, e, a, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && _(
        l.child,
        t,
        u,
        e,
        a,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function B(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function El(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function ut(l) {
    var t = [null, null], u = B(l);
    return u === null || zl(
      t,
      l,
      u.child,
      { foundSelf: !1 }
    ), t;
  }
  function zl(l, t, u, e) {
    for (; u !== null; ) {
      if (u === t) e.foundSelf = !0;
      else if (u.tag === 5 || u.tag === 27 || u.tag === 6) {
        if (e.foundSelf) return l[1] = u, !0;
        l[0] = u;
      } else if ((u.tag !== 22 || u.memoizedState === null) && zl(
        l,
        t,
        u.child,
        e
      ))
        return !0;
      u = u.sibling;
    }
    return !1;
  }
  function sl(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var Pl = null, lt = null;
  function pt(l, t, u) {
    return l === u ? !0 : l === t ? (Pl = l, !0) : !1;
  }
  function Zl(l, t, u) {
    return l === u ? (lt = l, !1) : l === t ? (lt !== null && (Pl = l), !0) : !1;
  }
  function yt(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function Vl(l, t, u) {
    for (var e = 0, a = l; a; a = u(a)) e++;
    a = 0;
    for (var n = t; n; n = u(n)) a++;
    for (; 0 < e - a; ) l = u(l), e--;
    for (; 0 < a - e; ) t = u(t), a--;
    for (; e--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = u(l), t = u(t);
    }
    return null;
  }
  var J = Object.assign, tl = /* @__PURE__ */ Symbol.for("react.element"), Dt = /* @__PURE__ */ Symbol.for("react.transitional.element"), et = /* @__PURE__ */ Symbol.for("react.portal"), Dl = /* @__PURE__ */ Symbol.for("react.fragment"), Bl = /* @__PURE__ */ Symbol.for("react.strict_mode"), ct = /* @__PURE__ */ Symbol.for("react.profiler"), xt = /* @__PURE__ */ Symbol.for("react.consumer"), Al = /* @__PURE__ */ Symbol.for("react.context"), N = /* @__PURE__ */ Symbol.for("react.forward_ref"), Y = /* @__PURE__ */ Symbol.for("react.suspense"), Q = /* @__PURE__ */ Symbol.for("react.suspense_list"), nl = /* @__PURE__ */ Symbol.for("react.memo"), K = /* @__PURE__ */ Symbol.for("react.lazy"), x = /* @__PURE__ */ Symbol.for("react.activity"), Hl = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Ll = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), o = /* @__PURE__ */ Symbol.for("react.view_transition"), z = /* @__PURE__ */ Symbol.for("react.recoverable"), C = Symbol.iterator;
  function R(l) {
    return l === null || typeof l != "object" ? null : (l = C && l[C] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var ul = /* @__PURE__ */ Symbol.for("react.client.reference");
  function el(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === ul ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Dl:
        return "Fragment";
      case ct:
        return "Profiler";
      case Bl:
        return "StrictMode";
      case Y:
        return "Suspense";
      case Q:
        return "SuspenseList";
      case x:
        return "Activity";
      case o:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case et:
          return "Portal";
        case Al:
          return l.displayName || "Context";
        case xt:
          return (l._context.displayName || "Context") + ".Consumer";
        case N:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case nl:
          return t = l.displayName || null, t !== null ? t : el(l.type) || "Memo";
        case K:
          t = l._payload, l = l._init;
          try {
            return el(l(t));
          } catch {
          }
      }
    return null;
  }
  var il = Array.isArray, U = E.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = D.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, au = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Qi = [], Se = -1;
  function Kt(l) {
    return { current: l };
  }
  function Kl(l) {
    0 > Se || (l.current = Qi[Se], Qi[Se] = null, Se--);
  }
  function hl(l, t) {
    Se++, Qi[Se] = l.current, l.current = t;
  }
  var Jt = Kt(null), oa = Kt(null), bu = Kt(null), sn = Kt(null);
  function on(l, t) {
    switch (hl(bu, t), hl(oa, l), hl(Jt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? y0(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = y0(t), l = h0(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    Kl(Jt), hl(Jt, l);
  }
  function _e() {
    Kl(Jt), Kl(oa), Kl(bu);
  }
  function Xi(l) {
    var t = l.memoizedState;
    t !== null && (ia._currentValue = t.memoizedState, hl(sn, l)), t = Jt.current;
    var u = h0(t, l.type);
    t !== u && (hl(oa, l), hl(Jt, u));
  }
  function rn(l) {
    oa.current === l && (Kl(Jt), Kl(oa)), sn.current === l && (Kl(sn), ia._currentValue = au);
  }
  var Zi, qs;
  function Tu(l) {
    if (Zi === void 0)
      try {
        throw Error();
      } catch (u) {
        var t = u.stack.trim().match(/\n( *(at )?)/);
        Zi = t && t[1] || "", qs = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zi + l + qs;
  }
  var Vi = !1;
  function Li(l, t) {
    if (!l || Vi) return "";
    Vi = !0;
    var u = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var e = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var T = function() {
                throw Error();
              };
              if (Object.defineProperty(T.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(T, []);
                } catch (O) {
                  var d = O;
                }
                Reflect.construct(l, [], T);
              } else {
                try {
                  T.call();
                } catch (O) {
                  d = O;
                }
                T = !1;
                try {
                  var g = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), T = !0, new l();
                } finally {
                  T && (g !== void 0 ? Object.defineProperty(l.prototype, "props", g) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                d = O;
              }
              (T = l()) && typeof T.catch == "function" && T.catch(function() {
              });
            }
          } catch (O) {
            if (O && d && typeof O.stack == "string")
              return [O.stack, d.stack];
          }
          return [null, null];
        }
      };
      e.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        e.DetermineComponentFrameRoot,
        "name"
      );
      a && a.configurable && Object.defineProperty(
        e.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = e.DetermineComponentFrameRoot(), i = n[0], f = n[1];
      if (i && f) {
        var c = i.split(`
`), y = f.split(`
`);
        for (a = e = 0; e < c.length && !c[e].includes("DetermineComponentFrameRoot"); )
          e++;
        for (; a < y.length && !y[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (e === c.length || a === y.length)
          for (e = c.length - 1, a = y.length - 1; 1 <= e && 0 <= a && c[e] !== y[a]; )
            a--;
        for (; 1 <= e && 0 <= a; e--, a--)
          if (c[e] !== y[a]) {
            if (e !== 1 || a !== 1)
              do
                if (e--, a--, 0 > a || c[e] !== y[a]) {
                  var S = `
` + c[e].replace(" at new ", " at ");
                  return l.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", l.displayName)), S;
                }
              while (1 <= e && 0 <= a);
            break;
          }
      }
    } finally {
      Vi = !1, Error.prepareStackTrace = u;
    }
    return (u = l ? l.displayName || l.name : "") ? Tu(u) : "";
  }
  function Hd(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Tu(l.type);
      case 16:
        return Tu("Lazy");
      case 13:
        return l.child !== t && t !== null ? Tu("Suspense Fallback") : Tu("Suspense");
      case 19:
        return Tu("SuspenseList");
      case 0:
      case 15:
        return Li(l.type, !1);
      case 11:
        return Li(l.type.render, !1);
      case 1:
        return Li(l.type, !0);
      case 31:
        return Tu("Activity");
      case 30:
        return Tu("ViewTransition");
      default:
        return "";
    }
  }
  function Bs(l) {
    try {
      var t = "", u = null;
      do
        t += Hd(l, u), u = l, l = l.return;
      while (l);
      return t;
    } catch (e) {
      return `
Error generating stack: ` + e.message + `
` + e.stack;
    }
  }
  var Ki = Object.prototype.hasOwnProperty, Ji = m.unstable_scheduleCallback, wi = m.unstable_cancelCallback, jd = m.unstable_shouldYield, qd = m.unstable_requestPaint, ht = m.unstable_now, Bd = m.unstable_getCurrentPriorityLevel, Ys = m.unstable_ImmediatePriority, xs = m.unstable_UserBlockingPriority, mn = m.unstable_NormalPriority, Yd = m.unstable_LowPriority, Gs = m.unstable_IdlePriority, xd = m.log, Gd = m.unstable_setDisableYieldValue, ra = null, gt = null;
  function Eu(l) {
    if (typeof xd == "function" && Gd(l), gt && typeof gt.setStrictMode == "function")
      try {
        gt.setStrictMode(ra, l);
      } catch {
      }
  }
  var St = Math.clz32 ? Math.clz32 : Zd, Qd = Math.log, Xd = Math.LN2;
  function Zd(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (Qd(l) / Xd | 0) | 0;
  }
  var dn = 256, vn = 262144, yn = 4194304;
  function Wu(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return l & -l;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return l;
    }
  }
  function hn(l, t, u) {
    var e = l.pendingLanes;
    if (e === 0) return 0;
    var a = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var f = e & 134217727;
    return f !== 0 ? (e = f & ~n, e !== 0 ? a = Wu(e) : (i &= f, i !== 0 ? a = Wu(i) : u || (u = f & ~l, u !== 0 && (a = Wu(u))))) : (f = e & ~n, f !== 0 ? a = Wu(f) : i !== 0 ? a = Wu(i) : u || (u = e & ~l, u !== 0 && (a = Wu(u)))), a === 0 ? 0 : t !== 0 && t !== a && (t & n) === 0 && (n = a & -a, u = t & -t, n >= u || n === 32 && (u & 4194048) !== 0) ? t : a;
  }
  function ma(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Qs(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var u = l.entangledLanes;
    if (u !== 0)
      for (l = l.entanglements, u &= t; 0 < u; ) {
        var e = 31 - St(u), a = 1 << e;
        t |= l[e], u &= ~a;
      }
    return t;
  }
  function Vd(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Xs() {
    var l = yn;
    return yn <<= 1, (yn & 62914560) === 0 && (yn = 4194304), l;
  }
  function $i(l) {
    for (var t = [], u = 0; 31 > u; u++) t.push(l);
    return t;
  }
  function da(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Ld(l, t, u, e, a, n) {
    var i = l.pendingLanes;
    l.pendingLanes = u, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= u, l.entangledLanes &= u, l.errorRecoveryDisabledLanes &= u, l.shellSuspendCounter = 0;
    var f = l.entanglements, c = l.expirationTimes, y = l.hiddenUpdates;
    for (u = i & ~u; 0 < u; ) {
      var S = 31 - St(u), T = 1 << S;
      f[S] = 0, c[S] = -1;
      var d = y[S];
      if (d !== null)
        for (y[S] = null, S = 0; S < d.length; S++) {
          var g = d[S];
          g !== null && (g.lane &= -536870913);
        }
      u &= ~T;
    }
    e !== 0 && Zs(l, e, 0), n !== 0 && a === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Zs(l, t, u) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var e = 31 - St(t);
    l.entangledLanes |= t, l.entanglements[e] = l.entanglements[e] | 1073741824 | u & 261930;
  }
  function Vs(l, t) {
    var u = l.entangledLanes |= t;
    for (l = l.entanglements; u; ) {
      var e = 31 - St(u), a = 1 << e;
      a & t | l[e] & t && (l[e] |= t), u &= ~a;
    }
  }
  function Ls(l, t) {
    var u = t & -t;
    return u = (u & 42) !== 0 ? 1 : Wi(u), (u & (l.suspendedLanes | t)) !== 0 ? 0 : u;
  }
  function Wi(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function Fi(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ks() {
    var l = X.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : P0(l.type));
  }
  function Js(l, t) {
    var u = X.p;
    try {
      return X.p = l, t();
    } finally {
      X.p = u;
    }
  }
  var nu = Math.random().toString(36).slice(2), Jl = "__reactFiber$" + nu, st = "__reactProps$" + nu, be = "__reactContainer$" + nu, ws = "__reactEvents$" + nu, Kd = "__reactListeners$" + nu, Jd = "__reactHandles$" + nu, $s = "__reactResources$" + nu, va = "__reactMarker$" + nu, gn = "__reactLoad$" + nu;
  function Sn(l) {
    delete l[Jl], delete l[st], delete l[Kd], delete l[Jd];
  }
  function Fu(l) {
    var t;
    if (t = l[Jl]) return t;
    for (var u = l.parentNode; u; ) {
      if (t = u[be] || u[Jl]) {
        if (u = t.alternate, t.child !== null || u !== null && u.child !== null)
          for (l = H0(l); l !== null; ) {
            if (u = l[Jl]) return u;
            l = H0(l);
          }
        return t;
      }
      l = u, u = l.parentNode;
    }
    return null;
  }
  function Te(l) {
    if (l = l[Jl] || l[be]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function ya(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(r(33));
  }
  function Ee(l) {
    var t = l[$s];
    return t || (t = l[$s] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Yl(l) {
    l[va] = !0;
  }
  function Ws(l) {
    l[gn] = void 0;
  }
  var Fs = /* @__PURE__ */ new Set(), Is = {};
  function Iu(l, t) {
    ze(l, t), ze(l + "Capture", t);
  }
  function ze(l, t) {
    for (Is[l] = t, l = 0; l < t.length; l++)
      Fs.add(t[l]);
  }
  var wd = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ks = {}, Ps = {};
  function $d(l) {
    return Ki.call(Ps, l) ? !0 : Ki.call(ks, l) ? !1 : wd.test(l) ? Ps[l] = !0 : (ks[l] = !0, !1);
  }
  var al = !1;
  function lo() {
    var l = al;
    return al = !1, l;
  }
  function _n(l, t, u) {
    if ($d(t))
      if (u === null) l.removeAttribute(t);
      else {
        switch (typeof u) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var e = t.toLowerCase().slice(0, 5);
            if (e !== "data-" && e !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, u);
      }
  }
  function bn(l, t, u) {
    if (u === null) l.removeAttribute(t);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, u);
    }
  }
  function iu(l, t, u, e) {
    if (e === null) l.removeAttribute(u);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(u);
          return;
      }
      l.setAttributeNS(t, u, e);
    }
  }
  function _t(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function to(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Wd(l, t, u) {
    var e = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof e < "u" && typeof e.get == "function" && typeof e.set == "function") {
      var a = e.get, n = e.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return a.call(this);
        },
        set: function(i) {
          u = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: e.enumerable
      }), {
        getValue: function() {
          return u;
        },
        setValue: function(i) {
          u = "" + i;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function Ii(l) {
    if (!l._valueTracker) {
      var t = to(l) ? "checked" : "value";
      l._valueTracker = Wd(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function uo(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var u = t.getValue(), e = "";
    return l && (e = to(l) ? l.checked ? "true" : "false" : l.value), l = e, l !== u ? (t.setValue(l), !0) : !1;
  }
  var Fd = /[\n"\\]/g;
  function Mt(l) {
    return l.replace(
      Fd,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ki(l, t, u, e, a, n, i, f) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + _t(t)) : l.value !== "" + _t(t) && (l.value = "" + _t(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? Pi(l, _t(l.value)) : Pi(l, _t(t)) : u != null ? Pi(l, _t(u)) : e != null && l.removeAttribute("value"), a == null && n != null && (l.defaultChecked = !!n), a != null && (l.checked = a && typeof a != "function" && typeof a != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.name = "" + _t(f) : l.removeAttribute("name");
  }
  function eo(l, t, u, e, a, n, i, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || u != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Ii(l);
        return;
      }
      u = u != null ? "" + _t(u) : "", t = t != null ? "" + _t(t) : u, f || t === l.value || (l.value = t), l.defaultValue = t;
    }
    e = e ?? a, e = typeof e != "function" && typeof e != "symbol" && !!e, l.checked = f ? l.checked : !!e, l.defaultChecked = !!e, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), Ii(l);
  }
  function Pi(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Oe(l, t, u, e) {
    if (l = l.options, t) {
      t = {};
      for (var a = 0; a < u.length; a++)
        t["$" + u[a]] = !0;
      for (u = 0; u < l.length; u++)
        a = t.hasOwnProperty("$" + l[u].value), l[u].selected !== a && (l[u].selected = a), a && e && (l[u].defaultSelected = !0);
    } else {
      for (u = "" + _t(u), t = null, a = 0; a < l.length; a++) {
        if (l[a].value === u) {
          l[a].selected = !0, e && (l[a].defaultSelected = !0);
          return;
        }
        t !== null || l[a].disabled || (t = l[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ao(l, t, u) {
    if (t != null && (t = "" + _t(t), t !== l.value && (l.value = t), u == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = u != null ? "" + _t(u) : "";
  }
  function no(l, t, u, e) {
    if (t == null) {
      if (e != null) {
        if (u != null) throw Error(r(92));
        if (il(e)) {
          if (1 < e.length) throw Error(r(93));
          e = e[0];
        }
        u = e;
      }
      u == null && (u = ""), t = u;
    }
    u = _t(t), l.defaultValue = u, e = l.textContent, e === u && e !== "" && e !== null && (l.value = e), Ii(l);
  }
  function Ne(l, t) {
    if (t) {
      var u = l.firstChild;
      if (u && u === l.lastChild && u.nodeType === 3) {
        u.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Id = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function io(l, t, u) {
    var e = t.indexOf("--") === 0;
    u == null || typeof u == "boolean" || u === "" ? e ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : e ? l.setProperty(t, u) : typeof u != "number" || u === 0 || Id.has(t) ? t === "float" ? l.cssFloat = u : l[t] = ("" + u).trim() : l[t] = u + "px";
  }
  function fo(l, t, u) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (l = l.style, u != null) {
      for (var e in u)
        !u.hasOwnProperty(e) || t != null && t.hasOwnProperty(e) || (e.indexOf("--") === 0 ? l.setProperty(e, "") : e === "float" ? l.cssFloat = "" : l[e] = "", al = !0);
      for (var a in t)
        e = t[a], t.hasOwnProperty(a) && u[a] !== e && (io(l, a, e), al = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && io(l, n, t[n]);
  }
  function lf(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var kd = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Pd = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Tn(l) {
    return Pd.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function wt() {
  }
  var tf = null;
  function uf(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Ae = null, pe = null;
  function co(l) {
    var t = Te(l);
    if (t && (l = t.stateNode)) {
      var u = l[st] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (ki(
            l,
            u.value,
            u.defaultValue,
            u.defaultValue,
            u.checked,
            u.defaultChecked,
            u.type,
            u.name
          ), t = u.name, u.type === "radio" && t != null) {
            for (u = l; u.parentNode; ) u = u.parentNode;
            for (u = u.querySelectorAll(
              'input[name="' + Mt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < u.length; t++) {
              var e = u[t];
              if (e !== l && e.form === l.form) {
                var a = e[st] || null;
                if (!a) throw Error(r(90));
                ki(
                  e,
                  a.value,
                  a.defaultValue,
                  a.defaultValue,
                  a.checked,
                  a.defaultChecked,
                  a.type,
                  a.name
                );
              }
            }
            for (t = 0; t < u.length; t++)
              e = u[t], e.form === l.form && uo(e);
          }
          break l;
        case "textarea":
          ao(l, u.value, u.defaultValue);
          break l;
        case "select":
          t = u.value, t != null && Oe(l, !!u.multiple, t, !1);
      }
    }
  }
  var ef = !1;
  function so(l, t, u) {
    if (ef) return l(t, u);
    ef = !0;
    try {
      var e = l(t);
      return e;
    } finally {
      if (ef = !1, (Ae !== null || pe !== null) && (Ti(), Ae && (t = Ae, l = pe, pe = Ae = null, co(t), l)))
        for (t = 0; t < l.length; t++) co(l[t]);
    }
  }
  function ha(l, t) {
    var u = l.stateNode;
    if (u === null) return null;
    var e = u[st] || null;
    if (e === null) return null;
    u = e[t];
    l: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (e = !e.disabled) || (l = l.type, e = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !e;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (u && typeof u != "function")
      throw Error(
        r(231, t, typeof u)
      );
    return u;
  }
  var fu = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), af = !1;
  if (fu)
    try {
      var ga = {};
      Object.defineProperty(ga, "passive", {
        get: function() {
          af = !0;
        }
      }), window.addEventListener("test", ga, ga), window.removeEventListener("test", ga, ga);
    } catch {
      af = !1;
    }
  var zu = null, nf = null, En = null;
  function oo() {
    if (En) return En;
    var l, t = nf, u = t.length, e, a = "value" in zu ? zu.value : zu.textContent, n = a.length;
    for (l = 0; l < u && t[l] === a[l]; l++) ;
    var i = u - l;
    for (e = 1; e <= i && t[u - e] === a[n - e]; e++) ;
    return En = a.slice(l, 1 < e ? 1 - e : void 0);
  }
  function zn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function On() {
    return !0;
  }
  function ro() {
    return !1;
  }
  function at(l) {
    function t(u, e, a, n, i) {
      this._reactName = u, this._targetInst = a, this.type = e, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var f in l)
        l.hasOwnProperty(f) && (u = l[f], this[f] = u ? u(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? On : ro, this.isPropagationStopped = ro, this;
    }
    return J(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var u = this.nativeEvent;
        u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1), this.isDefaultPrevented = On);
      },
      stopPropagation: function() {
        var u = this.nativeEvent;
        u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0), this.isPropagationStopped = On);
      },
      persist: function() {
      },
      isPersistent: On
    }), t;
  }
  var Ou = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Nn = at(Ou), Sa = J({}, Ou, { view: 0, detail: 0 }), lv = at(Sa), ff, cf, _a, An = J({}, Sa, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: of,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== _a && (_a && l.type === "mousemove" ? (ff = l.screenX - _a.screenX, cf = l.screenY - _a.screenY) : cf = ff = 0, _a = l), ff);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : cf;
    }
  }), mo = at(An), tv = J({}, An, { dataTransfer: 0 }), uv = at(tv), ev = J({}, Sa, { relatedTarget: 0 }), sf = at(ev), av = J({}, Ou, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), nv = at(av), iv = J({}, Ou, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), fv = at(iv), cv = J({}, Ou, { data: 0 }), vo = at(cv), sv = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, ov = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, rv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function mv(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = rv[l]) ? !!t[l] : !1;
  }
  function of() {
    return mv;
  }
  var dv = J({}, Sa, {
    key: function(l) {
      if (l.key) {
        var t = sv[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = zn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? ov[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: of,
    charCode: function(l) {
      return l.type === "keypress" ? zn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? zn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), vv = at(dv), yv = J({}, An, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), yo = at(yv), hv = J({}, Ou, { submitter: 0 }), gv = at(hv), Sv = J({}, Sa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: of
  }), _v = at(Sv), bv = J({}, Ou, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Tv = at(bv), Ev = J({}, An, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), zv = at(Ev), Ov = J({}, Ou, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Nv = at(Ov), Av = [9, 13, 27, 32], rf = fu && "CompositionEvent" in window, ba = null;
  fu && "documentMode" in document && (ba = document.documentMode);
  var pv = fu && "TextEvent" in window && !ba, ho = fu && (!rf || ba && 8 < ba && 11 >= ba), go = " ", So = !1;
  function _o(l, t) {
    switch (l) {
      case "keyup":
        return Av.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function bo(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var De = !1;
  function Dv(l, t) {
    switch (l) {
      case "compositionend":
        return bo(t);
      case "keypress":
        return t.which !== 32 ? null : (So = !0, go);
      case "textInput":
        return l = t.data, l === go && So ? null : l;
      default:
        return null;
    }
  }
  function Mv(l, t) {
    if (De)
      return l === "compositionend" || !rf && _o(l, t) ? (l = oo(), En = nf = zu = null, De = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return ho && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Uv = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function To(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!Uv[l.type] : t === "textarea";
  }
  function Eo(l, t, u, e) {
    Ae ? pe ? pe.push(e) : pe = [e] : Ae = e, t = pi(t, "onChange"), 0 < t.length && (u = new Nn(
      "onChange",
      "change",
      null,
      u,
      e
    ), l.push({ event: u, listeners: t }));
  }
  var Ta = null, Ea = null;
  function Cv(l) {
    s0(l, 0);
  }
  function pn(l) {
    var t = ya(l);
    if (uo(t)) return l;
  }
  function zo(l, t) {
    if (l === "change") return t;
  }
  var Oo = !1;
  if (fu) {
    var mf;
    if (fu) {
      var df = "oninput" in document;
      if (!df) {
        var No = document.createElement("div");
        No.setAttribute("oninput", "return;"), df = typeof No.oninput == "function";
      }
      mf = df;
    } else mf = !1;
    Oo = mf && (!document.documentMode || 9 < document.documentMode);
  }
  function Ao() {
    Ta && (Ta.detachEvent("onpropertychange", po), Ea = Ta = null);
  }
  function po(l) {
    if (l.propertyName === "value" && pn(Ea)) {
      var t = [];
      Eo(
        t,
        Ea,
        l,
        uf(l)
      ), so(Cv, t);
    }
  }
  function Rv(l, t, u) {
    l === "focusin" ? (Ao(), Ta = t, Ea = u, Ta.attachEvent("onpropertychange", po)) : l === "focusout" && Ao();
  }
  function Hv(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return pn(Ea);
  }
  function jv(l, t) {
    if (l === "click") return pn(t);
  }
  function qv(l, t) {
    if (l === "input" || l === "change")
      return pn(t);
  }
  function Bv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var bt = typeof Object.is == "function" ? Object.is : Bv;
  function za(l, t) {
    if (bt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var u = Object.keys(l), e = Object.keys(t);
    if (u.length !== e.length) return !1;
    for (e = 0; e < u.length; e++) {
      var a = u[e];
      if (!Ki.call(t, a) || !bt(l[a], t[a]))
        return !1;
    }
    return !0;
  }
  function vf(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function Do(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Mo(l, t) {
    var u = Do(l);
    l = 0;
    for (var e; u; ) {
      if (u.nodeType === 3) {
        if (e = l + u.textContent.length, l <= t && e >= t)
          return { node: u, offset: t - l };
        l = e;
      }
      l: {
        for (; u; ) {
          if (u.nextSibling) {
            u = u.nextSibling;
            break l;
          }
          u = u.parentNode;
        }
        u = void 0;
      }
      u = Do(u);
    }
  }
  function Uo(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Uo(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Co(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = vf(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var u = typeof t.contentWindow.location.href == "string";
      } catch {
        u = !1;
      }
      if (u) l = t.contentWindow;
      else break;
      t = vf(l.document);
    }
    return t;
  }
  function yf(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var Yv = fu && "documentMode" in document && 11 >= document.documentMode, Me = null, hf = null, Oa = null, gf = !1;
  function Ro(l, t, u) {
    var e = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
    gf || Me == null || Me !== vf(e) || (e = Me, "selectionStart" in e && yf(e) ? e = { start: e.selectionStart, end: e.selectionEnd } : (e = (e.ownerDocument && e.ownerDocument.defaultView || window).getSelection(), e = {
      anchorNode: e.anchorNode,
      anchorOffset: e.anchorOffset,
      focusNode: e.focusNode,
      focusOffset: e.focusOffset
    }), Oa && za(Oa, e) || (Oa = e, e = pi(hf, "onSelect"), 0 < e.length && (t = new Nn(
      "onSelect",
      "select",
      null,
      t,
      u
    ), l.push({ event: t, listeners: e }), t.target = Me)));
  }
  function ku(l, t) {
    var u = {};
    return u[l.toLowerCase()] = t.toLowerCase(), u["Webkit" + l] = "webkit" + t, u["Moz" + l] = "moz" + t, u;
  }
  var Ue = {
    animationend: ku("Animation", "AnimationEnd"),
    animationiteration: ku("Animation", "AnimationIteration"),
    animationstart: ku("Animation", "AnimationStart"),
    transitionrun: ku("Transition", "TransitionRun"),
    transitionstart: ku("Transition", "TransitionStart"),
    transitioncancel: ku("Transition", "TransitionCancel"),
    transitionend: ku("Transition", "TransitionEnd")
  }, Sf = {}, Ho = {};
  fu && (Ho = document.createElement("div").style, "AnimationEvent" in window || (delete Ue.animationend.animation, delete Ue.animationiteration.animation, delete Ue.animationstart.animation), "TransitionEvent" in window || delete Ue.transitionend.transition);
  function Pu(l) {
    if (Sf[l]) return Sf[l];
    if (!Ue[l]) return l;
    var t = Ue[l], u;
    for (u in t)
      if (t.hasOwnProperty(u) && u in Ho)
        return Sf[l] = t[u];
    return l;
  }
  var jo = Pu("animationend"), qo = Pu("animationiteration"), Bo = Pu("animationstart"), xv = Pu("transitionrun"), Gv = Pu("transitionstart"), Qv = Pu("transitioncancel"), Yo = Pu("transitionend"), xo = /* @__PURE__ */ new Map(), _f = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  _f.push("scrollEnd");
  function Gt(l, t) {
    xo.set(l, t), Iu(t, [l]);
  }
  var Xv = 0;
  function cu(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Vt.identifierPrefix;
    var u = Xv++;
    return l = "_" + l + "t_" + u.toString(32) + "_", t.autoName = l;
  }
  function Go(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, u = Fe;
    if (u !== null)
      for (var e = 0; e < u.length; e++) {
        var a = l[u[e]];
        if (a != null) {
          if (a === "none") return "none";
          t = t == null ? a : t + (" " + a);
        }
      }
    return t ?? l.default;
  }
  function su(l, t) {
    return l = Go(l), t = Go(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var Dn = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, Ut = [], Ce = 0, bf = 0;
  function Mn() {
    for (var l = Ce, t = bf = Ce = 0; t < l; ) {
      var u = Ut[t];
      Ut[t++] = null;
      var e = Ut[t];
      Ut[t++] = null;
      var a = Ut[t];
      Ut[t++] = null;
      var n = Ut[t];
      if (Ut[t++] = null, e !== null && a !== null) {
        var i = e.pending;
        i === null ? a.next = a : (a.next = i.next, i.next = a), e.pending = a;
      }
      n !== 0 && Qo(u, a, n);
    }
  }
  function Un(l, t, u, e) {
    Ut[Ce++] = l, Ut[Ce++] = t, Ut[Ce++] = u, Ut[Ce++] = e, bf |= e, l.lanes |= e, l = l.alternate, l !== null && (l.lanes |= e);
  }
  function Tf(l, t, u, e) {
    return Un(l, t, u, e), Cn(l);
  }
  function le(l, t) {
    return Un(l, null, null, t), Cn(l);
  }
  function Qo(l, t, u) {
    l.lanes |= u;
    var e = l.alternate;
    e !== null && (e.lanes |= u);
    for (var a = !1, n = l.return; n !== null; )
      n.childLanes |= u, e = n.alternate, e !== null && (e.childLanes |= u), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (a = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, a && t !== null && (a = 31 - St(u), l = n.hiddenUpdates, e = l[a], e === null ? l[a] = [t] : e.push(t), t.lane = u | 536870912), n) : null;
  }
  function Cn(l) {
    if (50 < Ja)
      throw Ja = 0, bi = null, Error(r(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Re = {};
  function Zv(l, t, u, e) {
    this.tag = l, this.key = u, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = e, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ot(l, t, u, e) {
    return new Zv(l, t, u, e);
  }
  function Ef(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function ou(l, t) {
    var u = l.alternate;
    return u === null ? (u = ot(
      l.tag,
      t,
      l.key,
      l.mode
    ), u.elementType = l.elementType, u.type = l.type, u.stateNode = l.stateNode, u.alternate = l, l.alternate = u) : (u.pendingProps = t, u.type = l.type, u.flags = 0, u.subtreeFlags = 0, u.deletions = null), u.flags = l.flags & 1206910976, u.childLanes = l.childLanes, u.lanes = l.lanes, u.child = l.child, u.memoizedProps = l.memoizedProps, u.memoizedState = l.memoizedState, u.updateQueue = l.updateQueue, t = l.dependencies, u.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, u.sibling = l.sibling, u.index = l.index, u.ref = l.ref, u.refCleanup = l.refCleanup, u;
  }
  function Xo(l, t) {
    l.flags &= 1206910978;
    var u = l.alternate;
    return u === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = u.childLanes, l.lanes = u.lanes, l.child = u.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = u.memoizedProps, l.memoizedState = u.memoizedState, l.updateQueue = u.updateQueue, l.type = u.type, t = u.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Rn(l, t, u, e, a, n) {
    var i = 0;
    if (e = l, typeof e == "function") Ef(e) && (i = 1);
    else if (typeof e == "string")
      i = hh(
        l,
        u,
        Jt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (e) {
        case x:
          return l = ot(31, u, t, a), l.elementType = x, l.lanes = n, l;
        case Dl:
          return te(u.children, a, n, t);
        case Bl:
          i = 8, a |= 24;
          break;
        case ct:
          return l = ot(12, u, t, a | 2), l.elementType = ct, l.lanes = n, l;
        case Y:
          return l = ot(13, u, t, a), l.elementType = Y, l.lanes = n, l;
        case Q:
          return l = ot(19, u, t, a), l.elementType = Q, l.lanes = n, l;
        case Hl:
        case o:
          return l = a | 32, l = ot(30, u, t, l), l.elementType = o, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Al:
                i = 10;
                break l;
              case xt:
                i = 9;
                break l;
              case N:
                i = 11;
                break l;
              case nl:
                i = 14;
                break l;
              case K:
                i = 16, e = null;
                break l;
            }
          i = 29, u = Error(
            r(130, l === null ? "null" : typeof l, "")
          ), e = null;
      }
    return t = ot(i, u, t, a), t.elementType = l, t.type = e, t.lanes = n, t;
  }
  function te(l, t, u, e) {
    return l = ot(7, l, e, t), l.lanes = u, l;
  }
  function zf(l, t, u) {
    return l = ot(6, l, null, t), l.lanes = u, l;
  }
  function Zo(l) {
    var t = ot(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Of(l, t, u) {
    return t = ot(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = u, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var Vo = /* @__PURE__ */ new WeakMap();
  function Ct(l, t) {
    if (typeof l == "object" && l !== null) {
      var u = Vo.get(l);
      return u !== void 0 ? u : (t = {
        value: l,
        source: t,
        stack: Bs(t)
      }, Vo.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Bs(t)
    };
  }
  var He = [], je = 0, Hn = null, Na = 0, Rt = [], Ht = 0, Nu = null, $t = 1, Wt = "";
  function ru(l, t) {
    He[je++] = Na, He[je++] = Hn, Hn = l, Na = t;
  }
  function Lo(l, t, u) {
    Rt[Ht++] = $t, Rt[Ht++] = Wt, Rt[Ht++] = Nu, Nu = l;
    var e = $t;
    l = Wt;
    var a = 32 - St(e) - 1;
    e &= ~(1 << a), u += 1;
    var n = 32 - St(t) + a;
    if (30 < n) {
      var i = a - a % 5;
      n = (e & (1 << i) - 1).toString(32), e >>= i, a -= i, $t = 1 << 32 - St(t) + a | u << a | e, Wt = n + l;
    } else
      $t = 1 << n | u << a | e, Wt = l;
  }
  function jn(l) {
    l.return !== null && (ru(l, 1), Lo(l, 1, 0));
  }
  function Nf(l) {
    for (; l === Hn; )
      Hn = He[--je], He[je] = null, Na = He[--je], He[je] = null;
    for (; l === Nu; )
      Nu = Rt[--Ht], Rt[Ht] = null, Wt = Rt[--Ht], Rt[Ht] = null, $t = Rt[--Ht], Rt[Ht] = null;
  }
  function Ko(l, t) {
    Rt[Ht++] = $t, Rt[Ht++] = Wt, Rt[Ht++] = Nu, $t = t.id, Wt = t.overflow, Nu = l;
  }
  var xl = null, gl = null, w = !1, Au = null, jt = !1, Af = Error(r(519));
  function pu(l) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Aa(Ct(t, l)), Af;
  }
  function Jo(l) {
    var t = l.stateNode, u = l.type, e = l.memoizedProps;
    switch (t[Jl] = l, t[st] = e, u) {
      case "dialog":
        F("cancel", t), F("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        F("load", t);
        break;
      case "video":
      case "audio":
        for (u = 0; u < $a.length; u++)
          F($a[u], t);
        break;
      case "source":
        F("error", t);
        break;
      case "img":
      case "image":
      case "link":
        F("error", t), F("load", t);
        break;
      case "details":
        F("toggle", t);
        break;
      case "input":
        F("invalid", t), eo(
          t,
          e.value,
          e.defaultValue,
          e.checked,
          e.defaultChecked,
          e.type,
          e.name,
          !0
        );
        break;
      case "select":
        F("invalid", t);
        break;
      case "textarea":
        F("invalid", t), no(t, e.value, e.defaultValue, e.children);
    }
    u = e.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || t.textContent === "" + u || e.suppressHydrationWarning === !0 || d0(t.textContent, u) ? (e.popover != null && (F("beforetoggle", t), F("toggle", t)), e.onScroll != null && F("scroll", t), e.onScrollEnd != null && F("scrollend", t), e.onClick != null && (t.onclick = wt), t = !0) : t = !1, t || pu(l, !0);
  }
  function qn(l) {
    for (xl = l.return; xl; )
      switch (xl.tag) {
        case 5:
        case 31:
        case 13:
          jt = !1;
          return;
        case 27:
        case 3:
          jt = !0;
          return;
        default:
          xl = xl.return;
      }
  }
  function qe(l) {
    if (l !== xl) return !1;
    if (!w) return qn(l), w = !0, !1;
    var t = l.tag, u;
    if ((u = t !== 3 && t !== 27) && ((u = t === 5) && (u = l.type, u = !(u !== "form" && u !== "button") || us(l.type, l.memoizedProps)), u = !u), u && gl && pu(l), qn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      gl = R0(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      gl = R0(l);
    } else
      t === 27 ? (t = gl, Vu(l.type) ? (l = rs, rs = null, gl = l) : gl = t) : gl = xl ? Bt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ue() {
    gl = xl = null, w = !1;
  }
  function pf() {
    var l = Au;
    return l !== null && (dt === null ? dt = l : dt.push.apply(
      dt,
      l
    ), Au = null), l;
  }
  function Aa(l) {
    Au === null ? Au = [l] : Au.push(l);
  }
  var Df = Kt(null), ee = null, mu = null;
  function Du(l, t, u) {
    hl(Df, t._currentValue), t._currentValue = u;
  }
  function du(l) {
    l._currentValue = Df.current, Kl(Df);
  }
  function Bn(l, t, u) {
    for (; l !== null; ) {
      var e = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, e !== null && (e.childLanes |= t)) : e !== null && (e.childLanes & t) !== t && (e.childLanes |= t), l === u) break;
      l = l.return;
    }
  }
  function Mf(l, t, u, e) {
    var a = l.child;
    for (a !== null && (a.return = l); a !== null; ) {
      var n = a.dependencies;
      if (n !== null) {
        var i = a.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var f = n;
          n = a;
          for (var c = 0; c < t.length; c++)
            if (f.context === t[c]) {
              n.lanes |= u, f = n.alternate, f !== null && (f.lanes |= u), Bn(
                n.return,
                u,
                l
              ), e || (i = null);
              break l;
            }
          n = f.next;
        }
      } else if (a.tag === 18) {
        if (i = a.return, i === null) throw Error(r(341));
        i.lanes |= u, n = i.alternate, n !== null && (n.lanes |= u), Bn(i, u, l), i = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= u, i = a.alternate, i !== null && (i.lanes |= u), Bn(
          a.return,
          u,
          l
        ), i = a.child, i = i !== null ? i.sibling : null) : i = a.child;
      if (i !== null) i.return = a;
      else
        for (i = a; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (a = i.sibling, a !== null) {
            a.return = i.return, i = a;
            break;
          }
          i = i.return;
        }
      a = i;
    }
  }
  function ae(l, t, u, e) {
    l = null;
    for (var a = t, n = !1; a !== null; ) {
      if (!n) {
        if ((a.flags & 524288) !== 0) n = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var i = a.alternate;
        if (i === null) throw Error(r(387));
        if (i = i.memoizedProps, i !== null) {
          var f = a.type;
          bt(a.pendingProps.value, i.value) || (l !== null ? l.push(f) : l = [f]);
        }
      } else if (a === sn.current) {
        if (i = a.alternate, i === null) throw Error(r(387));
        i.memoizedState.memoizedState !== a.memoizedState.memoizedState && (l !== null ? l.push(ia) : l = [ia]);
      }
      a = a.return;
    }
    return l !== null && Mf(
      t,
      l,
      u,
      e
    ), t.flags |= 262144, l !== null;
  }
  function Yn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!bt(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function ne(l) {
    ee = l, mu = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function wl(l) {
    return wo(ee, l);
  }
  function xn(l, t) {
    return ee === null && ne(l), wo(l, t);
  }
  function wo(l, t) {
    var u = t._currentValue;
    if (t = { context: t, memoizedValue: u, next: null }, mu === null) {
      if (l === null) throw Error(r(308));
      mu = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else mu = mu.next = t;
    return u;
  }
  var Vv = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(u, e) {
        l.push(e);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(u) {
        return u();
      });
    };
  }, Lv = m.unstable_scheduleCallback, Kv = m.unstable_NormalPriority, Ml = {
    $$typeof: Al,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Uf() {
    return {
      controller: new Vv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function pa(l) {
    l.refCount--, l.refCount === 0 && Lv(Kv, function() {
      l.controller.abort();
    });
  }
  function $o(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var u = l.transitionTypes;
      for (u === null && (u = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var e = t[l];
        u.indexOf(e) === -1 && u.push(e);
      }
    }
  }
  var Da = null;
  function Jv(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Ma = null, Cf = 0, ie = 0, Be = null;
  function wv(l, t) {
    if (Ma === null) {
      var u = Ma = [];
      Cf = 0, ie = wc(), Be = {
        status: "pending",
        value: void 0,
        then: function(e) {
          u.push(e);
        }
      };
    }
    return Cf++, t.then(Wo, Wo), t;
  }
  function Wo() {
    if (--Cf === 0 && (Da = null, Ma !== null)) {
      Be !== null && (Be.status = "fulfilled");
      var l = Ma;
      Ma = null, ie = 0, Be = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function $v(l, t) {
    var u = [], e = {
      status: "pending",
      value: null,
      reason: null,
      then: function(a) {
        u.push(a);
      }
    };
    return l.then(
      function() {
        e.status = "fulfilled", e.value = t;
        for (var a = 0; a < u.length; a++) (0, u[a])(t);
      },
      function(a) {
        for (e.status = "rejected", e.reason = a, a = 0; a < u.length; a++)
          (0, u[a])(void 0);
      }
    ), e;
  }
  var Fo = U.S;
  U.S = function(l, t) {
    if (Zm = ht(), typeof t == "object" && t !== null && typeof t.then == "function" && wv(l, t), Da !== null)
      for (var u = la; u !== null; )
        $o(u, Da), u = u.next;
    if (u = l.types, u !== null) {
      for (var e = la; e !== null; )
        $o(e, u), e = e.next;
      if (ie !== 0) {
        e = Da, e === null && (e = Da = []);
        for (var a = 0; a < u.length; a++) {
          var n = u[a];
          e.indexOf(n) === -1 && e.push(n);
        }
      }
    }
    Fo !== null && Fo(l, t);
  };
  var fe = Kt(null);
  function Rf() {
    var l = fe.current;
    return l !== null ? l : yl.pooledCache;
  }
  function Gn(l, t) {
    t === null ? hl(fe, fe.current) : hl(fe, t.pool);
  }
  function Io() {
    var l = Rf();
    return l === null ? null : { parent: Ml._currentValue, pool: l };
  }
  var Ye = Error(r(460)), Hf = Error(r(474)), Qn = Error(r(542)), Xn = { then: function() {
  } };
  function ko(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Po(l, t, u) {
    switch (u = l[u], u === void 0 ? l.push(t) : u !== t && (t.then(wt, wt), t = u), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, tr(l), l === void 0 && !("reason" in t) ? Error(r(600)) : l;
      default:
        if (typeof t.status == "string") t.then(wt, wt);
        else {
          if (l = yl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(r(482));
          l = t, l.status = "pending", l.then(
            function(e) {
              if (t.status === "pending") {
                var a = t;
                a.status = "fulfilled", a.value = e;
              }
            },
            function(e) {
              if (t.status === "pending") {
                var a = t;
                a.status = "rejected", a.reason = e;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, tr(l), l;
        }
        throw se = t, Ye;
    }
  }
  function ce(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (u) {
      throw u !== null && typeof u == "object" && typeof u.then == "function" ? (se = u, Ye) : u;
    }
  }
  var se = null;
  function lr() {
    if (se === null) throw Error(r(459));
    var l = se;
    return se = null, l;
  }
  function tr(l) {
    if (l === Ye || l === Qn)
      throw Error(r(483));
  }
  var xe = null, Ua = 0;
  function Zn(l) {
    var t = Ua;
    return Ua += 1, xe === null && (xe = []), Po(xe, l, t);
  }
  function Mu(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Vn(l, t) {
    throw t.$$typeof === tl ? Error(r(525)) : (l = Object.prototype.toString.call(t), Error(
      r(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function ur(l) {
    function t(v, s) {
      if (l) {
        var h = v.deletions;
        h === null ? (v.deletions = [s], v.flags |= 16) : h.push(s);
      }
    }
    function u(v, s) {
      if (!l) return null;
      for (; s !== null; )
        t(v, s), s = s.sibling;
      return null;
    }
    function e(v) {
      for (var s = /* @__PURE__ */ new Map(); v !== null; )
        v.key === null ? s.set(v.index, v) : s.set(v.key, v), v = v.sibling;
      return s;
    }
    function a(v, s) {
      return v = ou(v, s), v.index = 0, v.sibling = null, v;
    }
    function n(v, s, h) {
      return v.index = h, l ? (h = v.alternate, h !== null ? (h = h.index, h < s ? (v.flags |= 2, s) : h) : (v.flags |= 134217730, s)) : (v.flags |= 1048576, s);
    }
    function i(v) {
      return l && v.alternate === null && (v.flags |= 134217730), v;
    }
    function f(v, s, h, b) {
      return s === null || s.tag !== 6 ? (s = zf(h, v.mode, b), s.return = v, s) : (s = a(s, h), s.return = v, s);
    }
    function c(v, s, h, b) {
      var p = h.type;
      return p === Dl ? (v = S(
        v,
        s,
        h.props.children,
        b,
        h.key
      ), Mu(v, h), v) : s !== null && (s.elementType === p || typeof p == "object" && p !== null && p.$$typeof === K && ce(p) === s.type) ? (s = a(s, h.props), Mu(s, h), s.return = v, s) : (s = Rn(
        h.type,
        h.key,
        h.props,
        null,
        v.mode,
        b
      ), Mu(s, h), s.return = v, s);
    }
    function y(v, s, h, b) {
      return s === null || s.tag !== 4 || s.stateNode.containerInfo !== h.containerInfo || s.stateNode.implementation !== h.implementation ? (s = Of(h, v.mode, b), s.return = v, s) : (s = a(s, h.children || []), s.return = v, s);
    }
    function S(v, s, h, b, p) {
      return s === null || s.tag !== 7 ? (s = te(
        h,
        v.mode,
        b,
        p
      ), s.return = v, s) : (s = a(s, h), s.return = v, s);
    }
    function T(v, s, h) {
      if (typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint")
        return s = zf(
          "" + s,
          v.mode,
          h
        ), s.return = v, s;
      if (typeof s == "object" && s !== null) {
        switch (s.$$typeof) {
          case Dt:
            return h = Rn(
              s.type,
              s.key,
              s.props,
              null,
              v.mode,
              h
            ), Mu(h, s), h.return = v, h;
          case et:
            return s = Of(
              s,
              v.mode,
              h
            ), s.return = v, s;
          case K:
            return s = ce(s), T(v, s, h);
        }
        if (il(s) || R(s))
          return s = te(
            s,
            v.mode,
            h,
            null
          ), s.return = v, s;
        if (typeof s.then == "function")
          return T(v, Zn(s), h);
        if (s.$$typeof === Al)
          return T(
            v,
            xn(v, s),
            h
          );
        Vn(v, s);
      }
      return null;
    }
    function d(v, s, h, b) {
      var p = s !== null ? s.key : null;
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return p !== null ? null : f(v, s, "" + h, b);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Dt:
            return h.key === p ? c(v, s, h, b) : null;
          case et:
            return h.key === p ? y(v, s, h, b) : null;
          case K:
            return h = ce(h), d(v, s, h, b);
        }
        if (il(h) || R(h))
          return p !== null ? null : S(v, s, h, b, null);
        if (typeof h.then == "function")
          return d(
            v,
            s,
            Zn(h),
            b
          );
        if (h.$$typeof === Al)
          return d(
            v,
            s,
            xn(v, h),
            b
          );
        Vn(v, h);
      }
      return null;
    }
    function g(v, s, h, b, p) {
      if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
        return v = v.get(h) || null, f(s, v, "" + b, p);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Dt:
            return v = v.get(
              b.key === null ? h : b.key
            ) || null, c(s, v, b, p);
          case et:
            return v = v.get(
              b.key === null ? h : b.key
            ) || null, y(s, v, b, p);
          case K:
            return b = ce(b), g(
              v,
              s,
              h,
              b,
              p
            );
        }
        if (il(b) || R(b))
          return v = v.get(h) || null, S(s, v, b, p, null);
        if (typeof b.then == "function")
          return g(
            v,
            s,
            h,
            Zn(b),
            p
          );
        if (b.$$typeof === Al)
          return g(
            v,
            s,
            h,
            xn(s, b),
            p
          );
        Vn(s, b);
      }
      return null;
    }
    function O(v, s, h, b) {
      for (var p = null, k = null, H = s, G = s = 0, Rl = null; H !== null && G < h.length; G++) {
        H.index > G ? (Rl = H, H = null) : Rl = H.sibling;
        var ll = d(
          v,
          H,
          h[G],
          b
        );
        if (ll === null) {
          H === null && (H = Rl);
          break;
        }
        l && H && ll.alternate === null && t(v, H), s = n(ll, s, G), k === null ? p = ll : k.sibling = ll, k = ll, H = Rl;
      }
      if (G === h.length)
        return u(v, H), w && ru(v, G), p;
      if (H === null) {
        for (; G < h.length; G++)
          H = T(v, h[G], b), H !== null && (s = n(
            H,
            s,
            G
          ), k === null ? p = H : k.sibling = H, k = H);
        return w && ru(v, G), p;
      }
      for (H = e(H); G < h.length; G++)
        Rl = g(
          H,
          v,
          G,
          h[G],
          b
        ), Rl !== null && (l && (ll = Rl.alternate, ll !== null && H.delete(ll.key === null ? G : ll.key)), s = n(
          Rl,
          s,
          G
        ), k === null ? p = Rl : k.sibling = Rl, k = Rl);
      return l && H.forEach(function($u) {
        return t(v, $u);
      }), w && ru(v, G), p;
    }
    function M(v, s, h, b) {
      if (h == null) throw Error(r(151));
      for (var p = null, k = null, H = s, G = s = 0, Rl = null, ll = h.next(); H !== null && !ll.done; G++, ll = h.next()) {
        H.index > G ? (Rl = H, H = null) : Rl = H.sibling;
        var $u = d(v, H, ll.value, b);
        if ($u === null) {
          H === null && (H = Rl);
          break;
        }
        l && H && $u.alternate === null && t(v, H), s = n($u, s, G), k === null ? p = $u : k.sibling = $u, k = $u, H = Rl;
      }
      if (ll.done)
        return u(v, H), w && ru(v, G), p;
      if (H === null) {
        for (; !ll.done; G++, ll = h.next())
          ll = T(v, ll.value, b), ll !== null && (s = n(ll, s, G), k === null ? p = ll : k.sibling = ll, k = ll);
        return w && ru(v, G), p;
      }
      for (H = e(H); !ll.done; G++, ll = h.next())
        ll = g(H, v, G, ll.value, b), ll !== null && (l && (Rl = ll.alternate, Rl !== null && H.delete(
          Rl.key === null ? G : Rl.key
        )), s = n(ll, s, G), k === null ? p = ll : k.sibling = ll, k = ll);
      return l && H.forEach(function(Dh) {
        return t(v, Dh);
      }), w && ru(v, G), p;
    }
    function L(v, s, h, b) {
      if (typeof h == "object" && h !== null && h.type === Dl && h.key === null && h.props.ref === void 0 && (h = h.props.children), typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Dt:
            l: {
              for (var p = h.key; s !== null; ) {
                if (s.key === p) {
                  if (p = h.type, p === Dl) {
                    if (s.tag === 7) {
                      u(
                        v,
                        s.sibling
                      ), b = a(
                        s,
                        h.props.children
                      ), Mu(b, h), b.return = v, v = b;
                      break l;
                    }
                  } else if (s.elementType === p || typeof p == "object" && p !== null && p.$$typeof === K && ce(p) === s.type) {
                    u(
                      v,
                      s.sibling
                    ), b = a(s, h.props), Mu(b, h), b.return = v, v = b;
                    break l;
                  }
                  u(v, s);
                  break;
                } else t(v, s);
                s = s.sibling;
              }
              h.type === Dl ? (b = te(
                h.props.children,
                v.mode,
                b,
                h.key
              ), Mu(b, h), b.return = v, v = b) : (b = Rn(
                h.type,
                h.key,
                h.props,
                null,
                v.mode,
                b
              ), Mu(b, h), b.return = v, v = b);
            }
            return i(v);
          case et:
            l: {
              for (p = h.key; s !== null; ) {
                if (s.key === p)
                  if (s.tag === 4 && s.stateNode.containerInfo === h.containerInfo && s.stateNode.implementation === h.implementation) {
                    u(
                      v,
                      s.sibling
                    ), b = a(s, h.children || []), b.return = v, v = b;
                    break l;
                  } else {
                    u(v, s);
                    break;
                  }
                else t(v, s);
                s = s.sibling;
              }
              b = Of(h, v.mode, b), b.return = v, v = b;
            }
            return i(v);
          case K:
            return h = ce(h), L(
              v,
              s,
              h,
              b
            );
        }
        if (il(h))
          return O(
            v,
            s,
            h,
            b
          );
        if (R(h)) {
          if (p = R(h), typeof p != "function") throw Error(r(150));
          return h = p.call(h), M(
            v,
            s,
            h,
            b
          );
        }
        if (typeof h.then == "function")
          return L(
            v,
            s,
            Zn(h),
            b
          );
        if (h.$$typeof === Al)
          return L(
            v,
            s,
            xn(v, h),
            b
          );
        Vn(v, h);
      }
      return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, s !== null && s.tag === 6 ? (u(v, s.sibling), b = a(s, h), b.return = v, v = b) : (u(v, s), b = zf(h, v.mode, b), b.return = v, v = b), i(v)) : u(v, s);
    }
    return function(v, s, h, b) {
      try {
        Ua = 0;
        var p = L(
          v,
          s,
          h,
          b
        );
        return xe = null, p;
      } catch (H) {
        if (H === Ye || H === Qn) throw H;
        var k = ot(29, H, null, v.mode);
        return k.lanes = b, k.return = v, k;
      }
    };
  }
  var oe = ur(!0), er = ur(!1), Uu = !1;
  function jf(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function qf(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Cu(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Ru(l, t, u) {
    var e = l.updateQueue;
    if (e === null) return null;
    if (e = e.shared, (fl & 2) !== 0) {
      var a = e.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t, t = Cn(l), Qo(l, null, u), t;
    }
    return Un(l, e, t, u), Cn(l);
  }
  function Ca(l, t, u) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (u & 4194048) !== 0)) {
      var e = t.lanes;
      e &= l.pendingLanes, u |= e, t.lanes = u, Vs(l, u);
    }
  }
  function Bf(l, t) {
    var u = l.updateQueue, e = l.alternate;
    if (e !== null && (e = e.updateQueue, u === e)) {
      var a = null, n = null;
      if (u = u.firstBaseUpdate, u !== null) {
        do {
          var i = {
            lane: u.lane,
            tag: u.tag,
            payload: u.payload,
            callback: null,
            next: null
          };
          n === null ? a = n = i : n = n.next = i, u = u.next;
        } while (u !== null);
        n === null ? a = n = t : n = n.next = t;
      } else a = n = t;
      u = {
        baseState: e.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: n,
        shared: e.shared,
        callbacks: e.callbacks
      }, l.updateQueue = u;
      return;
    }
    l = u.lastBaseUpdate, l === null ? u.firstBaseUpdate = t : l.next = t, u.lastBaseUpdate = t;
  }
  var Yf = !1;
  function Ra() {
    if (Yf) {
      var l = Be;
      if (l !== null) throw l;
    }
  }
  function Ha(l, t, u, e) {
    Yf = !1;
    var a = l.updateQueue;
    Uu = !1;
    var n = a.firstBaseUpdate, i = a.lastBaseUpdate, f = a.shared.pending;
    if (f !== null) {
      a.shared.pending = null;
      var c = f, y = c.next;
      c.next = null, i === null ? n = y : i.next = y, i = c;
      var S = l.alternate;
      S !== null && (S = S.updateQueue, f = S.lastBaseUpdate, f !== i && (f === null ? S.firstBaseUpdate = y : f.next = y, S.lastBaseUpdate = c));
    }
    if (n !== null) {
      var T = a.baseState;
      i = 0, S = y = c = null, f = n;
      do {
        var d = f.lane & -536870913, g = d !== f.lane;
        if (g ? (I & d) === d : (e & d) === d) {
          d !== 0 && d === ie && (Yf = !0), S !== null && (S = S.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          l: {
            var O = l, M = f;
            d = t;
            var L = u;
            switch (M.tag) {
              case 1:
                if (O = M.payload, typeof O == "function") {
                  T = O.call(L, T, d);
                  break l;
                }
                T = O;
                break l;
              case 3:
                O.flags = O.flags & -65537 | 128;
              case 0:
                if (O = M.payload, d = typeof O == "function" ? O.call(L, T, d) : O, d == null) break l;
                T = J({}, T, d);
                break l;
              case 2:
                Uu = !0;
            }
          }
          d = f.callback, d !== null && (l.flags |= 64, g && (l.flags |= 8192), g = a.callbacks, g === null ? a.callbacks = [d] : g.push(d));
        } else
          g = {
            lane: d,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, S === null ? (y = S = g, c = T) : S = S.next = g, i |= d;
        if (f = f.next, f === null) {
          if (f = a.shared.pending, f === null)
            break;
          g = f, f = g.next, g.next = null, a.lastBaseUpdate = g, a.shared.pending = null;
        }
      } while (!0);
      S === null && (c = T), a.baseState = c, a.firstBaseUpdate = y, a.lastBaseUpdate = S, n === null && (a.shared.lanes = 0), Gu |= i, l.lanes = i, l.memoizedState = T;
    }
  }
  function ar(l, t) {
    if (typeof l != "function")
      throw Error(r(191, l));
    l.call(t);
  }
  function nr(l, t) {
    var u = l.callbacks;
    if (u !== null)
      for (l.callbacks = null, l = 0; l < u.length; l++)
        ar(u[l], t);
  }
  var Hu = Kt(null), Ln = Kt(0);
  function ir(l, t) {
    l = Su, hl(Ln, l), hl(Hu, t), Su = l | t.baseLanes;
  }
  function xf() {
    hl(Ln, Su), hl(Hu, Hu.current);
  }
  function Gf() {
    Su = Ln.current, Kl(Hu), Kl(Ln);
  }
  var $l = Kt(null), tt = null;
  function ju(l) {
    var t = l.alternate;
    hl(Wl, Wl.current & 1), hl($l, l), tt === null && (t === null || Hu.current !== null || t.memoizedState !== null) && (tt = l);
  }
  function Qf(l) {
    hl(Wl, Wl.current), hl($l, l), tt === null && (tt = l);
  }
  function fr(l) {
    l.tag === 22 ? (hl(Wl, Wl.current), hl($l, l), tt === null && (tt = l)) : qu();
  }
  function qu() {
    hl(Wl, Wl.current), hl($l, $l.current);
  }
  function Tt(l) {
    Kl($l), tt === l && (tt = null), Kl(Wl);
  }
  var Wl = Kt(0);
  function ja(l, t) {
    hl($l, $l.current), hl(Wl, t);
  }
  function Xf(l) {
    Kl(Wl), Kl($l), tt === l && (tt = null);
  }
  function Kn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var u = t.memoizedState;
        if (u !== null && (u = u.dehydrated, u === null || ss(u) || os(u)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var vu = 0, V = null, vl = null, Ul = null, Jn = !1, Ge = !1, re = !1, wn = 0, qa = 0, Qe = null, Wv = 0;
  function Ol() {
    throw Error(r(321));
  }
  function Zf(l, t) {
    if (t === null) return !1;
    for (var u = 0; u < t.length && u < l.length; u++)
      if (!bt(l[u], t[u])) return !1;
    return !0;
  }
  function Vf(l, t, u, e, a, n) {
    return vu = n, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, U.H = l === null || l.memoizedState === null ? Lr : Kr, re = !1, n = u(e, a), re = !1, Ge && (n = sr(
      t,
      u,
      e,
      a
    )), cr(l), n;
  }
  function cr(l) {
    U.H = li;
    var t = vl !== null && vl.next !== null;
    if (vu = 0, Ul = vl = V = null, Jn = !1, qa = 0, Qe = null, t) throw Error(r(300));
    l === null || Cl || (l = l.dependencies, l !== null && Yn(l) && (Cl = !0));
  }
  function sr(l, t, u, e) {
    V = l;
    var a = 0;
    do {
      if (Ge && (Qe = null), qa = 0, Ge = !1, 25 <= a) throw Error(r(301));
      if (a += 1, Ul = vl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      U.H = ey, n = t(u, e);
    } while (Ge);
    return n;
  }
  function Fv() {
    var l = U.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Ba(t) : t, l = l.useState()[0], (vl !== null ? vl.memoizedState : null) !== l && (V.flags |= 1024), t;
  }
  function Lf() {
    var l = wn !== 0;
    return wn = 0, l;
  }
  function Kf(l, t, u) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~u;
  }
  function Jf(l) {
    if (Jn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Jn = !1;
    }
    vu = 0, Ul = vl = V = null, Ge = !1, qa = wn = 0, Qe = null;
  }
  function nt() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ul === null ? V.memoizedState = Ul = l : Ul = Ul.next = l, Ul;
  }
  function pl() {
    if (vl === null) {
      var l = V.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = vl.next;
    var t = Ul === null ? V.memoizedState : Ul.next;
    if (t !== null)
      Ul = t, vl = l;
    else {
      if (l === null)
        throw V.alternate === null ? Error(r(467)) : Error(r(310));
      vl = l, l = {
        memoizedState: vl.memoizedState,
        baseState: vl.baseState,
        baseQueue: vl.baseQueue,
        queue: vl.queue,
        next: null
      }, Ul === null ? V.memoizedState = Ul = l : Ul = Ul.next = l;
    }
    return Ul;
  }
  function $n() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ba(l) {
    var t = qa;
    return qa += 1, Qe === null && (Qe = []), l = Po(Qe, l, t), t = V, (Ul === null ? t.memoizedState : Ul.next) === null && (t = t.alternate, U.H = t === null || t.memoizedState === null ? Lr : Kr), l;
  }
  function Wn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Ba(l);
      if (l.$$typeof === z) return;
      if (l.$$typeof === Al) return wl(l);
    }
    throw Error(r(438, String(l)));
  }
  function wf(l) {
    var t = null, u = V.updateQueue;
    if (u !== null && (t = u.memoCache), t == null) {
      var e = V.alternate;
      e !== null && (e = e.updateQueue, e !== null && (e = e.memoCache, e != null && (t = {
        data: e.data.map(function(a) {
          return a.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), u === null && (u = $n(), V.updateQueue = u), u.memoCache = t, u = t.data[t.index], u === void 0)
      for (u = t.data[t.index] = Array(l), e = 0; e < l; e++)
        u[e] = Ll;
    return t.index++, u;
  }
  function yu(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Fn(l) {
    var t = pl();
    return $f(t, vl, l);
  }
  function $f(l, t, u) {
    var e = l.queue;
    if (e === null) throw Error(r(311));
    e.lastRenderedReducer = u;
    var a = l.baseQueue, n = e.pending;
    if (n !== null) {
      if (a !== null) {
        var i = a.next;
        a.next = n.next, n.next = i;
      }
      t.baseQueue = a = n, e.pending = null;
    }
    if (n = l.baseState, a === null) l.memoizedState = n;
    else {
      t = a.next;
      var f = i = null, c = null, y = t, S = !1;
      do {
        var T = y.lane & -536870913;
        if (T !== y.lane ? (I & T) === T : (vu & T) === T) {
          var d = y.revertLane;
          if (d === 0)
            c !== null && (c = c.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }), T === ie && (S = !0);
          else if ((vu & d) === d) {
            y = y.next, d === ie && (S = !0);
            continue;
          } else
            T = {
              lane: 0,
              revertLane: y.revertLane,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }, c === null ? (f = c = T, i = n) : c = c.next = T, V.lanes |= d, Gu |= d;
          T = y.action, re && u(n, T), n = y.hasEagerState ? y.eagerState : u(n, T);
        } else
          d = {
            lane: T,
            revertLane: y.revertLane,
            gesture: y.gesture,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null
          }, c === null ? (f = c = d, i = n) : c = c.next = d, V.lanes |= T, Gu |= T;
        y = y.next;
      } while (y !== null && y !== t);
      if (c === null ? i = n : c.next = f, !bt(n, l.memoizedState) && (Cl = !0, S && (u = Be, u !== null)))
        throw u;
      l.memoizedState = n, l.baseState = i, l.baseQueue = c, e.lastRenderedState = n;
    }
    return a === null && (e.lanes = 0), [l.memoizedState, e.dispatch];
  }
  function Wf(l) {
    var t = pl(), u = t.queue;
    if (u === null) throw Error(r(311));
    u.lastRenderedReducer = l;
    var e = u.dispatch, a = u.pending, n = t.memoizedState;
    if (a !== null) {
      u.pending = null;
      var i = a = a.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== a);
      bt(n, t.memoizedState) || (Cl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), u.lastRenderedState = n;
    }
    return [n, e];
  }
  function or(l, t, u) {
    var e = V, a = pl(), n = w;
    if (n) {
      if (u === void 0) throw Error(r(407));
      u = u();
    } else u = t();
    var i = !bt(
      (vl || a).memoizedState,
      u
    );
    if (i && (a.memoizedState = u, Cl = !0), a = a.queue, kf(dr.bind(null, e, a, l), [
      l
    ]), l = a.getSnapshot !== t || i || Ul !== null && (Ul.memoizedState.tag & 1) !== 0, Xe(
      l ? 9 : 8,
      { destroy: void 0 },
      mr.bind(null, e, a, u, t),
      null
    ), l) {
      if (e.flags |= 2048, yl === null) throw Error(r(349));
      n || (vu & 127) !== 0 || rr(e, t, u);
    }
    return u;
  }
  function rr(l, t, u) {
    l.flags |= 16384, l = { getSnapshot: t, value: u }, t = V.updateQueue, t === null ? (t = $n(), V.updateQueue = t, t.stores = [l]) : (u = t.stores, u === null ? t.stores = [l] : u.push(l));
  }
  function mr(l, t, u, e) {
    t.value = u, t.getSnapshot = e, vr(t) && yr(l);
  }
  function dr(l, t, u) {
    return u(function() {
      vr(t) && yr(l);
    });
  }
  function vr(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var u = t();
      return !bt(l, u);
    } catch {
      return !0;
    }
  }
  function yr(l) {
    var t = le(l, 2);
    t !== null && vt(t, l, 2);
  }
  function Ff(l) {
    var t = nt();
    if (typeof l == "function") {
      var u = l;
      if (l = u(), re) {
        Eu(!0);
        try {
          u();
        } finally {
          Eu(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: yu,
      lastRenderedState: l
    }, t;
  }
  function hr(l, t, u, e) {
    return l.baseState = u, $f(
      l,
      vl,
      typeof e == "function" ? e : yu
    );
  }
  function Iv(l, t, u, e, a) {
    if (Pn(l)) throw Error(r(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: a,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      U.T !== null ? u(!0) : n.isTransition = !1, e(n), u = t.pending, u === null ? (n.next = t.pending = n, gr(t, n)) : (n.next = u.next, t.pending = u.next = n);
    }
  }
  function gr(l, t) {
    var u = t.action, e = t.payload, a = l.state;
    if (t.isTransition) {
      var n = U.T, i = {};
      i.types = n !== null ? n.types : null, U.T = i;
      try {
        var f = u(a, e), c = U.S;
        c !== null && c(i, f), Sr(l, t, f);
      } catch (y) {
        If(l, t, y);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), U.T = n;
      }
    } else
      try {
        n = u(a, e), Sr(l, t, n);
      } catch (y) {
        If(l, t, y);
      }
  }
  function Sr(l, t, u) {
    u !== null && typeof u == "object" && typeof u.then == "function" ? u.then(
      function(e) {
        _r(l, t, e);
      },
      function(e) {
        return If(l, t, e);
      }
    ) : _r(l, t, u);
  }
  function _r(l, t, u) {
    t.status = "fulfilled", t.value = u, br(t), l.state = u, t = l.pending, t !== null && (u = t.next, u === t ? l.pending = null : (u = u.next, t.next = u, gr(l, u)));
  }
  function If(l, t, u) {
    var e = l.pending;
    if (l.pending = null, e !== null) {
      e = e.next;
      do
        t.status = "rejected", t.reason = u, br(t), t = t.next;
      while (t !== e);
    }
    l.action = null;
  }
  function br(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function Tr(l, t) {
    return t;
  }
  function Er(l, t) {
    if (w) {
      var u = yl.formState;
      if (u !== null) {
        l: {
          var e = V;
          if (w) {
            if (gl) {
              t: {
                for (var a = gl, n = jt; a.nodeType !== 8; ) {
                  if (!n) {
                    a = null;
                    break t;
                  }
                  if (a = Bt(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break t;
                  }
                }
                n = a.data, a = n === "F!" || n === "F" ? a : null;
              }
              if (a) {
                gl = Bt(
                  a.nextSibling
                ), e = a.data === "F!";
                break l;
              }
            }
            pu(e);
          }
          e = !1;
        }
        e && (t = u[0]);
      }
    }
    return u = nt(), u.memoizedState = u.baseState = t, e = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Tr,
      lastRenderedState: t
    }, u.queue = e, u = Xr.bind(
      null,
      V,
      e
    ), e.dispatch = u, e = Ff(!1), n = ec.bind(
      null,
      V,
      !1,
      e.queue
    ), e = nt(), a = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, e.queue = a, u = Iv.bind(
      null,
      V,
      a,
      n,
      u
    ), a.dispatch = u, e.memoizedState = l, [t, u, !1];
  }
  function zr(l) {
    var t = pl();
    return Or(t, vl, l);
  }
  function Or(l, t, u) {
    if (t = $f(
      l,
      t,
      Tr
    )[0], l = Fn(yu)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var e = Ba(t);
      } catch (i) {
        throw i === Ye ? Qn : i;
      }
    else e = t;
    t = pl();
    var a = t.queue, n = a.dispatch;
    return u !== t.memoizedState && (V.flags |= 2048, Xe(
      9,
      { destroy: void 0 },
      kv.bind(null, a, u),
      null
    )), [e, n, l];
  }
  function kv(l, t) {
    l.action = t;
  }
  function Nr(l) {
    var t = pl(), u = vl;
    if (u !== null)
      return Or(t, u, l);
    pl(), t = t.memoizedState, u = pl();
    var e = u.queue.dispatch;
    return u.memoizedState = l, [t, e, !1];
  }
  function Xe(l, t, u, e) {
    return l = { tag: l, create: u, deps: e, inst: t, next: null }, t = V.updateQueue, t === null && (t = $n(), V.updateQueue = t), u = t.lastEffect, u === null ? t.lastEffect = l.next = l : (e = u.next, u.next = l, l.next = e, t.lastEffect = l), l;
  }
  function Ar() {
    return pl().memoizedState;
  }
  function In(l, t, u, e) {
    var a = nt();
    V.flags |= l, a.memoizedState = Xe(
      1 | t,
      { destroy: void 0 },
      u,
      e === void 0 ? null : e
    );
  }
  function kn(l, t, u, e) {
    var a = pl();
    e = e === void 0 ? null : e;
    var n = a.memoizedState.inst;
    vl !== null && e !== null && Zf(e, vl.memoizedState.deps) ? a.memoizedState = Xe(t, n, u, e) : (V.flags |= l, a.memoizedState = Xe(
      1 | t,
      n,
      u,
      e
    ));
  }
  function pr(l, t) {
    In(8390656, 8, l, t);
  }
  function kf(l, t) {
    kn(2048, 8, l, t);
  }
  function Pv(l) {
    V.flags |= 4;
    var t = V.updateQueue;
    if (t === null)
      t = $n(), V.updateQueue = t, t.events = [l];
    else {
      var u = t.events;
      u === null ? t.events = [l] : u.push(l);
    }
  }
  function Dr(l) {
    var t = pl().memoizedState;
    return Pv({ ref: t, nextImpl: l }), function() {
      if ((fl & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Mr(l, t) {
    return kn(4, 2, l, t);
  }
  function Ur(l, t) {
    return kn(4, 4, l, t);
  }
  function Cr(l, t) {
    if (typeof t == "function") {
      l = l();
      var u = t(l);
      return function() {
        typeof u == "function" ? u() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function Rr(l, t, u) {
    u = u != null ? u.concat([l]) : null, kn(4, 4, Cr.bind(null, t, l), u);
  }
  function Pf() {
  }
  function Hr(l, t) {
    var u = pl();
    t = t === void 0 ? null : t;
    var e = u.memoizedState;
    return t !== null && Zf(t, e[1]) ? e[0] : (u.memoizedState = [l, t], l);
  }
  function jr(l, t) {
    var u = pl();
    t = t === void 0 ? null : t;
    var e = u.memoizedState;
    if (t !== null && Zf(t, e[1]))
      return e[0];
    if (e = l(), re) {
      Eu(!0);
      try {
        l();
      } finally {
        Eu(!1);
      }
    }
    return u.memoizedState = [e, t], e;
  }
  function lc(l, t, u) {
    return u === void 0 || (vu & 1073741824) !== 0 && (I & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = u, l = Lm(), V.lanes |= l, Gu |= l, u);
  }
  function qr(l, t, u, e) {
    return bt(u, t) ? u : Hu.current !== null ? (l = lc(l, u, e), bt(l, t) || (Cl = !0), l) : (vu & 106) === 0 || (vu & 1073741824) !== 0 && (I & 261930) === 0 ? (Cl = !0, l.memoizedState = u) : (l = Lm(), V.lanes |= l, Gu |= l, t);
  }
  function Br(l, t, u, e, a) {
    var n = X.p;
    X.p = n !== 0 && 8 > n ? n : 8;
    var i = U.T, f = {};
    f.types = i !== null ? i.types : null, U.T = f, ec(l, !1, t, u);
    try {
      var c = a(), y = U.S;
      if (y !== null && y(f, c), c !== null && typeof c == "object" && typeof c.then == "function") {
        var S = $v(
          c,
          e
        );
        Ya(
          l,
          t,
          S,
          Nt(l)
        );
      } else
        Ya(
          l,
          t,
          e,
          Nt(l)
        );
    } catch (T) {
      Ya(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: T },
        Nt()
      );
    } finally {
      X.p = n, i !== null && f.types !== null && (i.types = f.types), U.T = i;
    }
  }
  function ly() {
  }
  function tc(l, t, u, e) {
    if (l.tag !== 5) throw Error(r(476));
    var a = Yr(l).queue;
    Br(
      l,
      a,
      t,
      au,
      u === null ? ly : function() {
        return xr(l), u(e);
      }
    );
  }
  function Yr(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: au,
      baseState: au,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: yu,
        lastRenderedState: au
      },
      next: null
    };
    var u = {};
    return t.next = {
      memoizedState: u,
      baseState: u,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: yu,
        lastRenderedState: u
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function xr(l) {
    var t = Yr(l);
    t.next === null && (t = l.alternate.memoizedState), Ya(
      l,
      t.next.queue,
      {},
      Nt()
    );
  }
  function uc() {
    return wl(ia);
  }
  function Gr() {
    return pl().memoizedState;
  }
  function Qr() {
    return pl().memoizedState;
  }
  function ty(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var u = Nt();
          l = Cu(u);
          var e = Ru(t, l, u);
          e !== null && (vt(e, t, u), Ca(e, t, u)), t = { cache: Uf() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function uy(l, t, u) {
    var e = Nt();
    u = {
      lane: e,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l) ? Zr(t, u) : (u = Tf(l, t, u, e), u !== null && (vt(u, l, e), Vr(u, t, e)));
  }
  function Xr(l, t, u) {
    var e = Nt();
    Ya(l, t, u, e);
  }
  function Ya(l, t, u, e) {
    var a = {
      lane: e,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Pn(l)) Zr(t, a);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, f = n(i, u);
          if (a.hasEagerState = !0, a.eagerState = f, bt(f, i))
            return Un(l, t, a, 0), yl === null && Mn(), !1;
        } catch {
        }
      if (u = Tf(l, t, a, e), u !== null)
        return vt(u, l, e), Vr(u, t, e), !0;
    }
    return !1;
  }
  function ec(l, t, u, e) {
    if (e = {
      lane: 2,
      revertLane: wc(),
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l)) {
      if (t) throw Error(r(479));
    } else
      t = Tf(
        l,
        u,
        e,
        2
      ), t !== null && vt(t, l, 2);
  }
  function Pn(l) {
    var t = l.alternate;
    return l === V || t !== null && t === V;
  }
  function Zr(l, t) {
    Ge = Jn = !0;
    var u = l.pending;
    u === null ? t.next = t : (t.next = u.next, u.next = t), l.pending = t;
  }
  function Vr(l, t, u) {
    if ((u & 4194048) !== 0) {
      var e = t.lanes;
      e &= l.pendingLanes, u |= e, t.lanes = u, Vs(l, u);
    }
  }
  var li = {
    readContext: wl,
    use: Wn,
    useCallback: Ol,
    useContext: Ol,
    useEffect: Ol,
    useImperativeHandle: Ol,
    useLayoutEffect: Ol,
    useInsertionEffect: Ol,
    useMemo: Ol,
    useReducer: Ol,
    useRef: Ol,
    useState: Ol,
    useDebugValue: Ol,
    useDeferredValue: Ol,
    useTransition: Ol,
    useSyncExternalStore: Ol,
    useId: Ol,
    useHostTransitionStatus: Ol,
    useFormState: Ol,
    useActionState: Ol,
    useOptimistic: Ol,
    useMemoCache: Ol,
    useCacheRefresh: Ol,
    useEffectEvent: Ol
  }, Lr = {
    readContext: wl,
    use: Wn,
    useCallback: function(l, t) {
      return nt().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: wl,
    useEffect: pr,
    useImperativeHandle: function(l, t, u) {
      u = u != null ? u.concat([l]) : null, In(
        4194308,
        4,
        Cr.bind(null, t, l),
        u
      );
    },
    useLayoutEffect: function(l, t) {
      return In(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      In(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var u = nt();
      t = t === void 0 ? null : t;
      var e = l();
      if (re) {
        Eu(!0);
        try {
          l();
        } finally {
          Eu(!1);
        }
      }
      return u.memoizedState = [e, t], e;
    },
    useReducer: function(l, t, u) {
      var e = nt();
      if (u !== void 0) {
        var a = u(t);
        if (re) {
          Eu(!0);
          try {
            u(t);
          } finally {
            Eu(!1);
          }
        }
      } else a = t;
      return e.memoizedState = e.baseState = a, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: a
      }, e.queue = l, l = l.dispatch = uy.bind(
        null,
        V,
        l
      ), [e.memoizedState, l];
    },
    useRef: function(l) {
      var t = nt();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = Ff(l);
      var t = l.queue, u = Xr.bind(null, V, t);
      return t.dispatch = u, [l.memoizedState, u];
    },
    useDebugValue: Pf,
    useDeferredValue: function(l, t) {
      var u = nt();
      return lc(u, l, t);
    },
    useTransition: function() {
      var l = Ff(!1);
      return l = Br.bind(
        null,
        V,
        l.queue,
        !0,
        !1
      ), nt().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, u) {
      var e = V, a = nt();
      if (w) {
        if (u === void 0)
          throw Error(r(407));
        u = u();
      } else {
        if (u = t(), yl === null)
          throw Error(r(349));
        (I & 127) !== 0 || rr(e, t, u);
      }
      a.memoizedState = u;
      var n = { value: u, getSnapshot: t };
      return a.queue = n, pr(dr.bind(null, e, n, l), [
        l
      ]), e.flags |= 2048, Xe(
        9,
        { destroy: void 0 },
        mr.bind(
          null,
          e,
          n,
          u,
          t
        ),
        null
      ), u;
    },
    useId: function() {
      var l = nt(), t = yl.identifierPrefix;
      if (w) {
        var u = Wt, e = $t;
        u = (e & ~(1 << 32 - St(e) - 1)).toString(32) + u, t = "_" + t + "R_" + u, u = wn++, 0 < u && (t += "H" + u.toString(32)), t += "_";
      } else
        u = Wv++, t = "_" + t + "r_" + u.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: uc,
    useFormState: Er,
    useActionState: Er,
    useOptimistic: function(l) {
      var t = nt();
      t.memoizedState = t.baseState = l;
      var u = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = u, t = ec.bind(
        null,
        V,
        !0,
        u
      ), u.dispatch = t, [l, t];
    },
    useMemoCache: wf,
    useCacheRefresh: function() {
      return nt().memoizedState = ty.bind(
        null,
        V
      );
    },
    useEffectEvent: function(l) {
      var t = nt(), u = { impl: l };
      return t.memoizedState = u, function() {
        if ((fl & 2) !== 0)
          throw Error(r(440));
        return u.impl.apply(void 0, arguments);
      };
    }
  }, Kr = {
    readContext: wl,
    use: Wn,
    useCallback: Hr,
    useContext: wl,
    useEffect: kf,
    useImperativeHandle: Rr,
    useInsertionEffect: Mr,
    useLayoutEffect: Ur,
    useMemo: jr,
    useReducer: Fn,
    useRef: Ar,
    useState: function() {
      return Fn(yu);
    },
    useDebugValue: Pf,
    useDeferredValue: function(l, t) {
      var u = pl();
      return qr(
        u,
        vl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Fn(yu)[0], t = pl().memoizedState;
      return [
        typeof l == "boolean" ? l : Ba(l),
        t
      ];
    },
    useSyncExternalStore: or,
    useId: Gr,
    useHostTransitionStatus: uc,
    useFormState: zr,
    useActionState: zr,
    useOptimistic: function(l, t) {
      var u = pl();
      return hr(u, vl, l, t);
    },
    useMemoCache: wf,
    useCacheRefresh: Qr,
    useEffectEvent: Dr
  }, ey = {
    readContext: wl,
    use: Wn,
    useCallback: Hr,
    useContext: wl,
    useEffect: kf,
    useImperativeHandle: Rr,
    useInsertionEffect: Mr,
    useLayoutEffect: Ur,
    useMemo: jr,
    useReducer: Wf,
    useRef: Ar,
    useState: function() {
      return Wf(yu);
    },
    useDebugValue: Pf,
    useDeferredValue: function(l, t) {
      var u = pl();
      return vl === null ? lc(u, l, t) : qr(
        u,
        vl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Wf(yu)[0], t = pl().memoizedState;
      return [
        typeof l == "boolean" ? l : Ba(l),
        t
      ];
    },
    useSyncExternalStore: or,
    useId: Gr,
    useHostTransitionStatus: uc,
    useFormState: Nr,
    useActionState: Nr,
    useOptimistic: function(l, t) {
      var u = pl();
      return vl !== null ? hr(u, vl, l, t) : (u.baseState = l, [l, u.queue.dispatch]);
    },
    useMemoCache: wf,
    useCacheRefresh: Qr,
    useEffectEvent: Dr
  };
  function ac(l, t, u, e) {
    t = l.memoizedState, u = u(e, t), u = u == null ? t : J({}, t, u), l.memoizedState = u, l.lanes === 0 && (l.updateQueue.baseState = u);
  }
  var nc = {
    enqueueSetState: function(l, t, u) {
      l = l._reactInternals;
      var e = Nt(), a = Cu(e);
      a.payload = t, u != null && (a.callback = u), t = Ru(l, a, e), t !== null && (vt(t, l, e), Ca(t, l, e));
    },
    enqueueReplaceState: function(l, t, u) {
      l = l._reactInternals;
      var e = Nt(), a = Cu(e);
      a.tag = 1, a.payload = t, u != null && (a.callback = u), t = Ru(l, a, e), t !== null && (vt(t, l, e), Ca(t, l, e));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var u = Nt(), e = Cu(u);
      e.tag = 2, t != null && (e.callback = t), t = Ru(l, e, u), t !== null && (vt(t, l, u), Ca(t, l, u));
    }
  };
  function Jr(l, t, u, e, a, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(e, n, i) : t.prototype && t.prototype.isPureReactComponent ? !za(u, e) || !za(a, n) : !0;
  }
  function wr(l, t, u, e) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(u, e), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(u, e), t.state !== l && nc.enqueueReplaceState(t, t.state, null);
  }
  function me(l, t) {
    var u = t;
    if ("ref" in t) {
      u = {};
      for (var e in t)
        e !== "ref" && (u[e] = t[e]);
    }
    if (l = l.defaultProps) {
      u === t && (u = J({}, u));
      for (var a in l)
        u[a] === void 0 && (u[a] = l[a]);
    }
    return u;
  }
  function $r(l) {
    Dn(l);
  }
  function Wr(l) {
    console.error(l);
  }
  function Fr(l) {
    Dn(l);
  }
  function ti(l, t) {
    try {
      var u = l.onUncaughtError;
      u(t.value, { componentStack: t.stack });
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function Ir(l, t, u) {
    try {
      var e = l.onCaughtError;
      e(u.value, {
        componentStack: u.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function ic(l, t, u) {
    return u = Cu(u), u.tag = 3, u.payload = { element: null }, u.callback = function() {
      ti(l, t);
    }, u;
  }
  function kr(l) {
    return l = Cu(l), l.tag = 3, l;
  }
  function Pr(l, t, u, e) {
    var a = u.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var n = e.value;
      l.payload = function() {
        return a(n);
      }, l.callback = function() {
        Ir(t, u, e);
      };
    }
    var i = u.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      Ir(t, u, e), typeof a != "function" && (Qu === null ? Qu = /* @__PURE__ */ new Set([this]) : Qu.add(this));
      var f = e.stack;
      this.componentDidCatch(e.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function ay(l, t, u, e, a) {
    if (u.flags |= 32768, e !== null && typeof e == "object" && typeof e.then == "function") {
      if (t = u.alternate, t !== null && ae(
        t,
        u,
        a,
        !0
      ), u = $l.current, u !== null) {
        switch (u.tag) {
          case 31:
          case 13:
          case 19:
            return tt === null ? Ei() : u.alternate === null && Nl === 0 && (Nl = 3), u.flags &= -257, u.flags |= 65536, u.lanes = a, e === Xn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? u.updateQueue = /* @__PURE__ */ new Set([e]) : t.add(e), Lc(l, e, a)), !1;
          case 22:
            return u.flags |= 65536, e === Xn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([e])
            }, u.updateQueue = t) : (u = t.retryQueue, u === null ? t.retryQueue = /* @__PURE__ */ new Set([e]) : u.add(e)), Lc(l, e, a)), !1;
        }
        throw Error(r(435, u.tag));
      }
      return Lc(l, e, a), Ei(), !1;
    }
    if (w)
      return t = $l.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = a, e !== Af && (l = Error(r(422), { cause: e }), Aa(Ct(l, u)))) : (e !== Af && (t = Error(r(423), {
        cause: e
      }), Aa(
        Ct(t, u)
      )), l = l.current.alternate, l.flags |= 65536, a &= -a, l.lanes |= a, e = Ct(e, u), a = ic(
        l.stateNode,
        e,
        a
      ), Bf(l, a), Nl !== 4 && (Nl = 2)), !1;
    var n = Error(r(520), { cause: e });
    if (n = Ct(n, u), Ka === null ? Ka = [n] : Ka.push(n), Nl !== 4 && (Nl = 2), t === null) return !0;
    e = Ct(e, u), u = t;
    do {
      switch (u.tag) {
        case 3:
          return u.flags |= 65536, l = a & -a, u.lanes |= l, l = ic(u.stateNode, e, l), Bf(u, l), !1;
        case 1:
          if (t = u.type, n = u.stateNode, (u.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Qu === null || !Qu.has(n))))
            return u.flags |= 65536, a &= -a, u.lanes |= a, a = kr(a), Pr(
              a,
              l,
              u,
              e
            ), Bf(u, a), !1;
          break;
        case 22:
          if (u.memoizedState !== null)
            return u.flags |= 65536, !1;
      }
      u = u.return;
    } while (u !== null);
    return !1;
  }
  var fc = Error(r(461)), Cl = !1;
  function jl(l, t, u, e) {
    t.child = l === null ? er(t, null, u, e) : oe(
      t,
      l.child,
      u,
      e
    );
  }
  function lm(l, t, u, e, a) {
    u = u.render;
    var n = t.ref;
    if ("ref" in e) {
      var i = {};
      for (var f in e)
        f !== "ref" && (i[f] = e[f]);
    } else i = e;
    return ne(t), e = Vf(
      l,
      t,
      u,
      i,
      n,
      a
    ), f = Lf(), l !== null && !Cl ? (Kf(l, t, a), hu(l, t, a)) : (w && f && jn(t), t.flags |= 1, jl(l, t, e, a), t.child);
  }
  function tm(l, t, u, e, a) {
    if (l === null) {
      var n = u.type;
      return typeof n == "function" && !Ef(n) && n.defaultProps === void 0 && u.compare === null ? (t.tag = 15, t.type = n, um(
        l,
        t,
        n,
        e,
        a
      )) : (l = Rn(
        u.type,
        null,
        e,
        t,
        t.mode,
        a
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !yc(l, a)) {
      var i = n.memoizedProps;
      if (u = u.compare, u = u !== null ? u : za, u(i, e) && l.ref === t.ref)
        return hu(l, t, a);
    }
    return t.flags |= 1, l = ou(n, e), l.ref = t.ref, l.return = t, t.child = l;
  }
  function um(l, t, u, e, a) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (za(n, e) && l.ref === t.ref)
        if (Cl = !1, t.pendingProps = e = n, yc(l, a))
          (l.flags & 131072) !== 0 && (Cl = !0);
        else
          return t.lanes = l.lanes, hu(l, t, a);
    }
    return cc(
      l,
      t,
      u,
      e,
      a
    );
  }
  function em(l, t, u, e) {
    var a = e.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | u : u, l !== null) {
          for (e = t.child = l.child, a = 0; e !== null; )
            a = a | e.lanes | e.childLanes, e = e.sibling;
          e = a & ~n;
        } else e = 0, t.child = null;
        return am(
          l,
          t,
          n,
          u,
          e
        );
      }
      if ((u & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Gn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? ir(t, n) : xf(), fr(t);
      else
        return e = t.lanes = 536870912, am(
          l,
          t,
          n !== null ? n.baseLanes | u : u,
          u,
          e
        );
    } else
      n !== null ? (Gn(t, n.cachePool), ir(t, n), qu(), t.memoizedState = null) : (l !== null && Gn(t, null), xf(), qu());
    return jl(l, t, a, u), t.child;
  }
  function xa(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function am(l, t, u, e, a) {
    var n = Rf();
    return n = n === null ? null : { parent: Ml._currentValue, pool: n }, t.memoizedState = {
      baseLanes: u,
      cachePool: n
    }, l !== null && Gn(t, null), xf(), fr(t), l !== null && ae(l, t, e, !0), t.childLanes = a, null;
  }
  function ui(l, t) {
    return t = ei(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function nm(l, t, u) {
    return oe(t, l.child, null, u), l = ui(t, t.pendingProps), l.flags |= 2, Tt(t), t.memoizedState = null, l;
  }
  function ny(l, t, u) {
    var e = t.pendingProps, a = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (w) {
        if (e.mode === "hidden")
          return l = ui(t, e), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, xa(null, l);
        if (Qf(t), (l = gl) ? (l = C0(
          l,
          jt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Nu !== null ? { id: $t, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Zo(l), u.return = t, t.child = u, xl = t, gl = null)) : l = null, l === null) throw pu(t);
        return t.lanes = 536870912, null;
      }
      return ui(t, e);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Qf(t), a)
        if (t.flags & 256)
          t.flags &= -257, t = nm(
            l,
            t,
            u
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (Cl || ae(l, t, u, !1), a = (u & l.childLanes) !== 0, Cl || a) {
        if (Hu.current === null) {
          if (e = yl, e !== null && (i = Ls(e, u), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, le(l, i), vt(e, l, i), fc;
          Ei();
        }
        t = nm(
          l,
          t,
          u
        );
      } else
        l = n.treeContext, gl = Bt(i.nextSibling), xl = t, w = !0, Au = null, jt = !1, l !== null && Ko(t, l), t = ui(t, e), t.flags |= 134221824;
      return t;
    }
    return l = ou(l.child, {
      mode: e.mode,
      children: e.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Ze(l, t) {
    var u = t.ref;
    if (u === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof u != "function" && typeof u != "object")
        throw Error(r(284));
      (l === null || l.ref !== u) && (t.flags |= 4194816);
    }
  }
  function cc(l, t, u, e, a) {
    return ne(t), u = Vf(
      l,
      t,
      u,
      e,
      void 0,
      a
    ), e = Lf(), l !== null && !Cl ? (Kf(l, t, a), hu(l, t, a)) : (w && e && jn(t), t.flags |= 1, jl(l, t, u, a), t.child);
  }
  function im(l, t, u, e, a, n) {
    return ne(t), t.updateQueue = null, u = sr(
      t,
      e,
      u,
      a
    ), cr(l), e = Lf(), l !== null && !Cl ? (Kf(l, t, n), hu(l, t, n)) : (w && e && jn(t), t.flags |= 1, jl(l, t, u, n), t.child);
  }
  function fm(l, t, u, e, a) {
    if (ne(t), t.stateNode === null) {
      var n = Re, i = u.contextType;
      typeof i == "object" && i !== null && (n = wl(i)), n = new u(e, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = nc, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = e, n.state = t.memoizedState, n.refs = {}, jf(t), i = u.contextType, n.context = typeof i == "object" && i !== null ? wl(i) : Re, n.state = t.memoizedState, i = u.getDerivedStateFromProps, typeof i == "function" && (ac(
        t,
        u,
        i,
        e
      ), n.state = t.memoizedState), typeof u.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && nc.enqueueReplaceState(n, n.state, null), Ha(t, e, n, a), Ra(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !0;
    } else if (l === null) {
      n = t.stateNode;
      var f = t.memoizedProps, c = me(u, f);
      n.props = c;
      var y = n.context, S = u.contextType;
      i = Re, typeof S == "object" && S !== null && (i = wl(S));
      var T = u.getDerivedStateFromProps;
      S = typeof T == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = t.pendingProps !== f, S || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || y !== i) && wr(
        t,
        n,
        e,
        i
      ), Uu = !1;
      var d = t.memoizedState;
      n.state = d, Ha(t, e, n, a), Ra(), y = t.memoizedState, f || d !== y || Uu ? (typeof T == "function" && (ac(
        t,
        u,
        T,
        e
      ), y = t.memoizedState), (c = Uu || Jr(
        t,
        u,
        c,
        e,
        d,
        y,
        i
      )) ? (S || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = e, t.memoizedState = y), n.props = e, n.state = y, n.context = i, e = c) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !1);
    } else {
      n = t.stateNode, qf(l, t), i = t.memoizedProps, S = me(u, i), n.props = S, T = t.pendingProps, d = n.context, y = u.contextType, c = Re, typeof y == "object" && y !== null && (c = wl(y)), f = u.getDerivedStateFromProps, (y = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== T || d !== c) && wr(
        t,
        n,
        e,
        c
      ), Uu = !1, d = t.memoizedState, n.state = d, Ha(t, e, n, a), Ra();
      var g = t.memoizedState;
      i !== T || d !== g || Uu || l !== null && l.dependencies !== null && Yn(l.dependencies) ? (typeof f == "function" && (ac(
        t,
        u,
        f,
        e
      ), g = t.memoizedState), (S = Uu || Jr(
        t,
        u,
        S,
        e,
        d,
        g,
        c
      ) || l !== null && l.dependencies !== null && Yn(l.dependencies)) ? (y || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(e, g, c), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        e,
        g,
        c
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 1024), t.memoizedProps = e, t.memoizedState = g), n.props = e, n.state = g, n.context = c, e = S) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && d === l.memoizedState || (t.flags |= 1024), e = !1);
    }
    return n = e, Ze(l, t), e = (t.flags & 128) !== 0, n || e ? (n = t.stateNode, u = e && typeof u.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && e ? (t.child = oe(
      t,
      l.child,
      null,
      a
    ), t.child = oe(
      t,
      null,
      u,
      a
    )) : jl(l, t, u, a), t.memoizedState = n.state, l = t.child) : l = hu(
      l,
      t,
      a
    ), l;
  }
  function cm(l, t, u, e) {
    return ue(), t.flags |= 256, jl(l, t, u, e), t.child;
  }
  var sc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function oc(l) {
    return { baseLanes: l, cachePool: Io() };
  }
  function rc(l, t, u) {
    return l = l !== null ? l.childLanes & ~u : 0, t && (l |= Ot), l;
  }
  function sm(l, t, u) {
    var e = t.pendingProps, a = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (Wl.current & 2) !== 0), i && (a = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (w) {
        if (a ? ju(t) : qu(), (l = gl) ? (l = C0(
          l,
          jt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Nu !== null ? { id: $t, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Zo(l), u.return = t, t.child = u, xl = t, gl = null)) : l = null, l === null) throw pu(t);
        return os(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = e.children, e = e.fallback, a ? (qu(), a = t.mode, n = ei(
        { mode: "hidden", children: n },
        a
      ), e = te(
        e,
        a,
        u,
        null
      ), n.return = t, e.return = t, n.sibling = e, t.child = n, e = t.child, e.memoizedState = oc(u), e.childLanes = rc(
        l,
        i,
        u
      ), t.memoizedState = sc, xa(null, e)) : (ju(t), mc(t, n));
    }
    var f = l.memoizedState;
    if (f !== null) {
      var c = f.dehydrated;
      if (c !== null)
        return iy(
          l,
          t,
          n,
          i,
          e,
          c,
          f,
          u
        );
    }
    return a ? (qu(), a = e.fallback, n = t.mode, f = l.child, c = f.sibling, e = ou(f, {
      mode: "hidden",
      children: e.children
    }), e.subtreeFlags = f.subtreeFlags & 1206910976, c !== null ? a = ou(c, a) : (a = te(
      a,
      n,
      u,
      null
    ), a.flags |= 2), a.return = t, e.return = t, e.sibling = a, t.child = e, xa(null, e), e = t.child, a = l.child.memoizedState, a === null ? a = oc(u) : (n = a.cachePool, n !== null ? (f = Ml._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = Io(), a = {
      baseLanes: a.baseLanes | u,
      cachePool: n
    }), e.memoizedState = a, e.childLanes = rc(
      l,
      i,
      u
    ), t.memoizedState = sc, xa(l.child, e)) : (ju(t), u = l.child, l = u.sibling, u = ou(u, {
      mode: "visible",
      children: e.children
    }), u.return = t, u.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = u, t.memoizedState = null, u);
  }
  function mc(l, t) {
    return t = ei(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function ei(l, t) {
    return l = ot(22, l, null, t), l.lanes = 0, l;
  }
  function ai(l, t, u) {
    return oe(t, l.child, null, u), l = mc(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function iy(l, t, u, e, a, n, i, f) {
    if (u)
      return t.flags & 256 ? (ju(t), t.flags &= -257, ai(
        l,
        t,
        f
      )) : t.memoizedState !== null ? (qu(), t.child = l.child, t.flags |= 128, null) : (qu(), n = a.fallback, i = t.mode, a = ei(
        { mode: "visible", children: a.children },
        i
      ), n = te(
        n,
        i,
        f,
        null
      ), n.flags |= 2, a.return = t, n.return = t, a.sibling = n, t.child = a, oe(t, l.child, null, f), a = t.child, a.memoizedState = oc(f), a.childLanes = rc(
        l,
        e,
        f
      ), t.memoizedState = sc, xa(null, a));
    if (ju(t), os(n)) {
      if (e = n.nextSibling && n.nextSibling.dataset, e) var c = e.dgst;
      return e = c, e !== "" && (a = Error(r(419)), a.stack = "", a.digest = e, Aa({ value: a, source: null, stack: null })), ai(
        l,
        t,
        f
      );
    }
    if (Cl || ae(l, t, f, !1), e = (f & l.childLanes) !== 0, Cl || e) {
      if (Hu.current !== null)
        return ai(
          l,
          t,
          f
        );
      if (e = yl, e !== null && (a = Ls(
        e,
        f
      ), a !== 0 && a !== i.retryLane))
        throw i.retryLane = a, le(l, a), vt(e, l, a), fc;
      return ss(n) || Ei(), ai(
        l,
        t,
        f
      );
    }
    return ss(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, gl = Bt(n.nextSibling), xl = t, w = !0, Au = null, jt = !1, l !== null && Ko(t, l), t = mc(
      t,
      a.children
    ), t.flags |= 134221824, t);
  }
  function om(l, t, u) {
    l.lanes |= t;
    var e = l.alternate;
    e !== null && (e.lanes |= t), Bn(l.return, t, u);
  }
  function rm(l) {
    for (var t = null; l !== null; ) {
      var u = l.alternate;
      u !== null && Kn(u) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ni(l, t, u, e, a, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: e,
      tail: u,
      tailMode: a,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = e, i.tail = u, i.tailMode = a, i.treeForkCount = n);
  }
  function dc(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var u = t.sibling;
      t.sibling = l.child, l.child = t, t = u;
    }
  }
  function vc(l, t, u) {
    var e = t.pendingProps, a = e.revealOrder, n = e.tail;
    e = e.children;
    var i = Wl.current;
    if (t.flags & 128)
      return ja(t, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, ja(t, i), a === "backwards" && l !== null ? (dc(l), jl(l, t, e, u), dc(l)) : jl(l, t, e, u), e = w ? Na : 0, !f && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && om(l, u, t);
        else if (l.tag === 19)
          om(l, u, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (a) {
      case "backwards":
        u = rm(t.child), u === null ? (a = t.child, t.child = null) : (a = u.sibling, u.sibling = null, dc(t)), ni(
          t,
          !0,
          a,
          null,
          n,
          e
        );
        break;
      case "unstable_legacy-backwards":
        for (u = null, a = t.child, t.child = null; a !== null; ) {
          if (l = a.alternate, l !== null && Kn(l) === null) {
            t.child = a;
            break;
          }
          l = a.sibling, a.sibling = u, u = a, a = l;
        }
        ni(
          t,
          !0,
          u,
          null,
          n,
          e
        );
        break;
      case "together":
        ni(
          t,
          !1,
          null,
          null,
          void 0,
          e
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        u = rm(t.child), u === null ? (a = t.child, t.child = null) : (a = u.sibling, u.sibling = null), ni(
          t,
          !1,
          a,
          u,
          n,
          e
        );
    }
    return t.child;
  }
  function mm(l, t, u) {
    var e = t.pendingProps;
    return Du(t, t.type, e.value), jl(l, t, e.children, u), t.child;
  }
  function hu(l, t, u) {
    if (l !== null && (t.dependencies = l.dependencies), Gu |= t.lanes, (u & t.childLanes) === 0)
      if (l !== null) {
        if (ae(
          l,
          t,
          u,
          !1
        ), (u & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (l = t.child, u = ou(l, l.pendingProps), t.child = u, u.return = t; l.sibling !== null; )
        l = l.sibling, u = u.sibling = ou(l, l.pendingProps), u.return = t;
      u.sibling = null;
    }
    return t.child;
  }
  function yc(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Yn(l)));
  }
  function fy(l, t, u) {
    switch (t.tag) {
      case 3:
        on(t, t.stateNode.containerInfo), Du(t, Ml, l.memoizedState.cache), ue();
        break;
      case 27:
      case 5:
        Xi(t);
        break;
      case 4:
        on(t, t.stateNode.containerInfo);
        break;
      case 10:
        Du(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Qf(t), null;
        break;
      case 13:
        var e = t.memoizedState;
        if (e !== null) {
          if (e.dehydrated !== null)
            return ju(t), t.flags |= 128, null;
          e = ae(
            l,
            t,
            u,
            !1
          );
          var a = t.child.childLanes;
          return e || (u & a) !== 0 ? sm(l, t, u) : (ju(t), l = hu(
            l,
            t,
            u
          ), l !== null ? l.sibling : null);
        }
        ju(t);
        break;
      case 19:
        if (t.flags & 128)
          return vc(
            l,
            t,
            u
          );
        if (a = (l.flags & 128) !== 0, e = (u & t.childLanes) !== 0, e || (ae(
          l,
          t,
          u,
          !1
        ), e = (u & t.childLanes) !== 0), a) {
          if (e)
            return vc(
              l,
              t,
              u
            );
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), ja(t, Wl.current), e) break;
        return null;
      case 22:
        return t.lanes = 0, em(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        Du(t, Ml, l.memoizedState.cache);
    }
    return hu(l, t, u);
  }
  function dm(l, t, u) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Cl = !0;
      else {
        if (!yc(l, u) && (t.flags & 128) === 0)
          return Cl = !1, fy(
            l,
            t,
            u
          );
        Cl = (l.flags & 131072) !== 0;
      }
    else
      Cl = !1, w && (t.flags & 1048576) !== 0 && Lo(t, Na, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var e = t.pendingProps;
          if (l = ce(t.elementType), t.type = l, typeof l == "function")
            Ef(l) ? (e = me(l, e), t.tag = 1, t = fm(
              null,
              t,
              l,
              e,
              u
            )) : (t.tag = 0, t = cc(
              null,
              t,
              l,
              e,
              u
            ));
          else {
            if (l != null) {
              var a = l.$$typeof;
              if (a === N) {
                t.tag = 11, t = lm(
                  null,
                  t,
                  l,
                  e,
                  u
                );
                break l;
              } else if (a === nl) {
                t.tag = 14, t = tm(
                  null,
                  t,
                  l,
                  e,
                  u
                );
                break l;
              } else if (a === Al) {
                t.tag = 10, t.type = l, t = mm(
                  null,
                  t,
                  u
                );
                break l;
              }
            }
            throw t = el(l) || l, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return cc(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 1:
        return e = t.type, a = me(
          e,
          t.pendingProps
        ), fm(
          l,
          t,
          e,
          a,
          u
        );
      case 3:
        l: {
          if (on(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(r(387));
          e = t.pendingProps;
          var n = t.memoizedState;
          a = n.element, qf(l, t), Ha(t, e, null, u);
          var i = t.memoizedState;
          if (e = i.cache, Du(t, Ml, e), e !== n.cache && Mf(
            t,
            [Ml],
            u,
            !0
          ), Ra(), e = i.element, n.isDehydrated)
            if (n = {
              element: e,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = cm(
                l,
                t,
                e,
                u
              );
              break l;
            } else if (e !== a) {
              a = Ct(
                Error(r(424)),
                t
              ), Aa(a), t = cm(
                l,
                t,
                e,
                u
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, gl = Bt(l.firstChild), xl = t, w = !0, Au = null, jt = !0, u = er(
                t,
                null,
                e,
                u
              ), t.child = u; u; )
                u.flags = u.flags & -3 | 134221824, u = u.sibling;
          else {
            if (ue(), e === a) {
              t = hu(
                l,
                t,
                u
              );
              break l;
            }
            jl(l, t, e, u);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ze(l, t), l === null ? (u = x0(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = u : w || (t.stateNode = g0(
          t.type,
          t.pendingProps,
          bu.current,
          t
        )) : t.memoizedState = x0(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Xi(t), l === null && w && (e = t.stateNode = j0(
          t.type,
          t.pendingProps,
          bu.current
        ), xl = t, jt = !0, a = gl, Vu(t.type) ? (rs = a, gl = Bt(e.firstChild)) : gl = a), jl(
          l,
          t,
          t.pendingProps.children,
          u
        ), Ze(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && w && ((a = e = gl) && (e = th(
          e,
          t.type,
          t.pendingProps,
          jt
        ), e !== null ? (t.stateNode = e, xl = t, gl = Bt(e.firstChild), jt = !1, a = !0) : a = !1), a || pu(t)), Xi(t), a = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, e = n.children, us(a, n) ? e = null : i !== null && us(a, i) && (t.flags |= 32), t.memoizedState !== null && (a = Vf(
          l,
          t,
          Fv,
          null,
          null,
          u
        ), ia._currentValue = a), Ze(l, t), jl(l, t, e, u), t.child;
      case 6:
        return l === null && w && ((l = u = gl) && (u = uh(
          u,
          t.pendingProps,
          jt
        ), u !== null ? (t.stateNode = u, xl = t, gl = null, l = !0) : l = !1), l || pu(t)), null;
      case 13:
        return sm(l, t, u);
      case 4:
        return on(
          t,
          t.stateNode.containerInfo
        ), e = t.pendingProps, l === null ? t.child = oe(
          t,
          null,
          e,
          u
        ) : jl(l, t, e, u), t.child;
      case 11:
        return lm(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 7:
        return e = t.pendingProps, Ze(l, t), jl(l, t, e, u), t.child;
      case 8:
        return jl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 12:
        return jl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 10:
        return mm(l, t, u);
      case 9:
        return a = t.type._context, e = t.pendingProps.children, ne(t), a = wl(a), e = e(a), t.flags |= 1, jl(l, t, e, u), t.child;
      case 14:
        return tm(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 15:
        return um(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 19:
        return vc(l, t, u);
      case 31:
        return ny(l, t, u);
      case 22:
        return em(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        return ne(t), e = wl(Ml), l === null ? (a = Rf(), a === null && (a = yl, n = Uf(), a.pooledCache = n, n.refCount++, n !== null && (a.pooledCacheLanes |= u), a = n), t.memoizedState = { parent: e, cache: a }, jf(t), Du(t, Ml, a)) : ((l.lanes & u) !== 0 && (qf(l, t), Ha(t, null, null, u), Ra()), a = l.memoizedState, n = t.memoizedState, a.parent !== e ? (a = { parent: e, cache: e }, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Du(t, Ml, e)) : (e = n.cache, Du(t, Ml, e), e !== a.cache && Mf(
          t,
          [Ml],
          u,
          !0
        ))), jl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), e = t.pendingProps, e.name != null && e.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : w && jn(t), l !== null && l.memoizedProps.name !== e.name ? t.flags |= 4194816 : Ze(l, t), jl(l, t, e.children, u), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function gu(l) {
    l.flags |= 4;
  }
  function hc(l, t, u, e, a) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = u === null ? Z0(t, e) : Z0(t, e) && (e.src !== u.src || e.srcSet !== u.srcSet)), n) {
      if (l.flags |= 16777216, (a & 335544128) === a)
        if (l.stateNode.complete) l.flags |= 8192;
        else if ($m()) l.flags |= 8192;
        else
          throw se = Xn, Hf;
    } else l.flags &= -16777217;
  }
  function vm(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !V0(t))
      if ($m()) l.flags |= 8192;
      else
        throw se = Xn, Hf;
  }
  function ii(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Xs() : 536870912, l.lanes |= t, we |= t);
  }
  function Ga(l, t) {
    if (!w)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var u = l.tail, e = null; u !== null; )
            u.alternate !== null && (e = u), u = u.sibling;
          e === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : e.sibling = null;
          break;
        default:
          for (t = l.tail, u = null; t !== null; )
            t.alternate !== null && (u = t), t = t.sibling;
          u === null ? l.tail = null : u.sibling = null;
      }
  }
  function Sl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, u = 0, e = 0;
    if (t)
      for (var a = l.child; a !== null; )
        u |= a.lanes | a.childLanes, e |= a.subtreeFlags & 1206910976, e |= a.flags & 1206910976, a.return = l, a = a.sibling;
    else
      for (a = l.child; a !== null; )
        u |= a.lanes | a.childLanes, e |= a.subtreeFlags, e |= a.flags, a.return = l, a = a.sibling;
    return l.subtreeFlags |= e, l.childLanes = u, t;
  }
  function cy(l, t, u) {
    var e = t.pendingProps;
    switch (Nf(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Sl(t), null;
      case 1:
        return Sl(t), null;
      case 3:
        return u = t.stateNode, e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), du(Ml), _e(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (l === null || l.child === null) && (qe(t) ? gu(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, pf())), Sl(t), null;
      case 26:
        var a = t.type, n = t.memoizedState;
        return l === null ? (gu(t), n !== null ? (Sl(t), vm(t, n)) : (Sl(t), hc(
          t,
          a,
          null,
          e,
          u
        ))) : n ? n !== l.memoizedState ? (gu(t), Sl(t), vm(t, n)) : (Sl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== e && gu(t), Sl(t), hc(
          t,
          a,
          l,
          e,
          u
        )), null;
      case 27:
        if (rn(t), u = bu.current, a = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== e && gu(t);
        else {
          if (!e) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Sl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Jt.current, qe(t) ? Jo(t) : (l = j0(a, e, u), t.stateNode = l, gu(t));
        }
        return Sl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (rn(t), a = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== e && gu(t);
        else {
          if (!e) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Sl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Jt.current, qe(t))
            Jo(t);
          else {
            var i = Fa(
              bu.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  a
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  a
                );
                break;
              default:
                switch (a) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      a
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof e.is == "string" ? i.createElement("select", {
                      is: e.is
                    }) : i.createElement("select"), e.multiple ? n.multiple = !0 : e.size && (n.size = e.size);
                    break;
                  default:
                    n = typeof e.is == "string" ? i.createElement(a, { is: e.is }) : i.createElement(a);
                }
            }
            n[Jl] = t, n[st] = e;
            l: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === t) break l;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t)
                  break l;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            t.stateNode = n;
            l: switch (Il(n, a, e), a) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                e = !!e.autoFocus;
                break l;
              case "img":
                e = !0;
                break l;
              default:
                e = !1;
            }
            e && gu(t);
          }
        }
        return Sl(t), t.subtreeFlags &= -33554433, hc(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          u
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== e && gu(t);
        else {
          if (typeof e != "string" && t.stateNode === null)
            throw Error(r(166));
          if (l = bu.current, qe(t)) {
            if (l = t.stateNode, u = t.memoizedProps, e = null, a = xl, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  e = a.memoizedProps;
              }
            l[Jl] = t, l = !!(l.nodeValue === u || e !== null && e.suppressHydrationWarning === !0 || d0(l.nodeValue, u)), l || pu(t, !0);
          } else
            l = Fa(l).createTextNode(
              e
            ), l[Jl] = t, t.stateNode = l;
        }
        return Sl(t), null;
      case 31:
        if (u = t.memoizedState, l === null || l.memoizedState !== null) {
          if (e = qe(t), u !== null) {
            if (l === null) {
              if (!e) throw Error(r(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(557));
              l[Jl] = t;
            } else
              ue(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), l = !1;
          } else
            u = pf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), l = !0;
          if (!l)
            return t.flags & 256 ? (Tt(t), t) : (Tt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Sl(t), null;
      case 13:
        if (e = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (a = qe(t), e !== null && e.dehydrated !== null) {
            if (l === null) {
              if (!a) throw Error(r(318));
              if (a = t.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(r(317));
              a[Jl] = t;
            } else
              ue(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), a = !1;
          } else
            a = pf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return t.flags & 256 ? (Tt(t), t) : (Tt(t), null);
        }
        return Tt(t), (t.flags & 128) !== 0 ? (t.lanes = u, t) : (u = e !== null, l = l !== null && l.memoizedState !== null, u && (e = t.child, a = null, e.alternate !== null && e.alternate.memoizedState !== null && e.alternate.memoizedState.cachePool !== null && (a = e.alternate.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== a && (e.flags |= 2048)), u !== l && u && (t.child.flags |= 8192), ii(t, t.updateQueue), Sl(t), null);
      case 4:
        return _e(), l === null && Ic(t.stateNode.containerInfo), t.flags |= 67108864, Sl(t), null;
      case 10:
        return du(t.type), Sl(t), null;
      case 19:
        if (Xf(t), e = t.memoizedState, e === null) return Sl(t), null;
        if (a = (t.flags & 128) !== 0, n = e.rendering, n === null)
          if (a) Ga(e, !1);
          else {
            if (Nl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Kn(l), n !== null) {
                  for (t.flags |= 128, Ga(e, !1), l = n.updateQueue, t.updateQueue = l, ii(t, l), t.subtreeFlags = 0, l = u, u = t.child; u !== null; )
                    Xo(u, l), u = u.sibling;
                  return ja(
                    t,
                    Wl.current & 1 | 2
                  ), w && ru(t, e.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            e.tail !== null && ht() > Si && (t.flags |= 128, a = !0, Ga(e, !1), t.lanes = 4194304);
          }
        else {
          if (!a)
            if (l = Kn(n), l !== null) {
              if (t.flags |= 128, a = !0, l = l.updateQueue, t.updateQueue = l, ii(t, l), Ga(e, !0), e.tail === null && e.tailMode !== "collapsed" && e.tailMode !== "visible" && !n.alternate && !w)
                return Sl(t), null;
            } else
              2 * ht() - e.renderingStartTime > Si && u !== 536870912 && (t.flags |= 128, a = !0, Ga(e, !1), t.lanes = 4194304);
          e.isBackwards ? (n.sibling = t.child, t.child = n) : (l = e.last, l !== null ? l.sibling = n : t.child = n, e.last = n);
        }
        if (e.tail !== null) {
          l = e.tail;
          l: {
            for (u = l; u !== null; ) {
              if (u.alternate !== null) {
                u = !1;
                break l;
              }
              u = u.sibling;
            }
            u = !0;
          }
          return e.rendering = l, e.tail = l.sibling, e.renderingStartTime = ht(), l.sibling = null, n = Wl.current, n = a ? n & 1 | 2 : n & 1, e.tailMode === "visible" || e.tailMode === "collapsed" || !u || w ? ja(t, n) : (u = n, hl($l, t), hl(Wl, u), tt === null && (tt = t)), w && ru(t, e.treeForkCount), l;
        }
        return Sl(t), null;
      case 22:
      case 23:
        return Tt(t), Gf(), e = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== e && (t.flags |= 8192) : e && (t.flags |= 8192), e ? (u & 536870912) !== 0 && (t.flags & 128) === 0 && (Sl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Sl(t), u = t.updateQueue, u !== null && ii(t, u.retryQueue), u = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== u && (t.flags |= 2048), l !== null && Kl(fe), null;
      case 24:
        return u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), du(Ml), Sl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Sl(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function sy(l, t) {
    switch (Nf(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return du(Ml), _e(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return rn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Tt(t), t.alternate === null)
            throw Error(r(340));
          ue();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (Tt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          ue();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Xf(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return _e(), null;
      case 10:
        return du(t.type), null;
      case 22:
      case 23:
        return Tt(t), Gf(), l !== null && Kl(fe), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return du(Ml), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ym(l, t) {
    switch (Nf(t), t.tag) {
      case 3:
        du(Ml), _e();
        break;
      case 26:
      case 27:
      case 5:
        rn(t);
        break;
      case 4:
        _e();
        break;
      case 31:
        t.memoizedState !== null && Tt(t);
        break;
      case 13:
        Tt(t);
        break;
      case 19:
        Xf(t);
        break;
      case 10:
        du(t.type);
        break;
      case 22:
      case 23:
        Tt(t), Gf(), l !== null && Kl(fe);
        break;
      case 24:
        du(Ml);
    }
  }
  function Qa(l, t) {
    try {
      var u = t.updateQueue, e = u !== null ? u.lastEffect : null;
      if (e !== null) {
        var a = e.next;
        u = a;
        do {
          if ((u.tag & l) === l) {
            e = void 0;
            var n = u.create, i = u.inst;
            e = n(), i.destroy = e;
          }
          u = u.next;
        } while (u !== a);
      }
    } catch (f) {
      rl(t, t.return, f);
    }
  }
  function Bu(l, t, u) {
    try {
      var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        e = n;
        do {
          if ((e.tag & l) === l) {
            var i = e.inst, f = i.destroy;
            if (f !== void 0) {
              i.destroy = void 0, a = t;
              var c = u, y = f;
              try {
                y();
              } catch (S) {
                rl(
                  a,
                  c,
                  S
                );
              }
            }
          }
          e = e.next;
        } while (e !== n);
      }
    } catch (S) {
      rl(t, t.return, S);
    }
  }
  function hm(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var u = l.stateNode;
      try {
        nr(t, u);
      } catch (e) {
        rl(l, l.return, e);
      }
    }
  }
  function gm(l, t, u) {
    u.props = me(
      l.type,
      l.memoizedProps
    ), u.state = l.memoizedState;
    try {
      u.componentWillUnmount();
    } catch (e) {
      rl(l, t, e);
    }
  }
  function Ft(l, t) {
    try {
      var u = l.ref;
      if (u !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var e = l.stateNode;
            break;
          case 30:
            var a = l.stateNode, n = cu(l.memoizedProps, a);
            (a.ref === null || a.ref.name !== n) && (a.ref = O0(n)), e = a.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new At(l);
              _(
                l.child,
                !1,
                Py,
                i,
                void 0,
                void 0
              ), l.stateNode = i;
            }
            e = l.stateNode;
            break;
          default:
            e = l.stateNode;
        }
        typeof u == "function" ? l.refCleanup = u(e) : u.current = e;
      }
    } catch (f) {
      rl(l, t, f);
    }
  }
  function Fl(l, t) {
    var u = l.ref, e = l.refCleanup;
    if (u !== null)
      if (typeof e == "function")
        try {
          e();
        } catch (a) {
          rl(l, t, a);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof u == "function")
        try {
          u(null);
        } catch (a) {
          rl(l, t, a);
        }
      else u.current = null;
  }
  function fi(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var u = 0; u < t.length; u++)
        U0(
          l.stateNode,
          t[u]
        );
  }
  function Sm(l) {
    for (var t = l.return; t !== null && (Sc(t) && U0(l.stateNode, t.stateNode), !gc(t)); )
      t = t.return;
  }
  function Xa(l) {
    for (var t = l.return; t !== null && (Sc(t) && lh(l.stateNode, t.stateNode), !gc(t)); )
      t = t.return;
  }
  function gc(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function Sc(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function _c(l) {
    var t = l.type, u = l.memoizedProps, e = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          u.autoFocus && e.focus();
          break l;
        case "img":
          u.src ? e.src = u.src : u.srcSet && (e.srcset = u.srcSet);
      }
    } catch (a) {
      rl(l, l.return, a);
    }
  }
  function bc(l, t, u) {
    try {
      var e = l.stateNode;
      qy(e, l.type, u, t), e[st] = t;
    } catch (a) {
      rl(l, l.return, a);
    }
  }
  function _m(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Vu(l.type) || l.tag === 4;
  }
  function Tc(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || _m(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Vu(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Ec(l, t, u, e) {
    var a = l.tag;
    if (a === 5 || a === 6)
      a = l.stateNode, t ? (u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u).insertBefore(a, t) : (t = u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u, t.appendChild(a), u = u._reactRootContainer, u != null || t.onclick !== null || (t.onclick = wt)), fi(l, e), al = !0;
    else if (a !== 4 && (a === 27 && (fi(l, e), e = null, Vu(l.type) && (u = l.stateNode, t = null)), l = l.child, l !== null))
      for (Ec(
        l,
        t,
        u,
        e
      ), l = l.sibling; l !== null; )
        Ec(
          l,
          t,
          u,
          e
        ), l = l.sibling;
  }
  function ci(l, t, u, e) {
    var a = l.tag;
    if (a === 5 || a === 6)
      a = l.stateNode, t ? u.insertBefore(a, t) : u.appendChild(a), fi(l, e), al = !0;
    else if (a !== 4 && (a === 27 && (fi(l, e), e = null, Vu(l.type) && (u = l.stateNode)), l = l.child, l !== null))
      for (ci(
        l,
        t,
        u,
        e
      ), l = l.sibling; l !== null; )
        ci(
          l,
          t,
          u,
          e
        ), l = l.sibling;
  }
  function bm(l) {
    var t = l.stateNode, u = l.memoizedProps;
    try {
      for (var e = l.type, a = t.attributes; a.length; )
        t.removeAttributeNode(a[0]);
      Il(t, e, u), t[Jl] = l, t[st] = u;
    } catch (n) {
      rl(l, l.return, n);
    }
  }
  var si = !1, Et = null;
  function Tm(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (si = !0);
  }
  var It = null;
  function Em() {
    var l = It;
    return It = null, l;
  }
  var rt = 0;
  function Ve(l, t, u, e, a) {
    return rt = 0, zm(
      l.child,
      t,
      u,
      e,
      a
    );
  }
  function zm(l, t, u, e, a) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (e !== null) {
          var f = ns(i);
          e.push(f), f.view && (n = !0);
        } else
          n || ns(i).view && (n = !0);
        si = !0, E0(
          i,
          rt === 0 ? t : t + "_" + rt,
          u
        ), rt++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && a || zm(
        l.child,
        t,
        u,
        e,
        a
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function kt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? z0(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || kt(
        l.child,
        t
      )), l = l.sibling;
  }
  function oi(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (oi(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var u = t.name;
          t = su(t.default, t.share), t !== "none" && (Ve(
            l,
            u,
            t,
            null,
            !1
          ) || kt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function zc(l, t) {
    if (l.tag === 30) {
      var u = l.stateNode, e = l.memoizedProps, a = cu(e, u), n = su(
        e.default,
        u.paired ? e.share : e.enter
      );
      n !== "none" ? Ve(l, a, n, null, !1) ? (oi(l), u.paired || t || Ie(l, e.onEnter)) : kt(l.child, !1) : oi(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        zc(l, t), l = l.sibling;
    else oi(l);
  }
  function Oc(l) {
    if (Et !== null && Et.size !== 0) {
      var t = Et;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var u = l.memoizedProps, e = u.name;
              if (e != null && e !== "auto") {
                var a = t.get(e);
                if (a !== void 0) {
                  var n = su(
                    u.default,
                    u.share
                  );
                  if (n !== "none" && (Ve(
                    l,
                    e,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, a.paired = n, n.paired = a, Ie(l, u.onShare)) : kt(l.child, !1)), t.delete(e), t.size === 0) break;
                }
              }
            }
            Oc(l);
          }
          l = l.sibling;
        }
    }
  }
  function Nc(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, u = cu(t, l.stateNode), e = Et !== null ? Et.get(u) : void 0, a = su(
        t.default,
        e !== void 0 ? t.share : t.exit
      );
      a !== "none" && (Ve(l, u, a, null, !1) ? e !== void 0 ? (a = l.stateNode, e.paired = a, a.paired = e, Et.delete(u), Ie(l, t.onShare)) : Ie(l, t.onExit) : kt(l.child, !1)), Et !== null && Oc(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Nc(l), l = l.sibling;
    else
      Et !== null && Oc(l);
  }
  function Om(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, u = cu(t, l.stateNode);
        t = su(t.default, t.update), l.flags &= -5, t !== "none" && Ve(
          l,
          u,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && Om(l);
      l = l.sibling;
    }
  }
  function Ac(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, kt(l.child, !1));
          }
          Ac(l);
        }
        l = l.sibling;
      }
  }
  function ri(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, kt(l.child, !1), Ac(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        ri(l), l = l.sibling;
    else Ac(l);
  }
  function Nm(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? kt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Nm(l), l = l.sibling;
  }
  function pc(l, t, u, e, a, n, i) {
    for (var f = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (n !== null && rt < n.length) {
          var y = n[rt], S = ns(c);
          (y.view || S.view) && (f = !0);
          var T;
          if (T = (l.flags & 4) === 0)
            if (S.clip) T = !0;
            else {
              T = y.rect;
              var d = S.rect;
              T = T.y !== d.y || T.x !== d.x || T.height !== d.height || T.width !== d.width;
            }
          T && (l.flags |= 4), S.abs ? S = !y.abs : (y = y.rect, S = S.rect, S = y.height !== S.height || y.width !== S.width), S && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && E0(
          c,
          rt === 0 ? u : u + "_" + rt,
          a
        ), f && (l.flags & 4) !== 0 || (It === null && (It = []), It.push(
          c,
          rt === 0 ? e : e + "_" + rt,
          t.memoizedProps
        )), rt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : pc(
        l,
        t.child,
        u,
        e,
        a,
        n,
        i
      ) && (f = !0));
      t = t.sibling;
    }
    return f;
  }
  function Am(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var u = l.memoizedProps, e = l.stateNode, a = cu(u, e), n = su(u.default, u.update), i;
        i = l.memoizedState, l.memoizedState = null, e = l;
        var f = l.child;
        rt = 0, a = pc(
          e,
          f,
          a,
          a,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && a && Ie(l, u.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Am(l);
      l = l.sibling;
    }
  }
  var Gl = !1, cl = !1, Pt = !1, Dc = !1, pm = typeof WeakSet == "function" ? WeakSet : Set, Ql = null, lu = !1, Za = !1, mi = !1, Mc = !1;
  function oy(l, t, u) {
    if (l = l.containerInfo, ls = fa, l = Co(l), yf(l)) {
      if ("selectionStart" in l)
        var e = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          e = (e = l.ownerDocument) && e.defaultView || window;
          var a = e.getSelection && e.getSelection();
          if (a && a.rangeCount !== 0) {
            e = a.anchorNode;
            var n = a.anchorOffset, i = a.focusNode;
            a = a.focusOffset;
            try {
              e.nodeType, i.nodeType;
            } catch {
              e = null;
              break l;
            }
            var f = 0, c = -1, y = -1, S = 0, T = 0, d = l, g = null;
            t: for (; ; ) {
              for (var O; d !== e || n !== 0 && d.nodeType !== 3 || (c = f + n), d !== i || a !== 0 && d.nodeType !== 3 || (y = f + a), d.nodeType === 3 && (f += d.nodeValue.length), (O = d.firstChild) !== null; )
                g = d, d = O;
              for (; ; ) {
                if (d === l) break t;
                if (g === e && ++S === n && (c = f), g === i && ++T === a && (y = f), (O = d.nextSibling) !== null) break;
                d = g, g = d.parentNode;
              }
              d = O;
            }
            e = c === -1 || y === -1 ? null : { start: c, end: y };
          } else e = null;
        }
      e = e || { start: 0, end: 0 };
    } else e = null;
    for (ts = { focusedElem: l, selectionRange: e }, fa = !1, u = (u & 335544064) === u, Ql = t, t = u ? 9270 : 1024; Ql !== null; ) {
      if (l = Ql, u && (e = l.deletions, e !== null))
        for (n = 0; n < e.length; n++)
          u && Nc(e[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        u && Tm(l), di(u);
      else {
        if (l.tag === 22) {
          if (e = l.alternate, l.memoizedState !== null) {
            e !== null && e.memoizedState === null && u && Nc(e), di(u);
            continue;
          } else if (e !== null && e.memoizedState !== null) {
            u && Tm(l), di(u);
            continue;
          }
        }
        e = l.child, (l.subtreeFlags & t) !== 0 && e !== null ? (e.return = l, Ql = e) : (u && Om(l), di(u));
      }
    }
    Et = null;
  }
  function di(l) {
    for (; Ql !== null; ) {
      var t = Ql, u = l, e = t.alternate, a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && e !== null) {
            u = void 0, a = e.memoizedProps, e = e.memoizedState;
            var n = t.stateNode;
            try {
              var i = me(
                t.type,
                a
              );
              u = n.getSnapshotBeforeUpdate(
                i,
                e
              ), n.__reactInternalSnapshotBeforeUpdate = u;
            } catch (f) {
              rl(t, t.return, f);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (e = t.stateNode.containerInfo, u = e.nodeType, u === 9)
              cs(e);
            else if (u === 1)
              switch (e.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  cs(e);
                  break;
                default:
                  e.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          u && e !== null && (u = cu(
            e.memoizedProps,
            e.stateNode
          ), a = t.memoizedProps, a = su(a.default, a.update), a !== "none" && Ve(
            e,
            u,
            a,
            e.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(r(163));
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, Ql = e;
        break;
      }
      Ql = t.return;
    }
  }
  function Dm(l, t, u) {
    var e = u.flags;
    switch (u.tag) {
      case 0:
      case 11:
      case 15:
        tu(l, u), e & 4 && Qa(5, u);
        break;
      case 1:
        if (tu(l, u), e & 4)
          if (l = u.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              rl(u, u.return, i);
            }
          else {
            var a = me(
              u.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                a,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              rl(
                u,
                u.return,
                i
              );
            }
          }
        e & 64 && hm(u), e & 512 && Ft(u, u.return);
        break;
      case 3:
        if (tu(l, u), e & 64 && (l = u.updateQueue, l !== null)) {
          if (t = null, u.child !== null)
            switch (u.child.tag) {
              case 27:
              case 5:
                t = u.child.stateNode;
                break;
              case 1:
                t = u.child.stateNode;
            }
          try {
            nr(l, t);
          } catch (i) {
            rl(u, u.return, i);
          }
        }
        break;
      case 27:
        t === null && e & 4 && bm(u);
      case 26:
      case 5:
        tu(l, u), t === null && e & 4 && _c(u), e & 512 && Ft(u, u.return);
        break;
      case 12:
        tu(l, u);
        break;
      case 31:
        tu(l, u), e & 4 && Rm(l, u);
        break;
      case 13:
        tu(l, u), e & 4 && Hm(l, u), e & 64 && (l = u.memoizedState, l !== null && (l = l.dehydrated, l !== null && (u = Ey.bind(
          null,
          u
        ), eh(l, u))));
        break;
      case 22:
        if (e = u.memoizedState !== null || Gl, !e) {
          var n = t !== null && t.memoizedState !== null || cl;
          t = Gl, a = cl, Gl = e, (cl = n) && !a ? (e = 2, (u.subtreeFlags & 8772) !== 0 && (e |= 1), Zt(
            l,
            u,
            e
          )) : tu(l, u), Gl = t, cl = a;
        }
        break;
      case 30:
        tu(l, u), e & 512 && Ft(u, u.return);
        break;
      case 7:
        e & 512 && Ft(u, u.return);
      default:
        tu(l, u);
    }
  }
  function Uc(l, t) {
    for (l = l.child; l !== null; )
      Mm(l, t), l = l.sibling;
  }
  function Mm(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var u = l.stateNode;
          if (t) {
            var e = u.style;
            typeof e.setProperty == "function" ? e.setProperty("display", "none", "important") : e.display = "none";
          } else {
            var a = l.stateNode, n = l.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            a.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (c) {
          rl(l, l.return, c);
        }
        Cc(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, al = !0;
        } catch (c) {
          rl(l, l.return, c);
        }
        break;
      case 18:
        try {
          var f = l.stateNode;
          t ? T0(f, !0) : T0(l.stateNode, !1);
        } catch (c) {
          rl(l, l.return, c);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Uc(l, t);
        break;
      default:
        Uc(l, t);
    }
  }
  function Cc(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var u = l, e = t;
          switch (u.tag) {
            case 4:
              Mm(u, e);
              break l;
            case 22:
              u.memoizedState === null && Cc(u, e);
              break l;
            default:
              Cc(u, e);
          }
        }
        l = l.sibling;
      }
  }
  function Um(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Um(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && Sn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var bl = null, mt = !1;
  function Qt(l, t, u) {
    for (u = u.child; u !== null; )
      Cm(l, t, u), u = u.sibling;
  }
  function Cm(l, t, u) {
    if (gt && typeof gt.onCommitFiberUnmount == "function")
      try {
        gt.onCommitFiberUnmount(ra, u);
      } catch {
      }
    switch (u.tag) {
      case 26:
        cl || Fl(u, t), Qt(
          l,
          t,
          u
        ), u.memoizedState ? u.memoizedState.count-- : u.stateNode && !cl && (u = u.stateNode, u.parentNode.removeChild(u));
        break;
      case 27:
        cl || Fl(u, t), Xa(u);
        var e = bl, a = mt;
        Vu(u.type) && (bl = u.stateNode, mt = !1), Qt(
          l,
          t,
          u
        ), q0(
          u.stateNode,
          u.type,
          u.memoizedProps
        ), bl = e, mt = a;
        break;
      case 5:
        cl || Fl(u, t), Xa(u);
      case 6:
        if (u.tag === 6 && Xa(u), e = bl, a = mt, bl = null, Qt(
          l,
          t,
          u
        ), bl = e, mt = a, bl !== null)
          if (mt)
            try {
              (bl.nodeType === 9 ? bl.body : bl.nodeName === "HTML" ? bl.ownerDocument.body : bl).removeChild(u.stateNode), al = !0;
            } catch (n) {
              rl(
                u,
                t,
                n
              );
            }
          else
            try {
              bl.removeChild(u.stateNode), al = !0;
            } catch (n) {
              rl(
                u,
                t,
                n
              );
            }
        break;
      case 18:
        bl !== null && (mt ? (l = bl, b0(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          u.stateNode
        ), ca(l)) : b0(bl, u.stateNode));
        break;
      case 4:
        e = bl, a = mt, bl = u.stateNode.containerInfo, mt = !0, Qt(
          l,
          t,
          u
        ), bl = e, mt = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Bu(2, u, t), cl || Bu(4, u, t), Qt(
          l,
          t,
          u
        );
        break;
      case 1:
        cl || (Fl(u, t), e = u.stateNode, typeof e.componentWillUnmount == "function" && gm(
          u,
          t,
          e
        )), Qt(
          l,
          t,
          u
        );
        break;
      case 21:
        Qt(
          l,
          t,
          u
        );
        break;
      case 22:
        cl = (e = cl) || u.memoizedState !== null, Qt(
          l,
          t,
          u
        ), cl = e;
        break;
      case 30:
        Fl(u, t), Qt(
          l,
          t,
          u
        );
        break;
      case 7:
        cl || Fl(u, t), Qt(
          l,
          t,
          u
        );
        break;
      default:
        Qt(
          l,
          t,
          u
        );
    }
  }
  function Rm(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        ca(l);
      } catch (u) {
        rl(t, t.return, u);
      }
    }
  }
  function Hm(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ca(l);
      } catch (u) {
        rl(t, t.return, u);
      }
  }
  function ry(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new pm()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new pm()), t;
      default:
        throw Error(r(435, l.tag));
    }
  }
  function vi(l, t) {
    var u = ry(l);
    t.forEach(function(e) {
      if (!u.has(e)) {
        u.add(e);
        var a = zy.bind(null, l, e);
        e.then(a, a);
      }
    });
  }
  function it(l, t, u) {
    var e = t.deletions;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var n = e[a], i = l, f = t, c = f;
        l: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (Vu(c.type)) {
                bl = c.stateNode, mt = !1;
                break l;
              }
              break;
            case 5:
              bl = c.stateNode, mt = !1;
              break l;
            case 3:
            case 4:
              bl = c.stateNode.containerInfo, mt = !0;
              break l;
          }
          c = c.return;
        }
        if (bl === null) throw Error(r(160));
        Cm(i, f, n), bl = null, mt = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        jm(t, l, u), t = t.sibling;
  }
  var Xt = null;
  function jm(l, t, u) {
    var e = l.alternate, a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a & 4 && (e = l.updateQueue, e = e !== null ? e.events : null, e !== null))
          for (var n = 0; n < e.length; n++) {
            var i = e[n];
            i.ref.impl = i.nextImpl;
          }
        it(t, l, u), ft(l), a & 4 && (Bu(3, l, l.return), Qa(3, l), Bu(5, l, l.return));
        break;
      case 1:
        it(t, l, u), ft(l), a & 512 && (cl || e === null || Fl(e, e.return)), a & 64 && Gl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (u = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = u === null ? t : u.concat(t))));
        break;
      case 26:
        if (n = Xt, it(t, l, u), ft(l), a & 512 && (cl || e === null || Fl(e, e.return)), a & 4)
          if (a = e !== null ? e.memoizedState : null, u = l.memoizedState, e === null)
            if (u === null)
              if (l.stateNode === null)
                if (Gl)
                  l.stateNode = g0(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, u = l.memoizedProps, a = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        e = a.getElementsByTagName("title")[0], (!e || e[va] || e[Jl] || e.namespaceURI === "http://www.w3.org/2000/svg" || e.hasAttribute("itemprop")) && (e = a.createElement(t), a.head.insertBefore(
                          e,
                          a.querySelector("head > title")
                        )), Il(e, t, u), e[Jl] = l, Yl(e), t = e;
                        break l;
                      case "link":
                        if (n = X0(
                          "link",
                          "href",
                          a
                        ).get(t + (u.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (e = n[i], e.getAttribute("href") === (u.href == null || u.href === "" ? null : u.href) && e.getAttribute("rel") === (u.rel == null ? null : u.rel) && e.getAttribute("title") === (u.title == null ? null : u.title) && e.getAttribute("crossorigin") === (u.crossOrigin == null ? null : u.crossOrigin)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        e = a.createElement(t), Il(e, t, u), a.head.appendChild(e);
                        break;
                      case "meta":
                        if (n = X0(
                          "meta",
                          "content",
                          a
                        ).get(t + (u.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (e = n[i], e.getAttribute("content") === (u.content == null ? null : "" + u.content) && e.getAttribute("name") === (u.name == null ? null : u.name) && e.getAttribute("property") === (u.property == null ? null : u.property) && e.getAttribute("http-equiv") === (u.httpEquiv == null ? null : u.httpEquiv) && e.getAttribute("charset") === (u.charSet == null ? null : u.charSet)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        e = a.createElement(t), Il(e, t, u), a.head.appendChild(e);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    e[Jl] = l, Yl(e), t = e;
                  }
                  l.stateNode = t;
                }
              else
                Gl || ys(n, l.type, l.stateNode);
            else
              l.stateNode = Q0(
                n,
                u,
                l.memoizedProps
              );
          else
            a !== u ? (a === null ? (t = e.stateNode, t === null || cl || t.parentNode.removeChild(t)) : a.count--, u === null ? Gl || ys(n, l.type, l.stateNode) : Q0(n, u, l.memoizedProps)) : u === null && l.stateNode !== null && bc(
              l,
              l.memoizedProps,
              e.memoizedProps
            );
        break;
      case 27:
        it(t, l, u), ft(l), a & 512 && (cl || e === null || Fl(e, e.return)), e !== null && a & 4 && bc(
          l,
          l.memoizedProps,
          e.memoizedProps
        );
        break;
      case 5:
        if (n = Pt, Pt = !1, it(t, l, u), Pt = n, ft(l), a & 512 && (cl || e === null || Fl(e, e.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Ne(t, ""), al = !0;
          } catch (S) {
            rl(l, l.return, S);
          }
        }
        a & 4 && l.stateNode != null && (t = l.memoizedProps, bc(
          l,
          t,
          e !== null ? e.memoizedProps : t
        )), a & 1024 && (Dc = !0);
        break;
      case 6:
        if (it(t, l, u), ft(l), a & 4) {
          if (l.stateNode === null)
            throw Error(r(162));
          t = l.memoizedProps, u = l.stateNode;
          try {
            u.nodeValue = t, al = !0;
          } catch (S) {
            rl(l, l.return, S);
          }
        }
        break;
      case 3:
        if (al = !1, Mi = null, n = Xt, Xt = Ia(t.containerInfo), it(t, l, u), Xt = n, ft(l), a & 4 && e !== null && e.memoizedState.isDehydrated)
          try {
            ca(t.containerInfo);
          } catch (S) {
            rl(l, l.return, S);
          }
        Dc && (Dc = !1, qm(l)), al = !1;
        break;
      case 4:
        a = Pt, Pt = Gl, e = lo(), n = Xt, Xt = Ia(
          l.stateNode.containerInfo
        ), it(t, l, u), ft(l), Xt = n, al && Za && (mi = !0), al = e, Pt = a;
        break;
      case 12:
        it(t, l, u), ft(l);
        break;
      case 31:
        it(t, l, u), ft(l), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 13:
        it(t, l, u), ft(l), l.child.flags & 8192 && l.memoizedState !== null != (e !== null && e.memoizedState !== null) && (gi = ht()), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = e !== null && e.memoizedState !== null;
        var f = Gl, c = cl, y = Pt;
        Gl = f || n, Pt = y || n, cl = c || i, it(t, l, u), cl = c, Pt = y, Gl = f, ft(l), a & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || e === null || i || Gl || cl || (t = i || cl, u = Gl, e = cl, Gl = n || Gl, cl = t, Yu(l, 2), Gl = u, cl = e), !n && Pt || Uc(l, n)), a & 4 && (t = l.updateQueue, t !== null && (u = t.retryQueue, u !== null && (t.retryQueue = null, vi(l, u))));
        break;
      case 19:
        it(t, l, u), ft(l), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 30:
        a & 512 && (cl || e === null || Fl(e, e.return)), a = lo(), n = Za, i = (u & 335544064) === u, f = l.memoizedProps, Za = i && su(
          f.default,
          f.update
        ) !== "none", it(t, l, u), ft(l), i && e !== null && al && (l.flags |= 4), Za = n, al = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (cl || e === null || Fl(e, e.return)), e && e.stateNode !== null && (e.stateNode._fragmentFiber = l);
      default:
        it(t, l, u), ft(l);
    }
  }
  function ft(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var u, e = l.return; e !== null; ) {
          if (_m(e)) {
            u = e;
            break;
          }
          e = e.return;
        }
        e = null;
        for (var a = l.return; a !== null; ) {
          if (Sc(a)) {
            var n = a.stateNode;
            e === null ? e = [n] : e.push(n);
          }
          if (gc(a)) break;
          a = a.return;
        }
        var i = e;
        if (u == null) throw Error(r(160));
        switch (u.tag) {
          case 27:
            var f = u.stateNode, c = Tc(l);
            ci(
              l,
              c,
              f,
              i
            );
            break;
          case 5:
            var y = u.stateNode;
            u.flags & 32 && (Ne(y, ""), u.flags &= -33);
            var S = Tc(l);
            ci(
              l,
              S,
              y,
              i
            );
            break;
          case 3:
          case 4:
            var T = u.stateNode.containerInfo, d = Tc(l);
            Ec(
              l,
              d,
              T,
              i
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (g) {
        rl(l, l.return, g);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function qm(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        qm(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, fa = !0, t.reset(), fa = !1), l = l.sibling;
      }
  }
  function Le(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Bm(t, l), t = t.sibling;
    else Am(t);
  }
  function Bm(l, t) {
    var u = l.alternate;
    if (u === null) zc(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Mc = lu = !1, Em(), Le(t, l), !lu && !mi) {
            if (l = It, l !== null)
              for (var e = 0; e < l.length; e += 3) {
                u = l[e];
                var a = l[e + 1];
                z0(u, l[e + 2]), u = u.ownerDocument.documentElement, u !== null && u.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + a + ")"
                  }
                );
              }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), l.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Mc = !0;
          }
          It = null;
          break;
        case 5:
          Le(t, l);
          break;
        case 4:
          e = lu, lu = !1, Le(t, l), lu && (mi = !0), lu = e;
          break;
        case 22:
          l.memoizedState === null && (u.memoizedState !== null ? zc(l, !1) : Le(t, l));
          break;
        case 30:
          e = lu, a = Em(), lu = !1, Le(t, l), lu && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = cu(n, i), i = cu(u.memoizedProps, i);
          var f = su(n.default, n.update);
          f === "none" ? t = !1 : (n = u.memoizedState, u.memoizedState = null, u = l.child, rt = 0, t = pc(
            l,
            u,
            t,
            i,
            f,
            n,
            !0
          ), rt !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (Ie(
            l,
            l.memoizedProps.onUpdate
          ), It = a) : a !== null && (a.push.apply(a, It), It = a), lu = (l.flags & 32) !== 0 ? !0 : e;
          break;
        default:
          Le(t, l);
      }
  }
  function tu(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Dm(l, t.alternate, t), t = t.sibling;
  }
  function Yu(l, t) {
    for (l = l.child; l !== null; ) {
      var u = l, e = t;
      switch (u.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Bu(4, u, u.return), Yu(
            u,
            e
          );
          break;
        case 1:
          Fl(u, u.return);
          var a = u.stateNode;
          typeof a.componentWillUnmount == "function" && gm(
            u,
            u.return,
            a
          ), Yu(
            u,
            e
          );
          break;
        case 27:
          (e & 2) !== 0 && q0(
            u.stateNode,
            u.type,
            u.memoizedProps
          );
        case 5:
          Fl(u, u.return), u.tag !== 5 && u.tag !== 27 || Xa(u), Yu(
            u,
            e
          );
          break;
        case 6:
          Xa(u);
          break;
        case 26:
          Fl(u, u.return), a = u.stateNode, u.memoizedState !== null || a === null || cl || a.parentNode.removeChild(a), Yu(
            u,
            e
          );
          break;
        case 22:
          u.memoizedState === null && Yu(
            u,
            e
          );
          break;
        case 30:
          Fl(u, u.return), Yu(
            u,
            e
          );
          break;
        case 7:
          Fl(u, u.return);
        default:
          Yu(
            u,
            e
          );
      }
      l = l.sibling;
    }
  }
  function Zt(l, t, u) {
    for (u = (t.subtreeFlags & 8772) !== 0 ? u : u & -2, t = t.child; t !== null; ) {
      var e = t.alternate, a = l, n = t, i = n.flags, f = (u & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Zt(
            a,
            n,
            u
          ), Qa(4, n);
          break;
        case 1:
          if (Zt(
            a,
            n,
            u
          ), e = n, a = e.stateNode, typeof a.componentDidMount == "function")
            try {
              a.componentDidMount();
            } catch (S) {
              rl(e, e.return, S);
            }
          if (e = n, a = e.updateQueue, a !== null) {
            var c = e.stateNode;
            try {
              var y = a.shared.hiddenCallbacks;
              if (y !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < y.length; a++)
                  ar(y[a], c);
            } catch (S) {
              rl(e, e.return, S);
            }
          }
          f && i & 64 && hm(n), Ft(n, n.return);
          break;
        case 27:
          (u & 2) !== 0 && bm(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || Sm(n), Zt(
            a,
            n,
            u
          ), f && e === null && i & 4 && _c(n), Ft(n, n.return);
          break;
        case 6:
          Sm(n);
          break;
        case 26:
          c = n.stateNode, n.memoizedState !== null || c === null || Gl || ys(
            Ia(c.ownerDocument),
            n.type,
            c
          ), Zt(
            a,
            n,
            u
          ), f && e === null && i & 4 && _c(n), Ft(n, n.return);
          break;
        case 12:
          Zt(
            a,
            n,
            u
          );
          break;
        case 31:
          Zt(
            a,
            n,
            u
          ), f && i & 4 && Rm(a, n);
          break;
        case 13:
          Zt(
            a,
            n,
            u
          ), f && i & 4 && Hm(a, n);
          break;
        case 22:
          n.memoizedState === null && Zt(
            a,
            n,
            u
          ), Ft(n, n.return);
          break;
        case 30:
          Zt(
            a,
            n,
            u
          ), Ft(n, n.return);
          break;
        case 7:
          Ft(n, n.return);
        default:
          Zt(
            a,
            n,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Rc(l, t) {
    var u = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== u && (l != null && l.refCount++, u != null && pa(u));
  }
  function Hc(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && pa(l));
  }
  function qt(l, t, u, e) {
    var a = (u & 335544064) === u;
    if (t.subtreeFlags & (a ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Ym(
          l,
          t,
          u,
          e
        ), t = t.sibling;
    else a && Nm(t);
  }
  function Ym(l, t, u, e) {
    var a = (u & 335544064) === u;
    a && t.alternate === null && t.return !== null && t.return.alternate !== null && ri(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        qt(
          l,
          t,
          u,
          e
        ), n & 2048 && Qa(9, t);
        break;
      case 1:
        qt(
          l,
          t,
          u,
          e
        );
        break;
      case 3:
        qt(
          l,
          t,
          u,
          e
        ), a && Mc && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && pa(n)));
        break;
      case 12:
        if (n & 2048) {
          qt(
            l,
            t,
            u,
            e
          ), n = t.stateNode;
          try {
            var i = t.memoizedProps, f = i.id, c = i.onPostCommit;
            typeof c == "function" && c(
              f,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (y) {
            rl(t, t.return, y);
          }
        } else
          qt(
            l,
            t,
            u,
            e
          );
        break;
      case 31:
        qt(
          l,
          t,
          u,
          e
        );
        break;
      case 13:
        qt(
          l,
          t,
          u,
          e
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, f = t.alternate, t.memoizedState !== null ? (a && f !== null && f.memoizedState === null && ri(f), i._visibility & 2 ? qt(
          l,
          t,
          u,
          e
        ) : Va(
          l,
          t
        )) : (a && f !== null && f.memoizedState !== null && ri(t), i._visibility & 2 ? qt(
          l,
          t,
          u,
          e
        ) : (i._visibility |= 2, Ke(
          l,
          t,
          u,
          e,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Rc(f, t);
        break;
      case 24:
        qt(
          l,
          t,
          u,
          e
        ), n & 2048 && Hc(t.alternate, t);
        break;
      case 30:
        a && (n = t.alternate, n !== null && (kt(n.child, !0), kt(t.child, !0))), qt(
          l,
          t,
          u,
          e
        );
        break;
      default:
        qt(
          l,
          t,
          u,
          e
        );
    }
  }
  function Ke(l, t, u, e, a) {
    for (a = a && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, f = u, c = e, y = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ke(
            n,
            i,
            f,
            c,
            a
          ), Qa(8, i);
          break;
        case 23:
          break;
        case 22:
          var S = i.stateNode;
          i.memoizedState !== null ? S._visibility & 2 ? Ke(
            n,
            i,
            f,
            c,
            a
          ) : Va(
            n,
            i
          ) : (S._visibility |= 2, Ke(
            n,
            i,
            f,
            c,
            a
          )), a && y & 2048 && Rc(
            i.alternate,
            i
          );
          break;
        case 24:
          Ke(
            n,
            i,
            f,
            c,
            a
          ), a && y & 2048 && Hc(i.alternate, i);
          break;
        default:
          Ke(
            n,
            i,
            f,
            c,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Va(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var u = l, e = t, a = e.flags;
        switch (e.tag) {
          case 22:
            Va(u, e), a & 2048 && Rc(
              e.alternate,
              e
            );
            break;
          case 24:
            Va(u, e), a & 2048 && Hc(e.alternate, e);
            break;
          default:
            Va(u, e);
        }
        t = t.sibling;
      }
  }
  var de = 8192;
  function ve(l, t, u) {
    if (l.subtreeFlags & de)
      for (l = l.child; l !== null; )
        xm(
          l,
          t,
          u
        ), l = l.sibling;
  }
  function xm(l, t, u) {
    switch (l.tag) {
      case 26:
        ve(
          l,
          t,
          u
        ), l.flags & de && (l.memoizedState !== null ? gh(
          u,
          Xt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && K0(u, l)));
        break;
      case 5:
        ve(
          l,
          t,
          u
        ), l.flags & de && (l = l.stateNode, (t & 335544128) === t && K0(u, l));
        break;
      case 3:
      case 4:
        var e = Xt;
        Xt = Ia(l.stateNode.containerInfo), ve(
          l,
          t,
          u
        ), Xt = e;
        break;
      case 22:
        l.memoizedState === null && (e = l.alternate, e !== null && e.memoizedState !== null ? (e = de, de = 16777216, ve(
          l,
          t,
          u
        ), de = e) : ve(
          l,
          t,
          u
        ));
        break;
      case 30:
        if ((l.flags & de) !== 0 && (e = l.memoizedProps.name, e != null && e !== "auto")) {
          var a = l.stateNode;
          a.paired = null, Et === null && (Et = /* @__PURE__ */ new Map()), Et.set(e, a);
        }
        ve(
          l,
          t,
          u
        );
        break;
      default:
        ve(
          l,
          t,
          u
        );
    }
  }
  function Gm(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function La(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var e = t[u];
          Ql = e, Xm(
            e,
            l
          );
        }
      Gm(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Qm(l), l = l.sibling;
  }
  function Qm(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        La(l), l.flags & 2048 && Bu(9, l, l.return);
        break;
      case 3:
        La(l);
        break;
      case 12:
        La(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, yi(l)) : La(l);
        break;
      default:
        La(l);
    }
  }
  function yi(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var e = t[u];
          Ql = e, Xm(
            e,
            l
          );
        }
      Gm(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Bu(8, t, t.return), yi(t);
          break;
        case 22:
          u = t.stateNode, u._visibility & 2 && (u._visibility &= -3, yi(t));
          break;
        default:
          yi(t);
      }
      l = l.sibling;
    }
  }
  function Xm(l, t) {
    for (; Ql !== null; ) {
      var u = Ql;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Bu(8, u, t);
          break;
        case 23:
        case 22:
          if (u.memoizedState !== null && u.memoizedState.cachePool !== null) {
            var e = u.memoizedState.cachePool.pool;
            e != null && e.refCount++;
          }
          break;
        case 24:
          pa(u.memoizedState.cache);
      }
      if (e = u.child, e !== null) e.return = u, Ql = e;
      else
        l: for (u = l; Ql !== null; ) {
          e = Ql;
          var a = e.sibling, n = e.return;
          if (Um(e), e === u) {
            Ql = null;
            break l;
          }
          if (a !== null) {
            a.return = n, Ql = a;
            break l;
          }
          Ql = n;
        }
    }
  }
  var my = {
    getCacheForType: function(l) {
      var t = wl(Ml), u = t.data.get(l);
      return u === void 0 && (u = l(), t.data.set(l, u)), u;
    },
    cacheSignal: function() {
      return wl(Ml).controller.signal;
    }
  }, dy = typeof WeakMap == "function" ? WeakMap : Map, fl = 0, yl = null, W = null, I = 0, ol = 0, zt = null, xu = !1, Je = !1, jc = !1, Su = 0, Nl = 0, Gu = 0, ye = 0, hi = 0, Ot = 0, we = 0, Ka = null, dt = null, qc = !1, gi = 0, Zm = 0, Si = 1 / 0, _i = null, Qu = null, Tl = 0, Vt = null, he = null, uu = 0, Bc = 0, Yc = null, Vm = null, $e = null, We = null, Fe = null, Ja = 0, bi = null;
  function Nt() {
    return (fl & 2) !== 0 && I !== 0 ? I & -I : U.T !== null ? wc() : Ks();
  }
  function Lm() {
    if (Ot === 0)
      if ((I & 536870912) === 0 || w) {
        var l = vn;
        vn <<= 1, (vn & 3932160) === 0 && (vn = 262144), Ot = l;
      } else Ot = 536870912;
    return l = $l.current, l !== null && (l.flags |= 32), Ot;
  }
  function Ie(l, t) {
    if (t != null) {
      var u = l.stateNode, e = u.ref;
      e === null && (e = u.ref = O0(
        cu(l.memoizedProps, u)
      )), We === null && (We = []), We.push(t.bind(null, e));
    }
  }
  function vt(l, t, u) {
    (l === yl && (ol === 2 || ol === 9) || l.cancelPendingCommit !== null) && (ke(l, 0), Xu(
      l,
      I,
      Ot,
      !1
    )), da(l, u), ((fl & 2) === 0 || l !== yl) && (l === yl && ((fl & 2) === 0 && (ye |= u), Nl === 4 && Xu(
      l,
      I,
      Ot,
      !1
    )), eu(l));
  }
  function Km(l, t, u) {
    if ((fl & 6) !== 0) throw Error(r(327));
    var e = !u && (t & 127) === 0 && (t & l.expiredLanes) === 0 || ma(l, t), a = e ? hy(l, t) : Gc(l, t, !0), n = e;
    do {
      if (a === 0) {
        Je && !e && Xu(l, t, 0, !1);
        break;
      } else {
        if (u = l.current.alternate, n && !vy(u)) {
          a = Gc(l, t, !1), n = !1;
          continue;
        }
        if (a === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            l: {
              var f = l;
              a = Ka;
              var c = f.current.memoizedState.isDehydrated;
              if (c && (ke(f, i).flags |= 256), i = Gc(
                f,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (jc && !c) {
                  f.errorRecoveryDisabledLanes |= n, ye |= n, a = 4;
                  break l;
                }
                n = dt, dt = a, n !== null && (dt === null ? dt = n : dt.push.apply(
                  dt,
                  n
                ));
              }
              a = i;
            }
            if (n = !1, a !== 2) continue;
          }
        }
        if (a === 1) {
          ke(l, 0), Xu(l, t, 0, !0);
          break;
        }
        l: {
          switch (e = l, n = a, n) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Xu(
                e,
                t,
                Ot,
                !xu
              );
              break l;
            case 2:
              dt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (a = gi + 300 - ht(), 10 < a)) {
            if (Xu(
              e,
              t,
              Ot,
              !xu
            ), hn(e, 0, !0) !== 0) break l;
            uu = t, e.timeoutHandle = as(
              Jm.bind(
                null,
                e,
                u,
                dt,
                _i,
                qc,
                t,
                Ot,
                ye,
                we,
                xu,
                n,
                "Throttled",
                -0,
                0
              ),
              a
            );
            break l;
          }
          Jm(
            e,
            u,
            dt,
            _i,
            qc,
            t,
            Ot,
            ye,
            we,
            xu,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    eu(l);
  }
  function Jm(l, t, u, e, a, n, i, f, c, y, S, T, d, g) {
    l.timeoutHandle = -1;
    var O = t.subtreeFlags, M = (n & 335544064) === n;
    if (T = null, (M || O & 8192 || (O & 16785408) === 16785408) && (T = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: wt
    }, Et = null, xm(
      t,
      n,
      T
    ), M && (O = T, M = l.containerInfo, M = (M.nodeType === 9 ? M : M.ownerDocument).__reactViewTransition, M != null && (O.count++, O.waitingForViewTransition = !0, O = ln.bind(O), M.finished.then(O, O))), O = (n & 62914560) === n ? gi - ht() : (n & 4194048) === n ? Zm - ht() : 0, O = Sh(
      T,
      O
    ), O !== null)) {
      uu = n, l.cancelPendingCommit = O(
        l0.bind(
          null,
          l,
          t,
          n,
          u,
          e,
          a,
          i,
          f,
          c,
          y,
          S,
          T,
          null,
          d,
          g
        )
      ), Xu(l, n, i, !y);
      return;
    }
    l0(
      l,
      t,
      n,
      u,
      e,
      a,
      i,
      f,
      c,
      y,
      S,
      T
    );
  }
  function vy(l) {
    for (var t = l; ; ) {
      var u = t.tag;
      if ((u === 0 || u === 11 || u === 15) && t.flags & 16384 && (u = t.updateQueue, u !== null && (u = u.stores, u !== null)))
        for (var e = 0; e < u.length; e++) {
          var a = u[e], n = a.getSnapshot;
          a = a.value;
          try {
            if (!bt(n(), a)) return !1;
          } catch {
            return !1;
          }
        }
      if (u = t.child, t.subtreeFlags & 16384 && u !== null)
        u.return = t, t = u;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Xu(l, t, u, e) {
    t = Qs(l, t), t &= ~hi, t &= ~ye, l.suspendedLanes |= t, l.pingedLanes &= ~t, e && (l.warmLanes |= t), e = l.expirationTimes;
    for (var a = t; 0 < a; ) {
      var n = 31 - St(a), i = 1 << n;
      e[n] = -1, a &= ~i;
    }
    u !== 0 && Zs(l, u, t);
  }
  function Ti() {
    return (fl & 6) === 0 ? (wa(0), !1) : !0;
  }
  function xc() {
    if (W !== null) {
      if (ol === 0)
        var l = W.return;
      else
        l = W, mu = ee = null, Jf(l), xe = null, Ua = 0, l = W;
      for (; l !== null; )
        ym(l.alternate, l), l = l.return;
      W = null;
    }
  }
  function ke(l, t) {
    var u = l.timeoutHandle;
    return u !== -1 && (l.timeoutHandle = -1, xy(u)), u = l.cancelPendingCommit, u !== null && (l.cancelPendingCommit = null, u()), uu = 0, xc(), yl = l, W = u = ou(l.current, null), I = t, ol = 0, zt = null, xu = !1, Je = ma(l, t), jc = !1, we = Ot = hi = ye = Gu = Nl = 0, dt = Ka = null, qc = !1, Su = Qs(l, t), Mn(), u;
  }
  function wm(l, t) {
    V = null, U.H = li, t === Ye || t === Qn ? (t = lr(), ol = 3) : t === Hf ? (t = lr(), ol = 4) : ol = t === fc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, zt = t, W === null && (Nl = 1, ti(
      l,
      Ct(t, l.current)
    ));
  }
  function $m() {
    var l = $l.current;
    return l === null ? !0 : (I & 4194048) === I ? tt === null : (I & 62914560) === I || (I & 536870912) !== 0 ? l === tt : !1;
  }
  function Wm() {
    var l = U.H;
    return U.H = li, l === null ? li : l;
  }
  function Fm() {
    var l = U.A;
    return U.A = my, l;
  }
  function Ei() {
    Nl = 4, xu || (I & 4194048) !== I && $l.current !== null || (Je = !0), (Gu & 134217727) === 0 && (ye & 134217727) === 0 || yl === null || Xu(
      yl,
      I,
      Ot,
      !1
    );
  }
  function Gc(l, t, u) {
    var e = fl;
    fl |= 2;
    var a = Wm(), n = Fm();
    (yl !== l || I !== t) && (_i = null, ke(l, t)), t = !1;
    var i = Nl;
    l: do
      try {
        if (ol !== 0 && W !== null) {
          var f = W, c = zt;
          switch (ol) {
            case 8:
              xc(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              $l.current === null && (t = !0);
              var y = ol;
              if (ol = 0, zt = null, Pe(l, f, c, y), u && Je) {
                i = 0;
                break l;
              }
              break;
            default:
              y = ol, ol = 0, zt = null, Pe(l, f, c, y);
          }
        }
        yy(), i = Nl;
        break;
      } catch (S) {
        wm(l, S);
      }
    while (!0);
    return t && l.shellSuspendCounter++, mu = ee = null, fl = e, U.H = a, U.A = n, W === null && (yl = null, I = 0, Mn()), i;
  }
  function yy() {
    for (; W !== null; ) Im(W);
  }
  function hy(l, t) {
    var u = fl;
    fl |= 2;
    var e = Wm(), a = Fm();
    yl !== l || I !== t ? (_i = null, Si = ht() + 500, ke(l, t)) : Je = ma(
      l,
      t
    );
    l: do
      try {
        if (ol !== 0 && W !== null) {
          t = W;
          var n = zt;
          t: switch (ol) {
            case 1:
              ol = 0, zt = null, Pe(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (ko(n)) {
                ol = 0, zt = null, km(t);
                break;
              }
              t = function() {
                ol !== 2 && ol !== 9 || yl !== l || (ol = 7), eu(l);
              }, n.then(t, t);
              break l;
            case 3:
              ol = 7;
              break l;
            case 4:
              ol = 5;
              break l;
            case 7:
              ko(n) ? (ol = 0, zt = null, km(t)) : (ol = 0, zt = null, Pe(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (W.tag) {
                case 26:
                  i = W.memoizedState;
                case 5:
                case 27:
                  var f = W;
                  if (i ? V0(i) : f.stateNode.complete) {
                    ol = 0, zt = null;
                    var c = f.sibling;
                    if (c !== null) W = c;
                    else {
                      var y = f.return;
                      y !== null ? (W = y, zi(y)) : W = null;
                    }
                    break t;
                  }
              }
              ol = 0, zt = null, Pe(l, t, n, 5);
              break;
            case 6:
              ol = 0, zt = null, Pe(l, t, n, 6);
              break;
            case 8:
              xc(), Nl = 6;
              break l;
            default:
              throw Error(r(462));
          }
        }
        gy();
        break;
      } catch (S) {
        wm(l, S);
      }
    while (!0);
    return mu = ee = null, U.H = e, U.A = a, fl = u, W !== null ? 0 : (yl = null, I = 0, Mn(), Nl);
  }
  function gy() {
    for (; W !== null && !jd(); )
      Im(W);
  }
  function Im(l) {
    var t = dm(l.alternate, l, Su);
    l.memoizedProps = l.pendingProps, t === null ? zi(l) : W = t;
  }
  function km(l) {
    var t = l, u = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = im(
          u,
          t,
          t.pendingProps,
          t.type,
          void 0,
          I
        );
        break;
      case 11:
        t = im(
          u,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          I
        );
        break;
      case 5:
        Jf(t);
        var e = t;
        e === xl && (w ? (qn(e), e.tag === 5 && e.stateNode != null && (gl = e.stateNode)) : (qn(e), w = !0));
      default:
        ym(u, t), t = W = Xo(t, Su), t = dm(u, t, Su);
    }
    l.memoizedProps = l.pendingProps, t === null ? zi(l) : W = t;
  }
  function Pe(l, t, u, e) {
    mu = ee = null, Jf(t), xe = null, Ua = 0;
    var a = t.return;
    try {
      if (ay(
        l,
        a,
        t,
        u,
        I
      )) {
        Nl = 1, ti(
          l,
          Ct(u, l.current)
        ), W = null;
        return;
      }
    } catch (n) {
      if (a !== null) throw W = a, n;
      Nl = 1, ti(
        l,
        Ct(u, l.current)
      ), W = null;
      return;
    }
    t.flags & 32768 ? (w || e === 1 ? l = !0 : Je || (I & 536870912) !== 0 ? l = !1 : (xu = l = !0, (e === 2 || e === 9 || e === 3 || e === 6) && (e = $l.current, e !== null && e.tag === 13 && (e.flags |= 16384))), Pm(t, l)) : zi(t);
  }
  function zi(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Pm(
          t,
          xu
        );
        return;
      }
      l = t.return;
      var u = cy(
        t.alternate,
        t,
        Su
      );
      if (u !== null) {
        W = u;
        return;
      }
      if (t = t.sibling, t !== null) {
        W = t;
        return;
      }
      W = t = l;
    } while (t !== null);
    Nl === 0 && (Nl = 5);
  }
  function Pm(l, t) {
    do {
      var u = sy(l.alternate, l);
      if (u !== null) {
        u.flags &= 32767, W = u;
        return;
      }
      if (u = l.return, u !== null && (u.flags |= 32768, u.subtreeFlags = 0, u.deletions = null), !t && (l = l.sibling, l !== null)) {
        W = l;
        return;
      }
      W = l = u;
    } while (l !== null);
    Nl = 6, W = null;
  }
  function l0(l, t, u, e, a, n, i, f, c, y, S, T) {
    l.cancelPendingCommit = null;
    do
      Oi();
    while (Tl !== 0);
    if ((fl & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === l.current) throw Error(r(177));
      l === yl && (W = yl = null, I = 0), he = t, Vt = l, uu = u, Yc = a, Vm = e, Sy(
        l,
        t,
        u,
        i,
        f,
        c,
        T
      );
    }
  }
  function Sy(l, t, u, e, a, n, i) {
    var f = t.lanes | t.childLanes;
    if (Bc = f, f |= bf, Ld(
      l,
      u,
      f,
      e,
      a,
      n
    ), We = null, (u & 335544064) === u ? (Fe = Jv(l), e = 10262) : (Fe = null, e = 10256), (t.subtreeFlags & e) !== 0 || (t.flags & e) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, Oy(mn, function() {
      return Vc(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), si = !1, e = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || e) {
      e = U.T, U.T = null, a = X.p, X.p = 2, n = fl, fl |= 4;
      try {
        oy(l, t, u);
      } finally {
        fl = n, X.p = a, U.T = e;
      }
    }
    Tl = 1, si ? $e = Ly(
      i,
      l.containerInfo,
      Fe,
      Qc,
      Xc,
      by,
      Zc,
      Vc,
      _y
    ) : (Qc(), Xc(), Zc());
  }
  function _y(l) {
    if (Tl !== 0) {
      var t = Vt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function by() {
    Tl === 3 && (Tl = 0, Bm(he, Vt), Tl = 4);
  }
  function Qc() {
    if (Tl === 1) {
      Tl = 0;
      var l = Vt, t = he, u = uu, e = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || e) {
        e = U.T, U.T = null;
        var a = X.p;
        X.p = 2;
        var n = fl;
        fl |= 4;
        try {
          Za = mi = !1, jm(t, l, u), u = ts;
          var i = Co(l.containerInfo), f = u.focusedElem, c = u.selectionRange;
          if (i !== f && f && f.ownerDocument && Uo(
            f.ownerDocument.documentElement,
            f
          )) {
            if (c !== null && yf(f)) {
              var y = c.start, S = c.end;
              if (S === void 0 && (S = y), "selectionStart" in f)
                f.selectionStart = y, f.selectionEnd = Math.min(
                  S,
                  f.value.length
                );
              else {
                var T = f.ownerDocument || document, d = T && T.defaultView || window;
                if (d.getSelection) {
                  var g = d.getSelection(), O = f.textContent.length, M = Math.min(c.start, O), L = c.end === void 0 ? M : Math.min(c.end, O);
                  !g.extend && M > L && (i = L, L = M, M = i);
                  var v = Mo(
                    f,
                    M
                  ), s = Mo(
                    f,
                    L
                  );
                  if (v && s && (g.rangeCount !== 1 || g.anchorNode !== v.node || g.anchorOffset !== v.offset || g.focusNode !== s.node || g.focusOffset !== s.offset)) {
                    var h = T.createRange();
                    h.setStart(v.node, v.offset), g.removeAllRanges(), M > L ? (g.addRange(h), g.extend(s.node, s.offset)) : (h.setEnd(s.node, s.offset), g.addRange(h));
                  }
                }
              }
            }
            for (T = [], g = f; g = g.parentNode; )
              g.nodeType === 1 && T.push({
                element: g,
                left: g.scrollLeft,
                top: g.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < T.length; f++) {
              var b = T[f];
              b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
            }
          }
          fa = !!ls, ts = ls = null;
        } finally {
          fl = n, X.p = a, U.T = e;
        }
      }
      l.current = t, Tl = 2;
    }
  }
  function Xc() {
    if (Tl === 2) {
      Tl = 0;
      var l = Vt, t = he, u = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || u) {
        u = U.T, U.T = null;
        var e = X.p;
        X.p = 2;
        var a = fl;
        fl |= 4;
        try {
          Dm(l, t.alternate, t);
        } finally {
          fl = a, X.p = e, U.T = u;
        }
      }
      Tl = 3;
    }
  }
  function Zc() {
    if (Tl === 4 || Tl === 3) {
      Tl = 0;
      var l = $e;
      $e = null, qd();
      var t = Vt, u = he, e = uu, a = Vm, n = (e & 335544064) === e ? 10262 : 10256;
      if ((u.subtreeFlags & n) !== 0 || (u.flags & n) !== 0 ? Tl = 5 : (Tl = 0, he = Vt = null, t0(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Qu = null), Fi(e), u = u.stateNode, gt && typeof gt.onCommitFiberRoot == "function")
        try {
          gt.onCommitFiberRoot(
            ra,
            u,
            void 0,
            (u.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        u = U.T, n = X.p, X.p = 2, U.T = null;
        try {
          for (var i = t.onRecoverableError, f = 0; f < a.length; f++) {
            var c = a[f];
            i(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          U.T = u, X.p = n;
        }
      }
      if (a = We, i = Fe, Fe = null, a !== null && (We = null, i === null && (i = []), l !== null))
        for (c = 0; c < a.length; c++)
          u = (0, a[c])(
            i
          ), u !== void 0 && l.finished.finally(u);
      (uu & 3) !== 0 && Oi(), eu(t), n = t.pendingLanes, (e & 261930) !== 0 && (n & 42) !== 0 ? t === bi ? Ja++ : (Ja = 0, bi = t) : (Ja = 0, bi = null), wa(0);
    }
  }
  function t0(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, pa(t)));
  }
  function Oi() {
    return $e !== null && ($e.skipTransition(), $e = null), Qc(), Xc(), Zc(), Vc();
  }
  function Vc() {
    if (Tl !== 5) return !1;
    var l = Vt, t = Bc;
    Bc = 0;
    var u = Fi(uu), e = U.T, a = X.p;
    try {
      X.p = 32 > u ? 32 : u, U.T = null, u = Yc, Yc = null;
      var n = Vt, i = uu;
      if (Tl = 0, he = Vt = null, uu = 0, (fl & 6) !== 0) throw Error(r(331));
      var f = fl;
      if (fl |= 4, Qm(n.current), Ym(
        n,
        n.current,
        i,
        u
      ), fl = f, wa(0, !1), gt && typeof gt.onPostCommitFiberRoot == "function")
        try {
          gt.onPostCommitFiberRoot(ra, n);
        } catch {
        }
      return !0;
    } finally {
      X.p = a, U.T = e, t0(l, t);
    }
  }
  function u0(l, t, u) {
    t = Ct(u, t), t = ic(l.stateNode, t, 2), l = Ru(l, t, 2), l !== null && (da(l, 2), eu(l));
  }
  function rl(l, t, u) {
    if (l.tag === 3)
      u0(l, l, u);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          u0(
            t,
            l,
            u
          );
          break;
        } else if (t.tag === 1) {
          var e = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof e.componentDidCatch == "function" && (Qu === null || !Qu.has(e))) {
            l = Ct(u, l), u = kr(2), e = Ru(t, u, 2), e !== null && (Pr(
              u,
              e,
              t,
              l
            ), da(e, 2), eu(e));
            break;
          }
        }
        t = t.return;
      }
  }
  function Lc(l, t, u) {
    var e = l.pingCache;
    if (e === null) {
      e = l.pingCache = new dy();
      var a = /* @__PURE__ */ new Set();
      e.set(t, a);
    } else
      a = e.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), e.set(t, a));
    a.has(u) || (jc = !0, a.add(u), l = Ty.bind(null, l, t, u), t.then(l, l));
  }
  function Ty(l, t, u) {
    var e = l.pingCache;
    e !== null && e.delete(t), l.pingedLanes |= l.suspendedLanes & u, l.warmLanes &= ~u, yl === l && (I & u) === u && ((Nl === 4 || Nl === 3 && (I & 62914560) === I && 300 > ht() - gi) && (fl & 2) === 0 ? ke(l, 0) : hi |= u, we === I && (we = 0)), eu(l);
  }
  function e0(l, t) {
    t === 0 && (t = Xs()), l = le(l, t), l !== null && (da(l, t), eu(l));
  }
  function Ey(l) {
    var t = l.memoizedState, u = 0;
    t !== null && (u = t.retryLane), e0(l, u);
  }
  function zy(l, t) {
    var u = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var e = l.stateNode, a = l.memoizedState;
        a !== null && (u = a.retryLane);
        break;
      case 19:
        e = l.stateNode;
        break;
      case 22:
        e = l.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    e !== null && e.delete(t), e0(l, u);
  }
  function Oy(l, t) {
    return Ji(l, t);
  }
  var la = null, ta = null, Kc = !1, Ni = !1, Jc = !1, Zu = 0;
  function eu(l) {
    l !== ta && l.next === null && (ta === null ? la = ta = l : ta = ta.next = l), Ni = !0, Kc || (Kc = !0, Ay());
  }
  function wa(l, t) {
    if (!Jc && Ni) {
      Jc = !0;
      do
        for (var u = !1, e = la; e !== null; ) {
          if (l !== 0) {
            var a = e.pendingLanes;
            if (a === 0) var n = 0;
            else {
              var i = e.suspendedLanes, f = e.pingedLanes;
              n = (1 << 31 - St(42 | l) + 1) - 1, n &= a & ~(i & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (u = !0, f0(e, n));
          } else
            n = I, n = hn(
              e,
              e === yl ? n : 0,
              e.cancelPendingCommit !== null || e.timeoutHandle !== -1
            ), (n & 3) === 0 || ma(e, n) || (u = !0, f0(e, n));
          e = e.next;
        }
      while (u);
      Jc = !1;
    }
  }
  function Ny() {
    a0();
  }
  function a0() {
    Ni = Kc = !1;
    var l = 0;
    Zu !== 0 && Yy() && (l = Zu);
    for (var t = ht(), u = null, e = la; e !== null; ) {
      var a = e.next, n = n0(e, t);
      n === 0 ? (e.next = null, u === null ? la = a : u.next = a, a === null && (ta = u)) : (u = e, (l !== 0 || (n & 3) !== 0) && (Ni = !0)), e = a;
    }
    Tl !== 0 && Tl !== 5 || wa(l), Zu !== 0 && (Zu = 0);
  }
  function n0(l, t) {
    for (var u = l.suspendedLanes, e = l.pingedLanes, a = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - St(n), f = 1 << i, c = a[i];
      c === -1 ? ((f & u) === 0 || (f & e) !== 0) && (a[i] = Vd(f, t)) : c <= t && (l.expiredLanes |= f), n &= ~f;
    }
    if (t = yl, u = I, u = hn(
      l,
      l === t ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), e = l.callbackNode, u === 0 || l === t && (ol === 2 || ol === 9) || l.cancelPendingCommit !== null)
      return e !== null && e !== null && wi(e), l.callbackNode = null, l.callbackPriority = 0;
    if ((u & 3) === 0 || ma(l, u)) {
      if (t = u & -u, t === l.callbackPriority) return t;
      switch (e !== null && wi(e), Fi(u)) {
        case 2:
        case 8:
          u = xs;
          break;
        case 32:
          u = mn;
          break;
        case 268435456:
          u = Gs;
          break;
        default:
          u = mn;
      }
      return e = i0.bind(null, l), u = Ji(u, e), l.callbackPriority = t, l.callbackNode = u, t;
    }
    return e !== null && e !== null && wi(e), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function i0(l, t) {
    if (Tl !== 0 && Tl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var u = l.callbackNode;
    if (Oi() && l.callbackNode !== u)
      return null;
    var e = I;
    return e = hn(
      l,
      l === yl ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), e === 0 ? null : (Km(l, e, t), n0(l, ht()), l.callbackNode != null && l.callbackNode === u ? i0.bind(null, l) : null);
  }
  function f0(l, t) {
    if (Oi()) return null;
    Km(l, t, !0);
  }
  function Ay() {
    Gy(function() {
      (fl & 6) !== 0 ? Ji(
        Ys,
        Ny
      ) : a0();
    });
  }
  function wc() {
    if (Zu === 0) {
      var l = ie;
      l === 0 && (l = dn, dn <<= 1, (dn & 261888) === 0 && (dn = 256)), Zu = l;
    }
    return Zu;
  }
  function c0(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Tn(l);
  }
  function py(l, t, u, e, a) {
    if (t === "submit" && u && u.stateNode === a) {
      var n = c0(
        (a[st] || null).action
      ), i = e.submitter;
      i && (t = (t = i[st] || null) ? c0(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var f = new Nn(
        "action",
        "action",
        null,
        e,
        a
      );
      l.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (e.defaultPrevented) {
                if (Zu !== 0) {
                  var c = new FormData(a, i);
                  tc(
                    u,
                    {
                      pending: !0,
                      data: c,
                      method: a.method,
                      action: n
                    },
                    null,
                    c
                  );
                }
              } else
                typeof n == "function" && (f.preventDefault(), c = new FormData(a, i), tc(
                  u,
                  {
                    pending: !0,
                    data: c,
                    method: a.method,
                    action: n
                  },
                  n,
                  c
                ));
            },
            currentTarget: a
          }
        ]
      });
    }
  }
  for (var $c = 0; $c < _f.length; $c++) {
    var Wc = _f[$c], Dy = Wc.toLowerCase(), My = Wc[0].toUpperCase() + Wc.slice(1);
    Gt(
      Dy,
      "on" + My
    );
  }
  Gt(jo, "onAnimationEnd"), Gt(qo, "onAnimationIteration"), Gt(Bo, "onAnimationStart"), Gt("dblclick", "onDoubleClick"), Gt("focusin", "onFocus"), Gt("focusout", "onBlur"), Gt(xv, "onTransitionRun"), Gt(Gv, "onTransitionStart"), Gt(Qv, "onTransitionCancel"), Gt(Yo, "onTransitionEnd"), ze("onMouseEnter", ["mouseout", "mouseover"]), ze("onMouseLeave", ["mouseout", "mouseover"]), ze("onPointerEnter", ["pointerout", "pointerover"]), ze("onPointerLeave", ["pointerout", "pointerover"]), Iu(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Iu(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Iu("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Iu(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Iu(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Iu(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var $a = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Uy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($a)
  );
  function s0(l, t) {
    t = (t & 4) !== 0;
    for (var u = 0; u < l.length; u++) {
      var e = l[u], a = e.event;
      e = e.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = e.length - 1; 0 <= i; i--) {
            var f = e[i], c = f.instance, y = f.currentTarget;
            if (f = f.listener, c !== n && a.isPropagationStopped())
              break l;
            n = f, a.currentTarget = y;
            try {
              n(a);
            } catch (S) {
              Dn(S);
            }
            a.currentTarget = null, n = c;
          }
        else
          for (i = 0; i < e.length; i++) {
            if (f = e[i], c = f.instance, y = f.currentTarget, f = f.listener, c !== n && a.isPropagationStopped())
              break l;
            n = f, a.currentTarget = y;
            try {
              n(a);
            } catch (S) {
              Dn(S);
            }
            a.currentTarget = null, n = c;
          }
      }
    }
  }
  function F(l, t) {
    var u = t[ws];
    u === void 0 && (u = t[ws] = /* @__PURE__ */ new Set());
    var e = l + "__bubble";
    u.has(e) || (o0(t, l, 2, !1), u.add(e));
  }
  function Fc(l, t, u) {
    var e = 0;
    t && (e |= 4), o0(
      u,
      l,
      e,
      t
    );
  }
  var Ai = "_reactListening" + Math.random().toString(36).slice(2);
  function Ic(l) {
    if (!l[Ai]) {
      l[Ai] = !0, Fs.forEach(function(u) {
        u !== "selectionchange" && (Uy.has(u) || Fc(u, !1, l), Fc(u, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Ai] || (t[Ai] = !0, Fc("selectionchange", !1, t));
    }
  }
  function o0(l, t, u, e) {
    switch (P0(t)) {
      case 2:
        var a = Eh;
        break;
      case 8:
        a = zh;
        break;
      default:
        a = gs;
    }
    u = a.bind(
      null,
      t,
      u,
      l
    ), a = void 0, !af || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), e ? a !== void 0 ? l.addEventListener(t, u, {
      capture: !0,
      passive: a
    }) : l.addEventListener(t, u, !0) : a !== void 0 ? l.addEventListener(t, u, {
      passive: a
    }) : l.addEventListener(t, u, !1);
  }
  function kc(l, t, u, e, a) {
    var n = e;
    if ((t & 1) === 0 && (t & 2) === 0 && e !== null)
      l: for (; ; ) {
        if (e === null) return;
        var i = e.tag;
        if (i === 3 || i === 4) {
          var f = e.stateNode.containerInfo;
          if (f === a) break;
          if (i === 4)
            for (i = e.return; i !== null; ) {
              var c = i.tag;
              if ((c === 3 || c === 4) && i.stateNode.containerInfo === a)
                return;
              i = i.return;
            }
          for (; f !== null; ) {
            if (i = Fu(f), i === null) return;
            if (c = i.tag, c === 5 || c === 6 || c === 26 || c === 27) {
              e = n = i;
              continue l;
            }
            f = f.parentNode;
          }
        }
        e = e.return;
      }
    so(function() {
      var y = n, S = uf(u), T = [];
      l: {
        var d = xo.get(l);
        if (d !== void 0) {
          var g = Nn, O = l;
          switch (l) {
            case "keypress":
              if (zn(u) === 0) break l;
            case "keydown":
            case "keyup":
              g = vv;
              break;
            case "focusin":
              O = "focus", g = sf;
              break;
            case "focusout":
              O = "blur", g = sf;
              break;
            case "beforeblur":
            case "afterblur":
              g = sf;
              break;
            case "click":
              if (u.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              g = mo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g = uv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g = _v;
              break;
            case jo:
            case qo:
            case Bo:
              g = nv;
              break;
            case Yo:
              g = Tv;
              break;
            case "scroll":
            case "scrollend":
              g = lv;
              break;
            case "wheel":
              g = zv;
              break;
            case "copy":
            case "cut":
            case "paste":
              g = fv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g = yo;
              break;
            case "submit":
              g = gv;
              break;
            case "toggle":
            case "beforetoggle":
              g = Nv;
          }
          var M = (t & 4) !== 0, L = !M && (l === "scroll" || l === "scrollend"), v = M ? d !== null ? d + "Capture" : null : d;
          M = [];
          for (var s = y, h; s !== null; ) {
            var b = s;
            if (h = b.stateNode, b = b.tag, b !== 5 && b !== 26 && b !== 27 || h === null || v === null || (b = ha(s, v), b != null && M.push(
              Wa(s, b, h)
            )), L) break;
            s = s.return;
          }
          0 < M.length && (d = new g(
            d,
            O,
            null,
            u,
            S
          ), T.push({ event: d, listeners: M }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (g = l === "mouseover" || l === "pointerover", d = l === "mouseout" || l === "pointerout", g && u !== tf && (O = u.relatedTarget || u.fromElement) && (Fu(O) || O[be]))
            break l;
          (d || g) && (O = S.window === S ? S : (g = S.ownerDocument) ? g.defaultView || g.parentWindow : window, d ? (g = u.relatedTarget || u.toElement, d = y, g = g ? Fu(g) : null, g !== null && (L = $(g), M = g.tag, g !== L || M !== 5 && M !== 27 && M !== 6) && (g = null)) : (d = null, g = y), d !== g && (M = mo, b = "onMouseLeave", v = "onMouseEnter", s = "mouse", (l === "pointerout" || l === "pointerover") && (M = yo, b = "onPointerLeave", v = "onPointerEnter", s = "pointer"), L = d == null ? O : ya(d), h = g == null ? O : ya(g), O = new M(
            b,
            s + "leave",
            d,
            u,
            S
          ), O.target = L, O.relatedTarget = h, b = null, Fu(S) === y && (M = new M(
            v,
            s + "enter",
            g,
            u,
            S
          ), M.target = h, M.relatedTarget = L, b = M), L = b, M = d && g ? Vl(
            d,
            g,
            Cy
          ) : null, d !== null && r0(
            T,
            O,
            d,
            M,
            !1
          ), g !== null && L !== null && r0(
            T,
            L,
            g,
            M,
            !0
          )));
        }
        l: {
          if (d = y ? ya(y) : window, g = d.nodeName && d.nodeName.toLowerCase(), g === "select" || g === "input" && d.type === "file")
            var p = zo;
          else if (To(d))
            if (Oo)
              p = qv;
            else {
              p = Hv;
              var k = Rv;
            }
          else
            g = d.nodeName, !g || g.toLowerCase() !== "input" || d.type !== "checkbox" && d.type !== "radio" ? y && lf(y.elementType) && (p = zo) : p = jv;
          if (p && (p = p(l, y))) {
            Eo(
              T,
              p,
              u,
              S
            );
            break l;
          }
          k && k(l, d, y);
        }
        switch (k = y ? ya(y) : window, l) {
          case "focusin":
            (To(k) || k.contentEditable === "true") && (Me = k, hf = y, Oa = null);
            break;
          case "focusout":
            Oa = hf = Me = null;
            break;
          case "mousedown":
            gf = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            gf = !1, Ro(T, u, S);
            break;
          case "selectionchange":
            if (Yv) break;
          case "keydown":
          case "keyup":
            Ro(T, u, S);
        }
        var H;
        if (rf)
          l: {
            switch (l) {
              case "compositionstart":
                var G = "onCompositionStart";
                break l;
              case "compositionend":
                G = "onCompositionEnd";
                break l;
              case "compositionupdate":
                G = "onCompositionUpdate";
                break l;
            }
            G = void 0;
          }
        else
          De ? _o(l, u) && (G = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (G = "onCompositionStart");
        G && (ho && u.locale !== "ko" && (De || G !== "onCompositionStart" ? G === "onCompositionEnd" && De && (H = oo()) : (zu = S, nf = "value" in zu ? zu.value : zu.textContent, De = !0)), k = pi(y, G), 0 < k.length && (G = new vo(
          G,
          l,
          null,
          u,
          S
        ), T.push({ event: G, listeners: k }), H ? G.data = H : (H = bo(u), H !== null && (G.data = H)))), (H = pv ? Dv(l, u) : Mv(l, u)) && (G = pi(y, "onBeforeInput"), 0 < G.length && (k = new vo(
          "onBeforeInput",
          "beforeinput",
          null,
          u,
          S
        ), T.push({
          event: k,
          listeners: G
        }), k.data = H)), py(
          T,
          l,
          y,
          u,
          S
        );
      }
      s0(T, t);
    });
  }
  function Wa(l, t, u) {
    return {
      instance: l,
      listener: t,
      currentTarget: u
    };
  }
  function pi(l, t) {
    for (var u = t + "Capture", e = []; l !== null; ) {
      var a = l, n = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || n === null || (a = ha(l, u), a != null && e.unshift(
        Wa(l, a, n)
      ), a = ha(l, t), a != null && e.push(
        Wa(l, a, n)
      )), l.tag === 3) return e;
      l = l.return;
    }
    return [];
  }
  function Cy(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function r0(l, t, u, e, a) {
    for (var n = t._reactName, i = []; u !== null && u !== e; ) {
      var f = u, c = f.alternate, y = f.stateNode;
      if (f = f.tag, c !== null && c === e) break;
      f !== 5 && f !== 26 && f !== 27 || y === null || (c = y, a ? (y = ha(u, n), y != null && i.unshift(
        Wa(u, y, c)
      )) : a || (y = ha(u, n), y != null && i.push(
        Wa(u, y, c)
      ))), u = u.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var Ry = /\r\n?/g, Hy = /\u0000|\uFFFD/g;
  function m0(l) {
    return (typeof l == "string" ? l : "" + l).replace(Ry, `
`).replace(Hy, "");
  }
  function d0(l, t) {
    return t = m0(t), m0(l) === t;
  }
  function ml(l, t, u, e, a, n) {
    switch (u) {
      case "children":
        if (typeof e == "string")
          t === "body" || t === "textarea" && e === "" || Ne(l, e);
        else if (typeof e == "number" || typeof e == "bigint")
          t !== "body" && Ne(l, "" + e);
        else return;
        break;
      case "className":
        bn(l, "class", e);
        break;
      case "tabIndex":
        bn(l, "tabindex", e);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        bn(l, u, e);
        break;
      case "style":
        fo(l, e, n);
        return;
      case "data":
        if (t !== "object") {
          bn(l, "data", e);
          break;
        }
      case "src":
      case "href":
        if (e === "" && (t !== "a" || u !== "href")) {
          l.removeAttribute(u);
          break;
        }
        if (e == null || typeof e == "function" || typeof e == "symbol" || typeof e == "boolean") {
          l.removeAttribute(u);
          break;
        }
        e = Tn(e), l.setAttribute(u, e);
        break;
      case "action":
      case "formAction":
        if (typeof e == "function") {
          l.setAttribute(
            u,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (u === "formAction" ? (t !== "input" && ml(l, t, "name", a.name, a, null), ml(
            l,
            t,
            "formEncType",
            a.formEncType,
            a,
            null
          ), ml(
            l,
            t,
            "formMethod",
            a.formMethod,
            a,
            null
          ), ml(
            l,
            t,
            "formTarget",
            a.formTarget,
            a,
            null
          )) : (ml(l, t, "encType", a.encType, a, null), ml(l, t, "method", a.method, a, null), ml(l, t, "target", a.target, a, null)));
        if (e == null || typeof e == "symbol" || typeof e == "boolean") {
          l.removeAttribute(u);
          break;
        }
        e = Tn(e), l.setAttribute(u, e);
        break;
      case "onClick":
        e != null && (l.onclick = wt);
        return;
      case "onScroll":
        e != null && F("scroll", l);
        return;
      case "onScrollEnd":
        e != null && F("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (e != null) {
          if (typeof e != "object" || !("__html" in e))
            throw Error(r(61));
          if (u = e.__html, u != null) {
            if (a.children != null) throw Error(r(60));
            n?.__html !== u && (l.innerHTML = u);
          }
        }
        break;
      case "multiple":
        l.multiple = e && typeof e != "function" && typeof e != "symbol";
        break;
      case "muted":
        l.muted = e && typeof e != "function" && typeof e != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (e == null || typeof e == "function" || typeof e == "boolean" || typeof e == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        u = Tn(e), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          u
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        e != null && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(u, e) : l.removeAttribute(u);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        e && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(u, "") : l.removeAttribute(u);
        break;
      case "capture":
      case "download":
        e === !0 ? l.setAttribute(u, "") : e !== !1 && e != null && typeof e != "function" && typeof e != "symbol" ? l.setAttribute(u, e) : l.removeAttribute(u);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        e != null && typeof e != "function" && typeof e != "symbol" && !isNaN(e) && 1 <= e ? l.setAttribute(u, e) : l.removeAttribute(u);
        break;
      case "rowSpan":
      case "start":
        e == null || typeof e == "function" || typeof e == "symbol" || isNaN(e) ? l.removeAttribute(u) : l.setAttribute(u, e);
        break;
      case "popover":
        F("beforetoggle", l), F("toggle", l), _n(l, "popover", e);
        break;
      case "xlinkActuate":
        iu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          e
        );
        break;
      case "xlinkArcrole":
        iu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          e
        );
        break;
      case "xlinkRole":
        iu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          e
        );
        break;
      case "xlinkShow":
        iu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          e
        );
        break;
      case "xlinkTitle":
        iu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          e
        );
        break;
      case "xlinkType":
        iu(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          e
        );
        break;
      case "xmlBase":
        iu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          e
        );
        break;
      case "xmlLang":
        iu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          e
        );
        break;
      case "xmlSpace":
        iu(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          e
        );
        break;
      case "is":
        _n(l, "is", e);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < u.length) || u[0] !== "o" && u[0] !== "O" || u[1] !== "n" && u[1] !== "N")
          u = kd.get(u) || u, _n(l, u, e);
        else return;
    }
    al = !0;
  }
  function Pc(l, t, u, e, a, n) {
    switch (u) {
      case "style":
        fo(l, e, n);
        return;
      case "dangerouslySetInnerHTML":
        if (e != null) {
          if (typeof e != "object" || !("__html" in e))
            throw Error(r(61));
          if (u = e.__html, u != null) {
            if (a.children != null) throw Error(r(60));
            n?.__html !== u && (l.innerHTML = u);
          }
        }
        break;
      case "children":
        if (typeof e == "string") Ne(l, e);
        else if (typeof e == "number" || typeof e == "bigint")
          Ne(l, "" + e);
        else return;
        break;
      case "onScroll":
        e != null && F("scroll", l);
        return;
      case "onScrollEnd":
        e != null && F("scrollend", l);
        return;
      case "onClick":
        e != null && (l.onclick = wt);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Is.hasOwnProperty(u))
          l: {
            if (u[0] === "o" && u[1] === "n" && (a = u.endsWith("Capture"), n = u.slice(2, a ? u.length - 7 : void 0), t = l[st] || null, t = t != null ? t[u] : null, typeof t == "function" && l.removeEventListener(n, t, a), typeof e == "function")) {
              typeof t != "function" && t !== null && (u in l ? l[u] = null : l.hasAttribute(u) && l.removeAttribute(u)), l.addEventListener(n, e, a);
              break l;
            }
            al = !0, u in l ? l[u] = e : e === !0 ? l.setAttribute(u, "") : _n(l, u, e);
          }
        return;
    }
    al = !0;
  }
  function Il(l, t, u) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        F("error", l), F("load", l);
        var e = !1, a = !1, n;
        for (n in u)
          if (u.hasOwnProperty(n)) {
            var i = u[n];
            if (i != null)
              switch (n) {
                case "src":
                  e = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  ml(l, t, n, i, u, null);
              }
          }
        a && ml(l, t, "srcSet", u.srcSet, u, null), e && ml(l, t, "src", u.src, u, null);
        return;
      case "input":
        F("invalid", l);
        var f = n = i = a = null, c = null, y = null;
        for (e in u)
          if (u.hasOwnProperty(e)) {
            var S = u[e];
            if (S != null)
              switch (e) {
                case "name":
                  a = S;
                  break;
                case "type":
                  i = S;
                  break;
                case "checked":
                  c = S;
                  break;
                case "defaultChecked":
                  y = S;
                  break;
                case "value":
                  n = S;
                  break;
                case "defaultValue":
                  f = S;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (S != null)
                    throw Error(r(137, t));
                  break;
                default:
                  ml(l, t, e, S, u, null);
              }
          }
        eo(
          l,
          n,
          f,
          c,
          y,
          i,
          a,
          !1
        );
        return;
      case "select":
        F("invalid", l), e = i = n = null;
        for (a in u)
          if (u.hasOwnProperty(a) && (f = u[a], f != null))
            switch (a) {
              case "value":
                n = f;
                break;
              case "defaultValue":
                i = f;
                break;
              case "multiple":
                e = f;
              default:
                ml(l, t, a, f, u, null);
            }
        t = n, u = i, l.multiple = !!e, t != null ? Oe(l, !!e, t, !1) : u != null && Oe(l, !!e, u, !0);
        return;
      case "textarea":
        F("invalid", l), n = a = e = null;
        for (i in u)
          if (u.hasOwnProperty(i) && (f = u[i], f != null))
            switch (i) {
              case "value":
                e = f;
                break;
              case "defaultValue":
                a = f;
                break;
              case "children":
                n = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(r(91));
                break;
              default:
                ml(l, t, i, f, u, null);
            }
        no(l, e, a, n);
        return;
      case "option":
        for (c in u)
          u.hasOwnProperty(c) && (e = u[c], e != null) && (c === "selected" ? l.selected = e && typeof e != "function" && typeof e != "symbol" : ml(l, t, c, e, u, null));
        return;
      case "dialog":
        F("beforetoggle", l), F("toggle", l), F("cancel", l), F("close", l);
        break;
      case "iframe":
      case "object":
        F("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < $a.length; e++)
          F($a[e], l);
        break;
      case "image":
        F("error", l), F("load", l);
        break;
      case "details":
        F("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        F("error", l), F("load", l);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (y in u)
          if (u.hasOwnProperty(y) && (e = u[y], e != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                ml(l, t, y, e, u, null);
            }
        return;
      default:
        if (lf(t)) {
          for (S in u)
            u.hasOwnProperty(S) && (e = u[S], e !== void 0 && Pc(
              l,
              t,
              S,
              e,
              u,
              void 0
            ));
          return;
        }
    }
    for (f in u)
      u.hasOwnProperty(f) && (e = u[f], e != null && ml(l, t, f, e, u, null));
  }
  var jy = {};
  function qy(l, t, u, e) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var a = null, n = null, i = null, f = null, c = null, y = null, S = null;
        for (g in u) {
          var T = u[g];
          if (u.hasOwnProperty(g) && T != null)
            switch (g) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                c = T;
              default:
                e.hasOwnProperty(g) || ml(l, t, g, null, e, T);
            }
        }
        for (var d in e) {
          var g = e[d];
          if (T = u[d], e.hasOwnProperty(d) && (g != null || T != null))
            switch (d) {
              case "type":
                g !== T && (al = !0), n = g;
                break;
              case "name":
                g !== T && (al = !0), a = g;
                break;
              case "checked":
                g !== T && (al = !0), y = g;
                break;
              case "defaultChecked":
                g !== T && (al = !0), S = g;
                break;
              case "value":
                g !== T && (al = !0), i = g;
                break;
              case "defaultValue":
                g !== T && (al = !0), f = g;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(r(137, t));
                break;
              default:
                g !== T && ml(
                  l,
                  t,
                  d,
                  g,
                  e,
                  T
                );
            }
        }
        ki(
          l,
          i,
          f,
          c,
          y,
          S,
          n,
          a
        );
        return;
      case "select":
        g = i = f = d = null;
        for (n in u)
          if (c = u[n], u.hasOwnProperty(n) && c != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                g = c;
              default:
                e.hasOwnProperty(n) || ml(
                  l,
                  t,
                  n,
                  null,
                  e,
                  c
                );
            }
        for (a in e)
          if (n = e[a], c = u[a], e.hasOwnProperty(a) && (n != null || c != null))
            switch (a) {
              case "value":
                n !== c && (al = !0), d = n;
                break;
              case "defaultValue":
                n !== c && (al = !0), f = n;
                break;
              case "multiple":
                n !== c && (al = !0), i = n;
              default:
                n !== c && ml(
                  l,
                  t,
                  a,
                  n,
                  e,
                  c
                );
            }
        t = f, u = i, e = g, d != null ? Oe(l, !!u, d, !1) : !!e != !!u && (t != null ? Oe(l, !!u, t, !0) : Oe(l, !!u, u ? [] : "", !1));
        return;
      case "textarea":
        g = d = null;
        for (f in u)
          if (a = u[f], u.hasOwnProperty(f) && a != null && !e.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                ml(l, t, f, null, e, a);
            }
        for (i in e)
          if (a = e[i], n = u[i], e.hasOwnProperty(i) && (a != null || n != null))
            switch (i) {
              case "value":
                a !== n && (al = !0), d = a;
                break;
              case "defaultValue":
                a !== n && (al = !0), g = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(r(91));
                break;
              default:
                a !== n && ml(l, t, i, a, e, n);
            }
        ao(l, d, g);
        return;
      case "option":
        for (var O in u)
          d = u[O], u.hasOwnProperty(O) && d != null && !e.hasOwnProperty(O) && (O === "selected" ? l.selected = !1 : ml(
            l,
            t,
            O,
            null,
            e,
            d
          ));
        for (c in e)
          d = e[c], g = u[c], e.hasOwnProperty(c) && d !== g && (d != null || g != null) && (c === "selected" ? (d !== g && (al = !0), l.selected = d && typeof d != "function" && typeof d != "symbol") : ml(
            l,
            t,
            c,
            d,
            e,
            g
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var M in u)
          d = u[M], u.hasOwnProperty(M) && d != null && !e.hasOwnProperty(M) && ml(l, t, M, null, e, d);
        for (y in e)
          if (d = e[y], g = u[y], e.hasOwnProperty(y) && d !== g && (d != null || g != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (d != null)
                  throw Error(r(137, t));
                break;
              default:
                ml(
                  l,
                  t,
                  y,
                  d,
                  e,
                  g
                );
            }
        return;
      default:
        if (lf(t)) {
          for (var L in u)
            d = u[L], u.hasOwnProperty(L) && d !== void 0 && !e.hasOwnProperty(L) && Pc(
              l,
              t,
              L,
              void 0,
              e,
              d
            );
          for (S in e)
            d = e[S], g = u[S], !e.hasOwnProperty(S) || d === g || d === void 0 && g === void 0 || Pc(
              l,
              t,
              S,
              d,
              e,
              g
            );
          return;
        }
    }
    for (var v in u)
      d = u[v], u.hasOwnProperty(v) && d != null && !e.hasOwnProperty(v) && ml(l, t, v, null, e, d);
    for (T in e)
      d = e[T], g = u[T], !e.hasOwnProperty(T) || d === g || d == null && g == null || ml(l, t, T, d, e, g);
  }
  function v0(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function By() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, u = performance.getEntriesByType("resource"), e = 0; e < u.length; e++) {
        var a = u[e], n = a.transferSize, i = a.initiatorType, f = a.duration;
        if (n && f && v0(i)) {
          for (i = 0, f = a.responseEnd, e += 1; e < u.length; e++) {
            var c = u[e], y = c.startTime;
            if (y > f) break;
            var S = c.transferSize, T = c.initiatorType;
            S && v0(T) && (c = c.responseEnd, i += S * (c < f ? 1 : (f - y) / (c - y)));
          }
          if (--e, t += 8 * (n + i) / (a.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var ls = null, ts = null;
  function Fa(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function y0(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function h0(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function g0(l, t, u, e) {
    return u = Fa(
      u
    ).createElement(l), u[Jl] = e, u[st] = t, Il(u, l, t), Yl(u), u;
  }
  function us(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var es = null;
  function Yy() {
    var l = window.event;
    return l && l.type === "popstate" ? l === es ? !1 : (es = l, !0) : (es = null, !1);
  }
  var as = typeof setTimeout == "function" ? setTimeout : void 0, xy = typeof clearTimeout == "function" ? clearTimeout : void 0, S0 = typeof Promise == "function" ? Promise : void 0, _0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : as, Gy = typeof queueMicrotask == "function" ? queueMicrotask : typeof S0 < "u" ? function(l) {
    return S0.resolve(null).then(l).catch(Qy);
  } : as;
  function Qy(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Vu(l) {
    return l === "head";
  }
  function b0(l, t) {
    var u = t, e = 0;
    do {
      var a = u.nextSibling;
      if (l.removeChild(u), a && a.nodeType === 8)
        if (u = a.data, u === "/$" || u === "/&") {
          if (e === 0) {
            l.removeChild(a), ca(t);
            return;
          }
          e--;
        } else if (u === "$" || u === "$?" || u === "$~" || u === "$!" || u === "&")
          e++;
        else if (u === "html")
          ms(
            l.ownerDocument.documentElement
          );
        else if (u === "head") {
          u = l.ownerDocument.head, ms(u);
          for (var n = u.firstChild; n; ) {
            var i = n.nextSibling, f = n.nodeName;
            n[va] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || u.removeChild(n), n = i;
          }
        } else
          u === "body" && ms(l.ownerDocument.body);
      u = a;
    } while (u);
    ca(t);
  }
  function T0(l, t) {
    var u = l;
    l = 0;
    do {
      var e = u.nextSibling;
      if (u.nodeType === 1 ? t ? (u._stashedDisplay = u.style.display, u.style.display = "none") : (u.style.display = u._stashedDisplay || "", u.getAttribute("style") === "" && u.removeAttribute("style")) : u.nodeType === 3 && (t ? (u._stashedText = u.nodeValue, u.nodeValue = "") : u.nodeValue = u._stashedText || ""), e && e.nodeType === 8)
        if (u = e.data, u === "/$") {
          if (l === 0) break;
          l--;
        } else
          u !== "$" && u !== "$?" && u !== "$~" && u !== "$!" || l++;
      u = e;
    } while (u);
  }
  function E0(l, t, u) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, u != null && (l.style.viewTransitionClass = u), u = getComputedStyle(l), u.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var e = 1;
      else
        for (var a = e = 0; a < t.length; a++) {
          var n = t[a];
          0 < n.width && 0 < n.height && e++;
        }
      e === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + u.paddingTop, l.marginBottom = "-" + u.paddingBottom);
    }
  }
  function z0(l, t) {
    l = l.style, t = t.style;
    var u = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), u = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (u = t.display, l.display = u == null || typeof u == "boolean" ? "" : u, u = t.margin, u != null ? l.margin = u : (u = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = u == null || typeof u == "boolean" ? "" : u, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Xy(l, t, u) {
    return u = u.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= u.innerHeight && l.left <= u.innerWidth
    };
  }
  function ns(l) {
    var t = l.getBoundingClientRect(), u = getComputedStyle(l);
    return Xy(t, u, l);
  }
  function Zy(l) {
    return l.documentElement.clientHeight;
  }
  function Vy(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Ly(l, t, u, e, a, n, i, f, c) {
    var y = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var S = y.startViewTransition({
        update: function() {
          var d = y.defaultView, g = d.navigation && d.navigation.transition, O = y.fonts.status;
          e();
          var M = [];
          if (O === "loaded" && (Zy(y), y.fonts.status === "loading" && M.push(y.fonts.ready)), O = M.length, l !== null)
            for (var L = l.suspenseyImages, v = 0, s = 0; s < L.length; s++) {
              var h = L[s];
              if (!h.complete) {
                var b = h.getBoundingClientRect();
                if (0 < b.bottom && 0 < b.right && b.top < d.innerHeight && b.left < d.innerWidth) {
                  if (v += L0(h), v > Ui) {
                    M.length = O;
                    break;
                  }
                  h = new Promise(
                    Vy.bind(h)
                  ), M.push(h);
                }
              }
            }
          if (0 < M.length)
            return d = Promise.race([
              Promise.all(M),
              new Promise(function(p) {
                return setTimeout(p, 500);
              })
            ]).then(a, a), (g ? Promise.allSettled([g.finished, d]) : d).then(n, n);
          if (a(), g)
            return g.finished.then(
              n,
              n
            );
          n();
        },
        types: u
      });
      y.__reactViewTransition = S;
      var T = [];
      return S.ready.then(
        function() {
          for (var d = y.documentElement.getAnimations({
            subtree: !0
          }), g = 0; g < d.length; g++) {
            var O = d[g], M = O.effect, L = M.pseudoElement;
            if (L != null && L.startsWith("::view-transition")) {
              T.push(O), O = M.getKeyframes();
              for (var v = L = void 0, s = !0, h = 0; h < O.length; h++) {
                var b = O[h], p = b.width;
                if (L === void 0) L = p;
                else if (L !== p) {
                  s = !1;
                  break;
                }
                if (p = b.height, v === void 0) v = p;
                else if (v !== p) {
                  s = !1;
                  break;
                }
                delete b.width, delete b.height, b.transform === "none" && delete b.transform;
              }
              s && L !== void 0 && v !== void 0 && (M.setKeyframes(O), s = getComputedStyle(
                M.target,
                M.pseudoElement
              ), s.width !== L || s.height !== v) && (s = O[0], s.width = L, s.height = v, s = O[O.length - 1], s.width = L, s.height = v, M.setKeyframes(O));
            }
          }
          i();
        },
        function(d) {
          y.__reactViewTransition === S && (y.__reactViewTransition = null);
          try {
            typeof d == "object" && d !== null && d.name === "InvalidStateError" && (d.message === "View transition was skipped because document visibility state is hidden." || d.message === "Skipping view transition because document visibility state has become hidden." || d.message === "Skipping view transition because viewport size changed." || d.message === "Transition was aborted because of invalid state") && (d = null), d !== null && c(d);
          } finally {
            e(), a(), i();
          }
        }
      ), S.finished.finally(function() {
        for (var d = 0; d < T.length; d++)
          T[d].cancel();
        y.__reactViewTransition === S && (y.__reactViewTransition = null), f();
      }), S;
    } catch {
      return e(), a(), i(), null;
    }
  }
  function ge(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  ge.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : J({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, ge.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, u = l.getAnimations({ subtree: !0 }), e = [], a = 0; a < u.length; a++) {
      var n = u[a].effect;
      n !== null && n.target === l && n.pseudoElement === t && e.push(u[a]);
    }
    return e;
  }, ge.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function O0(l) {
    return {
      name: l,
      group: new ge("group", l),
      imagePair: new ge("image-pair", l),
      old: new ge("old", l),
      new: new ge("new", l)
    };
  }
  function At(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  At.prototype.addEventListener = function(l, t, u) {
    var e = null, a = null;
    if (!(u != null && typeof u != "boolean" && (e = u.signal || null, e !== null && e.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (A0(n, l, t, u) === -1) {
        var i = this, f = t;
        u != null && typeof u != "boolean" && u.once === !0 && (f = function(c) {
          i.removeEventListener(
            l,
            t,
            u
          ), typeof t == "function" ? t.call(this, c) : t.handleEvent(c);
        }), e !== null && (a = i.removeEventListener.bind(
          i,
          l,
          t,
          u
        ), e.addEventListener("abort", a, { once: !0 }), a = e.removeEventListener.bind(e, "abort", a)), e = ua(u), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: u,
          attachedListener: f,
          cleanup: a
        }), _(
          this._fragmentFiber.child,
          !1,
          Ky,
          l,
          f,
          e
        );
      }
      this._eventListeners = n;
    }
  };
  function Ky(l, t, u, e) {
    return sl(l).addEventListener(
      t,
      u,
      e
    ), !1;
  }
  At.prototype.removeEventListener = function(l, t, u) {
    var e = this._eventListeners;
    if (e !== null && (t = A0(
      e,
      l,
      t,
      u
    ), t !== -1)) {
      var a = e[t];
      u = a.attachedListener;
      var n = a.cleanup;
      a = ua(a.optionsOrUseCapture), _(
        this._fragmentFiber.child,
        !1,
        Jy,
        l,
        u,
        a
      ), e.splice(t, 1), n !== null && n();
    }
  };
  function Jy(l, t, u, e) {
    return sl(l).removeEventListener(
      t,
      u,
      e
    ), !1;
  }
  function ua(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function N0(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function A0(l, t, u, e) {
    if (l.length === 0) return -1;
    e = N0(e);
    for (var a = 0; a < l.length; a++) {
      var n = l[a];
      if (n.type === t && n.listener === u && N0(n.optionsOrUseCapture) === e)
        return a;
    }
    return -1;
  }
  At.prototype.dispatchEvent = function(l) {
    var t = B(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = sl(t);
    var u = this._eventListeners;
    if (u !== null && 0 < u.length || !l.bubbles) {
      var e = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (u)
        for (var a = 0; a < u.length; a++) {
          var n = u[a];
          e.addEventListener(
            n.type,
            n.attachedListener,
            ua(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(e), l = e.dispatchEvent(l), u)
        for (a = 0; a < u.length; a++)
          n = u[a], e.removeEventListener(
            n.type,
            n.attachedListener,
            ua(n.optionsOrUseCapture)
          );
      return t.removeChild(e), l;
    }
    return t.dispatchEvent(l);
  }, At.prototype.focus = function(l) {
    _(
      this._fragmentFiber.child,
      !0,
      p0,
      l,
      void 0,
      void 0
    );
  };
  function p0(l, t) {
    return l.tag === 6 ? !1 : (l = sl(l), ah(l, t));
  }
  At.prototype.focusLast = function(l) {
    var t = [];
    _(
      this._fragmentFiber.child,
      !0,
      is,
      t,
      void 0,
      void 0
    );
    for (var u = t.length - 1; 0 <= u && !p0(t[u], l); u--) ;
  };
  function is(l, t) {
    return t.push(l), !1;
  }
  At.prototype.blur = function() {
    var l = B(
      this._fragmentFiber
    );
    l !== null && (l = sl(l), l = Fa(l).activeElement, l !== null && _(
      this._fragmentFiber.child,
      !1,
      wy,
      l,
      void 0,
      void 0
    ));
  };
  function wy(l, t) {
    return l.tag === 6 ? !1 : (l = sl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  At.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), _(
      this._fragmentFiber.child,
      !1,
      $y,
      l,
      void 0,
      void 0
    );
  };
  function $y(l, t) {
    return l.tag === 6 || (l = sl(l), t.observe(l)), !1;
  }
  At.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), _(
        this._fragmentFiber.child,
        !1,
        Wy,
        l,
        void 0,
        void 0
      );
      for (var u = t = 0; u < Lt.length; u++) {
        var e = Lt[u];
        e.fragmentInstance === this && e.observer === l ? l.unobserve(e.instance) : Lt[t++] = e;
      }
      Lt.length = t;
    }
  };
  function Wy(l, t) {
    return l.tag === 6 || (l = sl(l), t.unobserve(l)), !1;
  }
  var Lt = [], fs = !1;
  function Fy(l, t, u) {
    Lt.push({
      fragmentInstance: l,
      observer: t,
      instance: u
    }), fs || (fs = !0, nh(function() {
      fs = !1;
      var e = Lt;
      Lt = [];
      for (var a = 0; a < e.length; a++) {
        var n = e[a];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  At.prototype.getClientRects = function() {
    var l = [];
    return _(
      this._fragmentFiber.child,
      !1,
      Iy,
      l,
      void 0,
      void 0
    ), l;
  };
  function Iy(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var u = l.ownerDocument.createRange();
      u.selectNodeContents(l), t.push.apply(t, u.getClientRects());
    } else
      l = sl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  At.prototype.getRootNode = function(l) {
    var t = B(
      this._fragmentFiber
    );
    return t === null ? this : sl(t).getRootNode(l);
  }, At.prototype.compareDocumentPosition = function(l) {
    var t = B(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var u = [];
    _(
      this._fragmentFiber.child,
      !1,
      is,
      u,
      void 0,
      void 0
    );
    var e = sl(t);
    if (u.length === 0) {
      if (u = e, El(this._fragmentFiber)) {
        l: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break l;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (u = t);
      }
      t = this._fragmentFiber;
      var a = e = u.compareDocumentPosition(l);
      return u === l ? a = Node.DOCUMENT_POSITION_CONTAINS : e & Node.DOCUMENT_POSITION_CONTAINED_BY && (u = ut(t)[1], u === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (l = sl(u).compareDocumentPosition(
        l
      ), a = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = sl(u[0]), a = sl(u[u.length - 1]);
    var n = El(this._fragmentFiber) ? t.parentElement : e;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    e = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), f = a.compareDocumentPosition(l), c = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = e && n && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, t = e && t === l || n && a === l || c || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !e && t === l || !n && a === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || ky(
      t,
      this._fragmentFiber,
      u[0],
      u[u.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function ky(l, t, u, e, a) {
    var n = Fu(a);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (u = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              u = !0;
              break l;
            }
            n = n.return;
          }
          u = !1;
        }
      return u;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = a.ownerDocument, a === n || a === n.documentElement || a === n.body;
      l: {
        for (n = t, t = B(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break l;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === u) && (t = Vl(
      u,
      n,
      yt
    ), t === null ? t = !1 : (_(
      t,
      !0,
      pt,
      n,
      u
    ), n = Pl, Pl = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === e) && (t = Vl(
      e,
      n,
      yt
    ), t === null ? t = !1 : (_(
      t,
      !0,
      Zl,
      n,
      e
    ), n = Pl, lt = Pl = null, t = n !== null)), t) : !1;
  }
  function D0(l, t) {
    var u = l.ownerDocument.createRange();
    u.selectNodeContents(l), l = u.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  At.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(r(566));
    var t = [];
    _(
      this._fragmentFiber.child,
      !1,
      is,
      t,
      void 0,
      void 0
    );
    var u = l !== !1;
    if (t.length === 0) {
      var e = ut(
        this._fragmentFiber
      );
      if (e = u ? e[1] || e[0] || B(this._fragmentFiber) : e[0] || e[1], e === null) return;
      if (e.tag === 6) {
        l = sl(e), D0(l, u);
        return;
      }
      if (e = sl(e), e.nodeType !== 9) {
        if (e.nodeType === 11) {
          u = "host" in e ? e.host : null, u !== null && u.scrollIntoView(l);
          return;
        }
        e.scrollIntoView(l);
      }
    }
    for (e = u ? t.length - 1 : 0; e !== (u ? -1 : t.length); ) {
      var a = t[e];
      a.tag === 6 ? (a = sl(a), D0(a, u)) : sl(a).scrollIntoView(l), e += u ? -1 : 1;
    }
  };
  function Py(l, t) {
    return l = sl(l), M0(l, t), !1;
  }
  function M0(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function U0(l, t) {
    var u = t._eventListeners;
    if (u !== null)
      for (var e = 0; e < u.length; e++) {
        var a = u[e];
        l.addEventListener(
          a.type,
          a.attachedListener,
          ua(a.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      for (var i = 0, f = 0; f < Lt.length; f++) {
        var c = Lt[f];
        (c.fragmentInstance !== t || c.observer !== n || c.instance !== l) && (Lt[i++] = c);
      }
      Lt.length = i, n.observe(l);
    }), M0(l, t));
  }
  function lh(l, t) {
    var u = t._eventListeners;
    if (u !== null)
      for (var e = 0; e < u.length; e++) {
        var a = u[e];
        l.removeEventListener(
          a.type,
          a.attachedListener,
          ua(a.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      typeof n.rootMargin == "string" ? Fy(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function cs(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var u = t;
      switch (t = t.nextSibling, u.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          cs(u), Sn(u);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (u.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(u);
    }
  }
  function th(l, t, u, e) {
    for (; l.nodeType === 1; ) {
      var a = u;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!e && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (e) {
        if (!l[va])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== a.rel || l.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || l.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || l.getAttribute("title") !== (a.title == null ? null : a.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (a.src == null ? null : a.src) || l.getAttribute("type") !== (a.type == null ? null : a.type) || l.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Bt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function uh(l, t, u) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = Bt(l.nextSibling), l === null)) return null;
    return l;
  }
  function C0(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Bt(l.nextSibling), l === null)) return null;
    return l;
  }
  function ss(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function os(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function eh(l, t) {
    var u = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || u.readyState !== "loading")
      t();
    else {
      var e = function() {
        t(), u.removeEventListener("DOMContentLoaded", e);
      };
      u.addEventListener("DOMContentLoaded", e), l._reactRetry = e;
    }
  }
  function Bt(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var rs = null;
  function R0(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "/$" || u === "/&") {
          if (t === 0)
            return Bt(l.nextSibling);
          t--;
        } else
          u !== "$" && u !== "$!" && u !== "$?" && u !== "$~" && u !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function H0(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "$" || u === "$!" || u === "$?" || u === "$~" || u === "&") {
          if (t === 0) return l;
          t--;
        } else u !== "/$" && u !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function ah(l, t) {
    function u() {
      e = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var e = !1;
    try {
      l.ownerDocument.addEventListener("focus", u, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", u, !0);
    }
    return e;
  }
  function nh(l) {
    _0(function() {
      _0(function(t) {
        return l(t);
      });
    });
  }
  function j0(l, t, u) {
    switch (t = Fa(u), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(r(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(r(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(r(454));
        return l;
      default:
        throw Error(r(451));
    }
  }
  function q0(l, t, u) {
    for (var e in u) {
      var a = u[e];
      u.hasOwnProperty(e) && a != null && ml(l, t, e, null, jy, a);
    }
    u.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === wt && (l.onclick = null), Sn(l);
  }
  function ms(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    Sn(l);
  }
  var Yt = /* @__PURE__ */ new Map(), B0 = /* @__PURE__ */ new Set();
  function Ia(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var _u = X.d;
  X.d = {
    f: ih,
    r: fh,
    D: ch,
    C: sh,
    L: oh,
    m: rh,
    X: dh,
    S: mh,
    M: vh
  };
  function ih() {
    var l = _u.f(), t = Ti();
    return l || t;
  }
  function fh(l) {
    var t = Te(l);
    t !== null && t.tag === 5 && t.type === "form" ? xr(t) : _u.r(l);
  }
  var ea = typeof document > "u" ? null : document;
  function Y0(l, t, u) {
    var e = ea;
    if (e && typeof t == "string" && t) {
      var a = Mt(t);
      a = 'link[rel="' + l + '"][href="' + a + '"]', typeof u == "string" && (a += '[crossorigin="' + u + '"]'), B0.has(a) || (B0.add(a), l = { rel: l, crossOrigin: u, href: t }, e.querySelector(a) === null && (t = e.createElement("link"), Il(t, "link", l), Yl(t), e.head.appendChild(t)));
    }
  }
  function ch(l) {
    _u.D(l), Y0("dns-prefetch", l, null);
  }
  function sh(l, t) {
    _u.C(l, t), Y0("preconnect", l, t);
  }
  function oh(l, t, u) {
    _u.L(l, t, u);
    var e = ea;
    if (e && l && t) {
      var a = 'link[rel="preload"][as="' + Mt(t) + '"]';
      t === "image" && u && u.imageSrcSet ? (a += '[imagesrcset="' + Mt(
        u.imageSrcSet
      ) + '"]', typeof u.imageSizes == "string" && (a += '[imagesizes="' + Mt(
        u.imageSizes
      ) + '"]')) : a += '[href="' + Mt(l) + '"]';
      var n = a;
      switch (t) {
        case "style":
          n = aa(l);
          break;
        case "script":
          n = na(l);
      }
      if (!(Yt.has(n) || (l = J(
        {
          rel: "preload",
          href: t === "image" && u && u.imageSrcSet ? void 0 : l,
          as: t
        },
        u
      ), Yt.set(n, l), e.querySelector(a) !== null || t === "style" && e.querySelector(ka(n)) || t === "script" && e.querySelector(Pa(n))))) {
        var i = e.createElement("link");
        Il(i, "link", l), t === "style" && (i[gn] = !0, i.onload = i.onerror = function() {
          Ws(i);
        }), Yl(i), e.head.appendChild(i);
      }
    }
  }
  function rh(l, t) {
    _u.m(l, t);
    var u = ea;
    if (u && l) {
      var e = t && typeof t.as == "string" ? t.as : "script", a = 'link[rel="modulepreload"][as="' + Mt(e) + '"][href="' + Mt(l) + '"]', n = a;
      switch (e) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = na(l);
      }
      if (!Yt.has(n) && (l = J({ rel: "modulepreload", href: l }, t), Yt.set(n, l), u.querySelector(a) === null)) {
        switch (e) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (u.querySelector(Pa(n)))
              return;
        }
        e = u.createElement("link"), Il(e, "link", l), Yl(e), u.head.appendChild(e);
      }
    }
  }
  function mh(l, t, u) {
    _u.S(l, t, u);
    var e = ea;
    if (e && l) {
      var a = Ee(e).hoistableStyles, n = aa(l);
      t = t || "default";
      var i = a.get(n);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = e.querySelector(
          ka(n)
        ))
          f.loading = 5;
        else {
          l = J(
            { rel: "stylesheet", href: l, "data-precedence": t },
            u
          ), (u = Yt.get(n)) && ds(l, u);
          var c = i = e.createElement("link");
          Yl(c), Il(c, "link", l), c._p = new Promise(function(y, S) {
            c.onload = y, c.onerror = S;
          }), c.addEventListener("load", function() {
            f.loading |= 1;
          }), c.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Di(i, t, e);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: f
        }, a.set(n, i);
      }
    }
  }
  function dh(l, t) {
    _u.X(l, t);
    var u = ea;
    if (u && l) {
      var e = Ee(u).hoistableScripts, a = na(l), n = e.get(a);
      n || (n = u.querySelector(Pa(a)), n || (l = J({ src: l, async: !0 }, t), (t = Yt.get(a)) && vs(l, t), n = u.createElement("script"), Yl(n), Il(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(a, n));
    }
  }
  function vh(l, t) {
    _u.M(l, t);
    var u = ea;
    if (u && l) {
      var e = Ee(u).hoistableScripts, a = na(l), n = e.get(a);
      n || (n = u.querySelector(Pa(a)), n || (l = J({ src: l, async: !0, type: "module" }, t), (t = Yt.get(a)) && vs(l, t), n = u.createElement("script"), Yl(n), Il(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(a, n));
    }
  }
  function x0(l, t, u, e) {
    var a = (a = bu.current) ? Ia(a) : null;
    if (!a) throw Error(r(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof u.precedence == "string" && typeof u.href == "string" ? (u = aa(u.href), t = Ee(
          a
        ).hoistableStyles, e = t.get(u), e || (e = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, e)), e) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (u.rel === "stylesheet" && typeof u.href == "string" && typeof u.precedence == "string") {
          l = aa(u.href);
          var n = Ee(
            a
          ).hoistableStyles, i = n.get(l);
          if (i || (a = a.ownerDocument || a, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = a.querySelector(
            ka(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = Yt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: u.href,
            crossOrigin: u.crossOrigin,
            integrity: u.integrity,
            media: u.media,
            hrefLang: u.hrefLang,
            referrerPolicy: u.referrerPolicy
          }, Yt.set(l, n)), yh(
            a,
            l,
            n,
            i.state
          ))), t && e === null)
            throw Error(r(528, ""));
          return i;
        }
        if (t && e !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = u.async, u = u.src, typeof u == "string" && t && typeof t != "function" && typeof t != "symbol" ? (u = na(u), t = Ee(
          a
        ).hoistableScripts, e = t.get(u), e || (e = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, e)), e) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, l));
    }
  }
  function aa(l) {
    return 'href="' + Mt(l) + '"';
  }
  function ka(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function G0(l) {
    return J({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function yh(l, t, u, e) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[gn] !== !0) {
        e.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[gn] = !0, t.onload = t.onerror = Ws.bind(null, t), Il(t, "link", u), Yl(t), l.head.appendChild(t);
    e.preload = t, t.addEventListener("load", function() {
      return e.loading |= 1;
    }), t.addEventListener("error", function() {
      return e.loading |= 2;
    });
  }
  function na(l) {
    return '[src="' + Mt(l) + '"]';
  }
  function Pa(l) {
    return "script[async]" + l;
  }
  function Q0(l, t, u) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var e = l.querySelector(
            'style[data-href~="' + Mt(u.href) + '"]'
          );
          if (e)
            return t.instance = e, Yl(e), e;
          var a = J({}, u, {
            "data-href": u.href,
            "data-precedence": u.precedence,
            href: null,
            precedence: null
          });
          return e = (l.ownerDocument || l).createElement(
            "style"
          ), Yl(e), Il(e, "style", a), Di(e, u.precedence, l), t.instance = e;
        case "stylesheet":
          a = aa(u.href);
          var n = l.querySelector(
            ka(a)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Yl(n), n;
          e = G0(u), (a = Yt.get(a)) && ds(e, a), n = (l.ownerDocument || l).createElement("link"), Yl(n);
          var i = n;
          return i._p = new Promise(function(f, c) {
            i.onload = f, i.onerror = c;
          }), Il(n, "link", e), t.state.loading |= 4, Di(n, u.precedence, l), t.instance = n;
        case "script":
          return n = na(u.src), (a = l.querySelector(
            Pa(n)
          )) ? (t.instance = a, Yl(a), a) : (e = u, (a = Yt.get(n)) && (e = J({}, u), vs(e, a)), l = l.ownerDocument || l, a = l.createElement("script"), Yl(a), Il(a, "link", e), l.head.appendChild(a), t.instance = a);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (e = t.instance, t.state.loading |= 4, Di(e, u.precedence, l));
    return t.instance;
  }
  function Di(l, t, u) {
    for (var e = u.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), a = e.length ? e[e.length - 1] : null, n = a, i = 0; i < e.length; i++) {
      var f = e[i];
      if (f.dataset.precedence === t) n = f;
      else if (n !== a) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = u.nodeType === 9 ? u.head : u, t.insertBefore(l, t.firstChild));
  }
  function ds(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function vs(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Mi = null;
  function X0(l, t, u) {
    if (Mi === null) {
      var e = /* @__PURE__ */ new Map(), a = Mi = /* @__PURE__ */ new Map();
      a.set(u, e);
    } else
      a = Mi, e = a.get(u), e || (e = /* @__PURE__ */ new Map(), a.set(u, e));
    if (e.has(l)) return e;
    for (e.set(l, null), u = u.getElementsByTagName(l), a = 0; a < u.length; a++) {
      var n = u[a];
      if (!(n[va] || n[Jl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var f = e.get(i);
        f ? f.push(n) : e.set(i, [n]);
      }
    }
    return e;
  }
  function ys(l, t, u) {
    l = l.ownerDocument || l, l.head.insertBefore(
      u,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function hh(l, t, u) {
    if (u === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (l = t.disabled, typeof t.precedence == "string" && l == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Z0(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function V0(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function L0(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function K0(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += L0(t), l.suspenseyImages.push(t)), l = _h.bind(l), t.decode().then(l, l));
  }
  function gh(l, t, u, e) {
    if (u.type === "stylesheet" && (typeof e.media != "string" || matchMedia(e.media).matches !== !1) && (u.state.loading & 4) === 0) {
      if (u.instance === null) {
        var a = aa(e.href), n = t.querySelector(
          ka(a)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ln.bind(l), t.then(l, l)), u.state.loading |= 4, u.instance = n, Yl(n);
          return;
        }
        n = t.ownerDocument || t, e = G0(e), (a = Yt.get(a)) && ds(e, a), n = n.createElement("link"), Yl(n);
        var i = n;
        i._p = new Promise(function(f, c) {
          i.onload = f, i.onerror = c;
        }), Il(n, "link", e), u.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(u, t), (t = u.state.preload) && (u.state.loading & 3) === 0 && (l.count++, u = ln.bind(l), t.addEventListener("load", u), t.addEventListener("error", u));
    }
  }
  var Ui = 0;
  function Sh(l, t) {
    return l.stylesheets && l.count === 0 && Ri(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(u) {
      var e = setTimeout(function() {
        if (l.stylesheets && Ri(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Ui === 0 && (Ui = 62500 * By());
      var a = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Ri(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Ui ? 50 : 800) + t
      );
      return l.unsuspend = u, function() {
        l.unsuspend = null, clearTimeout(e), clearTimeout(a);
      };
    } : null;
  }
  function J0(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Ri(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function ln() {
    this.count--, J0(this);
  }
  function _h() {
    this.imgCount--, J0(this);
  }
  var Ci = null;
  function Ri(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Ci = /* @__PURE__ */ new Map(), t.forEach(bh, l), Ci = null, ln.call(l));
  }
  function bh(l, t) {
    if (!(t.state.loading & 4)) {
      var u = Ci.get(l);
      if (u) var e = u.get(null);
      else {
        u = /* @__PURE__ */ new Map(), Ci.set(l, u);
        for (var a = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < a.length; n++) {
          var i = a[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (u.set(i.dataset.precedence, i), e = i);
        }
        e && u.set(null, e);
      }
      a = t.instance, i = a.getAttribute("data-precedence"), n = u.get(i) || e, n === e && u.set(null, a), u.set(i, a), this.count++, e = ln.bind(this), a.addEventListener("load", e), a.addEventListener("error", e), n ? n.parentNode.insertBefore(a, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(a, l.firstChild)), t.state.loading |= 4;
    }
  }
  var ia = {
    $$typeof: Al,
    Provider: null,
    Consumer: null,
    _currentValue: au,
    _currentValue2: au,
    _threadCount: 0
  };
  function Th(l, t, u, e, a, n, i, f, c) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = $i(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = $i(0), this.hiddenUpdates = $i(null), this.identifierPrefix = e, this.onUncaughtError = a, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function w0(l, t, u, e, a, n, i, f, c, y, S, T) {
    return l = new Th(
      l,
      t,
      u,
      i,
      c,
      y,
      S,
      T,
      f
    ), t = 1, n === !0 && (t |= 24), n = ot(3, null, null, t), l.current = n, n.stateNode = l, t = Uf(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: e,
      isDehydrated: u,
      cache: t
    }, jf(n), l;
  }
  function $0(l) {
    return l ? (l = Re, l) : Re;
  }
  function W0(l, t, u, e, a, n) {
    a = $0(a), e.context === null ? e.context = a : e.pendingContext = a, e = Cu(t), e.payload = { element: u }, n = n === void 0 ? null : n, n !== null && (e.callback = n), u = Ru(l, e, t), u !== null && (vt(u, l, t), Ca(u, l, t));
  }
  function F0(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var u = l.retryLane;
      l.retryLane = u !== 0 && u < t ? u : t;
    }
  }
  function hs(l, t) {
    F0(l, t), (l = l.alternate) && F0(l, t);
  }
  function I0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = le(l, 67108864);
      t !== null && vt(t, l, 67108864), hs(l, 67108864);
    }
  }
  function k0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Nt();
      t = Wi(t);
      var u = le(l, t);
      u !== null && vt(u, l, t), hs(l, t);
    }
  }
  var fa = !0;
  function Eh(l, t, u, e) {
    var a = U.T;
    U.T = null;
    var n = X.p;
    try {
      X.p = 2, gs(l, t, u, e);
    } finally {
      X.p = n, U.T = a;
    }
  }
  function zh(l, t, u, e) {
    var a = U.T;
    U.T = null;
    var n = X.p;
    try {
      X.p = 8, gs(l, t, u, e);
    } finally {
      X.p = n, U.T = a;
    }
  }
  function gs(l, t, u, e) {
    if (fa) {
      var a = Ss(e);
      if (a === null)
        kc(
          l,
          t,
          e,
          Hi,
          u
        ), ld(l, e);
      else if (Nh(
        a,
        l,
        t,
        u,
        e
      ))
        e.stopPropagation();
      else if (ld(l, e), t & 4 && -1 < Oh.indexOf(l)) {
        for (; a !== null; ) {
          var n = Te(a);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = Wu(n.pendingLanes);
                  if (i !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var c = 1 << 31 - St(i);
                      f.entanglements[1] |= c, i &= ~c;
                    }
                    eu(n), (fl & 6) === 0 && (Si = ht() + 500, wa(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = le(n, 2), f !== null && vt(f, n, 2), Ti(), hs(n, 2);
            }
          if (n = Ss(e), n === null && kc(
            l,
            t,
            e,
            Hi,
            u
          ), n === a) break;
          a = n;
        }
        a !== null && e.stopPropagation();
      } else
        kc(
          l,
          t,
          e,
          null,
          u
        );
    }
  }
  function Ss(l) {
    return l = uf(l), _s(l);
  }
  var Hi = null;
  function _s(l) {
    if (Hi = null, l = Fu(l), l !== null) {
      var t = $(l);
      if (t === null) l = null;
      else {
        var u = t.tag;
        if (u === 13) {
          if (l = dl(t), l !== null) return l;
          l = null;
        } else if (u === 31) {
          if (l = Xl(t), l !== null) return l;
          l = null;
        } else if (u === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Hi = l, null;
  }
  function P0(l) {
    switch (l) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Bd()) {
          case Ys:
            return 2;
          case xs:
            return 8;
          case mn:
          case Yd:
            return 32;
          case Gs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var bs = !1, Lu = null, Ku = null, Ju = null, tn = /* @__PURE__ */ new Map(), un = /* @__PURE__ */ new Map(), wu = [], Oh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function ld(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Lu = null;
        break;
      case "dragenter":
      case "dragleave":
        Ku = null;
        break;
      case "mouseover":
      case "mouseout":
        Ju = null;
        break;
      case "pointerover":
      case "pointerout":
        tn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        un.delete(t.pointerId);
    }
  }
  function en(l, t, u, e, a, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: u,
      eventSystemFlags: e,
      nativeEvent: n,
      targetContainers: [a]
    }, t !== null && (t = Te(t), t !== null && I0(t)), l) : (l.eventSystemFlags |= e, t = l.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), l);
  }
  function Nh(l, t, u, e, a) {
    switch (t) {
      case "focusin":
        return Lu = en(
          Lu,
          l,
          t,
          u,
          e,
          a
        ), !0;
      case "dragenter":
        return Ku = en(
          Ku,
          l,
          t,
          u,
          e,
          a
        ), !0;
      case "mouseover":
        return Ju = en(
          Ju,
          l,
          t,
          u,
          e,
          a
        ), !0;
      case "pointerover":
        var n = a.pointerId;
        return tn.set(
          n,
          en(
            tn.get(n) || null,
            l,
            t,
            u,
            e,
            a
          )
        ), !0;
      case "gotpointercapture":
        return n = a.pointerId, un.set(
          n,
          en(
            un.get(n) || null,
            l,
            t,
            u,
            e,
            a
          )
        ), !0;
    }
    return !1;
  }
  function td(l) {
    var t = Fu(l.target);
    if (t !== null) {
      var u = $(t);
      if (u !== null) {
        if (t = u.tag, t === 13) {
          if (t = dl(u), t !== null) {
            l.blockedOn = t, Js(l.priority, function() {
              k0(u);
            });
            return;
          }
        } else if (t === 31) {
          if (t = Xl(u), t !== null) {
            l.blockedOn = t, Js(l.priority, function() {
              k0(u);
            });
            return;
          }
        } else if (t === 3 && u.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = u.tag === 3 ? u.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function ji(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var u = Ss(l.nativeEvent);
      if (u === null) {
        u = l.nativeEvent;
        var e = new u.constructor(
          u.type,
          u
        );
        tf = e, u.target.dispatchEvent(e), tf = null;
      } else
        return t = Te(u), t !== null && I0(t), l.blockedOn = u, !1;
      t.shift();
    }
    return !0;
  }
  function ud(l, t, u) {
    ji(l) && u.delete(t);
  }
  function Ah() {
    bs = !1, Lu !== null && ji(Lu) && (Lu = null), Ku !== null && ji(Ku) && (Ku = null), Ju !== null && ji(Ju) && (Ju = null), tn.forEach(ud), un.forEach(ud);
  }
  function qi(l, t) {
    l.blockedOn === t && (l.blockedOn = null, bs || (bs = !0, m.unstable_scheduleCallback(
      m.unstable_NormalPriority,
      Ah
    )));
  }
  var Bi = null;
  function ed(l) {
    Bi !== l && (Bi = l, m.unstable_scheduleCallback(
      m.unstable_NormalPriority,
      function() {
        Bi === l && (Bi = null);
        for (var t = 0; t < l.length; t += 3) {
          var u = l[t], e = l[t + 1], a = l[t + 2];
          if (typeof e != "function") {
            if (_s(e || u) === null)
              continue;
            break;
          }
          var n = Te(u);
          n !== null && (l.splice(t, 3), t -= 3, tc(
            n,
            {
              pending: !0,
              data: a,
              method: u.method,
              action: e
            },
            e,
            a
          ));
        }
      }
    ));
  }
  function ca(l) {
    function t(c) {
      return qi(c, l);
    }
    Lu !== null && qi(Lu, l), Ku !== null && qi(Ku, l), Ju !== null && qi(Ju, l), tn.forEach(t), un.forEach(t);
    for (var u = 0; u < wu.length; u++) {
      var e = wu[u];
      e.blockedOn === l && (e.blockedOn = null);
    }
    for (; 0 < wu.length && (u = wu[0], u.blockedOn === null); )
      td(u), u.blockedOn === null && wu.shift();
    if (u = (l.ownerDocument || l).$$reactFormReplay, u != null)
      for (e = 0; e < u.length; e += 3) {
        var a = u[e], n = u[e + 1], i = a[st] || null;
        if (typeof n == "function")
          i || ed(u);
        else if (i) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (a = n, i = n[st] || null)
              f = i.formAction;
            else if (_s(a) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? u[e + 1] = f : (u.splice(e, 3), e -= 3), ed(u);
        }
      }
  }
  function ad() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return a = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      a !== null && (a(), a = null), e || setTimeout(u, 20);
    }
    function u() {
      if (!e && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var e = !1, a = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(u, 100), function() {
        e = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), a !== null && (a(), a = null);
      };
    }
  }
  function Ts(l) {
    this._internalRoot = l;
  }
  Yi.prototype.render = Ts.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var u = t.current, e = Nt();
    W0(u, e, l, t, null, null);
  }, Yi.prototype.unmount = Ts.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      W0(l.current, 2, null, l, null, null), Ti(), t[be] = null;
    }
  };
  function Yi(l) {
    this._internalRoot = l;
  }
  Yi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Ks();
      l = { blockedOn: null, target: l, priority: t };
      for (var u = 0; u < wu.length && t !== 0 && t < wu[u].priority; u++) ;
      wu.splice(u, 0, l), u === 0 && td(l);
    }
  };
  var nd = E.version;
  if (nd !== "19.3.1")
    throw Error(
      r(
        527,
        nd,
        "19.3.1"
      )
    );
  X.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(r(188)) : (l = Object.keys(l).join(","), Error(r(268, l)));
    return l = P(t), l = l !== null ? j(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var ph = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: U,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var xi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!xi.isDisabled && xi.supportsFiber)
      try {
        ra = xi.inject(
          ph
        ), gt = xi;
      } catch {
      }
  }
  return nn.createRoot = function(l, t) {
    if (!q(l)) throw Error(r(299));
    var u = !1, e = "", a = $r, n = Wr, i = Fr;
    return t != null && (t.unstable_strictMode === !0 && (u = !0), t.identifierPrefix !== void 0 && (e = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = w0(
      l,
      1,
      !1,
      null,
      null,
      u,
      e,
      null,
      a,
      n,
      i,
      ad
    ), l[be] = t.current, Ic(l), new Ts(t);
  }, nn.hydrateRoot = function(l, t, u) {
    if (!q(l)) throw Error(r(299));
    var e = !1, a = "", n = $r, i = Wr, f = Fr, c = null;
    return u != null && (u.unstable_strictMode === !0 && (e = !0), u.identifierPrefix !== void 0 && (a = u.identifierPrefix), u.onUncaughtError !== void 0 && (n = u.onUncaughtError), u.onCaughtError !== void 0 && (i = u.onCaughtError), u.onRecoverableError !== void 0 && (f = u.onRecoverableError), u.formState !== void 0 && (c = u.formState)), t = w0(
      l,
      1,
      !0,
      t,
      u ?? null,
      e,
      a,
      c,
      n,
      i,
      f,
      ad
    ), t.context = $0(null), u = t.current, e = Nt(), e = Wi(e), a = Cu(e), a.callback = null, Ru(u, a, e), u = e, t.current.lanes = u, da(t, u), eu(t), l[be] = t.current, Ic(l), new Yi(t);
  }, nn.version = "19.3.1", nn;
}
var yd;
function Yh() {
  if (yd) return zs.exports;
  yd = 1;
  function m() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m);
      } catch (E) {
        console.error(E);
      }
  }
  return m(), zs.exports = Bh(), zs.exports;
}
var xh = Yh(), ql = Rs();
const Nd = {
  healthcare: "Clinic / Doctor / Healthcare",
  real_estate: "Real Estate / Construction",
  ecommerce: "E-commerce / D2C Brand",
  coaching: "Coaching / EdTech / Agency",
  local_service: "Local Service / Retail / Other"
}, Gh = Object.values(Nd), Ad = {
  poor_lead_quality: "Getting cheap leads that don't pick up or convert",
  poor_ad_roi: "High ad spend with poor ROI / ROAS",
  inconsistent_leads: "Not getting enough consistent leads or sales",
  exploring: "Just exploring or researching options"
}, Qh = Object.values(Ad), pd = {
  within_7_days: "Immediately (Within 7 days)",
  this_month: "This month (15-30 days)",
  one_to_three_months: "In 1-3 months",
  no_timeline: "Just checking prices / No timeline"
}, Xh = Object.values(pd);
function Zh(m) {
  let E = m.replace(/\D/g, "");
  return E.length > 10 && E.startsWith("91") && (E = E.slice(2)), E.slice(0, 10);
}
function Dd(m) {
  const { fullName: E, phone: D, qualification: r } = m;
  let q = E.trim().length >= 2 && /^[6-9]\d{9}$/.test(D) ? 15 : 0;
  switch (r.start_timeline) {
    case "Immediately (Within 7 days)":
      q += 30;
      break;
    case "This month (15-30 days)":
      q += 20;
      break;
    case "In 1-3 months":
      q += 10;
      break;
  }
  switch (r.pain_point) {
    case "Getting cheap leads that don't pick up or convert":
    case "High ad spend with poor ROI / ROAS":
      q += 25;
      break;
    case "Not getting enough consistent leads or sales":
      q += 15;
      break;
  }
  switch (r.business_category) {
    case "Clinic / Doctor / Healthcare":
    case "Real Estate / Construction":
    case "E-commerce / D2C Brand":
    case "Coaching / EdTech / Agency":
      q += 15;
      break;
    case "Local Service / Retail / Other":
      q += 5;
      break;
  }
  r.website && r.instagram ? q += 15 : (r.website || r.instagram) && (q += 10), q = Math.min(100, q);
  const $ = q >= 80 ? "Tier A - Hot SQL" : q >= 50 ? "Tier B - Warm MQL" : "Tier C - Low Intent";
  return { lead_score: q, lead_tier: $, is_qualified: q >= 80 };
}
const Vh = /* @__PURE__ */ new Set(["metaads", "meta_ads", "meta", "facebook", "fb", "instagram", "ig", "messenger", "msg", "an", "audience_network"]), Lh = /* @__PURE__ */ new Set(["metaads", "meta_ads", "paid", "paid_social", "paidsocial", "cpc", "ppc", "social_paid", "social_ads", "paid_ads", "ads"]);
function hd(m) {
  return typeof m == "string" ? m.trim().toLowerCase().replace(/[\s-]+/g, "_") : "";
}
function cn(m) {
  return Vh.has(hd(m?.utm_source)) && Lh.has(hd(m?.utm_medium));
}
const Cs = "aarambh_form_meta_attribution";
let Ds = null;
const Kh = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "ad_id",
  "adset_id",
  "campaign_id"
];
function gd(m) {
  const E = document.cookie.match(new RegExp(`(?:^|; )${m}=([^;]*)`));
  try {
    return E ? decodeURIComponent(E[1]) : null;
  } catch {
    return null;
  }
}
function Jh() {
  const m = window;
  if (m.aarambhMetaExternalId) return m.aarambhMetaExternalId;
  let E = crypto.randomUUID();
  try {
    E = localStorage.getItem("aarambh_xid") || E, localStorage.setItem("aarambh_xid", E);
  } catch {
  }
  return m.aarambhMetaExternalId = E, E;
}
function sa(m) {
  let E = {};
  try {
    const P = JSON.parse(sessionStorage.getItem(Cs) || "{}");
    P && typeof P == "object" && !Array.isArray(P) && (E = P);
  } catch {
  }
  const D = new URLSearchParams(window.location.search), r = m || Object.fromEntries(
    Kh.map((P) => [P, D.get(P) || null])
  ), q = cn(r), $ = q && (D.get("fbclid") || (m ? E.fbclid : null)) || null, dl = gd("_fbc"), Xl = $ ? dl?.endsWith(`.${$}`) ? dl : E.fbclid === $ && E.fbc ? E.fbc : `fb.1.${Date.now()}.${$}` : null, _l = {
    external_id: q ? Jh() : null,
    fbclid: $,
    fbc: Xl,
    fbp: q ? gd("_fbp") : null,
    client_ip_address: E.client_ip_address || null,
    client_user_agent: navigator.userAgent,
    event_source_url: window.location.href,
    utms: r
  };
  try {
    sessionStorage.setItem(Cs, JSON.stringify(_l));
  } catch {
  }
  return _l;
}
function wh() {
  return Ds || (Ds = (async () => {
    try {
      const m = await fetch("https://api.ipify.org?format=json", {
        cache: "no-store",
        signal: AbortSignal.timeout(4e3)
      });
      if (!m.ok) return null;
      const E = await m.json();
      if (typeof E.ip != "string" || !E.ip.trim()) return null;
      const D = sa();
      D.client_ip_address = E.ip;
      try {
        sessionStorage.setItem(Cs, JSON.stringify(D));
      } catch {
      }
      return E.ip;
    } catch {
      return null;
    }
  })()), Ds;
}
function $h(m, E) {
  cn(E.utms) && typeof window.fbq == "function" && window.fbq("track", "Lead", {}, { eventID: m });
}
const Md = "aarambh_pending_crm_webhooks", Wh = "/api/lead";
let Gi = null;
function Fh() {
  return Wh;
}
function Hs() {
  try {
    const m = JSON.parse(localStorage.getItem(Md) || "[]");
    return Array.isArray(m) ? m.filter((E) => E?.schema_version === 2 && typeof E.form_id == "string" && typeof E.lead_session_id == "string" && Number.isInteger(E.revision)) : [];
  } catch {
    return [];
  }
}
function Ud(m) {
  try {
    return localStorage.setItem(Md, JSON.stringify(m)), !0;
  } catch {
    return !1;
  }
}
function Ih(m) {
  const E = Hs().filter((D) => !(D.form_id === m.form_id && D.lead_session_id === m.lead_session_id && D.revision === m.revision));
  return E.push(m), Ud(E);
}
function Cd(m) {
  const E = Hs().filter((D) => D.form_id !== m.form_id || D.lead_session_id !== m.lead_session_id || D.revision > m.revision);
  Ud(E);
}
async function Rd(m) {
  const E = await fetch(Fh(), {
    method: "POST",
    mode: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(m),
    signal: AbortSignal.timeout(9e3)
  });
  if (!E.ok) throw new Error("CRM webhook rejected the lead");
  const D = await E.json();
  if (typeof D != "object" || D === null) throw new Error("Invalid CRM receipt");
  if ("legacy" in D && D.legacy === !0) return;
  const r = D;
  if (typeof r.lead_id != "string" || !r.lead_id || r.lead_session_id !== m.lead_session_id || typeof r.saved_revision != "number" || r.saved_revision < m.revision || !["partial", "complete"].includes(r.status || "") || m.status === "complete" && r.status !== "complete")
    throw new Error("Invalid CRM receipt");
  return r;
}
async function Sd(m) {
  const E = Ih(m);
  for (let D = 0; D < 2; D++)
    try {
      const r = await Rd(m);
      return Cd(m), r ? { delivered: !0, queued: !1, receipt: r } : { delivered: !0, queued: !1 };
    } catch {
    }
  return { delivered: !1, queued: E };
}
function _d() {
  return Gi || (Gi = (async () => {
    const m = Hs();
    for (const E of m)
      try {
        await Rd(E), Cd(E);
      } catch {
        break;
      }
  })().finally(() => {
    Gi = null;
  })), Gi;
}
function js(m) {
  return Object.fromEntries(Object.entries(m).map(([E, D]) => [D, E]));
}
const kh = js(Nd), Ph = js(Ad), l1 = js(pd);
function fn(m, E, D, r, q = r) {
  return { question_id: m, label: E, type: D, value: r, display_value: q };
}
function t1(m) {
  const E = [];
  return m.business_category && E.push(fn(
    "business_category",
    "Business category",
    "single_select",
    kh[m.business_category],
    m.business_category
  )), m.pain_point && E.push(fn(
    "pain_point",
    "What is your biggest challenge?",
    "single_select",
    Ph[m.pain_point],
    m.pain_point
  )), m.start_timeline && E.push(fn(
    "start_timeline",
    "How soon do you want to start?",
    "single_select",
    l1[m.start_timeline],
    m.start_timeline
  )), m.website && E.push(fn(
    "website",
    "Business Website",
    "url",
    m.website
  )), m.instagram && E.push(fn(
    "instagram",
    "Business Instagram @handle",
    "text",
    m.instagram
  )), E;
}
function u1(m, E, D, r, q) {
  const $ = r === "complete", dl = cn(m.meta.utms);
  return {
    schema_version: 2,
    is_meta_ad_lead: dl,
    send_meta_events: dl,
    form_id: "meta_ads_landing",
    form_version: E,
    lead_session_id: m.sessionId,
    revision: D,
    status: r,
    step_id: q,
    submitted_at: (/* @__PURE__ */ new Date()).toISOString(),
    contact: {
      full_name: m.fullName.trim(),
      phone_e164: `+91${m.phone}`
    },
    answers: D === 1 ? [] : t1(m.qualification),
    scoring: Dd({
      fullName: m.fullName,
      phone: m.phone,
      qualification: D > 1 ? m.qualification : {
        business_category: null,
        pain_point: null,
        start_timeline: null,
        website: null,
        instagram: null
      }
    }),
    meta_capi_data: {
      external_id: dl ? m.meta.external_id : null,
      step1_lead_event_id: dl ? m.step1EventId : null,
      step2_qualified_event_id: dl && $ ? m.qualifiedEventId : null,
      fbclid: dl ? m.meta.fbclid : null,
      fbc: dl ? m.meta.fbc : null,
      fbp: dl ? m.meta.fbp : null,
      client_ip_address: m.clientIp,
      client_user_agent: m.meta.client_user_agent,
      event_source_url: m.meta.event_source_url
    },
    utms: m.meta.utms
  };
}
function e1(m) {
  const E = m.stage === "step_2_completed";
  return u1(
    m,
    "1",
    E ? 2 : 1,
    E ? "complete" : "partial",
    E ? "qualification" : "contact"
  );
}
function a1(m, E) {
  return E.delivered ? "received" : m.delivered ? "partial_only" : m.queued || E.queued ? "queued" : "failed";
}
function bd(m) {
  try {
    sessionStorage.setItem("aarambh_form_confirmation", JSON.stringify(m));
    const E = m.full_name.trim().toLowerCase().split(/\s+/);
    sessionStorage.setItem("aarambh_am", JSON.stringify({
      ph: m.phone_e164,
      fn: E[0] || "",
      ln: E.length > 1 ? E[E.length - 1] : ""
    }));
  } catch {
  }
  window.location.assign(`thank-you.html?delivery=${m.status}${m.is_meta_ad_lead ? "&meta_ad=1" : ""}`);
}
function n1(m) {
  const { fullName: E, phone: D, qualification: r } = m, q = [
    E.trim().length >= 2,
    /^[6-9]\d{9}$/.test(D),
    !!r.business_category,
    !!r.pain_point,
    !!r.start_timeline,
    !!r.website,
    !!r.instagram
  ].filter(Boolean).length;
  return { completed: q, total: 7, remaining: 7 - q, percent: Math.round(q / 7 * 100) };
}
const Ms = {
  business_category: null,
  pain_point: null,
  start_timeline: null,
  website: null,
  instagram: null
};
function Us() {
  if (typeof crypto.randomUUID == "function") return crypto.randomUUID();
  const m = crypto.getRandomValues(new Uint8Array(16));
  m[6] = m[6] & 15 | 64, m[8] = m[8] & 63 | 128;
  const E = Array.from(m, (D) => D.toString(16).padStart(2, "0")).join("");
  return `${E.slice(0, 8)}-${E.slice(8, 12)}-${E.slice(12, 16)}-${E.slice(16, 20)}-${E.slice(20)}`;
}
function Td(m) {
  const E = m.trim();
  if (!E) return null;
  const D = /^https?:\/\//i.test(E) ? E : `https://${E}`;
  try {
    const r = new URL(D);
    return ["http:", "https:"].includes(r.protocol) && r.hostname.includes(".") ? r.href : null;
  } catch {
    return null;
  }
}
function Ed(m) {
  const E = m.trim().replace(/^@/, "");
  return E ? `@${E}` : null;
}
function zd() {
  return /* @__PURE__ */ A.jsx("span", { "aria-hidden": "true", className: "inline-block h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-white border-t-transparent" });
}
function Od() {
  return /* @__PURE__ */ A.jsx(
    "svg",
    {
      className: "btn-icon",
      width: "18",
      height: "18",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: /* @__PURE__ */ A.jsx("path", { d: "M5 12h14m-6-6 6 6-6 6" })
    }
  );
}
function i1({ location: m }) {
  const [E, D] = ql.useState(1), [r, q] = ql.useState(""), [$, dl] = ql.useState(""), [Xl, _l] = ql.useState(""), [P, j] = ql.useState(Ms), [_, B] = ql.useState(""), [El, ut] = ql.useState(""), [zl, sl] = ql.useState(!1), [Pl, lt] = ql.useState(!1), [pt, Zl] = ql.useState(""), [yt, Vl] = ql.useState(""), [J, tl] = ql.useState(!1), [Dt, et] = ql.useState(null), Dl = ql.useRef(null), Bl = ql.useRef(null), ct = ql.useRef(null), xt = ql.useRef(null);
  ql.useEffect(() => {
    E === 2 && (xt.current?.focus({ preventScroll: !0 }), xt.current?.scrollIntoView({ block: "start", behavior: "instant" }));
  }, [E]), ql.useEffect(() => {
    Dl.current = sa(), et(Dl.current.client_ip_address), wh().then(et), _d();
    const x = () => {
      _d();
    };
    return window.addEventListener("online", x), () => window.removeEventListener("online", x);
  }, []);
  function Al(x, Hl, Ll) {
    const o = sa();
    Dl.current = o;
    const z = Bl.current;
    if (!z) throw new Error("Lead session has not started");
    return { ...e1({
      stage: x,
      sessionId: z.session,
      step1EventId: z.step1Event,
      qualifiedEventId: Ll,
      fullName: r,
      phone: $,
      qualification: Hl,
      meta: o,
      clientIp: Dt
    }), form_location: m };
  }
  function N(x) {
    if (x.preventDefault(), zl || ct.current) return;
    if (Xl.trim()) {
      window.location.assign("thank-you.html");
      return;
    }
    if (r.trim().length < 2) {
      Zl("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test($)) {
      Zl("Enter a valid 10-digit Indian WhatsApp number.");
      return;
    }
    Zl(""), Bl.current || (Bl.current = { session: Us(), step1Event: Us() }, Dl.current = sa(), $h(Bl.current.step1Event, Dl.current));
    const Hl = Al("step_1_partial", Ms, null);
    D(2), lt(!0), Vl("Saving your contact details…"), ct.current = Sd(Hl), ct.current.then((Ll) => {
      lt(!1), Vl(Ll.delivered ? "" : "We could not reach the CRM yet. You can also message us on WhatsApp."), Ll.delivered || tl(!0);
    });
  }
  async function Y(x) {
    if (zl) return;
    Zl("");
    let Hl = Ms;
    if (!x) {
      const Ll = Td(_);
      if (_.trim() && !Ll) {
        Zl("Enter a valid business website, or leave it empty.");
        return;
      }
      const o = Ed(El);
      if (o && !/^@[a-zA-Z0-9._]{1,30}$/.test(o)) {
        Zl("Enter an Instagram @handle, or leave it empty.");
        return;
      }
      Hl = { ...P, website: Ll, instagram: o };
    }
    sl(!0), Vl("Saving your details…");
    try {
      const Ll = ct.current ? await ct.current : { delivered: !1, queued: !1 }, z = Dd({ fullName: r, phone: $, qualification: Hl }).lead_score >= 80 ? Us() : null, C = Al("step_2_completed", Hl, z), R = await Sd(C);
      bd({
        status: a1(Ll, R),
        is_meta_ad_lead: cn((Dl.current || sa()).utms),
        full_name: r.trim(),
        phone_e164: `91${$}`,
        qualification: Hl
      });
    } catch {
      bd({
        status: "failed",
        is_meta_ad_lead: cn((Dl.current || sa()).utms),
        full_name: r.trim(),
        phone_e164: `91${$}`,
        qualification: Hl
      });
    } finally {
      sl(!1);
    }
  }
  const Q = `https://wa.me/917016160667?text=${encodeURIComponent(
    `Hi Aarambh Agency, I filled out your form. My name is ${r.trim()} and my number is +91${$}.`
  )}`, nl = Ed(El), K = n1({ fullName: r, phone: $, qualification: {
    ...P,
    website: Td(_),
    instagram: nl && /^@[a-zA-Z0-9._]{1,30}$/.test(nl) ? nl : null
  } });
  return /* @__PURE__ */ A.jsxs("div", { className: "lead-capture-root", "data-form-location": m, children: [
    /* @__PURE__ */ A.jsxs("div", { className: "form-header", children: [
      /* @__PURE__ */ A.jsx("h2", { ref: xt, tabIndex: -1, id: `${m}-form-heading`, className: "form-title", children: E === 1 ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
        "Book your ",
        /* @__PURE__ */ A.jsx("mark", { className: "marketing-highlight", children: "free ads review" })
      ] }) : "Make your free call more useful" }),
      /* @__PURE__ */ A.jsx("p", { className: "form-subtitle", children: E === 1 ? "A free 30-minute call. We’ll contact you within 1 working day." : "Help us prepare advice for your business. All details below are optional." })
    ] }),
    /* @__PURE__ */ A.jsxs("div", { className: "form-progress-wrap", children: [
      /* @__PURE__ */ A.jsxs("div", { className: "progress-info", children: [
        /* @__PURE__ */ A.jsxs("span", { children: [
          "Step ",
          E,
          " of 2"
        ] }),
        /* @__PURE__ */ A.jsxs("span", { className: "form-progress-percent", children: [
          K.percent,
          "% complete"
        ] })
      ] }),
      /* @__PURE__ */ A.jsx(
        "div",
        {
          className: "progress-track",
          role: "progressbar",
          "aria-label": "Form details answered",
          "aria-valuenow": K.percent,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuetext": `${K.completed} of ${K.total} details answered; ${K.remaining} remaining. Optional details may be skipped.`,
          children: /* @__PURE__ */ A.jsx("div", { className: "progress-bar", style: { width: `${K.percent}%` } })
        }
      ),
      E === 2 && /* @__PURE__ */ A.jsx("p", { className: "form-progress-summary", "aria-live": "polite", "aria-atomic": "true", children: K.remaining ? `${K.completed} of ${K.total} answered · ${K.remaining} left` : "Ready to send" })
    ] }),
    E === 1 ? /* @__PURE__ */ A.jsx("form", { className: "multi-step-form", onSubmit: N, noValidate: !0, children: /* @__PURE__ */ A.jsxs("div", { className: "form-step active", children: [
      /* @__PURE__ */ A.jsxs("div", { "aria-hidden": "true", style: { position: "absolute", left: "-9999px" }, children: [
        /* @__PURE__ */ A.jsx("label", { htmlFor: `${m}-fax`, children: "Leave this blank" }),
        /* @__PURE__ */ A.jsx(
          "input",
          {
            id: `${m}-fax`,
            name: "company_fax_hp",
            type: "text",
            autoComplete: "off",
            tabIndex: -1,
            value: Xl,
            onChange: (x) => _l(x.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ A.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ A.jsxs("label", { className: "step-field-label", htmlFor: `${m}-full-name`, children: [
          "Full name ",
          /* @__PURE__ */ A.jsx("span", { className: "required", children: "*" })
        ] }),
        /* @__PURE__ */ A.jsx(
          "input",
          {
            id: `${m}-full-name`,
            className: "form-input",
            type: "text",
            name: "fullName",
            autoComplete: "off",
            required: !0,
            placeholder: "Your name",
            value: r,
            onChange: (x) => q(x.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ A.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ A.jsxs("label", { className: "step-field-label", htmlFor: `${m}-phone`, children: [
          "WhatsApp number ",
          /* @__PURE__ */ A.jsx("span", { className: "required", children: "*" })
        ] }),
        /* @__PURE__ */ A.jsxs("div", { className: "phone-input-wrap", children: [
          /* @__PURE__ */ A.jsx("span", { className: "phone-prefix", "aria-label": "Country code India", children: "+91" }),
          /* @__PURE__ */ A.jsx(
            "input",
            {
              id: `${m}-phone`,
              className: "form-input phone-field",
              type: "tel",
              name: "phone",
              autoComplete: "off",
              required: !0,
              inputMode: "numeric",
              placeholder: "98765 43210",
              value: $,
              onChange: (x) => dl(Zh(x.target.value))
            }
          )
        ] })
      ] }),
      pt && /* @__PURE__ */ A.jsx("p", { className: "mb-3 text-sm form-error", role: "alert", children: pt }),
      /* @__PURE__ */ A.jsxs("button", { className: "btn btn-cta btn-submit flex w-full items-center justify-center gap-2", type: "submit", disabled: zl, children: [
        zl && /* @__PURE__ */ A.jsx(zd, {}),
        " ",
        /* @__PURE__ */ A.jsx("span", { className: "btn-label", children: "Continue" }),
        /* @__PURE__ */ A.jsx(Od, {})
      ] }),
      /* @__PURE__ */ A.jsxs("p", { className: "field-note form-consent", children: [
        "By continuing, you agree we may save your details and contact you about this enquiry. ",
        /* @__PURE__ */ A.jsx("a", { className: "underline", href: "privacy.html", target: "_blank", rel: "noopener noreferrer", children: "Privacy Policy" })
      ] })
    ] }) }) : /* @__PURE__ */ A.jsx("form", { className: "multi-step-form", onSubmit: (x) => {
      x.preventDefault(), Y(!1);
    }, noValidate: !0, children: /* @__PURE__ */ A.jsxs("div", { className: "form-step active", children: [
      /* @__PURE__ */ A.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ A.jsx("label", { className: "step-field-label", htmlFor: `${m}-category`, children: "Business category" }),
        /* @__PURE__ */ A.jsxs(
          "select",
          {
            id: `${m}-category`,
            className: "form-input",
            value: P.business_category || "",
            onChange: (x) => j({ ...P, business_category: x.target.value || null }),
            children: [
              /* @__PURE__ */ A.jsx("option", { value: "", children: "Select your business category" }),
              Gh.map((x) => /* @__PURE__ */ A.jsx("option", { value: x, children: x }, x))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ A.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ A.jsx("label", { className: "step-field-label", htmlFor: `${m}-challenge`, children: "What is your biggest challenge?" }),
        /* @__PURE__ */ A.jsxs(
          "select",
          {
            id: `${m}-challenge`,
            className: "form-input",
            value: P.pain_point || "",
            onChange: (x) => j({ ...P, pain_point: x.target.value || null }),
            children: [
              /* @__PURE__ */ A.jsx("option", { value: "", children: "Select your main challenge" }),
              Qh.map((x) => /* @__PURE__ */ A.jsx("option", { value: x, children: x }, x))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ A.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ A.jsx("label", { className: "step-field-label", htmlFor: `${m}-timeline`, children: "How soon do you want to start?" }),
        /* @__PURE__ */ A.jsxs(
          "select",
          {
            id: `${m}-timeline`,
            className: "form-input",
            value: P.start_timeline || "",
            onChange: (x) => j({ ...P, start_timeline: x.target.value || null }),
            children: [
              /* @__PURE__ */ A.jsx("option", { value: "", children: "Select a start time" }),
              Xh.map((x) => /* @__PURE__ */ A.jsx("option", { value: x, children: x }, x))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ A.jsxs("div", { className: "grid grid-cols-1 gap-x-5 sm:grid-cols-2", children: [
        /* @__PURE__ */ A.jsxs("div", { className: "input-group", children: [
          /* @__PURE__ */ A.jsx("label", { className: "step-field-label", htmlFor: `${m}-website`, children: "Business website" }),
          /* @__PURE__ */ A.jsx(
            "input",
            {
              id: `${m}-website`,
              className: "form-input",
              type: "text",
              inputMode: "url",
              placeholder: "yourbusiness.com",
              value: _,
              onChange: (x) => B(x.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ A.jsxs("div", { className: "input-group", children: [
          /* @__PURE__ */ A.jsx("label", { className: "step-field-label", htmlFor: `${m}-instagram`, children: "Instagram handle" }),
          /* @__PURE__ */ A.jsxs("div", { className: "phone-input-wrap", children: [
            /* @__PURE__ */ A.jsx("span", { className: "phone-prefix", "aria-hidden": "true", children: "@" }),
            /* @__PURE__ */ A.jsx(
              "input",
              {
                id: `${m}-instagram`,
                className: "form-input phone-field",
                type: "text",
                placeholder: "yourbusiness",
                value: El.replace(/^@/, ""),
                onChange: (x) => ut(x.target.value.replace(/^@/, ""))
              }
            )
          ] })
        ] })
      ] }),
      pt && /* @__PURE__ */ A.jsx("p", { className: "mb-3 text-sm form-error", role: "alert", children: pt }),
      /* @__PURE__ */ A.jsxs("button", { className: "btn btn-cta btn-submit flex w-full items-center justify-center gap-2", type: "submit", disabled: zl || Pl, children: [
        (zl || Pl) && /* @__PURE__ */ A.jsx(zd, {}),
        " ",
        /* @__PURE__ */ A.jsx("span", { className: "btn-label", children: "Book My Free Call" }),
        /* @__PURE__ */ A.jsx(Od, {})
      ] }),
      /* @__PURE__ */ A.jsx(
        "button",
        {
          className: "mt-3 w-full text-center text-sm font-semibold form-muted underline disabled:opacity-50",
          type: "button",
          onClick: () => {
            Y(!0);
          },
          disabled: zl || Pl,
          children: "Skip & Finish"
        }
      )
    ] }) }),
    yt && /* @__PURE__ */ A.jsx("p", { className: "mt-4 text-center text-sm form-muted", role: "status", "aria-live": "polite", children: yt }),
    J && /* @__PURE__ */ A.jsx("a", { className: "btn btn-wa mt-3 flex w-full justify-center", href: Q, target: "_blank", rel: "noopener noreferrer", children: "Send on WhatsApp" })
  ] });
}
document.querySelectorAll("[data-lead-capture-root]").forEach((m) => {
  const E = m.dataset.leadCaptureRoot === "top" ? "top" : "main";
  xh.createRoot(m).render(/* @__PURE__ */ A.jsx(i1, { location: E }));
});
