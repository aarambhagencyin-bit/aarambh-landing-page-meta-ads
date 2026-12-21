var bs = { exports: {} }, en = {};
var nd;
function ph() {
  if (nd) return en;
  nd = 1;
  var y = /* @__PURE__ */ Symbol.for("react.transitional.element"), E = /* @__PURE__ */ Symbol.for("react.fragment");
  function p(r, G, k) {
    var Cl = null;
    if (k !== void 0 && (Cl = "" + k), G.key !== void 0 && (Cl = "" + G.key), "key" in G) {
      k = {};
      for (var Rl in G)
        Rl !== "key" && (k[Rl] = G[Rl]);
    } else k = G;
    return G = k.ref, {
      $$typeof: y,
      type: r,
      key: Cl,
      ref: G !== void 0 ? G : null,
      props: k
    };
  }
  return en.Fragment = E, en.jsx = p, en.jsxs = p, en;
}
var id;
function Dh() {
  return id || (id = 1, bs.exports = ph()), bs.exports;
}
var O = Dh(), Ts = { exports: {} }, an = {}, Es = { exports: {} }, zs = {};
var fd;
function Mh() {
  return fd || (fd = 1, (function(y) {
    function E(A, Y) {
      var Q = A.length;
      A.push(Y);
      l: for (; 0 < Q; ) {
        var al = Q - 1 >>> 1, K = A[al];
        if (0 < G(K, Y))
          A[al] = Y, A[Q] = K, Q = al;
        else break l;
      }
    }
    function p(A) {
      return A.length === 0 ? null : A[0];
    }
    function r(A) {
      if (A.length === 0) return null;
      var Y = A[0], Q = A.pop();
      if (Q !== Y) {
        A[0] = Q;
        l: for (var al = 0, K = A.length, B = K >>> 1; al < B; ) {
          var Hl = 2 * (al + 1) - 1, Vl = A[Hl], o = Hl + 1, z = A[o];
          if (0 > G(Vl, Q))
            o < K && 0 > G(z, Vl) ? (A[al] = z, A[o] = Q, al = o) : (A[al] = Vl, A[Hl] = Q, al = Hl);
          else if (o < K && 0 > G(z, Q))
            A[al] = z, A[o] = Q, al = o;
          else break l;
        }
      }
      return Y;
    }
    function G(A, Y) {
      var Q = A.sortIndex - Y.sortIndex;
      return Q !== 0 ? Q : A.id - Y.id;
    }
    if (y.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var k = performance;
      y.unstable_now = function() {
        return k.now();
      };
    } else {
      var Cl = Date, Rl = Cl.now();
      y.unstable_now = function() {
        return Cl.now() - Rl;
      };
    }
    var bl = [], ml = [], j = 1, _ = null, q = 3, Tl = !1, ut = !1, El = !1, cl = !1, kl = typeof setTimeout == "function" ? setTimeout : null, Pl = typeof clearTimeout == "function" ? clearTimeout : null, pt = typeof setImmediate < "u" ? setImmediate : null;
    function Xl(A) {
      for (var Y = p(ml); Y !== null; ) {
        if (Y.callback === null) r(ml);
        else if (Y.startTime <= A)
          r(ml), Y.sortIndex = Y.expirationTime, E(bl, Y);
        else break;
        Y = p(ml);
      }
    }
    function yt(A) {
      if (El = !1, Xl(A), !ut)
        if (p(bl) !== null)
          ut = !0, Zl || (Zl = !0, Yl());
        else {
          var Y = p(ml);
          Y !== null && Ol(yt, Y.startTime - A);
        }
    }
    var Zl = !1, J = -1, ll = 5, Dt = -1;
    function et() {
      return cl ? !0 : !(y.unstable_now() - Dt < ll);
    }
    function lt() {
      if (cl = !1, Zl) {
        var A = y.unstable_now();
        Dt = A;
        var Y = !0;
        try {
          l: {
            ut = !1, El && (El = !1, Pl(J), J = -1), Tl = !0;
            var Q = q;
            try {
              t: {
                for (Xl(A), _ = p(bl); _ !== null && !(_.expirationTime > A && et()); ) {
                  var al = _.callback;
                  if (typeof al == "function") {
                    _.callback = null, q = _.priorityLevel;
                    var K = al(
                      _.expirationTime <= A
                    );
                    if (A = y.unstable_now(), typeof K == "function") {
                      _.callback = K, Xl(A), Y = !0;
                      break t;
                    }
                    _ === p(bl) && r(bl), Xl(A);
                  } else r(bl);
                  _ = p(bl);
                }
                if (_ !== null) Y = !0;
                else {
                  var B = p(ml);
                  B !== null && Ol(
                    yt,
                    B.startTime - A
                  ), Y = !1;
                }
              }
              break l;
            } finally {
              _ = null, q = Q, Tl = !1;
            }
            Y = void 0;
          }
        } finally {
          Y ? Yl() : Zl = !1;
        }
      }
    }
    var Yl;
    if (typeof pt == "function")
      Yl = function() {
        pt(lt);
      };
    else if (typeof MessageChannel < "u") {
      var ct = new MessageChannel(), xt = ct.port2;
      ct.port1.onmessage = lt, Yl = function() {
        xt.postMessage(null);
      };
    } else
      Yl = function() {
        kl(lt, 0);
      };
    function Ol(A, Y) {
      J = kl(function() {
        A(y.unstable_now());
      }, Y);
    }
    y.unstable_IdlePriority = 5, y.unstable_ImmediatePriority = 1, y.unstable_LowPriority = 4, y.unstable_NormalPriority = 3, y.unstable_Profiling = null, y.unstable_UserBlockingPriority = 2, y.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, y.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ll = 0 < A ? Math.floor(1e3 / A) : 5;
    }, y.unstable_getCurrentPriorityLevel = function() {
      return q;
    }, y.unstable_next = function(A) {
      switch (q) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = q;
      }
      var Q = q;
      q = Y;
      try {
        return A();
      } finally {
        q = Q;
      }
    }, y.unstable_requestPaint = function() {
      cl = !0;
    }, y.unstable_runWithPriority = function(A, Y) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var Q = q;
      q = A;
      try {
        return Y();
      } finally {
        q = Q;
      }
    }, y.unstable_scheduleCallback = function(A, Y, Q) {
      var al = y.unstable_now();
      switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? al + Q : al) : Q = al, A) {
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
      return K = Q + K, A = {
        id: j++,
        callback: Y,
        priorityLevel: A,
        startTime: Q,
        expirationTime: K,
        sortIndex: -1
      }, Q > al ? (A.sortIndex = Q, E(ml, A), p(bl) === null && A === p(ml) && (El ? (Pl(J), J = -1) : El = !0, Ol(yt, Q - al))) : (A.sortIndex = K, E(bl, A), ut || Tl || (ut = !0, Zl || (Zl = !0, Yl()))), A;
    }, y.unstable_shouldYield = et, y.unstable_wrapCallback = function(A) {
      var Y = q;
      return function() {
        var Q = q;
        q = Y;
        try {
          return A.apply(this, arguments);
        } finally {
          q = Q;
        }
      };
    };
  })(zs)), zs;
}
var cd;
function Uh() {
  return cd || (cd = 1, Es.exports = Mh()), Es.exports;
}
var Ns = { exports: {} }, Z = {};
var sd;
function Ch() {
  if (sd) return Z;
  sd = 1;
  var y = /* @__PURE__ */ Symbol.for("react.transitional.element"), E = /* @__PURE__ */ Symbol.for("react.portal"), p = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), G = /* @__PURE__ */ Symbol.for("react.profiler"), k = /* @__PURE__ */ Symbol.for("react.consumer"), Cl = /* @__PURE__ */ Symbol.for("react.context"), Rl = /* @__PURE__ */ Symbol.for("react.forward_ref"), bl = /* @__PURE__ */ Symbol.for("react.suspense"), ml = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), _ = /* @__PURE__ */ Symbol.for("react.activity"), q = /* @__PURE__ */ Symbol.for("react.view_transition"), Tl = Symbol.iterator;
  function ut(o) {
    return o === null || typeof o != "object" ? null : (o = Tl && o[Tl] || o["@@iterator"], typeof o == "function" ? o : null);
  }
  var El = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, cl = Object.assign, kl = {};
  function Pl(o, z, C) {
    this.props = o, this.context = z, this.refs = kl, this.updater = C || El;
  }
  Pl.prototype.isReactComponent = {}, Pl.prototype.setState = function(o, z) {
    if (typeof o != "object" && typeof o != "function" && o != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, o, z, "setState");
  }, Pl.prototype.forceUpdate = function(o) {
    this.updater.enqueueForceUpdate(this, o, "forceUpdate");
  };
  function pt() {
  }
  pt.prototype = Pl.prototype;
  function Xl(o, z, C) {
    this.props = o, this.context = z, this.refs = kl, this.updater = C || El;
  }
  var yt = Xl.prototype = new pt();
  yt.constructor = Xl, cl(yt, Pl.prototype), yt.isPureReactComponent = !0;
  var Zl = Array.isArray;
  function J() {
  }
  var ll = { H: null, A: null, T: null, S: null }, Dt = Object.prototype.hasOwnProperty;
  function et(o, z, C) {
    var R = C.ref;
    return {
      $$typeof: y,
      type: o,
      key: z,
      ref: R !== void 0 ? R : null,
      props: C
    };
  }
  function lt(o, z) {
    return et(o.type, z, o.props);
  }
  function Yl(o) {
    return typeof o == "object" && o !== null && o.$$typeof === y;
  }
  function ct(o) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + o.replace(/[=:]/g, function(C) {
      return z[C];
    });
  }
  var xt = /\/+/g;
  function Ol(o, z) {
    return typeof o == "object" && o !== null && o.key != null ? ct("" + o.key) : z.toString(36);
  }
  function A(o) {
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
  function Y(o, z, C, R, tl) {
    var ul = typeof o;
    (ul === "undefined" || ul === "boolean") && (o = null);
    var nl = !1;
    if (o === null) nl = !0;
    else
      switch (ul) {
        case "bigint":
        case "string":
        case "number":
          nl = !0;
          break;
        case "object":
          switch (o.$$typeof) {
            case y:
            case E:
              nl = !0;
              break;
            case j:
              return nl = o._init, Y(
                nl(o._payload),
                z,
                C,
                R,
                tl
              );
          }
      }
    if (nl)
      return tl = tl(o), nl = R === "" ? "." + Ol(o, 0) : R, Zl(tl) ? (C = "", nl != null && (C = nl.replace(xt, "$&/") + "/"), Y(tl, z, C, "", function(au) {
        return au;
      })) : tl != null && (Yl(tl) && (tl = lt(
        tl,
        C + (tl.key == null || o && o.key === tl.key ? "" : ("" + tl.key).replace(
          xt,
          "$&/"
        ) + "/") + nl
      )), z.push(tl)), 1;
    nl = 0;
    var U = R === "" ? "." : R + ":";
    if (Zl(o))
      for (var X = 0; X < o.length; X++)
        R = o[X], ul = U + Ol(R, X), nl += Y(
          R,
          z,
          C,
          ul,
          tl
        );
    else if (X = ut(o), typeof X == "function")
      for (o = X.call(o), X = 0; !(R = o.next()).done; )
        R = R.value, ul = U + Ol(R, X++), nl += Y(
          R,
          z,
          C,
          ul,
          tl
        );
    else if (ul === "object") {
      if (typeof o.then == "function")
        return Y(
          A(o),
          z,
          C,
          R,
          tl
        );
      throw z = String(o), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return nl;
  }
  function Q(o, z, C) {
    if (o == null) return o;
    var R = [], tl = 0;
    return Y(o, R, "", "", function(ul) {
      return z.call(C, ul, tl++);
    }), R;
  }
  function al(o) {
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
  function B(o) {
    var z = ll.T, C = {};
    C.types = z !== null ? z.types : null, ll.T = C;
    try {
      var R = o(), tl = ll.S;
      tl !== null && tl(C, R), typeof R == "object" && R !== null && typeof R.then == "function" && R.then(J, K);
    } catch (ul) {
      K(ul);
    } finally {
      z !== null && C.types !== null && (z.types = C.types), ll.T = z;
    }
  }
  function Hl(o) {
    var z = ll.T;
    if (z !== null) {
      var C = z.types;
      C === null ? z.types = [o] : C.indexOf(o) === -1 && C.push(o);
    } else B(Hl.bind(null, o));
  }
  var Vl = {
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
      if (!Yl(o))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return o;
    }
  };
  return Z.Activity = _, Z.Children = Vl, Z.Component = Pl, Z.Fragment = p, Z.Profiler = G, Z.PureComponent = Xl, Z.StrictMode = r, Z.Suspense = bl, Z.ViewTransition = q, Z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ll, Z.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(o) {
      return ll.H.useMemoCache(o);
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
    var R = cl({}, o.props), tl = o.key;
    if (z != null)
      for (ul in z.key !== void 0 && (tl = "" + z.key), z)
        !Dt.call(z, ul) || ul === "key" || ul === "__self" || ul === "__source" || ul === "ref" && z.ref === void 0 || (R[ul] = z[ul]);
    var ul = arguments.length - 2;
    if (ul === 1) R.children = C;
    else if (1 < ul) {
      for (var nl = Array(ul), U = 0; U < ul; U++)
        nl[U] = arguments[U + 2];
      R.children = nl;
    }
    return et(o.type, tl, R);
  }, Z.createContext = function(o) {
    return o = {
      $$typeof: Cl,
      _currentValue: o,
      _currentValue2: o,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, o.Provider = o, o.Consumer = {
      $$typeof: k,
      _context: o
    }, o;
  }, Z.createElement = function(o, z, C) {
    var R, tl = {}, ul = null;
    if (z != null)
      for (R in z.key !== void 0 && (ul = "" + z.key), z)
        Dt.call(z, R) && R !== "key" && R !== "__self" && R !== "__source" && (tl[R] = z[R]);
    var nl = arguments.length - 2;
    if (nl === 1) tl.children = C;
    else if (1 < nl) {
      for (var U = Array(nl), X = 0; X < nl; X++)
        U[X] = arguments[X + 2];
      tl.children = U;
    }
    if (o && o.defaultProps)
      for (R in nl = o.defaultProps, nl)
        tl[R] === void 0 && (tl[R] = nl[R]);
    return et(o, ul, tl);
  }, Z.createRef = function() {
    return { current: null };
  }, Z.forwardRef = function(o) {
    return { $$typeof: Rl, render: o };
  }, Z.isValidElement = Yl, Z.lazy = function(o) {
    return {
      $$typeof: j,
      _payload: { _status: -1, _result: o },
      _init: al
    };
  }, Z.memo = function(o, z) {
    return {
      $$typeof: ml,
      type: o,
      compare: z === void 0 ? null : z
    };
  }, Z.startTransition = B, Z.unstable_useCacheRefresh = function() {
    return ll.H.useCacheRefresh();
  }, Z.use = function(o) {
    return ll.H.use(o);
  }, Z.useActionState = function(o, z, C) {
    return ll.H.useActionState(o, z, C);
  }, Z.useCallback = function(o, z) {
    return ll.H.useCallback(o, z);
  }, Z.useContext = function(o) {
    return ll.H.useContext(o);
  }, Z.useDebugValue = function() {
  }, Z.useDeferredValue = function(o, z) {
    return ll.H.useDeferredValue(o, z);
  }, Z.useEffect = function(o, z) {
    return ll.H.useEffect(o, z);
  }, Z.useEffectEvent = function(o) {
    return ll.H.useEffectEvent(o);
  }, Z.useId = function() {
    return ll.H.useId();
  }, Z.useImperativeHandle = function(o, z, C) {
    return ll.H.useImperativeHandle(o, z, C);
  }, Z.useInsertionEffect = function(o, z) {
    return ll.H.useInsertionEffect(o, z);
  }, Z.useLayoutEffect = function(o, z) {
    return ll.H.useLayoutEffect(o, z);
  }, Z.useMemo = function(o, z) {
    return ll.H.useMemo(o, z);
  }, Z.useOptimistic = function(o, z) {
    return ll.H.useOptimistic(o, z);
  }, Z.useReducer = function(o, z, C) {
    return ll.H.useReducer(o, z, C);
  }, Z.useRef = function(o) {
    return ll.H.useRef(o);
  }, Z.useState = function(o) {
    return ll.H.useState(o);
  }, Z.useSyncExternalStore = function(o, z, C) {
    return ll.H.useSyncExternalStore(
      o,
      z,
      C
    );
  }, Z.useTransition = function() {
    return ll.H.useTransition();
  }, Z.version = "19.3.1", Z;
}
var od;
function Cs() {
  return od || (od = 1, Ns.exports = Ch()), Ns.exports;
}
var Os = { exports: {} }, Il = {};
var rd;
function Rh() {
  if (rd) return Il;
  rd = 1;
  var y = Cs();
  function E(j) {
    var _ = "https://react.dev/errors/" + j;
    if (1 < arguments.length) {
      _ += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var q = 2; q < arguments.length; q++)
        _ += "&args[]=" + encodeURIComponent(arguments[q]);
    }
    return "Minified React error #" + j + "; visit " + _ + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function p() {
  }
  var r = {
    d: {
      f: p,
      r: function() {
        throw Error(E(522));
      },
      D: p,
      C: p,
      L: p,
      m: p,
      X: p,
      S: p,
      M: p
    },
    p: 0,
    findDOMNode: null
  }, G = /* @__PURE__ */ Symbol.for("react.portal"), k = /* @__PURE__ */ Symbol.for("react.recoverable"), Cl = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function Rl(j, _, q) {
    var Tl = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: G,
      key: Tl == null ? null : Tl === Cl ? Cl : "" + Tl,
      children: j,
      containerInfo: _,
      implementation: q
    };
  }
  var bl = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function ml(j, _) {
    if (j === "font") return "";
    if (typeof _ == "string")
      return _ === "use-credentials" ? _ : "";
  }
  return Il.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Il.browser = function(j) {
    return { $$typeof: k, _reason: j };
  }, Il.createPortal = function(j, _) {
    var q = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!_ || _.nodeType !== 1 && _.nodeType !== 9 && _.nodeType !== 11)
      throw Error(E(299));
    return Rl(j, _, null, q);
  }, Il.flushSync = function(j) {
    var _ = bl.T, q = r.p;
    try {
      if (bl.T = null, r.p = 2, j) return j();
    } finally {
      bl.T = _, r.p = q, r.d.f();
    }
  }, Il.preconnect = function(j, _) {
    typeof j == "string" && (_ ? (_ = _.crossOrigin, _ = typeof _ == "string" ? _ === "use-credentials" ? _ : "" : void 0) : _ = null, r.d.C(j, _));
  }, Il.prefetchDNS = function(j) {
    typeof j == "string" && r.d.D(j);
  }, Il.preinit = function(j, _) {
    if (typeof j == "string" && _ && typeof _.as == "string") {
      var q = _.as, Tl = ml(q, _.crossOrigin), ut = typeof _.integrity == "string" ? _.integrity : void 0, El = typeof _.fetchPriority == "string" ? _.fetchPriority : void 0;
      q === "style" ? r.d.S(
        j,
        typeof _.precedence == "string" ? _.precedence : void 0,
        {
          crossOrigin: Tl,
          integrity: ut,
          fetchPriority: El
        }
      ) : q === "script" && r.d.X(j, {
        crossOrigin: Tl,
        integrity: ut,
        fetchPriority: El,
        nonce: typeof _.nonce == "string" ? _.nonce : void 0
      });
    }
  }, Il.preinitModule = function(j, _) {
    if (typeof j == "string")
      if (typeof _ == "object" && _ !== null) {
        if (_.as == null || _.as === "script") {
          var q = ml(
            _.as,
            _.crossOrigin
          );
          r.d.M(j, {
            crossOrigin: q,
            integrity: typeof _.integrity == "string" ? _.integrity : void 0,
            nonce: typeof _.nonce == "string" ? _.nonce : void 0,
            fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0
          });
        }
      } else _ == null && r.d.M(j);
  }, Il.preload = function(j, _) {
    if (typeof j == "string" && typeof _ == "object" && _ !== null && typeof _.as == "string") {
      var q = _.as, Tl = ml(q, _.crossOrigin);
      r.d.L(j, q, {
        crossOrigin: Tl,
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
  }, Il.preloadModule = function(j, _) {
    if (typeof j == "string")
      if (_) {
        var q = ml(_.as, _.crossOrigin);
        r.d.m(j, {
          as: typeof _.as == "string" && _.as !== "script" ? _.as : void 0,
          crossOrigin: q,
          integrity: typeof _.integrity == "string" ? _.integrity : void 0,
          nonce: typeof _.nonce == "string" ? _.nonce : void 0,
          fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0
        });
      } else r.d.m(j);
  }, Il.requestFormReset = function(j) {
    r.d.r(j);
  }, Il.unstable_batchedUpdates = function(j, _) {
    return j(_);
  }, Il.useFormState = function(j, _, q) {
    return bl.H.useFormState(j, _, q);
  }, Il.useFormStatus = function() {
    return bl.H.useHostTransitionStatus();
  }, Il.version = "19.3.1", Il;
}
var md;
function Hh() {
  if (md) return Os.exports;
  md = 1;
  function y() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y);
      } catch (E) {
        console.error(E);
      }
  }
  return y(), Os.exports = Rh(), Os.exports;
}
var dd;
function jh() {
  if (dd) return an;
  dd = 1;
  var y = Uh(), E = Cs(), p = Hh();
  function r(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var u = 2; u < arguments.length; u++)
        t += "&args[]=" + encodeURIComponent(arguments[u]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function G(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function k(l) {
    for (var t = l, u = t; u && !u.alternate; )
      t = u, (t.flags & 4098) !== 0 && (l = t.return), u = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function Cl(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Rl(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function bl(l) {
    if (k(l) !== l)
      throw Error(r(188));
  }
  function ml(l) {
    var t = l.alternate;
    if (!t) {
      if (t = k(l), t === null) throw Error(r(188));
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
          if (n === u) return bl(a), l;
          if (n === e) return bl(a), t;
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
  function q(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function Tl(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function ut(l) {
    var t = [null, null], u = q(l);
    return u === null || El(
      t,
      l,
      u.child,
      { foundSelf: !1 }
    ), t;
  }
  function El(l, t, u, e) {
    for (; u !== null; ) {
      if (u === t) e.foundSelf = !0;
      else if (u.tag === 5 || u.tag === 27 || u.tag === 6) {
        if (e.foundSelf) return l[1] = u, !0;
        l[0] = u;
      } else if ((u.tag !== 22 || u.memoizedState === null) && El(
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
  function cl(l) {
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
  var kl = null, Pl = null;
  function pt(l, t, u) {
    return l === u ? !0 : l === t ? (kl = l, !0) : !1;
  }
  function Xl(l, t, u) {
    return l === u ? (Pl = l, !1) : l === t ? (Pl !== null && (kl = l), !0) : !1;
  }
  function yt(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function Zl(l, t, u) {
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
  var J = Object.assign, ll = /* @__PURE__ */ Symbol.for("react.element"), Dt = /* @__PURE__ */ Symbol.for("react.transitional.element"), et = /* @__PURE__ */ Symbol.for("react.portal"), lt = /* @__PURE__ */ Symbol.for("react.fragment"), Yl = /* @__PURE__ */ Symbol.for("react.strict_mode"), ct = /* @__PURE__ */ Symbol.for("react.profiler"), xt = /* @__PURE__ */ Symbol.for("react.consumer"), Ol = /* @__PURE__ */ Symbol.for("react.context"), A = /* @__PURE__ */ Symbol.for("react.forward_ref"), Y = /* @__PURE__ */ Symbol.for("react.suspense"), Q = /* @__PURE__ */ Symbol.for("react.suspense_list"), al = /* @__PURE__ */ Symbol.for("react.memo"), K = /* @__PURE__ */ Symbol.for("react.lazy"), B = /* @__PURE__ */ Symbol.for("react.activity"), Hl = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Vl = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), o = /* @__PURE__ */ Symbol.for("react.view_transition"), z = /* @__PURE__ */ Symbol.for("react.recoverable"), C = Symbol.iterator;
  function R(l) {
    return l === null || typeof l != "object" ? null : (l = C && l[C] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var tl = /* @__PURE__ */ Symbol.for("react.client.reference");
  function ul(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === tl ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case lt:
        return "Fragment";
      case ct:
        return "Profiler";
      case Yl:
        return "StrictMode";
      case Y:
        return "Suspense";
      case Q:
        return "SuspenseList";
      case B:
        return "Activity";
      case o:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case et:
          return "Portal";
        case Ol:
          return l.displayName || "Context";
        case xt:
          return (l._context.displayName || "Context") + ".Consumer";
        case A:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case al:
          return t = l.displayName || null, t !== null ? t : ul(l.type) || "Memo";
        case K:
          t = l._payload, l = l._init;
          try {
            return ul(l(t));
          } catch {
          }
      }
    return null;
  }
  var nl = Array.isArray, U = E.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = p.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, au = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, xi = [], Se = -1;
  function Kt(l) {
    return { current: l };
  }
  function Ll(l) {
    0 > Se || (l.current = xi[Se], xi[Se] = null, Se--);
  }
  function yl(l, t) {
    Se++, xi[Se] = l.current, l.current = t;
  }
  var Jt = Kt(null), sa = Kt(null), bu = Kt(null), fn = Kt(null);
  function cn(l, t) {
    switch (yl(bu, t), yl(sa, l), yl(Jt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? v0(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = v0(t), l = y0(t, l);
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
    Ll(Jt), yl(Jt, l);
  }
  function _e() {
    Ll(Jt), Ll(sa), Ll(bu);
  }
  function Gi(l) {
    var t = l.memoizedState;
    t !== null && (ia._currentValue = t.memoizedState, yl(fn, l)), t = Jt.current;
    var u = y0(t, l.type);
    t !== u && (yl(sa, l), yl(Jt, u));
  }
  function sn(l) {
    sa.current === l && (Ll(Jt), Ll(sa)), fn.current === l && (Ll(fn), ia._currentValue = au);
  }
  var Qi, js;
  function Tu(l) {
    if (Qi === void 0)
      try {
        throw Error();
      } catch (u) {
        var t = u.stack.trim().match(/\n( *(at )?)/);
        Qi = t && t[1] || "", js = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Qi + l + js;
  }
  var Xi = !1;
  function Zi(l, t) {
    if (!l || Xi) return "";
    Xi = !0;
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
                } catch (N) {
                  var m = N;
                }
                Reflect.construct(l, [], T);
              } else {
                try {
                  T.call();
                } catch (N) {
                  m = N;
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
              } catch (N) {
                m = N;
              }
              (T = l()) && typeof T.catch == "function" && T.catch(function() {
              });
            }
          } catch (N) {
            if (N && m && typeof N.stack == "string")
              return [N.stack, m.stack];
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
`), v = f.split(`
`);
        for (a = e = 0; e < c.length && !c[e].includes("DetermineComponentFrameRoot"); )
          e++;
        for (; a < v.length && !v[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (e === c.length || a === v.length)
          for (e = c.length - 1, a = v.length - 1; 1 <= e && 0 <= a && c[e] !== v[a]; )
            a--;
        for (; 1 <= e && 0 <= a; e--, a--)
          if (c[e] !== v[a]) {
            if (e !== 1 || a !== 1)
              do
                if (e--, a--, 0 > a || c[e] !== v[a]) {
                  var S = `
` + c[e].replace(" at new ", " at ");
                  return l.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", l.displayName)), S;
                }
              while (1 <= e && 0 <= a);
            break;
          }
      }
    } finally {
      Xi = !1, Error.prepareStackTrace = u;
    }
    return (u = l ? l.displayName || l.name : "") ? Tu(u) : "";
  }
  function Cd(l, t) {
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
        return Zi(l.type, !1);
      case 11:
        return Zi(l.type.render, !1);
      case 1:
        return Zi(l.type, !0);
      case 31:
        return Tu("Activity");
      case 30:
        return Tu("ViewTransition");
      default:
        return "";
    }
  }
  function qs(l) {
    try {
      var t = "", u = null;
      do
        t += Cd(l, u), u = l, l = l.return;
      while (l);
      return t;
    } catch (e) {
      return `
Error generating stack: ` + e.message + `
` + e.stack;
    }
  }
  var Vi = Object.prototype.hasOwnProperty, Li = y.unstable_scheduleCallback, Ki = y.unstable_cancelCallback, Rd = y.unstable_shouldYield, Hd = y.unstable_requestPaint, ht = y.unstable_now, jd = y.unstable_getCurrentPriorityLevel, Ys = y.unstable_ImmediatePriority, Bs = y.unstable_UserBlockingPriority, on = y.unstable_NormalPriority, qd = y.unstable_LowPriority, xs = y.unstable_IdlePriority, Yd = y.log, Bd = y.unstable_setDisableYieldValue, oa = null, gt = null;
  function Eu(l) {
    if (typeof Yd == "function" && Bd(l), gt && typeof gt.setStrictMode == "function")
      try {
        gt.setStrictMode(oa, l);
      } catch {
      }
  }
  var St = Math.clz32 ? Math.clz32 : Qd, xd = Math.log, Gd = Math.LN2;
  function Qd(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (xd(l) / Gd | 0) | 0;
  }
  var rn = 256, mn = 262144, dn = 4194304;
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
  function vn(l, t, u) {
    var e = l.pendingLanes;
    if (e === 0) return 0;
    var a = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var f = e & 134217727;
    return f !== 0 ? (e = f & ~n, e !== 0 ? a = Wu(e) : (i &= f, i !== 0 ? a = Wu(i) : u || (u = f & ~l, u !== 0 && (a = Wu(u))))) : (f = e & ~n, f !== 0 ? a = Wu(f) : i !== 0 ? a = Wu(i) : u || (u = e & ~l, u !== 0 && (a = Wu(u)))), a === 0 ? 0 : t !== 0 && t !== a && (t & n) === 0 && (n = a & -a, u = t & -t, n >= u || n === 32 && (u & 4194048) !== 0) ? t : a;
  }
  function ra(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Gs(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var u = l.entangledLanes;
    if (u !== 0)
      for (l = l.entanglements, u &= t; 0 < u; ) {
        var e = 31 - St(u), a = 1 << e;
        t |= l[e], u &= ~a;
      }
    return t;
  }
  function Xd(l, t) {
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
  function Qs() {
    var l = dn;
    return dn <<= 1, (dn & 62914560) === 0 && (dn = 4194304), l;
  }
  function Ji(l) {
    for (var t = [], u = 0; 31 > u; u++) t.push(l);
    return t;
  }
  function ma(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Zd(l, t, u, e, a, n) {
    var i = l.pendingLanes;
    l.pendingLanes = u, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= u, l.entangledLanes &= u, l.errorRecoveryDisabledLanes &= u, l.shellSuspendCounter = 0;
    var f = l.entanglements, c = l.expirationTimes, v = l.hiddenUpdates;
    for (u = i & ~u; 0 < u; ) {
      var S = 31 - St(u), T = 1 << S;
      f[S] = 0, c[S] = -1;
      var m = v[S];
      if (m !== null)
        for (v[S] = null, S = 0; S < m.length; S++) {
          var g = m[S];
          g !== null && (g.lane &= -536870913);
        }
      u &= ~T;
    }
    e !== 0 && Xs(l, e, 0), n !== 0 && a === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Xs(l, t, u) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var e = 31 - St(t);
    l.entangledLanes |= t, l.entanglements[e] = l.entanglements[e] | 1073741824 | u & 261930;
  }
  function Zs(l, t) {
    var u = l.entangledLanes |= t;
    for (l = l.entanglements; u; ) {
      var e = 31 - St(u), a = 1 << e;
      a & t | l[e] & t && (l[e] |= t), u &= ~a;
    }
  }
  function Vs(l, t) {
    var u = t & -t;
    return u = (u & 42) !== 0 ? 1 : wi(u), (u & (l.suspendedLanes | t)) !== 0 ? 0 : u;
  }
  function wi(l) {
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
  function $i(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ls() {
    var l = X.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : k0(l.type));
  }
  function Ks(l, t) {
    var u = X.p;
    try {
      return X.p = l, t();
    } finally {
      X.p = u;
    }
  }
  var nu = Math.random().toString(36).slice(2), Kl = "__reactFiber$" + nu, st = "__reactProps$" + nu, be = "__reactContainer$" + nu, Js = "__reactEvents$" + nu, Vd = "__reactListeners$" + nu, Ld = "__reactHandles$" + nu, ws = "__reactResources$" + nu, da = "__reactMarker$" + nu, yn = "__reactLoad$" + nu;
  function hn(l) {
    delete l[Kl], delete l[st], delete l[Vd], delete l[Ld];
  }
  function Fu(l) {
    var t;
    if (t = l[Kl]) return t;
    for (var u = l.parentNode; u; ) {
      if (t = u[be] || u[Kl]) {
        if (u = t.alternate, t.child !== null || u !== null && u.child !== null)
          for (l = R0(l); l !== null; ) {
            if (u = l[Kl]) return u;
            l = R0(l);
          }
        return t;
      }
      l = u, u = l.parentNode;
    }
    return null;
  }
  function Te(l) {
    if (l = l[Kl] || l[be]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function va(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(r(33));
  }
  function Ee(l) {
    var t = l[ws];
    return t || (t = l[ws] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Bl(l) {
    l[da] = !0;
  }
  function $s(l) {
    l[yn] = void 0;
  }
  var Ws = /* @__PURE__ */ new Set(), Fs = {};
  function Iu(l, t) {
    ze(l, t), ze(l + "Capture", t);
  }
  function ze(l, t) {
    for (Fs[l] = t, l = 0; l < t.length; l++)
      Ws.add(t[l]);
  }
  var Kd = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Is = {}, ks = {};
  function Jd(l) {
    return Vi.call(ks, l) ? !0 : Vi.call(Is, l) ? !1 : Kd.test(l) ? ks[l] = !0 : (Is[l] = !0, !1);
  }
  var el = !1;
  function Ps() {
    var l = el;
    return el = !1, l;
  }
  function gn(l, t, u) {
    if (Jd(t))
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
  function Sn(l, t, u) {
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
  function lo(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function wd(l, t, u) {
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
  function Wi(l) {
    if (!l._valueTracker) {
      var t = lo(l) ? "checked" : "value";
      l._valueTracker = wd(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function to(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var u = t.getValue(), e = "";
    return l && (e = lo(l) ? l.checked ? "true" : "false" : l.value), l = e, l !== u ? (t.setValue(l), !0) : !1;
  }
  var $d = /[\n"\\]/g;
  function Mt(l) {
    return l.replace(
      $d,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Fi(l, t, u, e, a, n, i, f) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + _t(t)) : l.value !== "" + _t(t) && (l.value = "" + _t(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? Ii(l, _t(l.value)) : Ii(l, _t(t)) : u != null ? Ii(l, _t(u)) : e != null && l.removeAttribute("value"), a == null && n != null && (l.defaultChecked = !!n), a != null && (l.checked = a && typeof a != "function" && typeof a != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.name = "" + _t(f) : l.removeAttribute("name");
  }
  function uo(l, t, u, e, a, n, i, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || u != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Wi(l);
        return;
      }
      u = u != null ? "" + _t(u) : "", t = t != null ? "" + _t(t) : u, f || t === l.value || (l.value = t), l.defaultValue = t;
    }
    e = e ?? a, e = typeof e != "function" && typeof e != "symbol" && !!e, l.checked = f ? l.checked : !!e, l.defaultChecked = !!e, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), Wi(l);
  }
  function Ii(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Ne(l, t, u, e) {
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
  function eo(l, t, u) {
    if (t != null && (t = "" + _t(t), t !== l.value && (l.value = t), u == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = u != null ? "" + _t(u) : "";
  }
  function ao(l, t, u, e) {
    if (t == null) {
      if (e != null) {
        if (u != null) throw Error(r(92));
        if (nl(e)) {
          if (1 < e.length) throw Error(r(93));
          e = e[0];
        }
        u = e;
      }
      u == null && (u = ""), t = u;
    }
    u = _t(t), l.defaultValue = u, e = l.textContent, e === u && e !== "" && e !== null && (l.value = e), Wi(l);
  }
  function Oe(l, t) {
    if (t) {
      var u = l.firstChild;
      if (u && u === l.lastChild && u.nodeType === 3) {
        u.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Wd = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function no(l, t, u) {
    var e = t.indexOf("--") === 0;
    u == null || typeof u == "boolean" || u === "" ? e ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : e ? l.setProperty(t, u) : typeof u != "number" || u === 0 || Wd.has(t) ? t === "float" ? l.cssFloat = u : l[t] = ("" + u).trim() : l[t] = u + "px";
  }
  function io(l, t, u) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (l = l.style, u != null) {
      for (var e in u)
        !u.hasOwnProperty(e) || t != null && t.hasOwnProperty(e) || (e.indexOf("--") === 0 ? l.setProperty(e, "") : e === "float" ? l.cssFloat = "" : l[e] = "", el = !0);
      for (var a in t)
        e = t[a], t.hasOwnProperty(a) && u[a] !== e && (no(l, a, e), el = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && no(l, n, t[n]);
  }
  function ki(l) {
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
  var Fd = /* @__PURE__ */ new Map([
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
  ]), Id = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function _n(l) {
    return Id.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function wt() {
  }
  var Pi = null;
  function lf(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Ae = null, pe = null;
  function fo(l) {
    var t = Te(l);
    if (t && (l = t.stateNode)) {
      var u = l[st] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (Fi(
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
                Fi(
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
              e = u[t], e.form === l.form && to(e);
          }
          break l;
        case "textarea":
          eo(l, u.value, u.defaultValue);
          break l;
        case "select":
          t = u.value, t != null && Ne(l, !!u.multiple, t, !1);
      }
    }
  }
  var tf = !1;
  function co(l, t, u) {
    if (tf) return l(t, u);
    tf = !0;
    try {
      var e = l(t);
      return e;
    } finally {
      if (tf = !1, (Ae !== null || pe !== null) && (_i(), Ae && (t = Ae, l = pe, pe = Ae = null, fo(t), l)))
        for (t = 0; t < l.length; t++) fo(l[t]);
    }
  }
  function ya(l, t) {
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
  var fu = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), uf = !1;
  if (fu)
    try {
      var ha = {};
      Object.defineProperty(ha, "passive", {
        get: function() {
          uf = !0;
        }
      }), window.addEventListener("test", ha, ha), window.removeEventListener("test", ha, ha);
    } catch {
      uf = !1;
    }
  var zu = null, ef = null, bn = null;
  function so() {
    if (bn) return bn;
    var l, t = ef, u = t.length, e, a = "value" in zu ? zu.value : zu.textContent, n = a.length;
    for (l = 0; l < u && t[l] === a[l]; l++) ;
    var i = u - l;
    for (e = 1; e <= i && t[u - e] === a[n - e]; e++) ;
    return bn = a.slice(l, 1 < e ? 1 - e : void 0);
  }
  function Tn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function En() {
    return !0;
  }
  function oo() {
    return !1;
  }
  function at(l) {
    function t(u, e, a, n, i) {
      this._reactName = u, this._targetInst = a, this.type = e, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var f in l)
        l.hasOwnProperty(f) && (u = l[f], this[f] = u ? u(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? En : oo, this.isPropagationStopped = oo, this;
    }
    return J(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var u = this.nativeEvent;
        u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1), this.isDefaultPrevented = En);
      },
      stopPropagation: function() {
        var u = this.nativeEvent;
        u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0), this.isPropagationStopped = En);
      },
      persist: function() {
      },
      isPersistent: En
    }), t;
  }
  var Nu = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, zn = at(Nu), ga = J({}, Nu, { view: 0, detail: 0 }), kd = at(ga), af, nf, Sa, Nn = J({}, ga, {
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
    getModifierState: cf,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Sa && (Sa && l.type === "mousemove" ? (af = l.screenX - Sa.screenX, nf = l.screenY - Sa.screenY) : nf = af = 0, Sa = l), af);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : nf;
    }
  }), ro = at(Nn), Pd = J({}, Nn, { dataTransfer: 0 }), lv = at(Pd), tv = J({}, ga, { relatedTarget: 0 }), ff = at(tv), uv = J({}, Nu, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ev = at(uv), av = J({}, Nu, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), nv = at(av), iv = J({}, Nu, { data: 0 }), mo = at(iv), fv = {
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
  }, cv = {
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
  }, sv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function ov(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = sv[l]) ? !!t[l] : !1;
  }
  function cf() {
    return ov;
  }
  var rv = J({}, ga, {
    key: function(l) {
      if (l.key) {
        var t = fv[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Tn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? cv[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: cf,
    charCode: function(l) {
      return l.type === "keypress" ? Tn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Tn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), mv = at(rv), dv = J({}, Nn, {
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
  }), vo = at(dv), vv = J({}, Nu, { submitter: 0 }), yv = at(vv), hv = J({}, ga, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: cf
  }), gv = at(hv), Sv = J({}, Nu, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), _v = at(Sv), bv = J({}, Nn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Tv = at(bv), Ev = J({}, Nu, {
    newState: 0,
    oldState: 0,
    source: 0
  }), zv = at(Ev), Nv = [9, 13, 27, 32], sf = fu && "CompositionEvent" in window, _a = null;
  fu && "documentMode" in document && (_a = document.documentMode);
  var Ov = fu && "TextEvent" in window && !_a, yo = fu && (!sf || _a && 8 < _a && 11 >= _a), ho = " ", go = !1;
  function So(l, t) {
    switch (l) {
      case "keyup":
        return Nv.indexOf(t.keyCode) !== -1;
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
  function _o(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var De = !1;
  function Av(l, t) {
    switch (l) {
      case "compositionend":
        return _o(t);
      case "keypress":
        return t.which !== 32 ? null : (go = !0, ho);
      case "textInput":
        return l = t.data, l === ho && go ? null : l;
      default:
        return null;
    }
  }
  function pv(l, t) {
    if (De)
      return l === "compositionend" || !sf && So(l, t) ? (l = so(), bn = ef = zu = null, De = !1, l) : null;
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
        return yo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Dv = {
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
  function bo(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!Dv[l.type] : t === "textarea";
  }
  function To(l, t, u, e) {
    Ae ? pe ? pe.push(e) : pe = [e] : Ae = e, t = Oi(t, "onChange"), 0 < t.length && (u = new zn(
      "onChange",
      "change",
      null,
      u,
      e
    ), l.push({ event: u, listeners: t }));
  }
  var ba = null, Ta = null;
  function Mv(l) {
    c0(l, 0);
  }
  function On(l) {
    var t = va(l);
    if (to(t)) return l;
  }
  function Eo(l, t) {
    if (l === "change") return t;
  }
  var zo = !1;
  if (fu) {
    var of;
    if (fu) {
      var rf = "oninput" in document;
      if (!rf) {
        var No = document.createElement("div");
        No.setAttribute("oninput", "return;"), rf = typeof No.oninput == "function";
      }
      of = rf;
    } else of = !1;
    zo = of && (!document.documentMode || 9 < document.documentMode);
  }
  function Oo() {
    ba && (ba.detachEvent("onpropertychange", Ao), Ta = ba = null);
  }
  function Ao(l) {
    if (l.propertyName === "value" && On(Ta)) {
      var t = [];
      To(
        t,
        Ta,
        l,
        lf(l)
      ), co(Mv, t);
    }
  }
  function Uv(l, t, u) {
    l === "focusin" ? (Oo(), ba = t, Ta = u, ba.attachEvent("onpropertychange", Ao)) : l === "focusout" && Oo();
  }
  function Cv(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return On(Ta);
  }
  function Rv(l, t) {
    if (l === "click") return On(t);
  }
  function Hv(l, t) {
    if (l === "input" || l === "change")
      return On(t);
  }
  function jv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var bt = typeof Object.is == "function" ? Object.is : jv;
  function Ea(l, t) {
    if (bt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var u = Object.keys(l), e = Object.keys(t);
    if (u.length !== e.length) return !1;
    for (e = 0; e < u.length; e++) {
      var a = u[e];
      if (!Vi.call(t, a) || !bt(l[a], t[a]))
        return !1;
    }
    return !0;
  }
  function mf(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function po(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Do(l, t) {
    var u = po(l);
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
      u = po(u);
    }
  }
  function Mo(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Mo(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Uo(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = mf(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var u = typeof t.contentWindow.location.href == "string";
      } catch {
        u = !1;
      }
      if (u) l = t.contentWindow;
      else break;
      t = mf(l.document);
    }
    return t;
  }
  function df(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var qv = fu && "documentMode" in document && 11 >= document.documentMode, Me = null, vf = null, za = null, yf = !1;
  function Co(l, t, u) {
    var e = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
    yf || Me == null || Me !== mf(e) || (e = Me, "selectionStart" in e && df(e) ? e = { start: e.selectionStart, end: e.selectionEnd } : (e = (e.ownerDocument && e.ownerDocument.defaultView || window).getSelection(), e = {
      anchorNode: e.anchorNode,
      anchorOffset: e.anchorOffset,
      focusNode: e.focusNode,
      focusOffset: e.focusOffset
    }), za && Ea(za, e) || (za = e, e = Oi(vf, "onSelect"), 0 < e.length && (t = new zn(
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
  }, hf = {}, Ro = {};
  fu && (Ro = document.createElement("div").style, "AnimationEvent" in window || (delete Ue.animationend.animation, delete Ue.animationiteration.animation, delete Ue.animationstart.animation), "TransitionEvent" in window || delete Ue.transitionend.transition);
  function Pu(l) {
    if (hf[l]) return hf[l];
    if (!Ue[l]) return l;
    var t = Ue[l], u;
    for (u in t)
      if (t.hasOwnProperty(u) && u in Ro)
        return hf[l] = t[u];
    return l;
  }
  var Ho = Pu("animationend"), jo = Pu("animationiteration"), qo = Pu("animationstart"), Yv = Pu("transitionrun"), Bv = Pu("transitionstart"), xv = Pu("transitioncancel"), Yo = Pu("transitionend"), Bo = /* @__PURE__ */ new Map(), gf = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  gf.push("scrollEnd");
  function Gt(l, t) {
    Bo.set(l, t), Iu(t, [l]);
  }
  var Gv = 0;
  function cu(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Vt.identifierPrefix;
    var u = Gv++;
    return l = "_" + l + "t_" + u.toString(32) + "_", t.autoName = l;
  }
  function xo(l) {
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
    return l = xo(l), t = xo(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var An = typeof reportError == "function" ? reportError : function(l) {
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
  }, Ut = [], Ce = 0, Sf = 0;
  function pn() {
    for (var l = Ce, t = Sf = Ce = 0; t < l; ) {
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
      n !== 0 && Go(u, a, n);
    }
  }
  function Dn(l, t, u, e) {
    Ut[Ce++] = l, Ut[Ce++] = t, Ut[Ce++] = u, Ut[Ce++] = e, Sf |= e, l.lanes |= e, l = l.alternate, l !== null && (l.lanes |= e);
  }
  function _f(l, t, u, e) {
    return Dn(l, t, u, e), Mn(l);
  }
  function le(l, t) {
    return Dn(l, null, null, t), Mn(l);
  }
  function Go(l, t, u) {
    l.lanes |= u;
    var e = l.alternate;
    e !== null && (e.lanes |= u);
    for (var a = !1, n = l.return; n !== null; )
      n.childLanes |= u, e = n.alternate, e !== null && (e.childLanes |= u), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (a = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, a && t !== null && (a = 31 - St(u), l = n.hiddenUpdates, e = l[a], e === null ? l[a] = [t] : e.push(t), t.lane = u | 536870912), n) : null;
  }
  function Mn(l) {
    if (50 < Ka)
      throw Ka = 0, Si = null, Error(r(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Re = {};
  function Qv(l, t, u, e) {
    this.tag = l, this.key = u, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = e, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ot(l, t, u, e) {
    return new Qv(l, t, u, e);
  }
  function bf(l) {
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
  function Qo(l, t) {
    l.flags &= 1206910978;
    var u = l.alternate;
    return u === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = u.childLanes, l.lanes = u.lanes, l.child = u.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = u.memoizedProps, l.memoizedState = u.memoizedState, l.updateQueue = u.updateQueue, l.type = u.type, t = u.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Un(l, t, u, e, a, n) {
    var i = 0;
    if (e = l, typeof e == "function") bf(e) && (i = 1);
    else if (typeof e == "string")
      i = vh(
        l,
        u,
        Jt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (e) {
        case B:
          return l = ot(31, u, t, a), l.elementType = B, l.lanes = n, l;
        case lt:
          return te(u.children, a, n, t);
        case Yl:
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
              case Ol:
                i = 10;
                break l;
              case xt:
                i = 9;
                break l;
              case A:
                i = 11;
                break l;
              case al:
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
  function Tf(l, t, u) {
    return l = ot(6, l, null, t), l.lanes = u, l;
  }
  function Xo(l) {
    var t = ot(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Ef(l, t, u) {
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
  var Zo = /* @__PURE__ */ new WeakMap();
  function Ct(l, t) {
    if (typeof l == "object" && l !== null) {
      var u = Zo.get(l);
      return u !== void 0 ? u : (t = {
        value: l,
        source: t,
        stack: qs(t)
      }, Zo.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: qs(t)
    };
  }
  var He = [], je = 0, Cn = null, Na = 0, Rt = [], Ht = 0, Ou = null, $t = 1, Wt = "";
  function ru(l, t) {
    He[je++] = Na, He[je++] = Cn, Cn = l, Na = t;
  }
  function Vo(l, t, u) {
    Rt[Ht++] = $t, Rt[Ht++] = Wt, Rt[Ht++] = Ou, Ou = l;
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
  function Rn(l) {
    l.return !== null && (ru(l, 1), Vo(l, 1, 0));
  }
  function zf(l) {
    for (; l === Cn; )
      Cn = He[--je], He[je] = null, Na = He[--je], He[je] = null;
    for (; l === Ou; )
      Ou = Rt[--Ht], Rt[Ht] = null, Wt = Rt[--Ht], Rt[Ht] = null, $t = Rt[--Ht], Rt[Ht] = null;
  }
  function Lo(l, t) {
    Rt[Ht++] = $t, Rt[Ht++] = Wt, Rt[Ht++] = Ou, $t = t.id, Wt = t.overflow, Ou = l;
  }
  var xl = null, hl = null, w = !1, Au = null, jt = !1, Nf = Error(r(519));
  function pu(l) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Oa(Ct(t, l)), Nf;
  }
  function Ko(l) {
    var t = l.stateNode, u = l.type, e = l.memoizedProps;
    switch (t[Kl] = l, t[st] = e, u) {
      case "dialog":
        W("cancel", t), W("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        W("load", t);
        break;
      case "video":
      case "audio":
        for (u = 0; u < wa.length; u++)
          W(wa[u], t);
        break;
      case "source":
        W("error", t);
        break;
      case "img":
      case "image":
      case "link":
        W("error", t), W("load", t);
        break;
      case "details":
        W("toggle", t);
        break;
      case "input":
        W("invalid", t), uo(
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
        W("invalid", t);
        break;
      case "textarea":
        W("invalid", t), ao(t, e.value, e.defaultValue, e.children);
    }
    u = e.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || t.textContent === "" + u || e.suppressHydrationWarning === !0 || m0(t.textContent, u) ? (e.popover != null && (W("beforetoggle", t), W("toggle", t)), e.onScroll != null && W("scroll", t), e.onScrollEnd != null && W("scrollend", t), e.onClick != null && (t.onclick = wt), t = !0) : t = !1, t || pu(l, !0);
  }
  function Hn(l) {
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
    if (!w) return Hn(l), w = !0, !1;
    var t = l.tag, u;
    if ((u = t !== 3 && t !== 27) && ((u = t === 5) && (u = l.type, u = !(u !== "form" && u !== "button") || ls(l.type, l.memoizedProps)), u = !u), u && hl && pu(l), Hn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      hl = C0(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      hl = C0(l);
    } else
      t === 27 ? (t = hl, Vu(l.type) ? (l = ss, ss = null, hl = l) : hl = t) : hl = xl ? Yt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ue() {
    hl = xl = null, w = !1;
  }
  function Of() {
    var l = Au;
    return l !== null && (dt === null ? dt = l : dt.push.apply(
      dt,
      l
    ), Au = null), l;
  }
  function Oa(l) {
    Au === null ? Au = [l] : Au.push(l);
  }
  var Af = Kt(null), ee = null, mu = null;
  function Du(l, t, u) {
    yl(Af, t._currentValue), t._currentValue = u;
  }
  function du(l) {
    l._currentValue = Af.current, Ll(Af);
  }
  function jn(l, t, u) {
    for (; l !== null; ) {
      var e = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, e !== null && (e.childLanes |= t)) : e !== null && (e.childLanes & t) !== t && (e.childLanes |= t), l === u) break;
      l = l.return;
    }
  }
  function pf(l, t, u, e) {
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
              n.lanes |= u, f = n.alternate, f !== null && (f.lanes |= u), jn(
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
        i.lanes |= u, n = i.alternate, n !== null && (n.lanes |= u), jn(i, u, l), i = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= u, i = a.alternate, i !== null && (i.lanes |= u), jn(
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
      } else if (a === fn.current) {
        if (i = a.alternate, i === null) throw Error(r(387));
        i.memoizedState.memoizedState !== a.memoizedState.memoizedState && (l !== null ? l.push(ia) : l = [ia]);
      }
      a = a.return;
    }
    return l !== null && pf(
      t,
      l,
      u,
      e
    ), t.flags |= 262144, l !== null;
  }
  function qn(l) {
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
  function Jl(l) {
    return Jo(ee, l);
  }
  function Yn(l, t) {
    return ee === null && ne(l), Jo(l, t);
  }
  function Jo(l, t) {
    var u = t._currentValue;
    if (t = { context: t, memoizedValue: u, next: null }, mu === null) {
      if (l === null) throw Error(r(308));
      mu = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else mu = mu.next = t;
    return u;
  }
  var Xv = typeof AbortController < "u" ? AbortController : function() {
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
  }, Zv = y.unstable_scheduleCallback, Vv = y.unstable_NormalPriority, pl = {
    $$typeof: Ol,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Df() {
    return {
      controller: new Xv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Aa(l) {
    l.refCount--, l.refCount === 0 && Zv(Vv, function() {
      l.controller.abort();
    });
  }
  function wo(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var u = l.transitionTypes;
      for (u === null && (u = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var e = t[l];
        u.indexOf(e) === -1 && u.push(e);
      }
    }
  }
  var pa = null;
  function Lv(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Da = null, Mf = 0, ie = 0, Ye = null;
  function Kv(l, t) {
    if (Da === null) {
      var u = Da = [];
      Mf = 0, ie = Kc(), Ye = {
        status: "pending",
        value: void 0,
        then: function(e) {
          u.push(e);
        }
      };
    }
    return Mf++, t.then($o, $o), t;
  }
  function $o() {
    if (--Mf === 0 && (pa = null, Da !== null)) {
      Ye !== null && (Ye.status = "fulfilled");
      var l = Da;
      Da = null, ie = 0, Ye = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Jv(l, t) {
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
  var Wo = U.S;
  U.S = function(l, t) {
    if (Xm = ht(), typeof t == "object" && t !== null && typeof t.then == "function" && Kv(l, t), pa !== null)
      for (var u = la; u !== null; )
        wo(u, pa), u = u.next;
    if (u = l.types, u !== null) {
      for (var e = la; e !== null; )
        wo(e, u), e = e.next;
      if (ie !== 0) {
        e = pa, e === null && (e = pa = []);
        for (var a = 0; a < u.length; a++) {
          var n = u[a];
          e.indexOf(n) === -1 && e.push(n);
        }
      }
    }
    Wo !== null && Wo(l, t);
  };
  var fe = Kt(null);
  function Uf() {
    var l = fe.current;
    return l !== null ? l : vl.pooledCache;
  }
  function Bn(l, t) {
    t === null ? yl(fe, fe.current) : yl(fe, t.pool);
  }
  function Fo() {
    var l = Uf();
    return l === null ? null : { parent: pl._currentValue, pool: l };
  }
  var Be = Error(r(460)), Cf = Error(r(474)), xn = Error(r(542)), Gn = { then: function() {
  } };
  function Io(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function ko(l, t, u) {
    switch (u = l[u], u === void 0 ? l.push(t) : u !== t && (t.then(wt, wt), t = u), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, lr(l), l === void 0 && !("reason" in t) ? Error(r(600)) : l;
      default:
        if (typeof t.status == "string") t.then(wt, wt);
        else {
          if (l = vl, l !== null && 100 < l.shellSuspendCounter)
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
            throw l = t.reason, lr(l), l;
        }
        throw se = t, Be;
    }
  }
  function ce(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (u) {
      throw u !== null && typeof u == "object" && typeof u.then == "function" ? (se = u, Be) : u;
    }
  }
  var se = null;
  function Po() {
    if (se === null) throw Error(r(459));
    var l = se;
    return se = null, l;
  }
  function lr(l) {
    if (l === Be || l === xn)
      throw Error(r(483));
  }
  var xe = null, Ma = 0;
  function Qn(l) {
    var t = Ma;
    return Ma += 1, xe === null && (xe = []), ko(xe, l, t);
  }
  function Mu(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Xn(l, t) {
    throw t.$$typeof === ll ? Error(r(525)) : (l = Object.prototype.toString.call(t), Error(
      r(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function tr(l) {
    function t(d, s) {
      if (l) {
        var h = d.deletions;
        h === null ? (d.deletions = [s], d.flags |= 16) : h.push(s);
      }
    }
    function u(d, s) {
      if (!l) return null;
      for (; s !== null; )
        t(d, s), s = s.sibling;
      return null;
    }
    function e(d) {
      for (var s = /* @__PURE__ */ new Map(); d !== null; )
        d.key === null ? s.set(d.index, d) : s.set(d.key, d), d = d.sibling;
      return s;
    }
    function a(d, s) {
      return d = ou(d, s), d.index = 0, d.sibling = null, d;
    }
    function n(d, s, h) {
      return d.index = h, l ? (h = d.alternate, h !== null ? (h = h.index, h < s ? (d.flags |= 2, s) : h) : (d.flags |= 134217730, s)) : (d.flags |= 1048576, s);
    }
    function i(d) {
      return l && d.alternate === null && (d.flags |= 134217730), d;
    }
    function f(d, s, h, b) {
      return s === null || s.tag !== 6 ? (s = Tf(h, d.mode, b), s.return = d, s) : (s = a(s, h), s.return = d, s);
    }
    function c(d, s, h, b) {
      var D = h.type;
      return D === lt ? (d = S(
        d,
        s,
        h.props.children,
        b,
        h.key
      ), Mu(d, h), d) : s !== null && (s.elementType === D || typeof D == "object" && D !== null && D.$$typeof === K && ce(D) === s.type) ? (s = a(s, h.props), Mu(s, h), s.return = d, s) : (s = Un(
        h.type,
        h.key,
        h.props,
        null,
        d.mode,
        b
      ), Mu(s, h), s.return = d, s);
    }
    function v(d, s, h, b) {
      return s === null || s.tag !== 4 || s.stateNode.containerInfo !== h.containerInfo || s.stateNode.implementation !== h.implementation ? (s = Ef(h, d.mode, b), s.return = d, s) : (s = a(s, h.children || []), s.return = d, s);
    }
    function S(d, s, h, b, D) {
      return s === null || s.tag !== 7 ? (s = te(
        h,
        d.mode,
        b,
        D
      ), s.return = d, s) : (s = a(s, h), s.return = d, s);
    }
    function T(d, s, h) {
      if (typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint")
        return s = Tf(
          "" + s,
          d.mode,
          h
        ), s.return = d, s;
      if (typeof s == "object" && s !== null) {
        switch (s.$$typeof) {
          case Dt:
            return h = Un(
              s.type,
              s.key,
              s.props,
              null,
              d.mode,
              h
            ), Mu(h, s), h.return = d, h;
          case et:
            return s = Ef(
              s,
              d.mode,
              h
            ), s.return = d, s;
          case K:
            return s = ce(s), T(d, s, h);
        }
        if (nl(s) || R(s))
          return s = te(
            s,
            d.mode,
            h,
            null
          ), s.return = d, s;
        if (typeof s.then == "function")
          return T(d, Qn(s), h);
        if (s.$$typeof === Ol)
          return T(
            d,
            Yn(d, s),
            h
          );
        Xn(d, s);
      }
      return null;
    }
    function m(d, s, h, b) {
      var D = s !== null ? s.key : null;
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return D !== null ? null : f(d, s, "" + h, b);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Dt:
            return h.key === D ? c(d, s, h, b) : null;
          case et:
            return h.key === D ? v(d, s, h, b) : null;
          case K:
            return h = ce(h), m(d, s, h, b);
        }
        if (nl(h) || R(h))
          return D !== null ? null : S(d, s, h, b, null);
        if (typeof h.then == "function")
          return m(
            d,
            s,
            Qn(h),
            b
          );
        if (h.$$typeof === Ol)
          return m(
            d,
            s,
            Yn(d, h),
            b
          );
        Xn(d, h);
      }
      return null;
    }
    function g(d, s, h, b, D) {
      if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
        return d = d.get(h) || null, f(s, d, "" + b, D);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Dt:
            return d = d.get(
              b.key === null ? h : b.key
            ) || null, c(s, d, b, D);
          case et:
            return d = d.get(
              b.key === null ? h : b.key
            ) || null, v(s, d, b, D);
          case K:
            return b = ce(b), g(
              d,
              s,
              h,
              b,
              D
            );
        }
        if (nl(b) || R(b))
          return d = d.get(h) || null, S(s, d, b, D, null);
        if (typeof b.then == "function")
          return g(
            d,
            s,
            h,
            Qn(b),
            D
          );
        if (b.$$typeof === Ol)
          return g(
            d,
            s,
            h,
            Yn(s, b),
            D
          );
        Xn(s, b);
      }
      return null;
    }
    function N(d, s, h, b) {
      for (var D = null, I = null, H = s, x = s = 0, Ul = null; H !== null && x < h.length; x++) {
        H.index > x ? (Ul = H, H = null) : Ul = H.sibling;
        var P = m(
          d,
          H,
          h[x],
          b
        );
        if (P === null) {
          H === null && (H = Ul);
          break;
        }
        l && H && P.alternate === null && t(d, H), s = n(P, s, x), I === null ? D = P : I.sibling = P, I = P, H = Ul;
      }
      if (x === h.length)
        return u(d, H), w && ru(d, x), D;
      if (H === null) {
        for (; x < h.length; x++)
          H = T(d, h[x], b), H !== null && (s = n(
            H,
            s,
            x
          ), I === null ? D = H : I.sibling = H, I = H);
        return w && ru(d, x), D;
      }
      for (H = e(H); x < h.length; x++)
        Ul = g(
          H,
          d,
          x,
          h[x],
          b
        ), Ul !== null && (l && (P = Ul.alternate, P !== null && H.delete(P.key === null ? x : P.key)), s = n(
          Ul,
          s,
          x
        ), I === null ? D = Ul : I.sibling = Ul, I = Ul);
      return l && H.forEach(function($u) {
        return t(d, $u);
      }), w && ru(d, x), D;
    }
    function M(d, s, h, b) {
      if (h == null) throw Error(r(151));
      for (var D = null, I = null, H = s, x = s = 0, Ul = null, P = h.next(); H !== null && !P.done; x++, P = h.next()) {
        H.index > x ? (Ul = H, H = null) : Ul = H.sibling;
        var $u = m(d, H, P.value, b);
        if ($u === null) {
          H === null && (H = Ul);
          break;
        }
        l && H && $u.alternate === null && t(d, H), s = n($u, s, x), I === null ? D = $u : I.sibling = $u, I = $u, H = Ul;
      }
      if (P.done)
        return u(d, H), w && ru(d, x), D;
      if (H === null) {
        for (; !P.done; x++, P = h.next())
          P = T(d, P.value, b), P !== null && (s = n(P, s, x), I === null ? D = P : I.sibling = P, I = P);
        return w && ru(d, x), D;
      }
      for (H = e(H); !P.done; x++, P = h.next())
        P = g(H, d, x, P.value, b), P !== null && (l && (Ul = P.alternate, Ul !== null && H.delete(
          Ul.key === null ? x : Ul.key
        )), s = n(P, s, x), I === null ? D = P : I.sibling = P, I = P);
      return l && H.forEach(function(Ah) {
        return t(d, Ah);
      }), w && ru(d, x), D;
    }
    function L(d, s, h, b) {
      if (typeof h == "object" && h !== null && h.type === lt && h.key === null && h.props.ref === void 0 && (h = h.props.children), typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Dt:
            l: {
              for (var D = h.key; s !== null; ) {
                if (s.key === D) {
                  if (D = h.type, D === lt) {
                    if (s.tag === 7) {
                      u(
                        d,
                        s.sibling
                      ), b = a(
                        s,
                        h.props.children
                      ), Mu(b, h), b.return = d, d = b;
                      break l;
                    }
                  } else if (s.elementType === D || typeof D == "object" && D !== null && D.$$typeof === K && ce(D) === s.type) {
                    u(
                      d,
                      s.sibling
                    ), b = a(s, h.props), Mu(b, h), b.return = d, d = b;
                    break l;
                  }
                  u(d, s);
                  break;
                } else t(d, s);
                s = s.sibling;
              }
              h.type === lt ? (b = te(
                h.props.children,
                d.mode,
                b,
                h.key
              ), Mu(b, h), b.return = d, d = b) : (b = Un(
                h.type,
                h.key,
                h.props,
                null,
                d.mode,
                b
              ), Mu(b, h), b.return = d, d = b);
            }
            return i(d);
          case et:
            l: {
              for (D = h.key; s !== null; ) {
                if (s.key === D)
                  if (s.tag === 4 && s.stateNode.containerInfo === h.containerInfo && s.stateNode.implementation === h.implementation) {
                    u(
                      d,
                      s.sibling
                    ), b = a(s, h.children || []), b.return = d, d = b;
                    break l;
                  } else {
                    u(d, s);
                    break;
                  }
                else t(d, s);
                s = s.sibling;
              }
              b = Ef(h, d.mode, b), b.return = d, d = b;
            }
            return i(d);
          case K:
            return h = ce(h), L(
              d,
              s,
              h,
              b
            );
        }
        if (nl(h))
          return N(
            d,
            s,
            h,
            b
          );
        if (R(h)) {
          if (D = R(h), typeof D != "function") throw Error(r(150));
          return h = D.call(h), M(
            d,
            s,
            h,
            b
          );
        }
        if (typeof h.then == "function")
          return L(
            d,
            s,
            Qn(h),
            b
          );
        if (h.$$typeof === Ol)
          return L(
            d,
            s,
            Yn(d, h),
            b
          );
        Xn(d, h);
      }
      return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, s !== null && s.tag === 6 ? (u(d, s.sibling), b = a(s, h), b.return = d, d = b) : (u(d, s), b = Tf(h, d.mode, b), b.return = d, d = b), i(d)) : u(d, s);
    }
    return function(d, s, h, b) {
      try {
        Ma = 0;
        var D = L(
          d,
          s,
          h,
          b
        );
        return xe = null, D;
      } catch (H) {
        if (H === Be || H === xn) throw H;
        var I = ot(29, H, null, d.mode);
        return I.lanes = b, I.return = d, I;
      }
    };
  }
  var oe = tr(!0), ur = tr(!1), Uu = !1;
  function Rf(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Hf(l, t) {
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
    if (e = e.shared, (il & 2) !== 0) {
      var a = e.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t, t = Mn(l), Go(l, null, u), t;
    }
    return Dn(l, e, t, u), Mn(l);
  }
  function Ua(l, t, u) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (u & 4194048) !== 0)) {
      var e = t.lanes;
      e &= l.pendingLanes, u |= e, t.lanes = u, Zs(l, u);
    }
  }
  function jf(l, t) {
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
  var qf = !1;
  function Ca() {
    if (qf) {
      var l = Ye;
      if (l !== null) throw l;
    }
  }
  function Ra(l, t, u, e) {
    qf = !1;
    var a = l.updateQueue;
    Uu = !1;
    var n = a.firstBaseUpdate, i = a.lastBaseUpdate, f = a.shared.pending;
    if (f !== null) {
      a.shared.pending = null;
      var c = f, v = c.next;
      c.next = null, i === null ? n = v : i.next = v, i = c;
      var S = l.alternate;
      S !== null && (S = S.updateQueue, f = S.lastBaseUpdate, f !== i && (f === null ? S.firstBaseUpdate = v : f.next = v, S.lastBaseUpdate = c));
    }
    if (n !== null) {
      var T = a.baseState;
      i = 0, S = v = c = null, f = n;
      do {
        var m = f.lane & -536870913, g = m !== f.lane;
        if (g ? (F & m) === m : (e & m) === m) {
          m !== 0 && m === ie && (qf = !0), S !== null && (S = S.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          l: {
            var N = l, M = f;
            m = t;
            var L = u;
            switch (M.tag) {
              case 1:
                if (N = M.payload, typeof N == "function") {
                  T = N.call(L, T, m);
                  break l;
                }
                T = N;
                break l;
              case 3:
                N.flags = N.flags & -65537 | 128;
              case 0:
                if (N = M.payload, m = typeof N == "function" ? N.call(L, T, m) : N, m == null) break l;
                T = J({}, T, m);
                break l;
              case 2:
                Uu = !0;
            }
          }
          m = f.callback, m !== null && (l.flags |= 64, g && (l.flags |= 8192), g = a.callbacks, g === null ? a.callbacks = [m] : g.push(m));
        } else
          g = {
            lane: m,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, S === null ? (v = S = g, c = T) : S = S.next = g, i |= m;
        if (f = f.next, f === null) {
          if (f = a.shared.pending, f === null)
            break;
          g = f, f = g.next, g.next = null, a.lastBaseUpdate = g, a.shared.pending = null;
        }
      } while (!0);
      S === null && (c = T), a.baseState = c, a.firstBaseUpdate = v, a.lastBaseUpdate = S, n === null && (a.shared.lanes = 0), Gu |= i, l.lanes = i, l.memoizedState = T;
    }
  }
  function er(l, t) {
    if (typeof l != "function")
      throw Error(r(191, l));
    l.call(t);
  }
  function ar(l, t) {
    var u = l.callbacks;
    if (u !== null)
      for (l.callbacks = null, l = 0; l < u.length; l++)
        er(u[l], t);
  }
  var Hu = Kt(null), Zn = Kt(0);
  function nr(l, t) {
    l = Su, yl(Zn, l), yl(Hu, t), Su = l | t.baseLanes;
  }
  function Yf() {
    yl(Zn, Su), yl(Hu, Hu.current);
  }
  function Bf() {
    Su = Zn.current, Ll(Hu), Ll(Zn);
  }
  var wl = Kt(null), tt = null;
  function ju(l) {
    var t = l.alternate;
    yl($l, $l.current & 1), yl(wl, l), tt === null && (t === null || Hu.current !== null || t.memoizedState !== null) && (tt = l);
  }
  function xf(l) {
    yl($l, $l.current), yl(wl, l), tt === null && (tt = l);
  }
  function ir(l) {
    l.tag === 22 ? (yl($l, $l.current), yl(wl, l), tt === null && (tt = l)) : qu();
  }
  function qu() {
    yl($l, $l.current), yl(wl, wl.current);
  }
  function Tt(l) {
    Ll(wl), tt === l && (tt = null), Ll($l);
  }
  var $l = Kt(0);
  function Ha(l, t) {
    yl(wl, wl.current), yl($l, t);
  }
  function Gf(l) {
    Ll($l), Ll(wl), tt === l && (tt = null);
  }
  function Vn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var u = t.memoizedState;
        if (u !== null && (u = u.dehydrated, u === null || fs(u) || cs(u)))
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
  var vu = 0, V = null, dl = null, Dl = null, Ln = !1, Ge = !1, re = !1, Kn = 0, ja = 0, Qe = null, wv = 0;
  function zl() {
    throw Error(r(321));
  }
  function Qf(l, t) {
    if (t === null) return !1;
    for (var u = 0; u < t.length && u < l.length; u++)
      if (!bt(l[u], t[u])) return !1;
    return !0;
  }
  function Xf(l, t, u, e, a, n) {
    return vu = n, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, U.H = l === null || l.memoizedState === null ? Vr : Lr, re = !1, n = u(e, a), re = !1, Ge && (n = cr(
      t,
      u,
      e,
      a
    )), fr(l), n;
  }
  function fr(l) {
    U.H = kn;
    var t = dl !== null && dl.next !== null;
    if (vu = 0, Dl = dl = V = null, Ln = !1, ja = 0, Qe = null, t) throw Error(r(300));
    l === null || Ml || (l = l.dependencies, l !== null && qn(l) && (Ml = !0));
  }
  function cr(l, t, u, e) {
    V = l;
    var a = 0;
    do {
      if (Ge && (Qe = null), ja = 0, Ge = !1, 25 <= a) throw Error(r(301));
      if (a += 1, Dl = dl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      U.H = ty, n = t(u, e);
    } while (Ge);
    return n;
  }
  function $v() {
    var l = U.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? qa(t) : t, l = l.useState()[0], (dl !== null ? dl.memoizedState : null) !== l && (V.flags |= 1024), t;
  }
  function Zf() {
    var l = Kn !== 0;
    return Kn = 0, l;
  }
  function Vf(l, t, u) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~u;
  }
  function Lf(l) {
    if (Ln) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Ln = !1;
    }
    vu = 0, Dl = dl = V = null, Ge = !1, ja = Kn = 0, Qe = null;
  }
  function nt() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Dl === null ? V.memoizedState = Dl = l : Dl = Dl.next = l, Dl;
  }
  function Al() {
    if (dl === null) {
      var l = V.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = dl.next;
    var t = Dl === null ? V.memoizedState : Dl.next;
    if (t !== null)
      Dl = t, dl = l;
    else {
      if (l === null)
        throw V.alternate === null ? Error(r(467)) : Error(r(310));
      dl = l, l = {
        memoizedState: dl.memoizedState,
        baseState: dl.baseState,
        baseQueue: dl.baseQueue,
        queue: dl.queue,
        next: null
      }, Dl === null ? V.memoizedState = Dl = l : Dl = Dl.next = l;
    }
    return Dl;
  }
  function Jn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function qa(l) {
    var t = ja;
    return ja += 1, Qe === null && (Qe = []), l = ko(Qe, l, t), t = V, (Dl === null ? t.memoizedState : Dl.next) === null && (t = t.alternate, U.H = t === null || t.memoizedState === null ? Vr : Lr), l;
  }
  function wn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return qa(l);
      if (l.$$typeof === z) return;
      if (l.$$typeof === Ol) return Jl(l);
    }
    throw Error(r(438, String(l)));
  }
  function Kf(l) {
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
    if (t == null && (t = { data: [], index: 0 }), u === null && (u = Jn(), V.updateQueue = u), u.memoCache = t, u = t.data[t.index], u === void 0)
      for (u = t.data[t.index] = Array(l), e = 0; e < l; e++)
        u[e] = Vl;
    return t.index++, u;
  }
  function yu(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function $n(l) {
    var t = Al();
    return Jf(t, dl, l);
  }
  function Jf(l, t, u) {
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
      var f = i = null, c = null, v = t, S = !1;
      do {
        var T = v.lane & -536870913;
        if (T !== v.lane ? (F & T) === T : (vu & T) === T) {
          var m = v.revertLane;
          if (m === 0)
            c !== null && (c = c.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }), T === ie && (S = !0);
          else if ((vu & m) === m) {
            v = v.next, m === ie && (S = !0);
            continue;
          } else
            T = {
              lane: 0,
              revertLane: v.revertLane,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }, c === null ? (f = c = T, i = n) : c = c.next = T, V.lanes |= m, Gu |= m;
          T = v.action, re && u(n, T), n = v.hasEagerState ? v.eagerState : u(n, T);
        } else
          m = {
            lane: T,
            revertLane: v.revertLane,
            gesture: v.gesture,
            action: v.action,
            hasEagerState: v.hasEagerState,
            eagerState: v.eagerState,
            next: null
          }, c === null ? (f = c = m, i = n) : c = c.next = m, V.lanes |= T, Gu |= T;
        v = v.next;
      } while (v !== null && v !== t);
      if (c === null ? i = n : c.next = f, !bt(n, l.memoizedState) && (Ml = !0, S && (u = Ye, u !== null)))
        throw u;
      l.memoizedState = n, l.baseState = i, l.baseQueue = c, e.lastRenderedState = n;
    }
    return a === null && (e.lanes = 0), [l.memoizedState, e.dispatch];
  }
  function wf(l) {
    var t = Al(), u = t.queue;
    if (u === null) throw Error(r(311));
    u.lastRenderedReducer = l;
    var e = u.dispatch, a = u.pending, n = t.memoizedState;
    if (a !== null) {
      u.pending = null;
      var i = a = a.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== a);
      bt(n, t.memoizedState) || (Ml = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), u.lastRenderedState = n;
    }
    return [n, e];
  }
  function sr(l, t, u) {
    var e = V, a = Al(), n = w;
    if (n) {
      if (u === void 0) throw Error(r(407));
      u = u();
    } else u = t();
    var i = !bt(
      (dl || a).memoizedState,
      u
    );
    if (i && (a.memoizedState = u, Ml = !0), a = a.queue, Ff(mr.bind(null, e, a, l), [
      l
    ]), l = a.getSnapshot !== t || i || Dl !== null && (Dl.memoizedState.tag & 1) !== 0, Xe(
      l ? 9 : 8,
      { destroy: void 0 },
      rr.bind(null, e, a, u, t),
      null
    ), l) {
      if (e.flags |= 2048, vl === null) throw Error(r(349));
      n || (vu & 127) !== 0 || or(e, t, u);
    }
    return u;
  }
  function or(l, t, u) {
    l.flags |= 16384, l = { getSnapshot: t, value: u }, t = V.updateQueue, t === null ? (t = Jn(), V.updateQueue = t, t.stores = [l]) : (u = t.stores, u === null ? t.stores = [l] : u.push(l));
  }
  function rr(l, t, u, e) {
    t.value = u, t.getSnapshot = e, dr(t) && vr(l);
  }
  function mr(l, t, u) {
    return u(function() {
      dr(t) && vr(l);
    });
  }
  function dr(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var u = t();
      return !bt(l, u);
    } catch {
      return !0;
    }
  }
  function vr(l) {
    var t = le(l, 2);
    t !== null && vt(t, l, 2);
  }
  function $f(l) {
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
  function yr(l, t, u, e) {
    return l.baseState = u, Jf(
      l,
      dl,
      typeof e == "function" ? e : yu
    );
  }
  function Wv(l, t, u, e, a) {
    if (In(l)) throw Error(r(485));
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
      U.T !== null ? u(!0) : n.isTransition = !1, e(n), u = t.pending, u === null ? (n.next = t.pending = n, hr(t, n)) : (n.next = u.next, t.pending = u.next = n);
    }
  }
  function hr(l, t) {
    var u = t.action, e = t.payload, a = l.state;
    if (t.isTransition) {
      var n = U.T, i = {};
      i.types = n !== null ? n.types : null, U.T = i;
      try {
        var f = u(a, e), c = U.S;
        c !== null && c(i, f), gr(l, t, f);
      } catch (v) {
        Wf(l, t, v);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), U.T = n;
      }
    } else
      try {
        n = u(a, e), gr(l, t, n);
      } catch (v) {
        Wf(l, t, v);
      }
  }
  function gr(l, t, u) {
    u !== null && typeof u == "object" && typeof u.then == "function" ? u.then(
      function(e) {
        Sr(l, t, e);
      },
      function(e) {
        return Wf(l, t, e);
      }
    ) : Sr(l, t, u);
  }
  function Sr(l, t, u) {
    t.status = "fulfilled", t.value = u, _r(t), l.state = u, t = l.pending, t !== null && (u = t.next, u === t ? l.pending = null : (u = u.next, t.next = u, hr(l, u)));
  }
  function Wf(l, t, u) {
    var e = l.pending;
    if (l.pending = null, e !== null) {
      e = e.next;
      do
        t.status = "rejected", t.reason = u, _r(t), t = t.next;
      while (t !== e);
    }
    l.action = null;
  }
  function _r(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function br(l, t) {
    return t;
  }
  function Tr(l, t) {
    if (w) {
      var u = vl.formState;
      if (u !== null) {
        l: {
          var e = V;
          if (w) {
            if (hl) {
              t: {
                for (var a = hl, n = jt; a.nodeType !== 8; ) {
                  if (!n) {
                    a = null;
                    break t;
                  }
                  if (a = Yt(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break t;
                  }
                }
                n = a.data, a = n === "F!" || n === "F" ? a : null;
              }
              if (a) {
                hl = Yt(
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
      lastRenderedReducer: br,
      lastRenderedState: t
    }, u.queue = e, u = Qr.bind(
      null,
      V,
      e
    ), e.dispatch = u, e = $f(!1), n = tc.bind(
      null,
      V,
      !1,
      e.queue
    ), e = nt(), a = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, e.queue = a, u = Wv.bind(
      null,
      V,
      a,
      n,
      u
    ), a.dispatch = u, e.memoizedState = l, [t, u, !1];
  }
  function Er(l) {
    var t = Al();
    return zr(t, dl, l);
  }
  function zr(l, t, u) {
    if (t = Jf(
      l,
      t,
      br
    )[0], l = $n(yu)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var e = qa(t);
      } catch (i) {
        throw i === Be ? xn : i;
      }
    else e = t;
    t = Al();
    var a = t.queue, n = a.dispatch;
    return u !== t.memoizedState && (V.flags |= 2048, Xe(
      9,
      { destroy: void 0 },
      Fv.bind(null, a, u),
      null
    )), [e, n, l];
  }
  function Fv(l, t) {
    l.action = t;
  }
  function Nr(l) {
    var t = Al(), u = dl;
    if (u !== null)
      return zr(t, u, l);
    Al(), t = t.memoizedState, u = Al();
    var e = u.queue.dispatch;
    return u.memoizedState = l, [t, e, !1];
  }
  function Xe(l, t, u, e) {
    return l = { tag: l, create: u, deps: e, inst: t, next: null }, t = V.updateQueue, t === null && (t = Jn(), V.updateQueue = t), u = t.lastEffect, u === null ? t.lastEffect = l.next = l : (e = u.next, u.next = l, l.next = e, t.lastEffect = l), l;
  }
  function Or() {
    return Al().memoizedState;
  }
  function Wn(l, t, u, e) {
    var a = nt();
    V.flags |= l, a.memoizedState = Xe(
      1 | t,
      { destroy: void 0 },
      u,
      e === void 0 ? null : e
    );
  }
  function Fn(l, t, u, e) {
    var a = Al();
    e = e === void 0 ? null : e;
    var n = a.memoizedState.inst;
    dl !== null && e !== null && Qf(e, dl.memoizedState.deps) ? a.memoizedState = Xe(t, n, u, e) : (V.flags |= l, a.memoizedState = Xe(
      1 | t,
      n,
      u,
      e
    ));
  }
  function Ar(l, t) {
    Wn(8390656, 8, l, t);
  }
  function Ff(l, t) {
    Fn(2048, 8, l, t);
  }
  function Iv(l) {
    V.flags |= 4;
    var t = V.updateQueue;
    if (t === null)
      t = Jn(), V.updateQueue = t, t.events = [l];
    else {
      var u = t.events;
      u === null ? t.events = [l] : u.push(l);
    }
  }
  function pr(l) {
    var t = Al().memoizedState;
    return Iv({ ref: t, nextImpl: l }), function() {
      if ((il & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Dr(l, t) {
    return Fn(4, 2, l, t);
  }
  function Mr(l, t) {
    return Fn(4, 4, l, t);
  }
  function Ur(l, t) {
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
  function Cr(l, t, u) {
    u = u != null ? u.concat([l]) : null, Fn(4, 4, Ur.bind(null, t, l), u);
  }
  function If() {
  }
  function Rr(l, t) {
    var u = Al();
    t = t === void 0 ? null : t;
    var e = u.memoizedState;
    return t !== null && Qf(t, e[1]) ? e[0] : (u.memoizedState = [l, t], l);
  }
  function Hr(l, t) {
    var u = Al();
    t = t === void 0 ? null : t;
    var e = u.memoizedState;
    if (t !== null && Qf(t, e[1]))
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
  function kf(l, t, u) {
    return u === void 0 || (vu & 1073741824) !== 0 && (F & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = u, l = Vm(), V.lanes |= l, Gu |= l, u);
  }
  function jr(l, t, u, e) {
    return bt(u, t) ? u : Hu.current !== null ? (l = kf(l, u, e), bt(l, t) || (Ml = !0), l) : (vu & 106) === 0 || (vu & 1073741824) !== 0 && (F & 261930) === 0 ? (Ml = !0, l.memoizedState = u) : (l = Vm(), V.lanes |= l, Gu |= l, t);
  }
  function qr(l, t, u, e, a) {
    var n = X.p;
    X.p = n !== 0 && 8 > n ? n : 8;
    var i = U.T, f = {};
    f.types = i !== null ? i.types : null, U.T = f, tc(l, !1, t, u);
    try {
      var c = a(), v = U.S;
      if (v !== null && v(f, c), c !== null && typeof c == "object" && typeof c.then == "function") {
        var S = Jv(
          c,
          e
        );
        Ya(
          l,
          t,
          S,
          Ot(l)
        );
      } else
        Ya(
          l,
          t,
          e,
          Ot(l)
        );
    } catch (T) {
      Ya(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: T },
        Ot()
      );
    } finally {
      X.p = n, i !== null && f.types !== null && (i.types = f.types), U.T = i;
    }
  }
  function kv() {
  }
  function Pf(l, t, u, e) {
    if (l.tag !== 5) throw Error(r(476));
    var a = Yr(l).queue;
    qr(
      l,
      a,
      t,
      au,
      u === null ? kv : function() {
        return Br(l), u(e);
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
  function Br(l) {
    var t = Yr(l);
    t.next === null && (t = l.alternate.memoizedState), Ya(
      l,
      t.next.queue,
      {},
      Ot()
    );
  }
  function lc() {
    return Jl(ia);
  }
  function xr() {
    return Al().memoizedState;
  }
  function Gr() {
    return Al().memoizedState;
  }
  function Pv(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var u = Ot();
          l = Cu(u);
          var e = Ru(t, l, u);
          e !== null && (vt(e, t, u), Ua(e, t, u)), t = { cache: Df() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function ly(l, t, u) {
    var e = Ot();
    u = {
      lane: e,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, In(l) ? Xr(t, u) : (u = _f(l, t, u, e), u !== null && (vt(u, l, e), Zr(u, t, e)));
  }
  function Qr(l, t, u) {
    var e = Ot();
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
    if (In(l)) Xr(t, a);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, f = n(i, u);
          if (a.hasEagerState = !0, a.eagerState = f, bt(f, i))
            return Dn(l, t, a, 0), vl === null && pn(), !1;
        } catch {
        }
      if (u = _f(l, t, a, e), u !== null)
        return vt(u, l, e), Zr(u, t, e), !0;
    }
    return !1;
  }
  function tc(l, t, u, e) {
    if (e = {
      lane: 2,
      revertLane: Kc(),
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, In(l)) {
      if (t) throw Error(r(479));
    } else
      t = _f(
        l,
        u,
        e,
        2
      ), t !== null && vt(t, l, 2);
  }
  function In(l) {
    var t = l.alternate;
    return l === V || t !== null && t === V;
  }
  function Xr(l, t) {
    Ge = Ln = !0;
    var u = l.pending;
    u === null ? t.next = t : (t.next = u.next, u.next = t), l.pending = t;
  }
  function Zr(l, t, u) {
    if ((u & 4194048) !== 0) {
      var e = t.lanes;
      e &= l.pendingLanes, u |= e, t.lanes = u, Zs(l, u);
    }
  }
  var kn = {
    readContext: Jl,
    use: wn,
    useCallback: zl,
    useContext: zl,
    useEffect: zl,
    useImperativeHandle: zl,
    useLayoutEffect: zl,
    useInsertionEffect: zl,
    useMemo: zl,
    useReducer: zl,
    useRef: zl,
    useState: zl,
    useDebugValue: zl,
    useDeferredValue: zl,
    useTransition: zl,
    useSyncExternalStore: zl,
    useId: zl,
    useHostTransitionStatus: zl,
    useFormState: zl,
    useActionState: zl,
    useOptimistic: zl,
    useMemoCache: zl,
    useCacheRefresh: zl,
    useEffectEvent: zl
  }, Vr = {
    readContext: Jl,
    use: wn,
    useCallback: function(l, t) {
      return nt().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Jl,
    useEffect: Ar,
    useImperativeHandle: function(l, t, u) {
      u = u != null ? u.concat([l]) : null, Wn(
        4194308,
        4,
        Ur.bind(null, t, l),
        u
      );
    },
    useLayoutEffect: function(l, t) {
      return Wn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      Wn(4, 2, l, t);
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
      }, e.queue = l, l = l.dispatch = ly.bind(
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
      l = $f(l);
      var t = l.queue, u = Qr.bind(null, V, t);
      return t.dispatch = u, [l.memoizedState, u];
    },
    useDebugValue: If,
    useDeferredValue: function(l, t) {
      var u = nt();
      return kf(u, l, t);
    },
    useTransition: function() {
      var l = $f(!1);
      return l = qr.bind(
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
        if (u = t(), vl === null)
          throw Error(r(349));
        (F & 127) !== 0 || or(e, t, u);
      }
      a.memoizedState = u;
      var n = { value: u, getSnapshot: t };
      return a.queue = n, Ar(mr.bind(null, e, n, l), [
        l
      ]), e.flags |= 2048, Xe(
        9,
        { destroy: void 0 },
        rr.bind(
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
      var l = nt(), t = vl.identifierPrefix;
      if (w) {
        var u = Wt, e = $t;
        u = (e & ~(1 << 32 - St(e) - 1)).toString(32) + u, t = "_" + t + "R_" + u, u = Kn++, 0 < u && (t += "H" + u.toString(32)), t += "_";
      } else
        u = wv++, t = "_" + t + "r_" + u.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: lc,
    useFormState: Tr,
    useActionState: Tr,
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
      return t.queue = u, t = tc.bind(
        null,
        V,
        !0,
        u
      ), u.dispatch = t, [l, t];
    },
    useMemoCache: Kf,
    useCacheRefresh: function() {
      return nt().memoizedState = Pv.bind(
        null,
        V
      );
    },
    useEffectEvent: function(l) {
      var t = nt(), u = { impl: l };
      return t.memoizedState = u, function() {
        if ((il & 2) !== 0)
          throw Error(r(440));
        return u.impl.apply(void 0, arguments);
      };
    }
  }, Lr = {
    readContext: Jl,
    use: wn,
    useCallback: Rr,
    useContext: Jl,
    useEffect: Ff,
    useImperativeHandle: Cr,
    useInsertionEffect: Dr,
    useLayoutEffect: Mr,
    useMemo: Hr,
    useReducer: $n,
    useRef: Or,
    useState: function() {
      return $n(yu);
    },
    useDebugValue: If,
    useDeferredValue: function(l, t) {
      var u = Al();
      return jr(
        u,
        dl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = $n(yu)[0], t = Al().memoizedState;
      return [
        typeof l == "boolean" ? l : qa(l),
        t
      ];
    },
    useSyncExternalStore: sr,
    useId: xr,
    useHostTransitionStatus: lc,
    useFormState: Er,
    useActionState: Er,
    useOptimistic: function(l, t) {
      var u = Al();
      return yr(u, dl, l, t);
    },
    useMemoCache: Kf,
    useCacheRefresh: Gr,
    useEffectEvent: pr
  }, ty = {
    readContext: Jl,
    use: wn,
    useCallback: Rr,
    useContext: Jl,
    useEffect: Ff,
    useImperativeHandle: Cr,
    useInsertionEffect: Dr,
    useLayoutEffect: Mr,
    useMemo: Hr,
    useReducer: wf,
    useRef: Or,
    useState: function() {
      return wf(yu);
    },
    useDebugValue: If,
    useDeferredValue: function(l, t) {
      var u = Al();
      return dl === null ? kf(u, l, t) : jr(
        u,
        dl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = wf(yu)[0], t = Al().memoizedState;
      return [
        typeof l == "boolean" ? l : qa(l),
        t
      ];
    },
    useSyncExternalStore: sr,
    useId: xr,
    useHostTransitionStatus: lc,
    useFormState: Nr,
    useActionState: Nr,
    useOptimistic: function(l, t) {
      var u = Al();
      return dl !== null ? yr(u, dl, l, t) : (u.baseState = l, [l, u.queue.dispatch]);
    },
    useMemoCache: Kf,
    useCacheRefresh: Gr,
    useEffectEvent: pr
  };
  function uc(l, t, u, e) {
    t = l.memoizedState, u = u(e, t), u = u == null ? t : J({}, t, u), l.memoizedState = u, l.lanes === 0 && (l.updateQueue.baseState = u);
  }
  var ec = {
    enqueueSetState: function(l, t, u) {
      l = l._reactInternals;
      var e = Ot(), a = Cu(e);
      a.payload = t, u != null && (a.callback = u), t = Ru(l, a, e), t !== null && (vt(t, l, e), Ua(t, l, e));
    },
    enqueueReplaceState: function(l, t, u) {
      l = l._reactInternals;
      var e = Ot(), a = Cu(e);
      a.tag = 1, a.payload = t, u != null && (a.callback = u), t = Ru(l, a, e), t !== null && (vt(t, l, e), Ua(t, l, e));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var u = Ot(), e = Cu(u);
      e.tag = 2, t != null && (e.callback = t), t = Ru(l, e, u), t !== null && (vt(t, l, u), Ua(t, l, u));
    }
  };
  function Kr(l, t, u, e, a, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(e, n, i) : t.prototype && t.prototype.isPureReactComponent ? !Ea(u, e) || !Ea(a, n) : !0;
  }
  function Jr(l, t, u, e) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(u, e), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(u, e), t.state !== l && ec.enqueueReplaceState(t, t.state, null);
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
  function wr(l) {
    An(l);
  }
  function $r(l) {
    console.error(l);
  }
  function Wr(l) {
    An(l);
  }
  function Pn(l, t) {
    try {
      var u = l.onUncaughtError;
      u(t.value, { componentStack: t.stack });
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function Fr(l, t, u) {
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
  function ac(l, t, u) {
    return u = Cu(u), u.tag = 3, u.payload = { element: null }, u.callback = function() {
      Pn(l, t);
    }, u;
  }
  function Ir(l) {
    return l = Cu(l), l.tag = 3, l;
  }
  function kr(l, t, u, e) {
    var a = u.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var n = e.value;
      l.payload = function() {
        return a(n);
      }, l.callback = function() {
        Fr(t, u, e);
      };
    }
    var i = u.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      Fr(t, u, e), typeof a != "function" && (Qu === null ? Qu = /* @__PURE__ */ new Set([this]) : Qu.add(this));
      var f = e.stack;
      this.componentDidCatch(e.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function uy(l, t, u, e, a) {
    if (u.flags |= 32768, e !== null && typeof e == "object" && typeof e.then == "function") {
      if (t = u.alternate, t !== null && ae(
        t,
        u,
        a,
        !0
      ), u = wl.current, u !== null) {
        switch (u.tag) {
          case 31:
          case 13:
          case 19:
            return tt === null ? bi() : u.alternate === null && Nl === 0 && (Nl = 3), u.flags &= -257, u.flags |= 65536, u.lanes = a, e === Gn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? u.updateQueue = /* @__PURE__ */ new Set([e]) : t.add(e), Zc(l, e, a)), !1;
          case 22:
            return u.flags |= 65536, e === Gn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([e])
            }, u.updateQueue = t) : (u = t.retryQueue, u === null ? t.retryQueue = /* @__PURE__ */ new Set([e]) : u.add(e)), Zc(l, e, a)), !1;
        }
        throw Error(r(435, u.tag));
      }
      return Zc(l, e, a), bi(), !1;
    }
    if (w)
      return t = wl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = a, e !== Nf && (l = Error(r(422), { cause: e }), Oa(Ct(l, u)))) : (e !== Nf && (t = Error(r(423), {
        cause: e
      }), Oa(
        Ct(t, u)
      )), l = l.current.alternate, l.flags |= 65536, a &= -a, l.lanes |= a, e = Ct(e, u), a = ac(
        l.stateNode,
        e,
        a
      ), jf(l, a), Nl !== 4 && (Nl = 2)), !1;
    var n = Error(r(520), { cause: e });
    if (n = Ct(n, u), La === null ? La = [n] : La.push(n), Nl !== 4 && (Nl = 2), t === null) return !0;
    e = Ct(e, u), u = t;
    do {
      switch (u.tag) {
        case 3:
          return u.flags |= 65536, l = a & -a, u.lanes |= l, l = ac(u.stateNode, e, l), jf(u, l), !1;
        case 1:
          if (t = u.type, n = u.stateNode, (u.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Qu === null || !Qu.has(n))))
            return u.flags |= 65536, a &= -a, u.lanes |= a, a = Ir(a), kr(
              a,
              l,
              u,
              e
            ), jf(u, a), !1;
          break;
        case 22:
          if (u.memoizedState !== null)
            return u.flags |= 65536, !1;
      }
      u = u.return;
    } while (u !== null);
    return !1;
  }
  var nc = Error(r(461)), Ml = !1;
  function jl(l, t, u, e) {
    t.child = l === null ? ur(t, null, u, e) : oe(
      t,
      l.child,
      u,
      e
    );
  }
  function Pr(l, t, u, e, a) {
    u = u.render;
    var n = t.ref;
    if ("ref" in e) {
      var i = {};
      for (var f in e)
        f !== "ref" && (i[f] = e[f]);
    } else i = e;
    return ne(t), e = Xf(
      l,
      t,
      u,
      i,
      n,
      a
    ), f = Zf(), l !== null && !Ml ? (Vf(l, t, a), hu(l, t, a)) : (w && f && Rn(t), t.flags |= 1, jl(l, t, e, a), t.child);
  }
  function lm(l, t, u, e, a) {
    if (l === null) {
      var n = u.type;
      return typeof n == "function" && !bf(n) && n.defaultProps === void 0 && u.compare === null ? (t.tag = 15, t.type = n, tm(
        l,
        t,
        n,
        e,
        a
      )) : (l = Un(
        u.type,
        null,
        e,
        t,
        t.mode,
        a
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !dc(l, a)) {
      var i = n.memoizedProps;
      if (u = u.compare, u = u !== null ? u : Ea, u(i, e) && l.ref === t.ref)
        return hu(l, t, a);
    }
    return t.flags |= 1, l = ou(n, e), l.ref = t.ref, l.return = t, t.child = l;
  }
  function tm(l, t, u, e, a) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Ea(n, e) && l.ref === t.ref)
        if (Ml = !1, t.pendingProps = e = n, dc(l, a))
          (l.flags & 131072) !== 0 && (Ml = !0);
        else
          return t.lanes = l.lanes, hu(l, t, a);
    }
    return ic(
      l,
      t,
      u,
      e,
      a
    );
  }
  function um(l, t, u, e) {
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
        return em(
          l,
          t,
          n,
          u,
          e
        );
      }
      if ((u & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Bn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? nr(t, n) : Yf(), ir(t);
      else
        return e = t.lanes = 536870912, em(
          l,
          t,
          n !== null ? n.baseLanes | u : u,
          u,
          e
        );
    } else
      n !== null ? (Bn(t, n.cachePool), nr(t, n), qu(), t.memoizedState = null) : (l !== null && Bn(t, null), Yf(), qu());
    return jl(l, t, a, u), t.child;
  }
  function Ba(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function em(l, t, u, e, a) {
    var n = Uf();
    return n = n === null ? null : { parent: pl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: u,
      cachePool: n
    }, l !== null && Bn(t, null), Yf(), ir(t), l !== null && ae(l, t, e, !0), t.childLanes = a, null;
  }
  function li(l, t) {
    return t = ti(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function am(l, t, u) {
    return oe(t, l.child, null, u), l = li(t, t.pendingProps), l.flags |= 2, Tt(t), t.memoizedState = null, l;
  }
  function ey(l, t, u) {
    var e = t.pendingProps, a = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (w) {
        if (e.mode === "hidden")
          return l = li(t, e), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Ba(null, l);
        if (xf(t), (l = hl) ? (l = U0(
          l,
          jt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ou !== null ? { id: $t, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Xo(l), u.return = t, t.child = u, xl = t, hl = null)) : l = null, l === null) throw pu(t);
        return t.lanes = 536870912, null;
      }
      return li(t, e);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (xf(t), a)
        if (t.flags & 256)
          t.flags &= -257, t = am(
            l,
            t,
            u
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (Ml || ae(l, t, u, !1), a = (u & l.childLanes) !== 0, Ml || a) {
        if (Hu.current === null) {
          if (e = vl, e !== null && (i = Vs(e, u), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, le(l, i), vt(e, l, i), nc;
          bi();
        }
        t = am(
          l,
          t,
          u
        );
      } else
        l = n.treeContext, hl = Yt(i.nextSibling), xl = t, w = !0, Au = null, jt = !1, l !== null && Lo(t, l), t = li(t, e), t.flags |= 134221824;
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
  function ic(l, t, u, e, a) {
    return ne(t), u = Xf(
      l,
      t,
      u,
      e,
      void 0,
      a
    ), e = Zf(), l !== null && !Ml ? (Vf(l, t, a), hu(l, t, a)) : (w && e && Rn(t), t.flags |= 1, jl(l, t, u, a), t.child);
  }
  function nm(l, t, u, e, a, n) {
    return ne(t), t.updateQueue = null, u = cr(
      t,
      e,
      u,
      a
    ), fr(l), e = Zf(), l !== null && !Ml ? (Vf(l, t, n), hu(l, t, n)) : (w && e && Rn(t), t.flags |= 1, jl(l, t, u, n), t.child);
  }
  function im(l, t, u, e, a) {
    if (ne(t), t.stateNode === null) {
      var n = Re, i = u.contextType;
      typeof i == "object" && i !== null && (n = Jl(i)), n = new u(e, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ec, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = e, n.state = t.memoizedState, n.refs = {}, Rf(t), i = u.contextType, n.context = typeof i == "object" && i !== null ? Jl(i) : Re, n.state = t.memoizedState, i = u.getDerivedStateFromProps, typeof i == "function" && (uc(
        t,
        u,
        i,
        e
      ), n.state = t.memoizedState), typeof u.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && ec.enqueueReplaceState(n, n.state, null), Ra(t, e, n, a), Ca(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !0;
    } else if (l === null) {
      n = t.stateNode;
      var f = t.memoizedProps, c = me(u, f);
      n.props = c;
      var v = n.context, S = u.contextType;
      i = Re, typeof S == "object" && S !== null && (i = Jl(S));
      var T = u.getDerivedStateFromProps;
      S = typeof T == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = t.pendingProps !== f, S || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || v !== i) && Jr(
        t,
        n,
        e,
        i
      ), Uu = !1;
      var m = t.memoizedState;
      n.state = m, Ra(t, e, n, a), Ca(), v = t.memoizedState, f || m !== v || Uu ? (typeof T == "function" && (uc(
        t,
        u,
        T,
        e
      ), v = t.memoizedState), (c = Uu || Kr(
        t,
        u,
        c,
        e,
        m,
        v,
        i
      )) ? (S || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = e, t.memoizedState = v), n.props = e, n.state = v, n.context = i, e = c) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !1);
    } else {
      n = t.stateNode, Hf(l, t), i = t.memoizedProps, S = me(u, i), n.props = S, T = t.pendingProps, m = n.context, v = u.contextType, c = Re, typeof v == "object" && v !== null && (c = Jl(v)), f = u.getDerivedStateFromProps, (v = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== T || m !== c) && Jr(
        t,
        n,
        e,
        c
      ), Uu = !1, m = t.memoizedState, n.state = m, Ra(t, e, n, a), Ca();
      var g = t.memoizedState;
      i !== T || m !== g || Uu || l !== null && l.dependencies !== null && qn(l.dependencies) ? (typeof f == "function" && (uc(
        t,
        u,
        f,
        e
      ), g = t.memoizedState), (S = Uu || Kr(
        t,
        u,
        S,
        e,
        m,
        g,
        c
      ) || l !== null && l.dependencies !== null && qn(l.dependencies)) ? (v || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(e, g, c), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        e,
        g,
        c
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), t.memoizedProps = e, t.memoizedState = g), n.props = e, n.state = g, n.context = c, e = S) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), e = !1);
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
  function fm(l, t, u, e) {
    return ue(), t.flags |= 256, jl(l, t, u, e), t.child;
  }
  var fc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function cc(l) {
    return { baseLanes: l, cachePool: Fo() };
  }
  function sc(l, t, u) {
    return l = l !== null ? l.childLanes & ~u : 0, t && (l |= Nt), l;
  }
  function cm(l, t, u) {
    var e = t.pendingProps, a = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : ($l.current & 2) !== 0), i && (a = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (w) {
        if (a ? ju(t) : qu(), (l = hl) ? (l = U0(
          l,
          jt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ou !== null ? { id: $t, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Xo(l), u.return = t, t.child = u, xl = t, hl = null)) : l = null, l === null) throw pu(t);
        return cs(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = e.children, e = e.fallback, a ? (qu(), a = t.mode, n = ti(
        { mode: "hidden", children: n },
        a
      ), e = te(
        e,
        a,
        u,
        null
      ), n.return = t, e.return = t, n.sibling = e, t.child = n, e = t.child, e.memoizedState = cc(u), e.childLanes = sc(
        l,
        i,
        u
      ), t.memoizedState = fc, Ba(null, e)) : (ju(t), oc(t, n));
    }
    var f = l.memoizedState;
    if (f !== null) {
      var c = f.dehydrated;
      if (c !== null)
        return ay(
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
    ), a.flags |= 2), a.return = t, e.return = t, e.sibling = a, t.child = e, Ba(null, e), e = t.child, a = l.child.memoizedState, a === null ? a = cc(u) : (n = a.cachePool, n !== null ? (f = pl._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = Fo(), a = {
      baseLanes: a.baseLanes | u,
      cachePool: n
    }), e.memoizedState = a, e.childLanes = sc(
      l,
      i,
      u
    ), t.memoizedState = fc, Ba(l.child, e)) : (ju(t), u = l.child, l = u.sibling, u = ou(u, {
      mode: "visible",
      children: e.children
    }), u.return = t, u.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = u, t.memoizedState = null, u);
  }
  function oc(l, t) {
    return t = ti(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function ti(l, t) {
    return l = ot(22, l, null, t), l.lanes = 0, l;
  }
  function ui(l, t, u) {
    return oe(t, l.child, null, u), l = oc(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function ay(l, t, u, e, a, n, i, f) {
    if (u)
      return t.flags & 256 ? (ju(t), t.flags &= -257, ui(
        l,
        t,
        f
      )) : t.memoizedState !== null ? (qu(), t.child = l.child, t.flags |= 128, null) : (qu(), n = a.fallback, i = t.mode, a = ti(
        { mode: "visible", children: a.children },
        i
      ), n = te(
        n,
        i,
        f,
        null
      ), n.flags |= 2, a.return = t, n.return = t, a.sibling = n, t.child = a, oe(t, l.child, null, f), a = t.child, a.memoizedState = cc(f), a.childLanes = sc(
        l,
        e,
        f
      ), t.memoizedState = fc, Ba(null, a));
    if (ju(t), cs(n)) {
      if (e = n.nextSibling && n.nextSibling.dataset, e) var c = e.dgst;
      return e = c, e !== "" && (a = Error(r(419)), a.stack = "", a.digest = e, Oa({ value: a, source: null, stack: null })), ui(
        l,
        t,
        f
      );
    }
    if (Ml || ae(l, t, f, !1), e = (f & l.childLanes) !== 0, Ml || e) {
      if (Hu.current !== null)
        return ui(
          l,
          t,
          f
        );
      if (e = vl, e !== null && (a = Vs(
        e,
        f
      ), a !== 0 && a !== i.retryLane))
        throw i.retryLane = a, le(l, a), vt(e, l, a), nc;
      return fs(n) || bi(), ui(
        l,
        t,
        f
      );
    }
    return fs(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, hl = Yt(n.nextSibling), xl = t, w = !0, Au = null, jt = !1, l !== null && Lo(t, l), t = oc(
      t,
      a.children
    ), t.flags |= 134221824, t);
  }
  function sm(l, t, u) {
    l.lanes |= t;
    var e = l.alternate;
    e !== null && (e.lanes |= t), jn(l.return, t, u);
  }
  function om(l) {
    for (var t = null; l !== null; ) {
      var u = l.alternate;
      u !== null && Vn(u) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ei(l, t, u, e, a, n) {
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
  function rc(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var u = t.sibling;
      t.sibling = l.child, l.child = t, t = u;
    }
  }
  function mc(l, t, u) {
    var e = t.pendingProps, a = e.revealOrder, n = e.tail;
    e = e.children;
    var i = $l.current;
    if (t.flags & 128)
      return Ha(t, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, Ha(t, i), a === "backwards" && l !== null ? (rc(l), jl(l, t, e, u), rc(l)) : jl(l, t, e, u), e = w ? Na : 0, !f && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && sm(l, u, t);
        else if (l.tag === 19)
          sm(l, u, t);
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
        u = om(t.child), u === null ? (a = t.child, t.child = null) : (a = u.sibling, u.sibling = null, rc(t)), ei(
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
          if (l = a.alternate, l !== null && Vn(l) === null) {
            t.child = a;
            break;
          }
          l = a.sibling, a.sibling = u, u = a, a = l;
        }
        ei(
          t,
          !0,
          u,
          null,
          n,
          e
        );
        break;
      case "together":
        ei(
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
        u = om(t.child), u === null ? (a = t.child, t.child = null) : (a = u.sibling, u.sibling = null), ei(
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
  function rm(l, t, u) {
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
  function dc(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && qn(l)));
  }
  function ny(l, t, u) {
    switch (t.tag) {
      case 3:
        cn(t, t.stateNode.containerInfo), Du(t, pl, l.memoizedState.cache), ue();
        break;
      case 27:
      case 5:
        Gi(t);
        break;
      case 4:
        cn(t, t.stateNode.containerInfo);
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
          return t.flags |= 128, xf(t), null;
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
          return e || (u & a) !== 0 ? cm(l, t, u) : (ju(t), l = hu(
            l,
            t,
            u
          ), l !== null ? l.sibling : null);
        }
        ju(t);
        break;
      case 19:
        if (t.flags & 128)
          return mc(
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
            return mc(
              l,
              t,
              u
            );
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Ha(t, $l.current), e) break;
        return null;
      case 22:
        return t.lanes = 0, um(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        Du(t, pl, l.memoizedState.cache);
    }
    return hu(l, t, u);
  }
  function mm(l, t, u) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ml = !0;
      else {
        if (!dc(l, u) && (t.flags & 128) === 0)
          return Ml = !1, ny(
            l,
            t,
            u
          );
        Ml = (l.flags & 131072) !== 0;
      }
    else
      Ml = !1, w && (t.flags & 1048576) !== 0 && Vo(t, Na, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var e = t.pendingProps;
          if (l = ce(t.elementType), t.type = l, typeof l == "function")
            bf(l) ? (e = me(l, e), t.tag = 1, t = im(
              null,
              t,
              l,
              e,
              u
            )) : (t.tag = 0, t = ic(
              null,
              t,
              l,
              e,
              u
            ));
          else {
            if (l != null) {
              var a = l.$$typeof;
              if (a === A) {
                t.tag = 11, t = Pr(
                  null,
                  t,
                  l,
                  e,
                  u
                );
                break l;
              } else if (a === al) {
                t.tag = 14, t = lm(
                  null,
                  t,
                  l,
                  e,
                  u
                );
                break l;
              } else if (a === Ol) {
                t.tag = 10, t.type = l, t = rm(
                  null,
                  t,
                  u
                );
                break l;
              }
            }
            throw t = ul(l) || l, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return ic(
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
        ), im(
          l,
          t,
          e,
          a,
          u
        );
      case 3:
        l: {
          if (cn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(r(387));
          e = t.pendingProps;
          var n = t.memoizedState;
          a = n.element, Hf(l, t), Ra(t, e, null, u);
          var i = t.memoizedState;
          if (e = i.cache, Du(t, pl, e), e !== n.cache && pf(
            t,
            [pl],
            u,
            !0
          ), Ca(), e = i.element, n.isDehydrated)
            if (n = {
              element: e,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = fm(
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
              ), Oa(a), t = fm(
                l,
                t,
                e,
                u
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, hl = Yt(l.firstChild), xl = t, w = !0, Au = null, jt = !0, u = ur(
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
        return Ze(l, t), l === null ? (u = B0(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = u : w || (t.stateNode = h0(
          t.type,
          t.pendingProps,
          bu.current,
          t
        )) : t.memoizedState = B0(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Gi(t), l === null && w && (e = t.stateNode = H0(
          t.type,
          t.pendingProps,
          bu.current
        ), xl = t, jt = !0, a = hl, Vu(t.type) ? (ss = a, hl = Yt(e.firstChild)) : hl = a), jl(
          l,
          t,
          t.pendingProps.children,
          u
        ), Ze(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && w && ((a = e = hl) && (e = Py(
          e,
          t.type,
          t.pendingProps,
          jt
        ), e !== null ? (t.stateNode = e, xl = t, hl = Yt(e.firstChild), jt = !1, a = !0) : a = !1), a || pu(t)), Gi(t), a = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, e = n.children, ls(a, n) ? e = null : i !== null && ls(a, i) && (t.flags |= 32), t.memoizedState !== null && (a = Xf(
          l,
          t,
          $v,
          null,
          null,
          u
        ), ia._currentValue = a), Ze(l, t), jl(l, t, e, u), t.child;
      case 6:
        return l === null && w && ((l = u = hl) && (u = lh(
          u,
          t.pendingProps,
          jt
        ), u !== null ? (t.stateNode = u, xl = t, hl = null, l = !0) : l = !1), l || pu(t)), null;
      case 13:
        return cm(l, t, u);
      case 4:
        return cn(
          t,
          t.stateNode.containerInfo
        ), e = t.pendingProps, l === null ? t.child = oe(
          t,
          null,
          e,
          u
        ) : jl(l, t, e, u), t.child;
      case 11:
        return Pr(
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
        return rm(l, t, u);
      case 9:
        return a = t.type._context, e = t.pendingProps.children, ne(t), a = Jl(a), e = e(a), t.flags |= 1, jl(l, t, e, u), t.child;
      case 14:
        return lm(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 15:
        return tm(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 19:
        return mc(l, t, u);
      case 31:
        return ey(l, t, u);
      case 22:
        return um(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        return ne(t), e = Jl(pl), l === null ? (a = Uf(), a === null && (a = vl, n = Df(), a.pooledCache = n, n.refCount++, n !== null && (a.pooledCacheLanes |= u), a = n), t.memoizedState = { parent: e, cache: a }, Rf(t), Du(t, pl, a)) : ((l.lanes & u) !== 0 && (Hf(l, t), Ra(t, null, null, u), Ca()), a = l.memoizedState, n = t.memoizedState, a.parent !== e ? (a = { parent: e, cache: e }, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Du(t, pl, e)) : (e = n.cache, Du(t, pl, e), e !== a.cache && pf(
          t,
          [pl],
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
        }), e = t.pendingProps, e.name != null && e.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : w && Rn(t), l !== null && l.memoizedProps.name !== e.name ? t.flags |= 4194816 : Ze(l, t), jl(l, t, e.children, u), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function gu(l) {
    l.flags |= 4;
  }
  function vc(l, t, u, e, a) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = u === null ? X0(t, e) : X0(t, e) && (e.src !== u.src || e.srcSet !== u.srcSet)), n) {
      if (l.flags |= 16777216, (a & 335544128) === a)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (wm()) l.flags |= 8192;
        else
          throw se = Gn, Cf;
    } else l.flags &= -16777217;
  }
  function dm(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Z0(t))
      if (wm()) l.flags |= 8192;
      else
        throw se = Gn, Cf;
  }
  function ai(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Qs() : 536870912, l.lanes |= t, we |= t);
  }
  function xa(l, t) {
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
  function gl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, u = 0, e = 0;
    if (t)
      for (var a = l.child; a !== null; )
        u |= a.lanes | a.childLanes, e |= a.subtreeFlags & 1206910976, e |= a.flags & 1206910976, a.return = l, a = a.sibling;
    else
      for (a = l.child; a !== null; )
        u |= a.lanes | a.childLanes, e |= a.subtreeFlags, e |= a.flags, a.return = l, a = a.sibling;
    return l.subtreeFlags |= e, l.childLanes = u, t;
  }
  function iy(l, t, u) {
    var e = t.pendingProps;
    switch (zf(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return gl(t), null;
      case 1:
        return gl(t), null;
      case 3:
        return u = t.stateNode, e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), du(pl), _e(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (l === null || l.child === null) && (qe(t) ? gu(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Of())), gl(t), null;
      case 26:
        var a = t.type, n = t.memoizedState;
        return l === null ? (gu(t), n !== null ? (gl(t), dm(t, n)) : (gl(t), vc(
          t,
          a,
          null,
          e,
          u
        ))) : n ? n !== l.memoizedState ? (gu(t), gl(t), dm(t, n)) : (gl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== e && gu(t), gl(t), vc(
          t,
          a,
          l,
          e,
          u
        )), null;
      case 27:
        if (sn(t), u = bu.current, a = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== e && gu(t);
        else {
          if (!e) {
            if (t.stateNode === null)
              throw Error(r(166));
            return gl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Jt.current, qe(t) ? Ko(t) : (l = H0(a, e, u), t.stateNode = l, gu(t));
        }
        return gl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (sn(t), a = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== e && gu(t);
        else {
          if (!e) {
            if (t.stateNode === null)
              throw Error(r(166));
            return gl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Jt.current, qe(t))
            Ko(t);
          else {
            var i = Wa(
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
            n[Kl] = t, n[st] = e;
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
            l: switch (Fl(n, a, e), a) {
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
        return gl(t), t.subtreeFlags &= -33554433, vc(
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
            l[Kl] = t, l = !!(l.nodeValue === u || e !== null && e.suppressHydrationWarning === !0 || m0(l.nodeValue, u)), l || pu(t, !0);
          } else
            l = Wa(l).createTextNode(
              e
            ), l[Kl] = t, t.stateNode = l;
        }
        return gl(t), null;
      case 31:
        if (u = t.memoizedState, l === null || l.memoizedState !== null) {
          if (e = qe(t), u !== null) {
            if (l === null) {
              if (!e) throw Error(r(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(557));
              l[Kl] = t;
            } else
              ue(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            gl(t), l = !1;
          } else
            u = Of(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), l = !0;
          if (!l)
            return t.flags & 256 ? (Tt(t), t) : (Tt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return gl(t), null;
      case 13:
        if (e = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (a = qe(t), e !== null && e.dehydrated !== null) {
            if (l === null) {
              if (!a) throw Error(r(318));
              if (a = t.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(r(317));
              a[Kl] = t;
            } else
              ue(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            gl(t), a = !1;
          } else
            a = Of(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return t.flags & 256 ? (Tt(t), t) : (Tt(t), null);
        }
        return Tt(t), (t.flags & 128) !== 0 ? (t.lanes = u, t) : (u = e !== null, l = l !== null && l.memoizedState !== null, u && (e = t.child, a = null, e.alternate !== null && e.alternate.memoizedState !== null && e.alternate.memoizedState.cachePool !== null && (a = e.alternate.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== a && (e.flags |= 2048)), u !== l && u && (t.child.flags |= 8192), ai(t, t.updateQueue), gl(t), null);
      case 4:
        return _e(), l === null && Wc(t.stateNode.containerInfo), t.flags |= 67108864, gl(t), null;
      case 10:
        return du(t.type), gl(t), null;
      case 19:
        if (Gf(t), e = t.memoizedState, e === null) return gl(t), null;
        if (a = (t.flags & 128) !== 0, n = e.rendering, n === null)
          if (a) xa(e, !1);
          else {
            if (Nl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Vn(l), n !== null) {
                  for (t.flags |= 128, xa(e, !1), l = n.updateQueue, t.updateQueue = l, ai(t, l), t.subtreeFlags = 0, l = u, u = t.child; u !== null; )
                    Qo(u, l), u = u.sibling;
                  return Ha(
                    t,
                    $l.current & 1 | 2
                  ), w && ru(t, e.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            e.tail !== null && ht() > hi && (t.flags |= 128, a = !0, xa(e, !1), t.lanes = 4194304);
          }
        else {
          if (!a)
            if (l = Vn(n), l !== null) {
              if (t.flags |= 128, a = !0, l = l.updateQueue, t.updateQueue = l, ai(t, l), xa(e, !0), e.tail === null && e.tailMode !== "collapsed" && e.tailMode !== "visible" && !n.alternate && !w)
                return gl(t), null;
            } else
              2 * ht() - e.renderingStartTime > hi && u !== 536870912 && (t.flags |= 128, a = !0, xa(e, !1), t.lanes = 4194304);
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
          return e.rendering = l, e.tail = l.sibling, e.renderingStartTime = ht(), l.sibling = null, n = $l.current, n = a ? n & 1 | 2 : n & 1, e.tailMode === "visible" || e.tailMode === "collapsed" || !u || w ? Ha(t, n) : (u = n, yl(wl, t), yl($l, u), tt === null && (tt = t)), w && ru(t, e.treeForkCount), l;
        }
        return gl(t), null;
      case 22:
      case 23:
        return Tt(t), Bf(), e = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== e && (t.flags |= 8192) : e && (t.flags |= 8192), e ? (u & 536870912) !== 0 && (t.flags & 128) === 0 && (gl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : gl(t), u = t.updateQueue, u !== null && ai(t, u.retryQueue), u = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== u && (t.flags |= 2048), l !== null && Ll(fe), null;
      case 24:
        return u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), du(pl), gl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, gl(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function fy(l, t) {
    switch (zf(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return du(pl), _e(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return sn(t), null;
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
        return Gf(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return _e(), null;
      case 10:
        return du(t.type), null;
      case 22:
      case 23:
        return Tt(t), Bf(), l !== null && Ll(fe), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return du(pl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function vm(l, t) {
    switch (zf(t), t.tag) {
      case 3:
        du(pl), _e();
        break;
      case 26:
      case 27:
      case 5:
        sn(t);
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
        Gf(t);
        break;
      case 10:
        du(t.type);
        break;
      case 22:
      case 23:
        Tt(t), Bf(), l !== null && Ll(fe);
        break;
      case 24:
        du(pl);
    }
  }
  function Ga(l, t) {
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
      ol(t, t.return, f);
    }
  }
  function Yu(l, t, u) {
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
              var c = u, v = f;
              try {
                v();
              } catch (S) {
                ol(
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
      ol(t, t.return, S);
    }
  }
  function ym(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var u = l.stateNode;
      try {
        ar(t, u);
      } catch (e) {
        ol(l, l.return, e);
      }
    }
  }
  function hm(l, t, u) {
    u.props = me(
      l.type,
      l.memoizedProps
    ), u.state = l.memoizedState;
    try {
      u.componentWillUnmount();
    } catch (e) {
      ol(l, t, e);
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
            (a.ref === null || a.ref.name !== n) && (a.ref = z0(n)), e = a.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new At(l);
              _(
                l.child,
                !1,
                Iy,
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
      ol(l, t, f);
    }
  }
  function Wl(l, t) {
    var u = l.ref, e = l.refCleanup;
    if (u !== null)
      if (typeof e == "function")
        try {
          e();
        } catch (a) {
          ol(l, t, a);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof u == "function")
        try {
          u(null);
        } catch (a) {
          ol(l, t, a);
        }
      else u.current = null;
  }
  function ni(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var u = 0; u < t.length; u++)
        M0(
          l.stateNode,
          t[u]
        );
  }
  function gm(l) {
    for (var t = l.return; t !== null && (hc(t) && M0(l.stateNode, t.stateNode), !yc(t)); )
      t = t.return;
  }
  function Qa(l) {
    for (var t = l.return; t !== null && (hc(t) && ky(l.stateNode, t.stateNode), !yc(t)); )
      t = t.return;
  }
  function yc(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function hc(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function gc(l) {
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
      ol(l, l.return, a);
    }
  }
  function Sc(l, t, u) {
    try {
      var e = l.stateNode;
      Hy(e, l.type, u, t), e[st] = t;
    } catch (a) {
      ol(l, l.return, a);
    }
  }
  function Sm(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Vu(l.type) || l.tag === 4;
  }
  function _c(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || Sm(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Vu(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function bc(l, t, u, e) {
    var a = l.tag;
    if (a === 5 || a === 6)
      a = l.stateNode, t ? (u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u).insertBefore(a, t) : (t = u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u, t.appendChild(a), u = u._reactRootContainer, u != null || t.onclick !== null || (t.onclick = wt)), ni(l, e), el = !0;
    else if (a !== 4 && (a === 27 && (ni(l, e), e = null, Vu(l.type) && (u = l.stateNode, t = null)), l = l.child, l !== null))
      for (bc(
        l,
        t,
        u,
        e
      ), l = l.sibling; l !== null; )
        bc(
          l,
          t,
          u,
          e
        ), l = l.sibling;
  }
  function ii(l, t, u, e) {
    var a = l.tag;
    if (a === 5 || a === 6)
      a = l.stateNode, t ? u.insertBefore(a, t) : u.appendChild(a), ni(l, e), el = !0;
    else if (a !== 4 && (a === 27 && (ni(l, e), e = null, Vu(l.type) && (u = l.stateNode)), l = l.child, l !== null))
      for (ii(
        l,
        t,
        u,
        e
      ), l = l.sibling; l !== null; )
        ii(
          l,
          t,
          u,
          e
        ), l = l.sibling;
  }
  function _m(l) {
    var t = l.stateNode, u = l.memoizedProps;
    try {
      for (var e = l.type, a = t.attributes; a.length; )
        t.removeAttributeNode(a[0]);
      Fl(t, e, u), t[Kl] = l, t[st] = u;
    } catch (n) {
      ol(l, l.return, n);
    }
  }
  var fi = !1, Et = null;
  function bm(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (fi = !0);
  }
  var It = null;
  function Tm() {
    var l = It;
    return It = null, l;
  }
  var rt = 0;
  function Ve(l, t, u, e, a) {
    return rt = 0, Em(
      l.child,
      t,
      u,
      e,
      a
    );
  }
  function Em(l, t, u, e, a) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (e !== null) {
          var f = es(i);
          e.push(f), f.view && (n = !0);
        } else
          n || es(i).view && (n = !0);
        fi = !0, T0(
          i,
          rt === 0 ? t : t + "_" + rt,
          u
        ), rt++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && a || Em(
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
      l.tag === 5 ? E0(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || kt(
        l.child,
        t
      )), l = l.sibling;
  }
  function ci(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (ci(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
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
  function Tc(l, t) {
    if (l.tag === 30) {
      var u = l.stateNode, e = l.memoizedProps, a = cu(e, u), n = su(
        e.default,
        u.paired ? e.share : e.enter
      );
      n !== "none" ? Ve(l, a, n, null, !1) ? (ci(l), u.paired || t || Ie(l, e.onEnter)) : kt(l.child, !1) : ci(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Tc(l, t), l = l.sibling;
    else ci(l);
  }
  function Ec(l) {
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
            Ec(l);
          }
          l = l.sibling;
        }
    }
  }
  function zc(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, u = cu(t, l.stateNode), e = Et !== null ? Et.get(u) : void 0, a = su(
        t.default,
        e !== void 0 ? t.share : t.exit
      );
      a !== "none" && (Ve(l, u, a, null, !1) ? e !== void 0 ? (a = l.stateNode, e.paired = a, a.paired = e, Et.delete(u), Ie(l, t.onShare)) : Ie(l, t.onExit) : kt(l.child, !1)), Et !== null && Ec(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        zc(l), l = l.sibling;
    else
      Et !== null && Ec(l);
  }
  function zm(l) {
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
        (l.subtreeFlags & 33554432) !== 0 && zm(l);
      l = l.sibling;
    }
  }
  function Nc(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, kt(l.child, !1));
          }
          Nc(l);
        }
        l = l.sibling;
      }
  }
  function si(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, kt(l.child, !1), Nc(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        si(l), l = l.sibling;
    else Nc(l);
  }
  function Nm(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? kt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Nm(l), l = l.sibling;
  }
  function Oc(l, t, u, e, a, n, i) {
    for (var f = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (n !== null && rt < n.length) {
          var v = n[rt], S = es(c);
          (v.view || S.view) && (f = !0);
          var T;
          if (T = (l.flags & 4) === 0)
            if (S.clip) T = !0;
            else {
              T = v.rect;
              var m = S.rect;
              T = T.y !== m.y || T.x !== m.x || T.height !== m.height || T.width !== m.width;
            }
          T && (l.flags |= 4), S.abs ? S = !v.abs : (v = v.rect, S = S.rect, S = v.height !== S.height || v.width !== S.width), S && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && T0(
          c,
          rt === 0 ? u : u + "_" + rt,
          a
        ), f && (l.flags & 4) !== 0 || (It === null && (It = []), It.push(
          c,
          rt === 0 ? e : e + "_" + rt,
          t.memoizedProps
        )), rt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : Oc(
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
  function Om(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var u = l.memoizedProps, e = l.stateNode, a = cu(u, e), n = su(u.default, u.update), i;
        i = l.memoizedState, l.memoizedState = null, e = l;
        var f = l.child;
        rt = 0, a = Oc(
          e,
          f,
          a,
          a,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && a && Ie(l, u.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Om(l);
      l = l.sibling;
    }
  }
  var Gl = !1, fl = !1, Pt = !1, Ac = !1, Am = typeof WeakSet == "function" ? WeakSet : Set, Ql = null, lu = !1, Xa = !1, oi = !1, pc = !1;
  function cy(l, t, u) {
    if (l = l.containerInfo, kc = fa, l = Uo(l), df(l)) {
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
            var f = 0, c = -1, v = -1, S = 0, T = 0, m = l, g = null;
            t: for (; ; ) {
              for (var N; m !== e || n !== 0 && m.nodeType !== 3 || (c = f + n), m !== i || a !== 0 && m.nodeType !== 3 || (v = f + a), m.nodeType === 3 && (f += m.nodeValue.length), (N = m.firstChild) !== null; )
                g = m, m = N;
              for (; ; ) {
                if (m === l) break t;
                if (g === e && ++S === n && (c = f), g === i && ++T === a && (v = f), (N = m.nextSibling) !== null) break;
                m = g, g = m.parentNode;
              }
              m = N;
            }
            e = c === -1 || v === -1 ? null : { start: c, end: v };
          } else e = null;
        }
      e = e || { start: 0, end: 0 };
    } else e = null;
    for (Pc = { focusedElem: l, selectionRange: e }, fa = !1, u = (u & 335544064) === u, Ql = t, t = u ? 9270 : 1024; Ql !== null; ) {
      if (l = Ql, u && (e = l.deletions, e !== null))
        for (n = 0; n < e.length; n++)
          u && zc(e[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        u && bm(l), ri(u);
      else {
        if (l.tag === 22) {
          if (e = l.alternate, l.memoizedState !== null) {
            e !== null && e.memoizedState === null && u && zc(e), ri(u);
            continue;
          } else if (e !== null && e.memoizedState !== null) {
            u && bm(l), ri(u);
            continue;
          }
        }
        e = l.child, (l.subtreeFlags & t) !== 0 && e !== null ? (e.return = l, Ql = e) : (u && zm(l), ri(u));
      }
    }
    Et = null;
  }
  function ri(l) {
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
              ol(t, t.return, f);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (e = t.stateNode.containerInfo, u = e.nodeType, u === 9)
              is(e);
            else if (u === 1)
              switch (e.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  is(e);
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
  function pm(l, t, u) {
    var e = u.flags;
    switch (u.tag) {
      case 0:
      case 11:
      case 15:
        tu(l, u), e & 4 && Ga(5, u);
        break;
      case 1:
        if (tu(l, u), e & 4)
          if (l = u.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              ol(u, u.return, i);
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
              ol(
                u,
                u.return,
                i
              );
            }
          }
        e & 64 && ym(u), e & 512 && Ft(u, u.return);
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
            ar(l, t);
          } catch (i) {
            ol(u, u.return, i);
          }
        }
        break;
      case 27:
        t === null && e & 4 && _m(u);
      case 26:
      case 5:
        tu(l, u), t === null && e & 4 && gc(u), e & 512 && Ft(u, u.return);
        break;
      case 12:
        tu(l, u);
        break;
      case 31:
        tu(l, u), e & 4 && Cm(l, u);
        break;
      case 13:
        tu(l, u), e & 4 && Rm(l, u), e & 64 && (l = u.memoizedState, l !== null && (l = l.dehydrated, l !== null && (u = by.bind(
          null,
          u
        ), th(l, u))));
        break;
      case 22:
        if (e = u.memoizedState !== null || Gl, !e) {
          var n = t !== null && t.memoizedState !== null || fl;
          t = Gl, a = fl, Gl = e, (fl = n) && !a ? (e = 2, (u.subtreeFlags & 8772) !== 0 && (e |= 1), Zt(
            l,
            u,
            e
          )) : tu(l, u), Gl = t, fl = a;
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
  function Dc(l, t) {
    for (l = l.child; l !== null; )
      Dm(l, t), l = l.sibling;
  }
  function Dm(l, t) {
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
          ol(l, l.return, c);
        }
        Mc(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, el = !0;
        } catch (c) {
          ol(l, l.return, c);
        }
        break;
      case 18:
        try {
          var f = l.stateNode;
          t ? b0(f, !0) : b0(l.stateNode, !1);
        } catch (c) {
          ol(l, l.return, c);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Dc(l, t);
        break;
      default:
        Dc(l, t);
    }
  }
  function Mc(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var u = l, e = t;
          switch (u.tag) {
            case 4:
              Dm(u, e);
              break l;
            case 22:
              u.memoizedState === null && Mc(u, e);
              break l;
            default:
              Mc(u, e);
          }
        }
        l = l.sibling;
      }
  }
  function Mm(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Mm(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && hn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Sl = null, mt = !1;
  function Qt(l, t, u) {
    for (u = u.child; u !== null; )
      Um(l, t, u), u = u.sibling;
  }
  function Um(l, t, u) {
    if (gt && typeof gt.onCommitFiberUnmount == "function")
      try {
        gt.onCommitFiberUnmount(oa, u);
      } catch {
      }
    switch (u.tag) {
      case 26:
        fl || Wl(u, t), Qt(
          l,
          t,
          u
        ), u.memoizedState ? u.memoizedState.count-- : u.stateNode && !fl && (u = u.stateNode, u.parentNode.removeChild(u));
        break;
      case 27:
        fl || Wl(u, t), Qa(u);
        var e = Sl, a = mt;
        Vu(u.type) && (Sl = u.stateNode, mt = !1), Qt(
          l,
          t,
          u
        ), j0(
          u.stateNode,
          u.type,
          u.memoizedProps
        ), Sl = e, mt = a;
        break;
      case 5:
        fl || Wl(u, t), Qa(u);
      case 6:
        if (u.tag === 6 && Qa(u), e = Sl, a = mt, Sl = null, Qt(
          l,
          t,
          u
        ), Sl = e, mt = a, Sl !== null)
          if (mt)
            try {
              (Sl.nodeType === 9 ? Sl.body : Sl.nodeName === "HTML" ? Sl.ownerDocument.body : Sl).removeChild(u.stateNode), el = !0;
            } catch (n) {
              ol(
                u,
                t,
                n
              );
            }
          else
            try {
              Sl.removeChild(u.stateNode), el = !0;
            } catch (n) {
              ol(
                u,
                t,
                n
              );
            }
        break;
      case 18:
        Sl !== null && (mt ? (l = Sl, _0(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          u.stateNode
        ), ca(l)) : _0(Sl, u.stateNode));
        break;
      case 4:
        e = Sl, a = mt, Sl = u.stateNode.containerInfo, mt = !0, Qt(
          l,
          t,
          u
        ), Sl = e, mt = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Yu(2, u, t), fl || Yu(4, u, t), Qt(
          l,
          t,
          u
        );
        break;
      case 1:
        fl || (Wl(u, t), e = u.stateNode, typeof e.componentWillUnmount == "function" && hm(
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
        fl = (e = fl) || u.memoizedState !== null, Qt(
          l,
          t,
          u
        ), fl = e;
        break;
      case 30:
        Wl(u, t), Qt(
          l,
          t,
          u
        );
        break;
      case 7:
        fl || Wl(u, t), Qt(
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
  function Cm(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        ca(l);
      } catch (u) {
        ol(t, t.return, u);
      }
    }
  }
  function Rm(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ca(l);
      } catch (u) {
        ol(t, t.return, u);
      }
  }
  function sy(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Am()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Am()), t;
      default:
        throw Error(r(435, l.tag));
    }
  }
  function mi(l, t) {
    var u = sy(l);
    t.forEach(function(e) {
      if (!u.has(e)) {
        u.add(e);
        var a = Ty.bind(null, l, e);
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
                Sl = c.stateNode, mt = !1;
                break l;
              }
              break;
            case 5:
              Sl = c.stateNode, mt = !1;
              break l;
            case 3:
            case 4:
              Sl = c.stateNode.containerInfo, mt = !0;
              break l;
          }
          c = c.return;
        }
        if (Sl === null) throw Error(r(160));
        Um(i, f, n), Sl = null, mt = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Hm(t, l, u), t = t.sibling;
  }
  var Xt = null;
  function Hm(l, t, u) {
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
        it(t, l, u), ft(l), a & 4 && (Yu(3, l, l.return), Ga(3, l), Yu(5, l, l.return));
        break;
      case 1:
        it(t, l, u), ft(l), a & 512 && (fl || e === null || Wl(e, e.return)), a & 64 && Gl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (u = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = u === null ? t : u.concat(t))));
        break;
      case 26:
        if (n = Xt, it(t, l, u), ft(l), a & 512 && (fl || e === null || Wl(e, e.return)), a & 4)
          if (a = e !== null ? e.memoizedState : null, u = l.memoizedState, e === null)
            if (u === null)
              if (l.stateNode === null)
                if (Gl)
                  l.stateNode = h0(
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
                        e = a.getElementsByTagName("title")[0], (!e || e[da] || e[Kl] || e.namespaceURI === "http://www.w3.org/2000/svg" || e.hasAttribute("itemprop")) && (e = a.createElement(t), a.head.insertBefore(
                          e,
                          a.querySelector("head > title")
                        )), Fl(e, t, u), e[Kl] = l, Bl(e), t = e;
                        break l;
                      case "link":
                        if (n = Q0(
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
                        e = a.createElement(t), Fl(e, t, u), a.head.appendChild(e);
                        break;
                      case "meta":
                        if (n = Q0(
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
                        e = a.createElement(t), Fl(e, t, u), a.head.appendChild(e);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    e[Kl] = l, Bl(e), t = e;
                  }
                  l.stateNode = t;
                }
              else
                Gl || ds(n, l.type, l.stateNode);
            else
              l.stateNode = G0(
                n,
                u,
                l.memoizedProps
              );
          else
            a !== u ? (a === null ? (t = e.stateNode, t === null || fl || t.parentNode.removeChild(t)) : a.count--, u === null ? Gl || ds(n, l.type, l.stateNode) : G0(n, u, l.memoizedProps)) : u === null && l.stateNode !== null && Sc(
              l,
              l.memoizedProps,
              e.memoizedProps
            );
        break;
      case 27:
        it(t, l, u), ft(l), a & 512 && (fl || e === null || Wl(e, e.return)), e !== null && a & 4 && Sc(
          l,
          l.memoizedProps,
          e.memoizedProps
        );
        break;
      case 5:
        if (n = Pt, Pt = !1, it(t, l, u), Pt = n, ft(l), a & 512 && (fl || e === null || Wl(e, e.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Oe(t, ""), el = !0;
          } catch (S) {
            ol(l, l.return, S);
          }
        }
        a & 4 && l.stateNode != null && (t = l.memoizedProps, Sc(
          l,
          t,
          e !== null ? e.memoizedProps : t
        )), a & 1024 && (Ac = !0);
        break;
      case 6:
        if (it(t, l, u), ft(l), a & 4) {
          if (l.stateNode === null)
            throw Error(r(162));
          t = l.memoizedProps, u = l.stateNode;
          try {
            u.nodeValue = t, el = !0;
          } catch (S) {
            ol(l, l.return, S);
          }
        }
        break;
      case 3:
        if (el = !1, pi = null, n = Xt, Xt = Fa(t.containerInfo), it(t, l, u), Xt = n, ft(l), a & 4 && e !== null && e.memoizedState.isDehydrated)
          try {
            ca(t.containerInfo);
          } catch (S) {
            ol(l, l.return, S);
          }
        Ac && (Ac = !1, jm(l)), el = !1;
        break;
      case 4:
        a = Pt, Pt = Gl, e = Ps(), n = Xt, Xt = Fa(
          l.stateNode.containerInfo
        ), it(t, l, u), ft(l), Xt = n, el && Xa && (oi = !0), el = e, Pt = a;
        break;
      case 12:
        it(t, l, u), ft(l);
        break;
      case 31:
        it(t, l, u), ft(l), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mi(l, t)));
        break;
      case 13:
        it(t, l, u), ft(l), l.child.flags & 8192 && l.memoizedState !== null != (e !== null && e.memoizedState !== null) && (yi = ht()), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mi(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = e !== null && e.memoizedState !== null;
        var f = Gl, c = fl, v = Pt;
        Gl = f || n, Pt = v || n, fl = c || i, it(t, l, u), fl = c, Pt = v, Gl = f, ft(l), a & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || e === null || i || Gl || fl || (t = i || fl, u = Gl, e = fl, Gl = n || Gl, fl = t, Bu(l, 2), Gl = u, fl = e), !n && Pt || Dc(l, n)), a & 4 && (t = l.updateQueue, t !== null && (u = t.retryQueue, u !== null && (t.retryQueue = null, mi(l, u))));
        break;
      case 19:
        it(t, l, u), ft(l), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mi(l, t)));
        break;
      case 30:
        a & 512 && (fl || e === null || Wl(e, e.return)), a = Ps(), n = Xa, i = (u & 335544064) === u, f = l.memoizedProps, Xa = i && su(
          f.default,
          f.update
        ) !== "none", it(t, l, u), ft(l), i && e !== null && el && (l.flags |= 4), Xa = n, el = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (fl || e === null || Wl(e, e.return)), e && e.stateNode !== null && (e.stateNode._fragmentFiber = l);
      default:
        it(t, l, u), ft(l);
    }
  }
  function ft(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var u, e = l.return; e !== null; ) {
          if (Sm(e)) {
            u = e;
            break;
          }
          e = e.return;
        }
        e = null;
        for (var a = l.return; a !== null; ) {
          if (hc(a)) {
            var n = a.stateNode;
            e === null ? e = [n] : e.push(n);
          }
          if (yc(a)) break;
          a = a.return;
        }
        var i = e;
        if (u == null) throw Error(r(160));
        switch (u.tag) {
          case 27:
            var f = u.stateNode, c = _c(l);
            ii(
              l,
              c,
              f,
              i
            );
            break;
          case 5:
            var v = u.stateNode;
            u.flags & 32 && (Oe(v, ""), u.flags &= -33);
            var S = _c(l);
            ii(
              l,
              S,
              v,
              i
            );
            break;
          case 3:
          case 4:
            var T = u.stateNode.containerInfo, m = _c(l);
            bc(
              l,
              m,
              T,
              i
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (g) {
        ol(l, l.return, g);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function jm(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        jm(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, fa = !0, t.reset(), fa = !1), l = l.sibling;
      }
  }
  function Le(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        qm(t, l), t = t.sibling;
    else Om(t);
  }
  function qm(l, t) {
    var u = l.alternate;
    if (u === null) Tc(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (pc = lu = !1, Tm(), Le(t, l), !lu && !oi) {
            if (l = It, l !== null)
              for (var e = 0; e < l.length; e += 3) {
                u = l[e];
                var a = l[e + 1];
                E0(u, l[e + 2]), u = u.ownerDocument.documentElement, u !== null && u.animate(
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
            )), pc = !0;
          }
          It = null;
          break;
        case 5:
          Le(t, l);
          break;
        case 4:
          e = lu, lu = !1, Le(t, l), lu && (oi = !0), lu = e;
          break;
        case 22:
          l.memoizedState === null && (u.memoizedState !== null ? Tc(l, !1) : Le(t, l));
          break;
        case 30:
          e = lu, a = Tm(), lu = !1, Le(t, l), lu && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = cu(n, i), i = cu(u.memoizedProps, i);
          var f = su(n.default, n.update);
          f === "none" ? t = !1 : (n = u.memoizedState, u.memoizedState = null, u = l.child, rt = 0, t = Oc(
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
        pm(l, t.alternate, t), t = t.sibling;
  }
  function Bu(l, t) {
    for (l = l.child; l !== null; ) {
      var u = l, e = t;
      switch (u.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Yu(4, u, u.return), Bu(
            u,
            e
          );
          break;
        case 1:
          Wl(u, u.return);
          var a = u.stateNode;
          typeof a.componentWillUnmount == "function" && hm(
            u,
            u.return,
            a
          ), Bu(
            u,
            e
          );
          break;
        case 27:
          (e & 2) !== 0 && j0(
            u.stateNode,
            u.type,
            u.memoizedProps
          );
        case 5:
          Wl(u, u.return), u.tag !== 5 && u.tag !== 27 || Qa(u), Bu(
            u,
            e
          );
          break;
        case 6:
          Qa(u);
          break;
        case 26:
          Wl(u, u.return), a = u.stateNode, u.memoizedState !== null || a === null || fl || a.parentNode.removeChild(a), Bu(
            u,
            e
          );
          break;
        case 22:
          u.memoizedState === null && Bu(
            u,
            e
          );
          break;
        case 30:
          Wl(u, u.return), Bu(
            u,
            e
          );
          break;
        case 7:
          Wl(u, u.return);
        default:
          Bu(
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
          ), Ga(4, n);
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
              ol(e, e.return, S);
            }
          if (e = n, a = e.updateQueue, a !== null) {
            var c = e.stateNode;
            try {
              var v = a.shared.hiddenCallbacks;
              if (v !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < v.length; a++)
                  er(v[a], c);
            } catch (S) {
              ol(e, e.return, S);
            }
          }
          f && i & 64 && ym(n), Ft(n, n.return);
          break;
        case 27:
          (u & 2) !== 0 && _m(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || gm(n), Zt(
            a,
            n,
            u
          ), f && e === null && i & 4 && gc(n), Ft(n, n.return);
          break;
        case 6:
          gm(n);
          break;
        case 26:
          c = n.stateNode, n.memoizedState !== null || c === null || Gl || ds(
            Fa(c.ownerDocument),
            n.type,
            c
          ), Zt(
            a,
            n,
            u
          ), f && e === null && i & 4 && gc(n), Ft(n, n.return);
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
          ), f && i & 4 && Cm(a, n);
          break;
        case 13:
          Zt(
            a,
            n,
            u
          ), f && i & 4 && Rm(a, n);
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
  function Uc(l, t) {
    var u = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== u && (l != null && l.refCount++, u != null && Aa(u));
  }
  function Cc(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Aa(l));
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
    a && t.alternate === null && t.return !== null && t.return.alternate !== null && si(t);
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
        ), n & 2048 && Ga(9, t);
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
        ), a && pc && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Aa(n)));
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
          } catch (v) {
            ol(t, t.return, v);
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
        i = t.stateNode, f = t.alternate, t.memoizedState !== null ? (a && f !== null && f.memoizedState === null && si(f), i._visibility & 2 ? qt(
          l,
          t,
          u,
          e
        ) : Za(
          l,
          t
        )) : (a && f !== null && f.memoizedState !== null && si(t), i._visibility & 2 ? qt(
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
        ))), n & 2048 && Uc(f, t);
        break;
      case 24:
        qt(
          l,
          t,
          u,
          e
        ), n & 2048 && Cc(t.alternate, t);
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
      var n = l, i = t, f = u, c = e, v = i.flags;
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
          ), Ga(8, i);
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
          ) : Za(
            n,
            i
          ) : (S._visibility |= 2, Ke(
            n,
            i,
            f,
            c,
            a
          )), a && v & 2048 && Uc(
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
          ), a && v & 2048 && Cc(i.alternate, i);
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
  function Za(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var u = l, e = t, a = e.flags;
        switch (e.tag) {
          case 22:
            Za(u, e), a & 2048 && Uc(
              e.alternate,
              e
            );
            break;
          case 24:
            Za(u, e), a & 2048 && Cc(e.alternate, e);
            break;
          default:
            Za(u, e);
        }
        t = t.sibling;
      }
  }
  var de = 8192;
  function ve(l, t, u) {
    if (l.subtreeFlags & de)
      for (l = l.child; l !== null; )
        Bm(
          l,
          t,
          u
        ), l = l.sibling;
  }
  function Bm(l, t, u) {
    switch (l.tag) {
      case 26:
        ve(
          l,
          t,
          u
        ), l.flags & de && (l.memoizedState !== null ? yh(
          u,
          Xt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && L0(u, l)));
        break;
      case 5:
        ve(
          l,
          t,
          u
        ), l.flags & de && (l = l.stateNode, (t & 335544128) === t && L0(u, l));
        break;
      case 3:
      case 4:
        var e = Xt;
        Xt = Fa(l.stateNode.containerInfo), ve(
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
  function xm(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Va(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var e = t[u];
          Ql = e, Qm(
            e,
            l
          );
        }
      xm(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Gm(l), l = l.sibling;
  }
  function Gm(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Va(l), l.flags & 2048 && Yu(9, l, l.return);
        break;
      case 3:
        Va(l);
        break;
      case 12:
        Va(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, di(l)) : Va(l);
        break;
      default:
        Va(l);
    }
  }
  function di(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var u = 0; u < t.length; u++) {
          var e = t[u];
          Ql = e, Qm(
            e,
            l
          );
        }
      xm(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Yu(8, t, t.return), di(t);
          break;
        case 22:
          u = t.stateNode, u._visibility & 2 && (u._visibility &= -3, di(t));
          break;
        default:
          di(t);
      }
      l = l.sibling;
    }
  }
  function Qm(l, t) {
    for (; Ql !== null; ) {
      var u = Ql;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Yu(8, u, t);
          break;
        case 23:
        case 22:
          if (u.memoizedState !== null && u.memoizedState.cachePool !== null) {
            var e = u.memoizedState.cachePool.pool;
            e != null && e.refCount++;
          }
          break;
        case 24:
          Aa(u.memoizedState.cache);
      }
      if (e = u.child, e !== null) e.return = u, Ql = e;
      else
        l: for (u = l; Ql !== null; ) {
          e = Ql;
          var a = e.sibling, n = e.return;
          if (Mm(e), e === u) {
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
  var oy = {
    getCacheForType: function(l) {
      var t = Jl(pl), u = t.data.get(l);
      return u === void 0 && (u = l(), t.data.set(l, u)), u;
    },
    cacheSignal: function() {
      return Jl(pl).controller.signal;
    }
  }, ry = typeof WeakMap == "function" ? WeakMap : Map, il = 0, vl = null, $ = null, F = 0, sl = 0, zt = null, xu = !1, Je = !1, Rc = !1, Su = 0, Nl = 0, Gu = 0, ye = 0, vi = 0, Nt = 0, we = 0, La = null, dt = null, Hc = !1, yi = 0, Xm = 0, hi = 1 / 0, gi = null, Qu = null, _l = 0, Vt = null, he = null, uu = 0, jc = 0, qc = null, Zm = null, $e = null, We = null, Fe = null, Ka = 0, Si = null;
  function Ot() {
    return (il & 2) !== 0 && F !== 0 ? F & -F : U.T !== null ? Kc() : Ls();
  }
  function Vm() {
    if (Nt === 0)
      if ((F & 536870912) === 0 || w) {
        var l = mn;
        mn <<= 1, (mn & 3932160) === 0 && (mn = 262144), Nt = l;
      } else Nt = 536870912;
    return l = wl.current, l !== null && (l.flags |= 32), Nt;
  }
  function Ie(l, t) {
    if (t != null) {
      var u = l.stateNode, e = u.ref;
      e === null && (e = u.ref = z0(
        cu(l.memoizedProps, u)
      )), We === null && (We = []), We.push(t.bind(null, e));
    }
  }
  function vt(l, t, u) {
    (l === vl && (sl === 2 || sl === 9) || l.cancelPendingCommit !== null) && (ke(l, 0), Xu(
      l,
      F,
      Nt,
      !1
    )), ma(l, u), ((il & 2) === 0 || l !== vl) && (l === vl && ((il & 2) === 0 && (ye |= u), Nl === 4 && Xu(
      l,
      F,
      Nt,
      !1
    )), eu(l));
  }
  function Lm(l, t, u) {
    if ((il & 6) !== 0) throw Error(r(327));
    var e = !u && (t & 127) === 0 && (t & l.expiredLanes) === 0 || ra(l, t), a = e ? vy(l, t) : Bc(l, t, !0), n = e;
    do {
      if (a === 0) {
        Je && !e && Xu(l, t, 0, !1);
        break;
      } else {
        if (u = l.current.alternate, n && !my(u)) {
          a = Bc(l, t, !1), n = !1;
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
              a = La;
              var c = f.current.memoizedState.isDehydrated;
              if (c && (ke(f, i).flags |= 256), i = Bc(
                f,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Rc && !c) {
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
                Nt,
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
          if ((t & 62914560) === t && (a = yi + 300 - ht(), 10 < a)) {
            if (Xu(
              e,
              t,
              Nt,
              !xu
            ), vn(e, 0, !0) !== 0) break l;
            uu = t, e.timeoutHandle = us(
              Km.bind(
                null,
                e,
                u,
                dt,
                gi,
                Hc,
                t,
                Nt,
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
          Km(
            e,
            u,
            dt,
            gi,
            Hc,
            t,
            Nt,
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
  function Km(l, t, u, e, a, n, i, f, c, v, S, T, m, g) {
    l.timeoutHandle = -1;
    var N = t.subtreeFlags, M = (n & 335544064) === n;
    if (T = null, (M || N & 8192 || (N & 16785408) === 16785408) && (T = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: wt
    }, Et = null, Bm(
      t,
      n,
      T
    ), M && (N = T, M = l.containerInfo, M = (M.nodeType === 9 ? M : M.ownerDocument).__reactViewTransition, M != null && (N.count++, N.waitingForViewTransition = !0, N = Pa.bind(N), M.finished.then(N, N))), N = (n & 62914560) === n ? yi - ht() : (n & 4194048) === n ? Xm - ht() : 0, N = hh(
      T,
      N
    ), N !== null)) {
      uu = n, l.cancelPendingCommit = N(
        Pm.bind(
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
          v,
          S,
          T,
          null,
          m,
          g
        )
      ), Xu(l, n, i, !v);
      return;
    }
    Pm(
      l,
      t,
      n,
      u,
      e,
      a,
      i,
      f,
      c,
      v,
      S,
      T
    );
  }
  function my(l) {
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
    t = Gs(l, t), t &= ~vi, t &= ~ye, l.suspendedLanes |= t, l.pingedLanes &= ~t, e && (l.warmLanes |= t), e = l.expirationTimes;
    for (var a = t; 0 < a; ) {
      var n = 31 - St(a), i = 1 << n;
      e[n] = -1, a &= ~i;
    }
    u !== 0 && Xs(l, u, t);
  }
  function _i() {
    return (il & 6) === 0 ? (Ja(0), !1) : !0;
  }
  function Yc() {
    if ($ !== null) {
      if (sl === 0)
        var l = $.return;
      else
        l = $, mu = ee = null, Lf(l), xe = null, Ma = 0, l = $;
      for (; l !== null; )
        vm(l.alternate, l), l = l.return;
      $ = null;
    }
  }
  function ke(l, t) {
    var u = l.timeoutHandle;
    return u !== -1 && (l.timeoutHandle = -1, Yy(u)), u = l.cancelPendingCommit, u !== null && (l.cancelPendingCommit = null, u()), uu = 0, Yc(), vl = l, $ = u = ou(l.current, null), F = t, sl = 0, zt = null, xu = !1, Je = ra(l, t), Rc = !1, we = Nt = vi = ye = Gu = Nl = 0, dt = La = null, Hc = !1, Su = Gs(l, t), pn(), u;
  }
  function Jm(l, t) {
    V = null, U.H = kn, t === Be || t === xn ? (t = Po(), sl = 3) : t === Cf ? (t = Po(), sl = 4) : sl = t === nc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, zt = t, $ === null && (Nl = 1, Pn(
      l,
      Ct(t, l.current)
    ));
  }
  function wm() {
    var l = wl.current;
    return l === null ? !0 : (F & 4194048) === F ? tt === null : (F & 62914560) === F || (F & 536870912) !== 0 ? l === tt : !1;
  }
  function $m() {
    var l = U.H;
    return U.H = kn, l === null ? kn : l;
  }
  function Wm() {
    var l = U.A;
    return U.A = oy, l;
  }
  function bi() {
    Nl = 4, xu || (F & 4194048) !== F && wl.current !== null || (Je = !0), (Gu & 134217727) === 0 && (ye & 134217727) === 0 || vl === null || Xu(
      vl,
      F,
      Nt,
      !1
    );
  }
  function Bc(l, t, u) {
    var e = il;
    il |= 2;
    var a = $m(), n = Wm();
    (vl !== l || F !== t) && (gi = null, ke(l, t)), t = !1;
    var i = Nl;
    l: do
      try {
        if (sl !== 0 && $ !== null) {
          var f = $, c = zt;
          switch (sl) {
            case 8:
              Yc(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              wl.current === null && (t = !0);
              var v = sl;
              if (sl = 0, zt = null, Pe(l, f, c, v), u && Je) {
                i = 0;
                break l;
              }
              break;
            default:
              v = sl, sl = 0, zt = null, Pe(l, f, c, v);
          }
        }
        dy(), i = Nl;
        break;
      } catch (S) {
        Jm(l, S);
      }
    while (!0);
    return t && l.shellSuspendCounter++, mu = ee = null, il = e, U.H = a, U.A = n, $ === null && (vl = null, F = 0, pn()), i;
  }
  function dy() {
    for (; $ !== null; ) Fm($);
  }
  function vy(l, t) {
    var u = il;
    il |= 2;
    var e = $m(), a = Wm();
    vl !== l || F !== t ? (gi = null, hi = ht() + 500, ke(l, t)) : Je = ra(
      l,
      t
    );
    l: do
      try {
        if (sl !== 0 && $ !== null) {
          t = $;
          var n = zt;
          t: switch (sl) {
            case 1:
              sl = 0, zt = null, Pe(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Io(n)) {
                sl = 0, zt = null, Im(t);
                break;
              }
              t = function() {
                sl !== 2 && sl !== 9 || vl !== l || (sl = 7), eu(l);
              }, n.then(t, t);
              break l;
            case 3:
              sl = 7;
              break l;
            case 4:
              sl = 5;
              break l;
            case 7:
              Io(n) ? (sl = 0, zt = null, Im(t)) : (sl = 0, zt = null, Pe(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch ($.tag) {
                case 26:
                  i = $.memoizedState;
                case 5:
                case 27:
                  var f = $;
                  if (i ? Z0(i) : f.stateNode.complete) {
                    sl = 0, zt = null;
                    var c = f.sibling;
                    if (c !== null) $ = c;
                    else {
                      var v = f.return;
                      v !== null ? ($ = v, Ti(v)) : $ = null;
                    }
                    break t;
                  }
              }
              sl = 0, zt = null, Pe(l, t, n, 5);
              break;
            case 6:
              sl = 0, zt = null, Pe(l, t, n, 6);
              break;
            case 8:
              Yc(), Nl = 6;
              break l;
            default:
              throw Error(r(462));
          }
        }
        yy();
        break;
      } catch (S) {
        Jm(l, S);
      }
    while (!0);
    return mu = ee = null, U.H = e, U.A = a, il = u, $ !== null ? 0 : (vl = null, F = 0, pn(), Nl);
  }
  function yy() {
    for (; $ !== null && !Rd(); )
      Fm($);
  }
  function Fm(l) {
    var t = mm(l.alternate, l, Su);
    l.memoizedProps = l.pendingProps, t === null ? Ti(l) : $ = t;
  }
  function Im(l) {
    var t = l, u = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = nm(
          u,
          t,
          t.pendingProps,
          t.type,
          void 0,
          F
        );
        break;
      case 11:
        t = nm(
          u,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          F
        );
        break;
      case 5:
        Lf(t);
        var e = t;
        e === xl && (w ? (Hn(e), e.tag === 5 && e.stateNode != null && (hl = e.stateNode)) : (Hn(e), w = !0));
      default:
        vm(u, t), t = $ = Qo(t, Su), t = mm(u, t, Su);
    }
    l.memoizedProps = l.pendingProps, t === null ? Ti(l) : $ = t;
  }
  function Pe(l, t, u, e) {
    mu = ee = null, Lf(t), xe = null, Ma = 0;
    var a = t.return;
    try {
      if (uy(
        l,
        a,
        t,
        u,
        F
      )) {
        Nl = 1, Pn(
          l,
          Ct(u, l.current)
        ), $ = null;
        return;
      }
    } catch (n) {
      if (a !== null) throw $ = a, n;
      Nl = 1, Pn(
        l,
        Ct(u, l.current)
      ), $ = null;
      return;
    }
    t.flags & 32768 ? (w || e === 1 ? l = !0 : Je || (F & 536870912) !== 0 ? l = !1 : (xu = l = !0, (e === 2 || e === 9 || e === 3 || e === 6) && (e = wl.current, e !== null && e.tag === 13 && (e.flags |= 16384))), km(t, l)) : Ti(t);
  }
  function Ti(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        km(
          t,
          xu
        );
        return;
      }
      l = t.return;
      var u = iy(
        t.alternate,
        t,
        Su
      );
      if (u !== null) {
        $ = u;
        return;
      }
      if (t = t.sibling, t !== null) {
        $ = t;
        return;
      }
      $ = t = l;
    } while (t !== null);
    Nl === 0 && (Nl = 5);
  }
  function km(l, t) {
    do {
      var u = fy(l.alternate, l);
      if (u !== null) {
        u.flags &= 32767, $ = u;
        return;
      }
      if (u = l.return, u !== null && (u.flags |= 32768, u.subtreeFlags = 0, u.deletions = null), !t && (l = l.sibling, l !== null)) {
        $ = l;
        return;
      }
      $ = l = u;
    } while (l !== null);
    Nl = 6, $ = null;
  }
  function Pm(l, t, u, e, a, n, i, f, c, v, S, T) {
    l.cancelPendingCommit = null;
    do
      Ei();
    while (_l !== 0);
    if ((il & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === l.current) throw Error(r(177));
      l === vl && ($ = vl = null, F = 0), he = t, Vt = l, uu = u, qc = a, Zm = e, hy(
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
  function hy(l, t, u, e, a, n, i) {
    var f = t.lanes | t.childLanes;
    if (jc = f, f |= Sf, Zd(
      l,
      u,
      f,
      e,
      a,
      n
    ), We = null, (u & 335544064) === u ? (Fe = Lv(l), e = 10262) : (Fe = null, e = 10256), (t.subtreeFlags & e) !== 0 || (t.flags & e) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, Ey(on, function() {
      return Xc(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), fi = !1, e = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || e) {
      e = U.T, U.T = null, a = X.p, X.p = 2, n = il, il |= 4;
      try {
        cy(l, t, u);
      } finally {
        il = n, X.p = a, U.T = e;
      }
    }
    _l = 1, fi ? $e = Zy(
      i,
      l.containerInfo,
      Fe,
      xc,
      Gc,
      Sy,
      Qc,
      Xc,
      gy
    ) : (xc(), Gc(), Qc());
  }
  function gy(l) {
    if (_l !== 0) {
      var t = Vt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function Sy() {
    _l === 3 && (_l = 0, qm(he, Vt), _l = 4);
  }
  function xc() {
    if (_l === 1) {
      _l = 0;
      var l = Vt, t = he, u = uu, e = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || e) {
        e = U.T, U.T = null;
        var a = X.p;
        X.p = 2;
        var n = il;
        il |= 4;
        try {
          Xa = oi = !1, Hm(t, l, u), u = Pc;
          var i = Uo(l.containerInfo), f = u.focusedElem, c = u.selectionRange;
          if (i !== f && f && f.ownerDocument && Mo(
            f.ownerDocument.documentElement,
            f
          )) {
            if (c !== null && df(f)) {
              var v = c.start, S = c.end;
              if (S === void 0 && (S = v), "selectionStart" in f)
                f.selectionStart = v, f.selectionEnd = Math.min(
                  S,
                  f.value.length
                );
              else {
                var T = f.ownerDocument || document, m = T && T.defaultView || window;
                if (m.getSelection) {
                  var g = m.getSelection(), N = f.textContent.length, M = Math.min(c.start, N), L = c.end === void 0 ? M : Math.min(c.end, N);
                  !g.extend && M > L && (i = L, L = M, M = i);
                  var d = Do(
                    f,
                    M
                  ), s = Do(
                    f,
                    L
                  );
                  if (d && s && (g.rangeCount !== 1 || g.anchorNode !== d.node || g.anchorOffset !== d.offset || g.focusNode !== s.node || g.focusOffset !== s.offset)) {
                    var h = T.createRange();
                    h.setStart(d.node, d.offset), g.removeAllRanges(), M > L ? (g.addRange(h), g.extend(s.node, s.offset)) : (h.setEnd(s.node, s.offset), g.addRange(h));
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
          fa = !!kc, Pc = kc = null;
        } finally {
          il = n, X.p = a, U.T = e;
        }
      }
      l.current = t, _l = 2;
    }
  }
  function Gc() {
    if (_l === 2) {
      _l = 0;
      var l = Vt, t = he, u = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || u) {
        u = U.T, U.T = null;
        var e = X.p;
        X.p = 2;
        var a = il;
        il |= 4;
        try {
          pm(l, t.alternate, t);
        } finally {
          il = a, X.p = e, U.T = u;
        }
      }
      _l = 3;
    }
  }
  function Qc() {
    if (_l === 4 || _l === 3) {
      _l = 0;
      var l = $e;
      $e = null, Hd();
      var t = Vt, u = he, e = uu, a = Zm, n = (e & 335544064) === e ? 10262 : 10256;
      if ((u.subtreeFlags & n) !== 0 || (u.flags & n) !== 0 ? _l = 5 : (_l = 0, he = Vt = null, l0(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Qu = null), $i(e), u = u.stateNode, gt && typeof gt.onCommitFiberRoot == "function")
        try {
          gt.onCommitFiberRoot(
            oa,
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
      (uu & 3) !== 0 && Ei(), eu(t), n = t.pendingLanes, (e & 261930) !== 0 && (n & 42) !== 0 ? t === Si ? Ka++ : (Ka = 0, Si = t) : (Ka = 0, Si = null), Ja(0);
    }
  }
  function l0(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Aa(t)));
  }
  function Ei() {
    return $e !== null && ($e.skipTransition(), $e = null), xc(), Gc(), Qc(), Xc();
  }
  function Xc() {
    if (_l !== 5) return !1;
    var l = Vt, t = jc;
    jc = 0;
    var u = $i(uu), e = U.T, a = X.p;
    try {
      X.p = 32 > u ? 32 : u, U.T = null, u = qc, qc = null;
      var n = Vt, i = uu;
      if (_l = 0, he = Vt = null, uu = 0, (il & 6) !== 0) throw Error(r(331));
      var f = il;
      if (il |= 4, Gm(n.current), Ym(
        n,
        n.current,
        i,
        u
      ), il = f, Ja(0, !1), gt && typeof gt.onPostCommitFiberRoot == "function")
        try {
          gt.onPostCommitFiberRoot(oa, n);
        } catch {
        }
      return !0;
    } finally {
      X.p = a, U.T = e, l0(l, t);
    }
  }
  function t0(l, t, u) {
    t = Ct(u, t), t = ac(l.stateNode, t, 2), l = Ru(l, t, 2), l !== null && (ma(l, 2), eu(l));
  }
  function ol(l, t, u) {
    if (l.tag === 3)
      t0(l, l, u);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          t0(
            t,
            l,
            u
          );
          break;
        } else if (t.tag === 1) {
          var e = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof e.componentDidCatch == "function" && (Qu === null || !Qu.has(e))) {
            l = Ct(u, l), u = Ir(2), e = Ru(t, u, 2), e !== null && (kr(
              u,
              e,
              t,
              l
            ), ma(e, 2), eu(e));
            break;
          }
        }
        t = t.return;
      }
  }
  function Zc(l, t, u) {
    var e = l.pingCache;
    if (e === null) {
      e = l.pingCache = new ry();
      var a = /* @__PURE__ */ new Set();
      e.set(t, a);
    } else
      a = e.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), e.set(t, a));
    a.has(u) || (Rc = !0, a.add(u), l = _y.bind(null, l, t, u), t.then(l, l));
  }
  function _y(l, t, u) {
    var e = l.pingCache;
    e !== null && e.delete(t), l.pingedLanes |= l.suspendedLanes & u, l.warmLanes &= ~u, vl === l && (F & u) === u && ((Nl === 4 || Nl === 3 && (F & 62914560) === F && 300 > ht() - yi) && (il & 2) === 0 ? ke(l, 0) : vi |= u, we === F && (we = 0)), eu(l);
  }
  function u0(l, t) {
    t === 0 && (t = Qs()), l = le(l, t), l !== null && (ma(l, t), eu(l));
  }
  function by(l) {
    var t = l.memoizedState, u = 0;
    t !== null && (u = t.retryLane), u0(l, u);
  }
  function Ty(l, t) {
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
    e !== null && e.delete(t), u0(l, u);
  }
  function Ey(l, t) {
    return Li(l, t);
  }
  var la = null, ta = null, Vc = !1, zi = !1, Lc = !1, Zu = 0;
  function eu(l) {
    l !== ta && l.next === null && (ta === null ? la = ta = l : ta = ta.next = l), zi = !0, Vc || (Vc = !0, Ny());
  }
  function Ja(l, t) {
    if (!Lc && zi) {
      Lc = !0;
      do
        for (var u = !1, e = la; e !== null; ) {
          if (l !== 0) {
            var a = e.pendingLanes;
            if (a === 0) var n = 0;
            else {
              var i = e.suspendedLanes, f = e.pingedLanes;
              n = (1 << 31 - St(42 | l) + 1) - 1, n &= a & ~(i & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (u = !0, i0(e, n));
          } else
            n = F, n = vn(
              e,
              e === vl ? n : 0,
              e.cancelPendingCommit !== null || e.timeoutHandle !== -1
            ), (n & 3) === 0 || ra(e, n) || (u = !0, i0(e, n));
          e = e.next;
        }
      while (u);
      Lc = !1;
    }
  }
  function zy() {
    e0();
  }
  function e0() {
    zi = Vc = !1;
    var l = 0;
    Zu !== 0 && qy() && (l = Zu);
    for (var t = ht(), u = null, e = la; e !== null; ) {
      var a = e.next, n = a0(e, t);
      n === 0 ? (e.next = null, u === null ? la = a : u.next = a, a === null && (ta = u)) : (u = e, (l !== 0 || (n & 3) !== 0) && (zi = !0)), e = a;
    }
    _l !== 0 && _l !== 5 || Ja(l), Zu !== 0 && (Zu = 0);
  }
  function a0(l, t) {
    for (var u = l.suspendedLanes, e = l.pingedLanes, a = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - St(n), f = 1 << i, c = a[i];
      c === -1 ? ((f & u) === 0 || (f & e) !== 0) && (a[i] = Xd(f, t)) : c <= t && (l.expiredLanes |= f), n &= ~f;
    }
    if (t = vl, u = F, u = vn(
      l,
      l === t ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), e = l.callbackNode, u === 0 || l === t && (sl === 2 || sl === 9) || l.cancelPendingCommit !== null)
      return e !== null && e !== null && Ki(e), l.callbackNode = null, l.callbackPriority = 0;
    if ((u & 3) === 0 || ra(l, u)) {
      if (t = u & -u, t === l.callbackPriority) return t;
      switch (e !== null && Ki(e), $i(u)) {
        case 2:
        case 8:
          u = Bs;
          break;
        case 32:
          u = on;
          break;
        case 268435456:
          u = xs;
          break;
        default:
          u = on;
      }
      return e = n0.bind(null, l), u = Li(u, e), l.callbackPriority = t, l.callbackNode = u, t;
    }
    return e !== null && e !== null && Ki(e), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function n0(l, t) {
    if (_l !== 0 && _l !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var u = l.callbackNode;
    if (Ei() && l.callbackNode !== u)
      return null;
    var e = F;
    return e = vn(
      l,
      l === vl ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), e === 0 ? null : (Lm(l, e, t), a0(l, ht()), l.callbackNode != null && l.callbackNode === u ? n0.bind(null, l) : null);
  }
  function i0(l, t) {
    if (Ei()) return null;
    Lm(l, t, !0);
  }
  function Ny() {
    By(function() {
      (il & 6) !== 0 ? Li(
        Ys,
        zy
      ) : e0();
    });
  }
  function Kc() {
    if (Zu === 0) {
      var l = ie;
      l === 0 && (l = rn, rn <<= 1, (rn & 261888) === 0 && (rn = 256)), Zu = l;
    }
    return Zu;
  }
  function f0(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : _n(l);
  }
  function Oy(l, t, u, e, a) {
    if (t === "submit" && u && u.stateNode === a) {
      var n = f0(
        (a[st] || null).action
      ), i = e.submitter;
      i && (t = (t = i[st] || null) ? f0(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var f = new zn(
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
                  Pf(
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
                typeof n == "function" && (f.preventDefault(), c = new FormData(a, i), Pf(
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
  for (var Jc = 0; Jc < gf.length; Jc++) {
    var wc = gf[Jc], Ay = wc.toLowerCase(), py = wc[0].toUpperCase() + wc.slice(1);
    Gt(
      Ay,
      "on" + py
    );
  }
  Gt(Ho, "onAnimationEnd"), Gt(jo, "onAnimationIteration"), Gt(qo, "onAnimationStart"), Gt("dblclick", "onDoubleClick"), Gt("focusin", "onFocus"), Gt("focusout", "onBlur"), Gt(Yv, "onTransitionRun"), Gt(Bv, "onTransitionStart"), Gt(xv, "onTransitionCancel"), Gt(Yo, "onTransitionEnd"), ze("onMouseEnter", ["mouseout", "mouseover"]), ze("onMouseLeave", ["mouseout", "mouseover"]), ze("onPointerEnter", ["pointerout", "pointerover"]), ze("onPointerLeave", ["pointerout", "pointerover"]), Iu(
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
  var wa = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Dy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wa)
  );
  function c0(l, t) {
    t = (t & 4) !== 0;
    for (var u = 0; u < l.length; u++) {
      var e = l[u], a = e.event;
      e = e.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = e.length - 1; 0 <= i; i--) {
            var f = e[i], c = f.instance, v = f.currentTarget;
            if (f = f.listener, c !== n && a.isPropagationStopped())
              break l;
            n = f, a.currentTarget = v;
            try {
              n(a);
            } catch (S) {
              An(S);
            }
            a.currentTarget = null, n = c;
          }
        else
          for (i = 0; i < e.length; i++) {
            if (f = e[i], c = f.instance, v = f.currentTarget, f = f.listener, c !== n && a.isPropagationStopped())
              break l;
            n = f, a.currentTarget = v;
            try {
              n(a);
            } catch (S) {
              An(S);
            }
            a.currentTarget = null, n = c;
          }
      }
    }
  }
  function W(l, t) {
    var u = t[Js];
    u === void 0 && (u = t[Js] = /* @__PURE__ */ new Set());
    var e = l + "__bubble";
    u.has(e) || (s0(t, l, 2, !1), u.add(e));
  }
  function $c(l, t, u) {
    var e = 0;
    t && (e |= 4), s0(
      u,
      l,
      e,
      t
    );
  }
  var Ni = "_reactListening" + Math.random().toString(36).slice(2);
  function Wc(l) {
    if (!l[Ni]) {
      l[Ni] = !0, Ws.forEach(function(u) {
        u !== "selectionchange" && (Dy.has(u) || $c(u, !1, l), $c(u, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Ni] || (t[Ni] = !0, $c("selectionchange", !1, t));
    }
  }
  function s0(l, t, u, e) {
    switch (k0(t)) {
      case 2:
        var a = bh;
        break;
      case 8:
        a = Th;
        break;
      default:
        a = ys;
    }
    u = a.bind(
      null,
      t,
      u,
      l
    ), a = void 0, !uf || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), e ? a !== void 0 ? l.addEventListener(t, u, {
      capture: !0,
      passive: a
    }) : l.addEventListener(t, u, !0) : a !== void 0 ? l.addEventListener(t, u, {
      passive: a
    }) : l.addEventListener(t, u, !1);
  }
  function Fc(l, t, u, e, a) {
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
    co(function() {
      var v = n, S = lf(u), T = [];
      l: {
        var m = Bo.get(l);
        if (m !== void 0) {
          var g = zn, N = l;
          switch (l) {
            case "keypress":
              if (Tn(u) === 0) break l;
            case "keydown":
            case "keyup":
              g = mv;
              break;
            case "focusin":
              N = "focus", g = ff;
              break;
            case "focusout":
              N = "blur", g = ff;
              break;
            case "beforeblur":
            case "afterblur":
              g = ff;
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
              g = ro;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g = lv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g = gv;
              break;
            case Ho:
            case jo:
            case qo:
              g = ev;
              break;
            case Yo:
              g = _v;
              break;
            case "scroll":
            case "scrollend":
              g = kd;
              break;
            case "wheel":
              g = Tv;
              break;
            case "copy":
            case "cut":
            case "paste":
              g = nv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g = vo;
              break;
            case "submit":
              g = yv;
              break;
            case "toggle":
            case "beforetoggle":
              g = zv;
          }
          var M = (t & 4) !== 0, L = !M && (l === "scroll" || l === "scrollend"), d = M ? m !== null ? m + "Capture" : null : m;
          M = [];
          for (var s = v, h; s !== null; ) {
            var b = s;
            if (h = b.stateNode, b = b.tag, b !== 5 && b !== 26 && b !== 27 || h === null || d === null || (b = ya(s, d), b != null && M.push(
              $a(s, b, h)
            )), L) break;
            s = s.return;
          }
          0 < M.length && (m = new g(
            m,
            N,
            null,
            u,
            S
          ), T.push({ event: m, listeners: M }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (g = l === "mouseover" || l === "pointerover", m = l === "mouseout" || l === "pointerout", g && u !== Pi && (N = u.relatedTarget || u.fromElement) && (Fu(N) || N[be]))
            break l;
          (m || g) && (N = S.window === S ? S : (g = S.ownerDocument) ? g.defaultView || g.parentWindow : window, m ? (g = u.relatedTarget || u.toElement, m = v, g = g ? Fu(g) : null, g !== null && (L = k(g), M = g.tag, g !== L || M !== 5 && M !== 27 && M !== 6) && (g = null)) : (m = null, g = v), m !== g && (M = ro, b = "onMouseLeave", d = "onMouseEnter", s = "mouse", (l === "pointerout" || l === "pointerover") && (M = vo, b = "onPointerLeave", d = "onPointerEnter", s = "pointer"), L = m == null ? N : va(m), h = g == null ? N : va(g), N = new M(
            b,
            s + "leave",
            m,
            u,
            S
          ), N.target = L, N.relatedTarget = h, b = null, Fu(S) === v && (M = new M(
            d,
            s + "enter",
            g,
            u,
            S
          ), M.target = h, M.relatedTarget = L, b = M), L = b, M = m && g ? Zl(
            m,
            g,
            My
          ) : null, m !== null && o0(
            T,
            N,
            m,
            M,
            !1
          ), g !== null && L !== null && o0(
            T,
            L,
            g,
            M,
            !0
          )));
        }
        l: {
          if (m = v ? va(v) : window, g = m.nodeName && m.nodeName.toLowerCase(), g === "select" || g === "input" && m.type === "file")
            var D = Eo;
          else if (bo(m))
            if (zo)
              D = Hv;
            else {
              D = Cv;
              var I = Uv;
            }
          else
            g = m.nodeName, !g || g.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? v && ki(v.elementType) && (D = Eo) : D = Rv;
          if (D && (D = D(l, v))) {
            To(
              T,
              D,
              u,
              S
            );
            break l;
          }
          I && I(l, m, v);
        }
        switch (I = v ? va(v) : window, l) {
          case "focusin":
            (bo(I) || I.contentEditable === "true") && (Me = I, vf = v, za = null);
            break;
          case "focusout":
            za = vf = Me = null;
            break;
          case "mousedown":
            yf = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            yf = !1, Co(T, u, S);
            break;
          case "selectionchange":
            if (qv) break;
          case "keydown":
          case "keyup":
            Co(T, u, S);
        }
        var H;
        if (sf)
          l: {
            switch (l) {
              case "compositionstart":
                var x = "onCompositionStart";
                break l;
              case "compositionend":
                x = "onCompositionEnd";
                break l;
              case "compositionupdate":
                x = "onCompositionUpdate";
                break l;
            }
            x = void 0;
          }
        else
          De ? So(l, u) && (x = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (x = "onCompositionStart");
        x && (yo && u.locale !== "ko" && (De || x !== "onCompositionStart" ? x === "onCompositionEnd" && De && (H = so()) : (zu = S, ef = "value" in zu ? zu.value : zu.textContent, De = !0)), I = Oi(v, x), 0 < I.length && (x = new mo(
          x,
          l,
          null,
          u,
          S
        ), T.push({ event: x, listeners: I }), H ? x.data = H : (H = _o(u), H !== null && (x.data = H)))), (H = Ov ? Av(l, u) : pv(l, u)) && (x = Oi(v, "onBeforeInput"), 0 < x.length && (I = new mo(
          "onBeforeInput",
          "beforeinput",
          null,
          u,
          S
        ), T.push({
          event: I,
          listeners: x
        }), I.data = H)), Oy(
          T,
          l,
          v,
          u,
          S
        );
      }
      c0(T, t);
    });
  }
  function $a(l, t, u) {
    return {
      instance: l,
      listener: t,
      currentTarget: u
    };
  }
  function Oi(l, t) {
    for (var u = t + "Capture", e = []; l !== null; ) {
      var a = l, n = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || n === null || (a = ya(l, u), a != null && e.unshift(
        $a(l, a, n)
      ), a = ya(l, t), a != null && e.push(
        $a(l, a, n)
      )), l.tag === 3) return e;
      l = l.return;
    }
    return [];
  }
  function My(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function o0(l, t, u, e, a) {
    for (var n = t._reactName, i = []; u !== null && u !== e; ) {
      var f = u, c = f.alternate, v = f.stateNode;
      if (f = f.tag, c !== null && c === e) break;
      f !== 5 && f !== 26 && f !== 27 || v === null || (c = v, a ? (v = ya(u, n), v != null && i.unshift(
        $a(u, v, c)
      )) : a || (v = ya(u, n), v != null && i.push(
        $a(u, v, c)
      ))), u = u.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var Uy = /\r\n?/g, Cy = /\u0000|\uFFFD/g;
  function r0(l) {
    return (typeof l == "string" ? l : "" + l).replace(Uy, `
`).replace(Cy, "");
  }
  function m0(l, t) {
    return t = r0(t), r0(l) === t;
  }
  function rl(l, t, u, e, a, n) {
    switch (u) {
      case "children":
        if (typeof e == "string")
          t === "body" || t === "textarea" && e === "" || Oe(l, e);
        else if (typeof e == "number" || typeof e == "bigint")
          t !== "body" && Oe(l, "" + e);
        else return;
        break;
      case "className":
        Sn(l, "class", e);
        break;
      case "tabIndex":
        Sn(l, "tabindex", e);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Sn(l, u, e);
        break;
      case "style":
        io(l, e, n);
        return;
      case "data":
        if (t !== "object") {
          Sn(l, "data", e);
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
        e = _n(e), l.setAttribute(u, e);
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
          typeof n == "function" && (u === "formAction" ? (t !== "input" && rl(l, t, "name", a.name, a, null), rl(
            l,
            t,
            "formEncType",
            a.formEncType,
            a,
            null
          ), rl(
            l,
            t,
            "formMethod",
            a.formMethod,
            a,
            null
          ), rl(
            l,
            t,
            "formTarget",
            a.formTarget,
            a,
            null
          )) : (rl(l, t, "encType", a.encType, a, null), rl(l, t, "method", a.method, a, null), rl(l, t, "target", a.target, a, null)));
        if (e == null || typeof e == "symbol" || typeof e == "boolean") {
          l.removeAttribute(u);
          break;
        }
        e = _n(e), l.setAttribute(u, e);
        break;
      case "onClick":
        e != null && (l.onclick = wt);
        return;
      case "onScroll":
        e != null && W("scroll", l);
        return;
      case "onScrollEnd":
        e != null && W("scrollend", l);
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
        u = _n(e), l.setAttributeNS(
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
        W("beforetoggle", l), W("toggle", l), gn(l, "popover", e);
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
        gn(l, "is", e);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < u.length) || u[0] !== "o" && u[0] !== "O" || u[1] !== "n" && u[1] !== "N")
          u = Fd.get(u) || u, gn(l, u, e);
        else return;
    }
    el = !0;
  }
  function Ic(l, t, u, e, a, n) {
    switch (u) {
      case "style":
        io(l, e, n);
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
        if (typeof e == "string") Oe(l, e);
        else if (typeof e == "number" || typeof e == "bigint")
          Oe(l, "" + e);
        else return;
        break;
      case "onScroll":
        e != null && W("scroll", l);
        return;
      case "onScrollEnd":
        e != null && W("scrollend", l);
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
        if (!Fs.hasOwnProperty(u))
          l: {
            if (u[0] === "o" && u[1] === "n" && (a = u.endsWith("Capture"), n = u.slice(2, a ? u.length - 7 : void 0), t = l[st] || null, t = t != null ? t[u] : null, typeof t == "function" && l.removeEventListener(n, t, a), typeof e == "function")) {
              typeof t != "function" && t !== null && (u in l ? l[u] = null : l.hasAttribute(u) && l.removeAttribute(u)), l.addEventListener(n, e, a);
              break l;
            }
            el = !0, u in l ? l[u] = e : e === !0 ? l.setAttribute(u, "") : gn(l, u, e);
          }
        return;
    }
    el = !0;
  }
  function Fl(l, t, u) {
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
        W("error", l), W("load", l);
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
                  rl(l, t, n, i, u, null);
              }
          }
        a && rl(l, t, "srcSet", u.srcSet, u, null), e && rl(l, t, "src", u.src, u, null);
        return;
      case "input":
        W("invalid", l);
        var f = n = i = a = null, c = null, v = null;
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
                  v = S;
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
                  rl(l, t, e, S, u, null);
              }
          }
        uo(
          l,
          n,
          f,
          c,
          v,
          i,
          a,
          !1
        );
        return;
      case "select":
        W("invalid", l), e = i = n = null;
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
                rl(l, t, a, f, u, null);
            }
        t = n, u = i, l.multiple = !!e, t != null ? Ne(l, !!e, t, !1) : u != null && Ne(l, !!e, u, !0);
        return;
      case "textarea":
        W("invalid", l), n = a = e = null;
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
                rl(l, t, i, f, u, null);
            }
        ao(l, e, a, n);
        return;
      case "option":
        for (c in u)
          u.hasOwnProperty(c) && (e = u[c], e != null) && (c === "selected" ? l.selected = e && typeof e != "function" && typeof e != "symbol" : rl(l, t, c, e, u, null));
        return;
      case "dialog":
        W("beforetoggle", l), W("toggle", l), W("cancel", l), W("close", l);
        break;
      case "iframe":
      case "object":
        W("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < wa.length; e++)
          W(wa[e], l);
        break;
      case "image":
        W("error", l), W("load", l);
        break;
      case "details":
        W("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        W("error", l), W("load", l);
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
        for (v in u)
          if (u.hasOwnProperty(v) && (e = u[v], e != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                rl(l, t, v, e, u, null);
            }
        return;
      default:
        if (ki(t)) {
          for (S in u)
            u.hasOwnProperty(S) && (e = u[S], e !== void 0 && Ic(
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
      u.hasOwnProperty(f) && (e = u[f], e != null && rl(l, t, f, e, u, null));
  }
  var Ry = {};
  function Hy(l, t, u, e) {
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
        var a = null, n = null, i = null, f = null, c = null, v = null, S = null;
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
                e.hasOwnProperty(g) || rl(l, t, g, null, e, T);
            }
        }
        for (var m in e) {
          var g = e[m];
          if (T = u[m], e.hasOwnProperty(m) && (g != null || T != null))
            switch (m) {
              case "type":
                g !== T && (el = !0), n = g;
                break;
              case "name":
                g !== T && (el = !0), a = g;
                break;
              case "checked":
                g !== T && (el = !0), v = g;
                break;
              case "defaultChecked":
                g !== T && (el = !0), S = g;
                break;
              case "value":
                g !== T && (el = !0), i = g;
                break;
              case "defaultValue":
                g !== T && (el = !0), f = g;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(r(137, t));
                break;
              default:
                g !== T && rl(
                  l,
                  t,
                  m,
                  g,
                  e,
                  T
                );
            }
        }
        Fi(
          l,
          i,
          f,
          c,
          v,
          S,
          n,
          a
        );
        return;
      case "select":
        g = i = f = m = null;
        for (n in u)
          if (c = u[n], u.hasOwnProperty(n) && c != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                g = c;
              default:
                e.hasOwnProperty(n) || rl(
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
                n !== c && (el = !0), m = n;
                break;
              case "defaultValue":
                n !== c && (el = !0), f = n;
                break;
              case "multiple":
                n !== c && (el = !0), i = n;
              default:
                n !== c && rl(
                  l,
                  t,
                  a,
                  n,
                  e,
                  c
                );
            }
        t = f, u = i, e = g, m != null ? Ne(l, !!u, m, !1) : !!e != !!u && (t != null ? Ne(l, !!u, t, !0) : Ne(l, !!u, u ? [] : "", !1));
        return;
      case "textarea":
        g = m = null;
        for (f in u)
          if (a = u[f], u.hasOwnProperty(f) && a != null && !e.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                rl(l, t, f, null, e, a);
            }
        for (i in e)
          if (a = e[i], n = u[i], e.hasOwnProperty(i) && (a != null || n != null))
            switch (i) {
              case "value":
                a !== n && (el = !0), m = a;
                break;
              case "defaultValue":
                a !== n && (el = !0), g = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(r(91));
                break;
              default:
                a !== n && rl(l, t, i, a, e, n);
            }
        eo(l, m, g);
        return;
      case "option":
        for (var N in u)
          m = u[N], u.hasOwnProperty(N) && m != null && !e.hasOwnProperty(N) && (N === "selected" ? l.selected = !1 : rl(
            l,
            t,
            N,
            null,
            e,
            m
          ));
        for (c in e)
          m = e[c], g = u[c], e.hasOwnProperty(c) && m !== g && (m != null || g != null) && (c === "selected" ? (m !== g && (el = !0), l.selected = m && typeof m != "function" && typeof m != "symbol") : rl(
            l,
            t,
            c,
            m,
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
          m = u[M], u.hasOwnProperty(M) && m != null && !e.hasOwnProperty(M) && rl(l, t, M, null, e, m);
        for (v in e)
          if (m = e[v], g = u[v], e.hasOwnProperty(v) && m !== g && (m != null || g != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null)
                  throw Error(r(137, t));
                break;
              default:
                rl(
                  l,
                  t,
                  v,
                  m,
                  e,
                  g
                );
            }
        return;
      default:
        if (ki(t)) {
          for (var L in u)
            m = u[L], u.hasOwnProperty(L) && m !== void 0 && !e.hasOwnProperty(L) && Ic(
              l,
              t,
              L,
              void 0,
              e,
              m
            );
          for (S in e)
            m = e[S], g = u[S], !e.hasOwnProperty(S) || m === g || m === void 0 && g === void 0 || Ic(
              l,
              t,
              S,
              m,
              e,
              g
            );
          return;
        }
    }
    for (var d in u)
      m = u[d], u.hasOwnProperty(d) && m != null && !e.hasOwnProperty(d) && rl(l, t, d, null, e, m);
    for (T in e)
      m = e[T], g = u[T], !e.hasOwnProperty(T) || m === g || m == null && g == null || rl(l, t, T, m, e, g);
  }
  function d0(l) {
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
  function jy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, u = performance.getEntriesByType("resource"), e = 0; e < u.length; e++) {
        var a = u[e], n = a.transferSize, i = a.initiatorType, f = a.duration;
        if (n && f && d0(i)) {
          for (i = 0, f = a.responseEnd, e += 1; e < u.length; e++) {
            var c = u[e], v = c.startTime;
            if (v > f) break;
            var S = c.transferSize, T = c.initiatorType;
            S && d0(T) && (c = c.responseEnd, i += S * (c < f ? 1 : (f - v) / (c - v)));
          }
          if (--e, t += 8 * (n + i) / (a.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var kc = null, Pc = null;
  function Wa(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function v0(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function y0(l, t) {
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
  function h0(l, t, u, e) {
    return u = Wa(
      u
    ).createElement(l), u[Kl] = e, u[st] = t, Fl(u, l, t), Bl(u), u;
  }
  function ls(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ts = null;
  function qy() {
    var l = window.event;
    return l && l.type === "popstate" ? l === ts ? !1 : (ts = l, !0) : (ts = null, !1);
  }
  var us = typeof setTimeout == "function" ? setTimeout : void 0, Yy = typeof clearTimeout == "function" ? clearTimeout : void 0, g0 = typeof Promise == "function" ? Promise : void 0, S0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : us, By = typeof queueMicrotask == "function" ? queueMicrotask : typeof g0 < "u" ? function(l) {
    return g0.resolve(null).then(l).catch(xy);
  } : us;
  function xy(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Vu(l) {
    return l === "head";
  }
  function _0(l, t) {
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
          os(
            l.ownerDocument.documentElement
          );
        else if (u === "head") {
          u = l.ownerDocument.head, os(u);
          for (var n = u.firstChild; n; ) {
            var i = n.nextSibling, f = n.nodeName;
            n[da] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || u.removeChild(n), n = i;
          }
        } else
          u === "body" && os(l.ownerDocument.body);
      u = a;
    } while (u);
    ca(t);
  }
  function b0(l, t) {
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
  function T0(l, t, u) {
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
  function E0(l, t) {
    l = l.style, t = t.style;
    var u = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), u = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (u = t.display, l.display = u == null || typeof u == "boolean" ? "" : u, u = t.margin, u != null ? l.margin = u : (u = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = u == null || typeof u == "boolean" ? "" : u, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Gy(l, t, u) {
    return u = u.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= u.innerHeight && l.left <= u.innerWidth
    };
  }
  function es(l) {
    var t = l.getBoundingClientRect(), u = getComputedStyle(l);
    return Gy(t, u, l);
  }
  function Qy(l) {
    return l.documentElement.clientHeight;
  }
  function Xy(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Zy(l, t, u, e, a, n, i, f, c) {
    var v = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var S = v.startViewTransition({
        update: function() {
          var m = v.defaultView, g = m.navigation && m.navigation.transition, N = v.fonts.status;
          e();
          var M = [];
          if (N === "loaded" && (Qy(v), v.fonts.status === "loading" && M.push(v.fonts.ready)), N = M.length, l !== null)
            for (var L = l.suspenseyImages, d = 0, s = 0; s < L.length; s++) {
              var h = L[s];
              if (!h.complete) {
                var b = h.getBoundingClientRect();
                if (0 < b.bottom && 0 < b.right && b.top < m.innerHeight && b.left < m.innerWidth) {
                  if (d += V0(h), d > Di) {
                    M.length = N;
                    break;
                  }
                  h = new Promise(
                    Xy.bind(h)
                  ), M.push(h);
                }
              }
            }
          if (0 < M.length)
            return m = Promise.race([
              Promise.all(M),
              new Promise(function(D) {
                return setTimeout(D, 500);
              })
            ]).then(a, a), (g ? Promise.allSettled([g.finished, m]) : m).then(n, n);
          if (a(), g)
            return g.finished.then(
              n,
              n
            );
          n();
        },
        types: u
      });
      v.__reactViewTransition = S;
      var T = [];
      return S.ready.then(
        function() {
          for (var m = v.documentElement.getAnimations({
            subtree: !0
          }), g = 0; g < m.length; g++) {
            var N = m[g], M = N.effect, L = M.pseudoElement;
            if (L != null && L.startsWith("::view-transition")) {
              T.push(N), N = M.getKeyframes();
              for (var d = L = void 0, s = !0, h = 0; h < N.length; h++) {
                var b = N[h], D = b.width;
                if (L === void 0) L = D;
                else if (L !== D) {
                  s = !1;
                  break;
                }
                if (D = b.height, d === void 0) d = D;
                else if (d !== D) {
                  s = !1;
                  break;
                }
                delete b.width, delete b.height, b.transform === "none" && delete b.transform;
              }
              s && L !== void 0 && d !== void 0 && (M.setKeyframes(N), s = getComputedStyle(
                M.target,
                M.pseudoElement
              ), s.width !== L || s.height !== d) && (s = N[0], s.width = L, s.height = d, s = N[N.length - 1], s.width = L, s.height = d, M.setKeyframes(N));
            }
          }
          i();
        },
        function(m) {
          v.__reactViewTransition === S && (v.__reactViewTransition = null);
          try {
            typeof m == "object" && m !== null && m.name === "InvalidStateError" && (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null), m !== null && c(m);
          } finally {
            e(), a(), i();
          }
        }
      ), S.finished.finally(function() {
        for (var m = 0; m < T.length; m++)
          T[m].cancel();
        v.__reactViewTransition === S && (v.__reactViewTransition = null), f();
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
  function z0(l) {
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
      if (O0(n, l, t, u) === -1) {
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
          Vy,
          l,
          f,
          e
        );
      }
      this._eventListeners = n;
    }
  };
  function Vy(l, t, u, e) {
    return cl(l).addEventListener(
      t,
      u,
      e
    ), !1;
  }
  At.prototype.removeEventListener = function(l, t, u) {
    var e = this._eventListeners;
    if (e !== null && (t = O0(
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
        Ly,
        l,
        u,
        a
      ), e.splice(t, 1), n !== null && n();
    }
  };
  function Ly(l, t, u, e) {
    return cl(l).removeEventListener(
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
  function O0(l, t, u, e) {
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
    var t = q(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = cl(t);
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
      A0,
      l,
      void 0,
      void 0
    );
  };
  function A0(l, t) {
    return l.tag === 6 ? !1 : (l = cl(l), uh(l, t));
  }
  At.prototype.focusLast = function(l) {
    var t = [];
    _(
      this._fragmentFiber.child,
      !0,
      as,
      t,
      void 0,
      void 0
    );
    for (var u = t.length - 1; 0 <= u && !A0(t[u], l); u--) ;
  };
  function as(l, t) {
    return t.push(l), !1;
  }
  At.prototype.blur = function() {
    var l = q(
      this._fragmentFiber
    );
    l !== null && (l = cl(l), l = Wa(l).activeElement, l !== null && _(
      this._fragmentFiber.child,
      !1,
      Ky,
      l,
      void 0,
      void 0
    ));
  };
  function Ky(l, t) {
    return l.tag === 6 ? !1 : (l = cl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  At.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), _(
      this._fragmentFiber.child,
      !1,
      Jy,
      l,
      void 0,
      void 0
    );
  };
  function Jy(l, t) {
    return l.tag === 6 || (l = cl(l), t.observe(l)), !1;
  }
  At.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), _(
        this._fragmentFiber.child,
        !1,
        wy,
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
  function wy(l, t) {
    return l.tag === 6 || (l = cl(l), t.unobserve(l)), !1;
  }
  var Lt = [], ns = !1;
  function $y(l, t, u) {
    Lt.push({
      fragmentInstance: l,
      observer: t,
      instance: u
    }), ns || (ns = !0, eh(function() {
      ns = !1;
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
      Wy,
      l,
      void 0,
      void 0
    ), l;
  };
  function Wy(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var u = l.ownerDocument.createRange();
      u.selectNodeContents(l), t.push.apply(t, u.getClientRects());
    } else
      l = cl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  At.prototype.getRootNode = function(l) {
    var t = q(
      this._fragmentFiber
    );
    return t === null ? this : cl(t).getRootNode(l);
  }, At.prototype.compareDocumentPosition = function(l) {
    var t = q(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var u = [];
    _(
      this._fragmentFiber.child,
      !1,
      as,
      u,
      void 0,
      void 0
    );
    var e = cl(t);
    if (u.length === 0) {
      if (u = e, Tl(this._fragmentFiber)) {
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
      return u === l ? a = Node.DOCUMENT_POSITION_CONTAINS : e & Node.DOCUMENT_POSITION_CONTAINED_BY && (u = ut(t)[1], u === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (l = cl(u).compareDocumentPosition(
        l
      ), a = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = cl(u[0]), a = cl(u[u.length - 1]);
    var n = Tl(this._fragmentFiber) ? t.parentElement : e;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    e = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), f = a.compareDocumentPosition(l), c = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = e && n && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, t = e && t === l || n && a === l || c || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !e && t === l || !n && a === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Fy(
      t,
      this._fragmentFiber,
      u[0],
      u[u.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Fy(l, t, u, e, a) {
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
        for (n = t, t = q(t); n !== null; ) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === u) && (t = Zl(
      u,
      n,
      yt
    ), t === null ? t = !1 : (_(
      t,
      !0,
      pt,
      n,
      u
    ), n = kl, kl = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === e) && (t = Zl(
      e,
      n,
      yt
    ), t === null ? t = !1 : (_(
      t,
      !0,
      Xl,
      n,
      e
    ), n = kl, Pl = kl = null, t = n !== null)), t) : !1;
  }
  function p0(l, t) {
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
      as,
      t,
      void 0,
      void 0
    );
    var u = l !== !1;
    if (t.length === 0) {
      var e = ut(
        this._fragmentFiber
      );
      if (e = u ? e[1] || e[0] || q(this._fragmentFiber) : e[0] || e[1], e === null) return;
      if (e.tag === 6) {
        l = cl(e), p0(l, u);
        return;
      }
      if (e = cl(e), e.nodeType !== 9) {
        if (e.nodeType === 11) {
          u = "host" in e ? e.host : null, u !== null && u.scrollIntoView(l);
          return;
        }
        e.scrollIntoView(l);
      }
    }
    for (e = u ? t.length - 1 : 0; e !== (u ? -1 : t.length); ) {
      var a = t[e];
      a.tag === 6 ? (a = cl(a), p0(a, u)) : cl(a).scrollIntoView(l), e += u ? -1 : 1;
    }
  };
  function Iy(l, t) {
    return l = cl(l), D0(l, t), !1;
  }
  function D0(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function M0(l, t) {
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
    }), D0(l, t));
  }
  function ky(l, t) {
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
      typeof n.rootMargin == "string" ? $y(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function is(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var u = t;
      switch (t = t.nextSibling, u.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          is(u), hn(u);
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
  function Py(l, t, u, e) {
    for (; l.nodeType === 1; ) {
      var a = u;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!e && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (e) {
        if (!l[da])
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
      if (l = Yt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function lh(l, t, u) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = Yt(l.nextSibling), l === null)) return null;
    return l;
  }
  function U0(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Yt(l.nextSibling), l === null)) return null;
    return l;
  }
  function fs(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function cs(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function th(l, t) {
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
  function Yt(l) {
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
  var ss = null;
  function C0(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "/$" || u === "/&") {
          if (t === 0)
            return Yt(l.nextSibling);
          t--;
        } else
          u !== "$" && u !== "$!" && u !== "$?" && u !== "$~" && u !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function R0(l) {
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
  function uh(l, t) {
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
  function eh(l) {
    S0(function() {
      S0(function(t) {
        return l(t);
      });
    });
  }
  function H0(l, t, u) {
    switch (t = Wa(u), l) {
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
  function j0(l, t, u) {
    for (var e in u) {
      var a = u[e];
      u.hasOwnProperty(e) && a != null && rl(l, t, e, null, Ry, a);
    }
    u.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === wt && (l.onclick = null), hn(l);
  }
  function os(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    hn(l);
  }
  var Bt = /* @__PURE__ */ new Map(), q0 = /* @__PURE__ */ new Set();
  function Fa(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var _u = X.d;
  X.d = {
    f: ah,
    r: nh,
    D: ih,
    C: fh,
    L: ch,
    m: sh,
    X: rh,
    S: oh,
    M: mh
  };
  function ah() {
    var l = _u.f(), t = _i();
    return l || t;
  }
  function nh(l) {
    var t = Te(l);
    t !== null && t.tag === 5 && t.type === "form" ? Br(t) : _u.r(l);
  }
  var ea = typeof document > "u" ? null : document;
  function Y0(l, t, u) {
    var e = ea;
    if (e && typeof t == "string" && t) {
      var a = Mt(t);
      a = 'link[rel="' + l + '"][href="' + a + '"]', typeof u == "string" && (a += '[crossorigin="' + u + '"]'), q0.has(a) || (q0.add(a), l = { rel: l, crossOrigin: u, href: t }, e.querySelector(a) === null && (t = e.createElement("link"), Fl(t, "link", l), Bl(t), e.head.appendChild(t)));
    }
  }
  function ih(l) {
    _u.D(l), Y0("dns-prefetch", l, null);
  }
  function fh(l, t) {
    _u.C(l, t), Y0("preconnect", l, t);
  }
  function ch(l, t, u) {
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
      if (!(Bt.has(n) || (l = J(
        {
          rel: "preload",
          href: t === "image" && u && u.imageSrcSet ? void 0 : l,
          as: t
        },
        u
      ), Bt.set(n, l), e.querySelector(a) !== null || t === "style" && e.querySelector(Ia(n)) || t === "script" && e.querySelector(ka(n))))) {
        var i = e.createElement("link");
        Fl(i, "link", l), t === "style" && (i[yn] = !0, i.onload = i.onerror = function() {
          $s(i);
        }), Bl(i), e.head.appendChild(i);
      }
    }
  }
  function sh(l, t) {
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
      if (!Bt.has(n) && (l = J({ rel: "modulepreload", href: l }, t), Bt.set(n, l), u.querySelector(a) === null)) {
        switch (e) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (u.querySelector(ka(n)))
              return;
        }
        e = u.createElement("link"), Fl(e, "link", l), Bl(e), u.head.appendChild(e);
      }
    }
  }
  function oh(l, t, u) {
    _u.S(l, t, u);
    var e = ea;
    if (e && l) {
      var a = Ee(e).hoistableStyles, n = aa(l);
      t = t || "default";
      var i = a.get(n);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = e.querySelector(
          Ia(n)
        ))
          f.loading = 5;
        else {
          l = J(
            { rel: "stylesheet", href: l, "data-precedence": t },
            u
          ), (u = Bt.get(n)) && rs(l, u);
          var c = i = e.createElement("link");
          Bl(c), Fl(c, "link", l), c._p = new Promise(function(v, S) {
            c.onload = v, c.onerror = S;
          }), c.addEventListener("load", function() {
            f.loading |= 1;
          }), c.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Ai(i, t, e);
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
  function rh(l, t) {
    _u.X(l, t);
    var u = ea;
    if (u && l) {
      var e = Ee(u).hoistableScripts, a = na(l), n = e.get(a);
      n || (n = u.querySelector(ka(a)), n || (l = J({ src: l, async: !0 }, t), (t = Bt.get(a)) && ms(l, t), n = u.createElement("script"), Bl(n), Fl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(a, n));
    }
  }
  function mh(l, t) {
    _u.M(l, t);
    var u = ea;
    if (u && l) {
      var e = Ee(u).hoistableScripts, a = na(l), n = e.get(a);
      n || (n = u.querySelector(ka(a)), n || (l = J({ src: l, async: !0, type: "module" }, t), (t = Bt.get(a)) && ms(l, t), n = u.createElement("script"), Bl(n), Fl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(a, n));
    }
  }
  function B0(l, t, u, e) {
    var a = (a = bu.current) ? Fa(a) : null;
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
            Ia(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = Bt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: u.href,
            crossOrigin: u.crossOrigin,
            integrity: u.integrity,
            media: u.media,
            hrefLang: u.hrefLang,
            referrerPolicy: u.referrerPolicy
          }, Bt.set(l, n)), dh(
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
  function Ia(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function x0(l) {
    return J({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function dh(l, t, u, e) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[yn] !== !0) {
        e.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[yn] = !0, t.onload = t.onerror = $s.bind(null, t), Fl(t, "link", u), Bl(t), l.head.appendChild(t);
    e.preload = t, t.addEventListener("load", function() {
      return e.loading |= 1;
    }), t.addEventListener("error", function() {
      return e.loading |= 2;
    });
  }
  function na(l) {
    return '[src="' + Mt(l) + '"]';
  }
  function ka(l) {
    return "script[async]" + l;
  }
  function G0(l, t, u) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var e = l.querySelector(
            'style[data-href~="' + Mt(u.href) + '"]'
          );
          if (e)
            return t.instance = e, Bl(e), e;
          var a = J({}, u, {
            "data-href": u.href,
            "data-precedence": u.precedence,
            href: null,
            precedence: null
          });
          return e = (l.ownerDocument || l).createElement(
            "style"
          ), Bl(e), Fl(e, "style", a), Ai(e, u.precedence, l), t.instance = e;
        case "stylesheet":
          a = aa(u.href);
          var n = l.querySelector(
            Ia(a)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Bl(n), n;
          e = x0(u), (a = Bt.get(a)) && rs(e, a), n = (l.ownerDocument || l).createElement("link"), Bl(n);
          var i = n;
          return i._p = new Promise(function(f, c) {
            i.onload = f, i.onerror = c;
          }), Fl(n, "link", e), t.state.loading |= 4, Ai(n, u.precedence, l), t.instance = n;
        case "script":
          return n = na(u.src), (a = l.querySelector(
            ka(n)
          )) ? (t.instance = a, Bl(a), a) : (e = u, (a = Bt.get(n)) && (e = J({}, u), ms(e, a)), l = l.ownerDocument || l, a = l.createElement("script"), Bl(a), Fl(a, "link", e), l.head.appendChild(a), t.instance = a);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (e = t.instance, t.state.loading |= 4, Ai(e, u.precedence, l));
    return t.instance;
  }
  function Ai(l, t, u) {
    for (var e = u.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), a = e.length ? e[e.length - 1] : null, n = a, i = 0; i < e.length; i++) {
      var f = e[i];
      if (f.dataset.precedence === t) n = f;
      else if (n !== a) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = u.nodeType === 9 ? u.head : u, t.insertBefore(l, t.firstChild));
  }
  function rs(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function ms(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var pi = null;
  function Q0(l, t, u) {
    if (pi === null) {
      var e = /* @__PURE__ */ new Map(), a = pi = /* @__PURE__ */ new Map();
      a.set(u, e);
    } else
      a = pi, e = a.get(u), e || (e = /* @__PURE__ */ new Map(), a.set(u, e));
    if (e.has(l)) return e;
    for (e.set(l, null), u = u.getElementsByTagName(l), a = 0; a < u.length; a++) {
      var n = u[a];
      if (!(n[da] || n[Kl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var f = e.get(i);
        f ? f.push(n) : e.set(i, [n]);
      }
    }
    return e;
  }
  function ds(l, t, u) {
    l = l.ownerDocument || l, l.head.insertBefore(
      u,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function vh(l, t, u) {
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
  function X0(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Z0(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function V0(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function L0(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += V0(t), l.suspenseyImages.push(t)), l = gh.bind(l), t.decode().then(l, l));
  }
  function yh(l, t, u, e) {
    if (u.type === "stylesheet" && (typeof e.media != "string" || matchMedia(e.media).matches !== !1) && (u.state.loading & 4) === 0) {
      if (u.instance === null) {
        var a = aa(e.href), n = t.querySelector(
          Ia(a)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = Pa.bind(l), t.then(l, l)), u.state.loading |= 4, u.instance = n, Bl(n);
          return;
        }
        n = t.ownerDocument || t, e = x0(e), (a = Bt.get(a)) && rs(e, a), n = n.createElement("link"), Bl(n);
        var i = n;
        i._p = new Promise(function(f, c) {
          i.onload = f, i.onerror = c;
        }), Fl(n, "link", e), u.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(u, t), (t = u.state.preload) && (u.state.loading & 3) === 0 && (l.count++, u = Pa.bind(l), t.addEventListener("load", u), t.addEventListener("error", u));
    }
  }
  var Di = 0;
  function hh(l, t) {
    return l.stylesheets && l.count === 0 && Ui(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(u) {
      var e = setTimeout(function() {
        if (l.stylesheets && Ui(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Di === 0 && (Di = 62500 * jy());
      var a = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Ui(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Di ? 50 : 800) + t
      );
      return l.unsuspend = u, function() {
        l.unsuspend = null, clearTimeout(e), clearTimeout(a);
      };
    } : null;
  }
  function K0(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Ui(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function Pa() {
    this.count--, K0(this);
  }
  function gh() {
    this.imgCount--, K0(this);
  }
  var Mi = null;
  function Ui(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Mi = /* @__PURE__ */ new Map(), t.forEach(Sh, l), Mi = null, Pa.call(l));
  }
  function Sh(l, t) {
    if (!(t.state.loading & 4)) {
      var u = Mi.get(l);
      if (u) var e = u.get(null);
      else {
        u = /* @__PURE__ */ new Map(), Mi.set(l, u);
        for (var a = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < a.length; n++) {
          var i = a[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (u.set(i.dataset.precedence, i), e = i);
        }
        e && u.set(null, e);
      }
      a = t.instance, i = a.getAttribute("data-precedence"), n = u.get(i) || e, n === e && u.set(null, a), u.set(i, a), this.count++, e = Pa.bind(this), a.addEventListener("load", e), a.addEventListener("error", e), n ? n.parentNode.insertBefore(a, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(a, l.firstChild)), t.state.loading |= 4;
    }
  }
  var ia = {
    $$typeof: Ol,
    Provider: null,
    Consumer: null,
    _currentValue: au,
    _currentValue2: au,
    _threadCount: 0
  };
  function _h(l, t, u, e, a, n, i, f, c) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ji(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ji(0), this.hiddenUpdates = Ji(null), this.identifierPrefix = e, this.onUncaughtError = a, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function J0(l, t, u, e, a, n, i, f, c, v, S, T) {
    return l = new _h(
      l,
      t,
      u,
      i,
      c,
      v,
      S,
      T,
      f
    ), t = 1, n === !0 && (t |= 24), n = ot(3, null, null, t), l.current = n, n.stateNode = l, t = Df(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: e,
      isDehydrated: u,
      cache: t
    }, Rf(n), l;
  }
  function w0(l) {
    return l ? (l = Re, l) : Re;
  }
  function $0(l, t, u, e, a, n) {
    a = w0(a), e.context === null ? e.context = a : e.pendingContext = a, e = Cu(t), e.payload = { element: u }, n = n === void 0 ? null : n, n !== null && (e.callback = n), u = Ru(l, e, t), u !== null && (vt(u, l, t), Ua(u, l, t));
  }
  function W0(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var u = l.retryLane;
      l.retryLane = u !== 0 && u < t ? u : t;
    }
  }
  function vs(l, t) {
    W0(l, t), (l = l.alternate) && W0(l, t);
  }
  function F0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = le(l, 67108864);
      t !== null && vt(t, l, 67108864), vs(l, 67108864);
    }
  }
  function I0(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Ot();
      t = wi(t);
      var u = le(l, t);
      u !== null && vt(u, l, t), vs(l, t);
    }
  }
  var fa = !0;
  function bh(l, t, u, e) {
    var a = U.T;
    U.T = null;
    var n = X.p;
    try {
      X.p = 2, ys(l, t, u, e);
    } finally {
      X.p = n, U.T = a;
    }
  }
  function Th(l, t, u, e) {
    var a = U.T;
    U.T = null;
    var n = X.p;
    try {
      X.p = 8, ys(l, t, u, e);
    } finally {
      X.p = n, U.T = a;
    }
  }
  function ys(l, t, u, e) {
    if (fa) {
      var a = hs(e);
      if (a === null)
        Fc(
          l,
          t,
          e,
          Ci,
          u
        ), P0(l, e);
      else if (zh(
        a,
        l,
        t,
        u,
        e
      ))
        e.stopPropagation();
      else if (P0(l, e), t & 4 && -1 < Eh.indexOf(l)) {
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
                    eu(n), (il & 6) === 0 && (hi = ht() + 500, Ja(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = le(n, 2), f !== null && vt(f, n, 2), _i(), vs(n, 2);
            }
          if (n = hs(e), n === null && Fc(
            l,
            t,
            e,
            Ci,
            u
          ), n === a) break;
          a = n;
        }
        a !== null && e.stopPropagation();
      } else
        Fc(
          l,
          t,
          e,
          null,
          u
        );
    }
  }
  function hs(l) {
    return l = lf(l), gs(l);
  }
  var Ci = null;
  function gs(l) {
    if (Ci = null, l = Fu(l), l !== null) {
      var t = k(l);
      if (t === null) l = null;
      else {
        var u = t.tag;
        if (u === 13) {
          if (l = Cl(t), l !== null) return l;
          l = null;
        } else if (u === 31) {
          if (l = Rl(t), l !== null) return l;
          l = null;
        } else if (u === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Ci = l, null;
  }
  function k0(l) {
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
        switch (jd()) {
          case Ys:
            return 2;
          case Bs:
            return 8;
          case on:
          case qd:
            return 32;
          case xs:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ss = !1, Lu = null, Ku = null, Ju = null, ln = /* @__PURE__ */ new Map(), tn = /* @__PURE__ */ new Map(), wu = [], Eh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function P0(l, t) {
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
        ln.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        tn.delete(t.pointerId);
    }
  }
  function un(l, t, u, e, a, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: u,
      eventSystemFlags: e,
      nativeEvent: n,
      targetContainers: [a]
    }, t !== null && (t = Te(t), t !== null && F0(t)), l) : (l.eventSystemFlags |= e, t = l.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), l);
  }
  function zh(l, t, u, e, a) {
    switch (t) {
      case "focusin":
        return Lu = un(
          Lu,
          l,
          t,
          u,
          e,
          a
        ), !0;
      case "dragenter":
        return Ku = un(
          Ku,
          l,
          t,
          u,
          e,
          a
        ), !0;
      case "mouseover":
        return Ju = un(
          Ju,
          l,
          t,
          u,
          e,
          a
        ), !0;
      case "pointerover":
        var n = a.pointerId;
        return ln.set(
          n,
          un(
            ln.get(n) || null,
            l,
            t,
            u,
            e,
            a
          )
        ), !0;
      case "gotpointercapture":
        return n = a.pointerId, tn.set(
          n,
          un(
            tn.get(n) || null,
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
  function ld(l) {
    var t = Fu(l.target);
    if (t !== null) {
      var u = k(t);
      if (u !== null) {
        if (t = u.tag, t === 13) {
          if (t = Cl(u), t !== null) {
            l.blockedOn = t, Ks(l.priority, function() {
              I0(u);
            });
            return;
          }
        } else if (t === 31) {
          if (t = Rl(u), t !== null) {
            l.blockedOn = t, Ks(l.priority, function() {
              I0(u);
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
  function Ri(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var u = hs(l.nativeEvent);
      if (u === null) {
        u = l.nativeEvent;
        var e = new u.constructor(
          u.type,
          u
        );
        Pi = e, u.target.dispatchEvent(e), Pi = null;
      } else
        return t = Te(u), t !== null && F0(t), l.blockedOn = u, !1;
      t.shift();
    }
    return !0;
  }
  function td(l, t, u) {
    Ri(l) && u.delete(t);
  }
  function Nh() {
    Ss = !1, Lu !== null && Ri(Lu) && (Lu = null), Ku !== null && Ri(Ku) && (Ku = null), Ju !== null && Ri(Ju) && (Ju = null), ln.forEach(td), tn.forEach(td);
  }
  function Hi(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Ss || (Ss = !0, y.unstable_scheduleCallback(
      y.unstable_NormalPriority,
      Nh
    )));
  }
  var ji = null;
  function ud(l) {
    ji !== l && (ji = l, y.unstable_scheduleCallback(
      y.unstable_NormalPriority,
      function() {
        ji === l && (ji = null);
        for (var t = 0; t < l.length; t += 3) {
          var u = l[t], e = l[t + 1], a = l[t + 2];
          if (typeof e != "function") {
            if (gs(e || u) === null)
              continue;
            break;
          }
          var n = Te(u);
          n !== null && (l.splice(t, 3), t -= 3, Pf(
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
      return Hi(c, l);
    }
    Lu !== null && Hi(Lu, l), Ku !== null && Hi(Ku, l), Ju !== null && Hi(Ju, l), ln.forEach(t), tn.forEach(t);
    for (var u = 0; u < wu.length; u++) {
      var e = wu[u];
      e.blockedOn === l && (e.blockedOn = null);
    }
    for (; 0 < wu.length && (u = wu[0], u.blockedOn === null); )
      ld(u), u.blockedOn === null && wu.shift();
    if (u = (l.ownerDocument || l).$$reactFormReplay, u != null)
      for (e = 0; e < u.length; e += 3) {
        var a = u[e], n = u[e + 1], i = a[st] || null;
        if (typeof n == "function")
          i || ud(u);
        else if (i) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (a = n, i = n[st] || null)
              f = i.formAction;
            else if (gs(a) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? u[e + 1] = f : (u.splice(e, 3), e -= 3), ud(u);
        }
      }
  }
  function ed() {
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
  function _s(l) {
    this._internalRoot = l;
  }
  qi.prototype.render = _s.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var u = t.current, e = Ot();
    $0(u, e, l, t, null, null);
  }, qi.prototype.unmount = _s.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      $0(l.current, 2, null, l, null, null), _i(), t[be] = null;
    }
  };
  function qi(l) {
    this._internalRoot = l;
  }
  qi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Ls();
      l = { blockedOn: null, target: l, priority: t };
      for (var u = 0; u < wu.length && t !== 0 && t < wu[u].priority; u++) ;
      wu.splice(u, 0, l), u === 0 && ld(l);
    }
  };
  var ad = E.version;
  if (ad !== "19.3.1")
    throw Error(
      r(
        527,
        ad,
        "19.3.1"
      )
    );
  X.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(r(188)) : (l = Object.keys(l).join(","), Error(r(268, l)));
    return l = ml(t), l = l !== null ? j(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var Oh = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: U,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Yi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Yi.isDisabled && Yi.supportsFiber)
      try {
        oa = Yi.inject(
          Oh
        ), gt = Yi;
      } catch {
      }
  }
  return an.createRoot = function(l, t) {
    if (!G(l)) throw Error(r(299));
    var u = !1, e = "", a = wr, n = $r, i = Wr;
    return t != null && (t.unstable_strictMode === !0 && (u = !0), t.identifierPrefix !== void 0 && (e = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = J0(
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
      ed
    ), l[be] = t.current, Wc(l), new _s(t);
  }, an.hydrateRoot = function(l, t, u) {
    if (!G(l)) throw Error(r(299));
    var e = !1, a = "", n = wr, i = $r, f = Wr, c = null;
    return u != null && (u.unstable_strictMode === !0 && (e = !0), u.identifierPrefix !== void 0 && (a = u.identifierPrefix), u.onUncaughtError !== void 0 && (n = u.onUncaughtError), u.onCaughtError !== void 0 && (i = u.onCaughtError), u.onRecoverableError !== void 0 && (f = u.onRecoverableError), u.formState !== void 0 && (c = u.formState)), t = J0(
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
      ed
    ), t.context = w0(null), u = t.current, e = Ot(), e = wi(e), a = Cu(e), a.callback = null, Ru(u, a, e), u = e, t.current.lanes = u, ma(t, u), eu(t), l[be] = t.current, Wc(l), new qi(t);
  }, an.version = "19.3.1", an;
}
var vd;
function qh() {
  if (vd) return Ts.exports;
  vd = 1;
  function y() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y);
      } catch (E) {
        console.error(E);
      }
  }
  return y(), Ts.exports = jh(), Ts.exports;
}
var Yh = qh(), ql = Cs();
const zd = {
  healthcare: "Clinic / Doctor / Healthcare",
  real_estate: "Real Estate / Construction",
  ecommerce: "E-commerce / D2C Brand",
  coaching: "Coaching / EdTech / Agency",
  local_service: "Local Service / Retail / Other"
}, Bh = Object.values(zd), Nd = {
  poor_lead_quality: "Getting cheap leads that don't pick up or convert",
  poor_ad_roi: "High ad spend with poor ROI / ROAS",
  inconsistent_leads: "Not getting enough consistent leads or sales",
  exploring: "Just exploring or researching options"
}, xh = Object.values(Nd), Od = {
  within_7_days: "Immediately (Within 7 days)",
  this_month: "This month (15-30 days)",
  one_to_three_months: "In 1-3 months",
  no_timeline: "Just checking prices / No timeline"
}, Gh = Object.values(Od);
function Qh(y) {
  let E = y.replace(/\D/g, "");
  return E.length > 10 && E.startsWith("91") && (E = E.slice(2)), E.slice(0, 10);
}
function Ad(y) {
  const { fullName: E, phone: p, qualification: r } = y;
  let G = E.trim().length >= 2 && /^[6-9]\d{9}$/.test(p) ? 15 : 0;
  switch (r.start_timeline) {
    case "Immediately (Within 7 days)":
      G += 30;
      break;
    case "This month (15-30 days)":
      G += 20;
      break;
    case "In 1-3 months":
      G += 10;
      break;
  }
  switch (r.pain_point) {
    case "Getting cheap leads that don't pick up or convert":
    case "High ad spend with poor ROI / ROAS":
      G += 25;
      break;
    case "Not getting enough consistent leads or sales":
      G += 15;
      break;
  }
  switch (r.business_category) {
    case "Clinic / Doctor / Healthcare":
    case "Real Estate / Construction":
    case "E-commerce / D2C Brand":
    case "Coaching / EdTech / Agency":
      G += 15;
      break;
    case "Local Service / Retail / Other":
      G += 5;
      break;
  }
  r.website && r.instagram ? G += 15 : (r.website || r.instagram) && (G += 10), G = Math.min(100, G);
  const k = G >= 80 ? "Tier A - Hot SQL" : G >= 50 ? "Tier B - Warm MQL" : "Tier C - Low Intent";
  return { lead_score: G, lead_tier: k, is_qualified: G >= 80 };
}
const Ms = "aarambh_form_meta_attribution";
let As = null;
const Xh = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "ad_id",
  "adset_id",
  "campaign_id"
];
function yd(y) {
  const E = document.cookie.match(new RegExp(`(?:^|; )${y}=([^;]*)`));
  return E ? decodeURIComponent(E[1]) : null;
}
function Us() {
  let y = {};
  try {
    y = JSON.parse(sessionStorage.getItem(Ms) || "{}");
  } catch {
  }
  const E = new URLSearchParams(window.location.search), p = E.get("fbclid") || y.fbclid || null, r = yd("_fbc") || y.fbc || (p ? `fb.1.${Date.now()}.${p}` : null), G = y.utms || {}, k = Object.fromEntries(
    Xh.map((Rl) => [Rl, E.get(Rl) || G[Rl] || null])
  ), Cl = {
    fbclid: p,
    fbc: r,
    fbp: yd("_fbp") || y.fbp || null,
    client_ip_address: y.client_ip_address || null,
    client_user_agent: navigator.userAgent,
    event_source_url: y.event_source_url || window.location.href,
    utms: k
  };
  try {
    sessionStorage.setItem(Ms, JSON.stringify(Cl));
  } catch {
  }
  return Cl;
}
function Zh() {
  return As || (As = (async () => {
    try {
      const y = await fetch("https://api.ipify.org?format=json", {
        cache: "no-store",
        signal: AbortSignal.timeout(4e3)
      });
      if (!y.ok) return null;
      const E = await y.json();
      if (typeof E.ip != "string" || !E.ip.trim()) return null;
      const p = Us();
      p.client_ip_address = E.ip;
      try {
        sessionStorage.setItem(Ms, JSON.stringify(p));
      } catch {
      }
      return E.ip;
    } catch {
      return null;
    }
  })()), As;
}
function Vh(y) {
  typeof window.fbq == "function" && window.fbq("track", "Lead", {}, { eventID: y });
}
const pd = "aarambh_pending_crm_webhooks", Lh = "/api/lead";
let Bi = null;
function Kh() {
  return Lh;
}
function Rs() {
  try {
    const y = JSON.parse(localStorage.getItem(pd) || "[]");
    return Array.isArray(y) ? y.filter((E) => E?.schema_version === 2 && typeof E.form_id == "string" && typeof E.lead_session_id == "string" && Number.isInteger(E.revision)) : [];
  } catch {
    return [];
  }
}
function Dd(y) {
  try {
    return localStorage.setItem(pd, JSON.stringify(y)), !0;
  } catch {
    return !1;
  }
}
function Jh(y) {
  const E = Rs().filter((p) => !(p.form_id === y.form_id && p.lead_session_id === y.lead_session_id && p.revision === y.revision));
  return E.push(y), Dd(E);
}
function Md(y) {
  const E = Rs().filter((p) => p.form_id !== y.form_id || p.lead_session_id !== y.lead_session_id || p.revision > y.revision);
  Dd(E);
}
async function Ud(y) {
  const E = await fetch(Kh(), {
    method: "POST",
    mode: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(y),
    signal: AbortSignal.timeout(9e3)
  });
  if (!E.ok) throw new Error("CRM webhook rejected the lead");
  const p = await E.json();
  if (typeof p != "object" || p === null) throw new Error("Invalid CRM receipt");
  if ("legacy" in p && p.legacy === !0) return;
  const r = p;
  if (typeof r.lead_id != "string" || !r.lead_id || r.lead_session_id !== y.lead_session_id || typeof r.saved_revision != "number" || r.saved_revision < y.revision || !["partial", "complete"].includes(r.status || "") || y.status === "complete" && r.status !== "complete")
    throw new Error("Invalid CRM receipt");
  return r;
}
async function hd(y) {
  const E = Jh(y);
  for (let p = 0; p < 2; p++)
    try {
      const r = await Ud(y);
      return Md(y), r ? { delivered: !0, queued: !1, receipt: r } : { delivered: !0, queued: !1 };
    } catch {
    }
  return { delivered: !1, queued: E };
}
function gd() {
  return Bi || (Bi = (async () => {
    const y = Rs();
    for (const E of y)
      try {
        await Ud(E), Md(E);
      } catch {
        break;
      }
  })().finally(() => {
    Bi = null;
  })), Bi;
}
function Hs(y) {
  return Object.fromEntries(Object.entries(y).map(([E, p]) => [p, E]));
}
const wh = Hs(zd), $h = Hs(Nd), Wh = Hs(Od);
function nn(y, E, p, r, G = r) {
  return { question_id: y, label: E, type: p, value: r, display_value: G };
}
function Fh(y) {
  const E = [];
  return y.business_category && E.push(nn(
    "business_category",
    "Business category",
    "single_select",
    wh[y.business_category],
    y.business_category
  )), y.pain_point && E.push(nn(
    "pain_point",
    "What is your biggest challenge?",
    "single_select",
    $h[y.pain_point],
    y.pain_point
  )), y.start_timeline && E.push(nn(
    "start_timeline",
    "How soon do you want to start?",
    "single_select",
    Wh[y.start_timeline],
    y.start_timeline
  )), y.website && E.push(nn(
    "website",
    "Business Website",
    "url",
    y.website
  )), y.instagram && E.push(nn(
    "instagram",
    "Business Instagram @handle",
    "text",
    y.instagram
  )), E;
}
function Ih(y, E, p, r, G) {
  const k = r === "complete";
  return {
    schema_version: 2,
    form_id: "meta_ads_landing",
    form_version: E,
    lead_session_id: y.sessionId,
    revision: p,
    status: r,
    step_id: G,
    submitted_at: (/* @__PURE__ */ new Date()).toISOString(),
    contact: {
      full_name: y.fullName.trim(),
      phone_e164: `+91${y.phone}`
    },
    answers: p === 1 ? [] : Fh(y.qualification),
    scoring: Ad({
      fullName: y.fullName,
      phone: y.phone,
      qualification: p > 1 ? y.qualification : {
        business_category: null,
        pain_point: null,
        start_timeline: null,
        website: null,
        instagram: null
      }
    }),
    meta_capi_data: {
      step1_lead_event_id: y.step1EventId,
      step2_qualified_event_id: k ? y.qualifiedEventId : null,
      fbclid: y.meta.fbclid,
      fbc: y.meta.fbc,
      fbp: y.meta.fbp,
      client_ip_address: y.clientIp,
      client_user_agent: y.meta.client_user_agent,
      event_source_url: y.meta.event_source_url
    },
    utms: y.meta.utms
  };
}
function kh(y) {
  const E = y.stage === "step_2_completed";
  return Ih(
    y,
    "1",
    E ? 2 : 1,
    E ? "complete" : "partial",
    E ? "qualification" : "contact"
  );
}
function Ph(y, E) {
  return E.delivered ? "received" : y.delivered ? "partial_only" : y.queued || E.queued ? "queued" : "failed";
}
function Sd(y) {
  try {
    sessionStorage.setItem("aarambh_form_confirmation", JSON.stringify(y));
    const E = y.full_name.trim().toLowerCase().split(/\s+/);
    sessionStorage.setItem("aarambh_am", JSON.stringify({
      ph: y.phone_e164,
      fn: E[0] || "",
      ln: E.length > 1 ? E[E.length - 1] : ""
    }));
  } catch {
  }
  window.location.assign(`thank-you.html?delivery=${y.status}`);
}
function l1(y) {
  const { fullName: E, phone: p, qualification: r } = y, G = [
    E.trim().length >= 2,
    /^[6-9]\d{9}$/.test(p),
    !!r.business_category,
    !!r.pain_point,
    !!r.start_timeline,
    !!r.website,
    !!r.instagram
  ].filter(Boolean).length;
  return { completed: G, total: 7, remaining: 7 - G, percent: Math.round(G / 7 * 100) };
}
const ps = {
  business_category: null,
  pain_point: null,
  start_timeline: null,
  website: null,
  instagram: null
};
function Ds() {
  if (typeof crypto.randomUUID == "function") return crypto.randomUUID();
  const y = crypto.getRandomValues(new Uint8Array(16));
  y[6] = y[6] & 15 | 64, y[8] = y[8] & 63 | 128;
  const E = Array.from(y, (p) => p.toString(16).padStart(2, "0")).join("");
  return `${E.slice(0, 8)}-${E.slice(8, 12)}-${E.slice(12, 16)}-${E.slice(16, 20)}-${E.slice(20)}`;
}
function _d(y) {
  const E = y.trim();
  if (!E) return null;
  const p = /^https?:\/\//i.test(E) ? E : `https://${E}`;
  try {
    const r = new URL(p);
    return ["http:", "https:"].includes(r.protocol) && r.hostname.includes(".") ? r.href : null;
  } catch {
    return null;
  }
}
function bd(y) {
  const E = y.trim().replace(/^@/, "");
  return E ? `@${E}` : null;
}
function Td() {
  return /* @__PURE__ */ O.jsx("span", { "aria-hidden": "true", className: "inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" });
}
function Ed({ value: y, selected: E, onClick: p }) {
  return /* @__PURE__ */ O.jsxs("button", { type: "button", className: `btn-option ${E ? "selected" : ""}`, "aria-pressed": E, onClick: p, children: [
    /* @__PURE__ */ O.jsx("span", { className: "opt-label", children: y }),
    /* @__PURE__ */ O.jsx("span", { "aria-hidden": "true", className: "ml-3 text-lg", children: E ? "✓" : "○" })
  ] });
}
function t1({ location: y }) {
  const [E, p] = ql.useState(1), [r, G] = ql.useState(""), [k, Cl] = ql.useState(""), [Rl, bl] = ql.useState(""), [ml, j] = ql.useState(ps), [_, q] = ql.useState(""), [Tl, ut] = ql.useState(""), [El, cl] = ql.useState(!1), [kl, Pl] = ql.useState(!1), [pt, Xl] = ql.useState(""), [yt, Zl] = ql.useState(""), [J, ll] = ql.useState(!1), [Dt, et] = ql.useState(null), lt = ql.useRef(null), Yl = ql.useRef(null), ct = ql.useRef(null), xt = ql.useRef(null);
  ql.useEffect(() => {
    E === 2 && (xt.current?.focus({ preventScroll: !0 }), xt.current?.scrollIntoView({ block: "start", behavior: "instant" }));
  }, [E]), ql.useEffect(() => {
    lt.current = Us(), et(lt.current.client_ip_address), Zh().then(et), gd();
    const B = () => {
      gd();
    };
    return window.addEventListener("online", B), () => window.removeEventListener("online", B);
  }, []);
  function Ol(B, Hl, Vl) {
    const o = lt.current || Us(), z = Yl.current;
    if (!z) throw new Error("Lead session has not started");
    return { ...kh({
      stage: B,
      sessionId: z.session,
      step1EventId: z.step1Event,
      qualifiedEventId: Vl,
      fullName: r,
      phone: k,
      qualification: Hl,
      meta: o,
      clientIp: Dt
    }), form_location: y };
  }
  function A(B) {
    if (B.preventDefault(), El || ct.current) return;
    if (Rl.trim()) {
      window.location.assign("thank-you.html");
      return;
    }
    if (r.trim().length < 2) {
      Xl("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(k)) {
      Xl("Enter a valid 10-digit Indian WhatsApp number.");
      return;
    }
    Xl(""), Yl.current || (Yl.current = { session: Ds(), step1Event: Ds() }, Vh(Yl.current.step1Event));
    const Hl = Ol("step_1_partial", ps, null);
    p(2), Pl(!0), Zl("Saving your contact details…"), ct.current = hd(Hl), ct.current.then((Vl) => {
      Pl(!1), Zl(Vl.delivered ? "" : "We could not reach the CRM yet. You can also message us on WhatsApp."), Vl.delivered || ll(!0);
    });
  }
  async function Y(B) {
    if (El) return;
    Xl("");
    let Hl = ps;
    if (!B) {
      const Vl = _d(_);
      if (_.trim() && !Vl) {
        Xl("Enter a valid business website, or leave it empty.");
        return;
      }
      const o = bd(Tl);
      if (o && !/^@[a-zA-Z0-9._]{1,30}$/.test(o)) {
        Xl("Enter an Instagram @handle, or leave it empty.");
        return;
      }
      Hl = { ...ml, website: Vl, instagram: o };
    }
    cl(!0), Zl("Saving your details…");
    try {
      const Vl = ct.current ? await ct.current : { delivered: !1, queued: !1 }, z = Ad({ fullName: r, phone: k, qualification: Hl }).lead_score >= 80 ? Ds() : null, C = Ol("step_2_completed", Hl, z), R = await hd(C);
      Sd({
        status: Ph(Vl, R),
        full_name: r.trim(),
        phone_e164: `91${k}`,
        qualification: Hl
      });
    } catch {
      Sd({
        status: "failed",
        full_name: r.trim(),
        phone_e164: `91${k}`,
        qualification: Hl
      });
    } finally {
      cl(!1);
    }
  }
  const Q = `https://wa.me/917016160667?text=${encodeURIComponent(
    `Hi Aarambh Agency, I filled out your form. My name is ${r.trim()} and my number is +91${k}.`
  )}`, al = bd(Tl), K = l1({ fullName: r, phone: k, qualification: {
    ...ml,
    website: _d(_),
    instagram: al && /^@[a-zA-Z0-9._]{1,30}$/.test(al) ? al : null
  } });
  return /* @__PURE__ */ O.jsxs("div", { className: "lead-capture-root", "data-form-location": y, children: [
    /* @__PURE__ */ O.jsxs("div", { className: "form-header text-center", children: [
      /* @__PURE__ */ O.jsx("h2", { ref: xt, tabIndex: -1, id: `${y}-form-heading`, className: "form-title", children: E === 1 ? "Let's get you more customers" : "Make your free review count" }),
      /* @__PURE__ */ O.jsx("p", { className: "form-subtitle", children: E === 1 ? "Share your name and WhatsApp number. We will call you within 1 working day." : "A few more answers help us prepare advice for your business, before we call." })
    ] }),
    /* @__PURE__ */ O.jsxs("div", { className: "form-progress-wrap", children: [
      /* @__PURE__ */ O.jsxs("div", { className: "progress-info", children: [
        /* @__PURE__ */ O.jsxs("span", { children: [
          "Step ",
          E,
          " of 2"
        ] }),
        /* @__PURE__ */ O.jsxs("span", { className: "form-progress-percent", children: [
          K.percent,
          "% complete"
        ] })
      ] }),
      /* @__PURE__ */ O.jsx(
        "div",
        {
          className: "progress-track",
          role: "progressbar",
          "aria-label": "Form details answered",
          "aria-valuenow": K.percent,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuetext": `${K.completed} of ${K.total} details answered; ${K.remaining} remaining. Optional details may be skipped.`,
          children: /* @__PURE__ */ O.jsx("div", { className: "progress-bar", style: { width: `${K.percent}%` } })
        }
      ),
      /* @__PURE__ */ O.jsxs("p", { className: "form-progress-summary", "aria-live": "polite", "aria-atomic": "true", children: [
        K.completed,
        " of ",
        K.total,
        " details answered",
        /* @__PURE__ */ O.jsx("span", { "aria-hidden": "true", children: " · " }),
        K.remaining ? `${K.remaining} left` : "Ready to send"
      ] })
    ] }),
    E === 2 && /* @__PURE__ */ O.jsxs("aside", { className: "form-completion-note", children: [
      /* @__PURE__ */ O.jsx("strong", { children: "Don't miss the chance to get specific advice." }),
      /* @__PURE__ */ O.jsx("p", { children: "Your business, biggest challenge and start timeline help us focus the free call on what matters to you. Add your website or Instagram so we can see your current marketing, too." }),
      /* @__PURE__ */ O.jsx("p", { className: "form-completion-optional", children: "These details are optional. Share what you know—you can still finish without all 7." })
    ] }),
    E === 1 ? /* @__PURE__ */ O.jsx("form", { className: "multi-step-form", onSubmit: A, noValidate: !0, children: /* @__PURE__ */ O.jsxs("div", { className: "form-step active", children: [
      /* @__PURE__ */ O.jsxs("div", { "aria-hidden": "true", style: { position: "absolute", left: "-9999px" }, children: [
        /* @__PURE__ */ O.jsx("label", { htmlFor: `${y}-fax`, children: "Leave this blank" }),
        /* @__PURE__ */ O.jsx(
          "input",
          {
            id: `${y}-fax`,
            name: "company_fax_hp",
            type: "text",
            autoComplete: "off",
            tabIndex: -1,
            value: Rl,
            onChange: (B) => bl(B.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ O.jsx("p", { className: "step-question", children: "See what Meta ads can do for your business." }),
      /* @__PURE__ */ O.jsx("p", { className: "step-hint", children: "Takes about 30 seconds. First, how can we reach you?" }),
      /* @__PURE__ */ O.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ O.jsxs("label", { className: "step-field-label", htmlFor: `${y}-full-name`, children: [
          "Full name ",
          /* @__PURE__ */ O.jsx("span", { className: "required", children: "*" })
        ] }),
        /* @__PURE__ */ O.jsx(
          "input",
          {
            id: `${y}-full-name`,
            className: "form-input",
            type: "text",
            name: "fullName",
            autoComplete: "off",
            required: !0,
            placeholder: "Your name",
            value: r,
            onChange: (B) => G(B.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ O.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ O.jsxs("label", { className: "step-field-label", htmlFor: `${y}-phone`, children: [
          "WhatsApp number ",
          /* @__PURE__ */ O.jsx("span", { className: "required", children: "*" })
        ] }),
        /* @__PURE__ */ O.jsxs("div", { className: "phone-input-wrap", children: [
          /* @__PURE__ */ O.jsx("span", { className: "phone-prefix", "aria-label": "Country code India", children: "+91" }),
          /* @__PURE__ */ O.jsx(
            "input",
            {
              id: `${y}-phone`,
              className: "form-input phone-field",
              type: "tel",
              name: "phone",
              autoComplete: "off",
              required: !0,
              inputMode: "numeric",
              placeholder: "98765 43210",
              value: k,
              onChange: (B) => Cl(Qh(B.target.value))
            }
          )
        ] }),
        /* @__PURE__ */ O.jsxs("p", { className: "field-note", children: [
          "By continuing, you agree we may save your details and contact you about this enquiry. ",
          /* @__PURE__ */ O.jsx("a", { className: "underline", href: "privacy.html", target: "_blank", rel: "noopener noreferrer", children: "Privacy Policy" })
        ] })
      ] }),
      pt && /* @__PURE__ */ O.jsx("p", { className: "mb-3 text-sm form-error", role: "alert", children: pt }),
      /* @__PURE__ */ O.jsxs("button", { className: "btn btn-cta btn-submit flex w-full items-center justify-center gap-2", type: "submit", disabled: El, children: [
        El && /* @__PURE__ */ O.jsx(Td, {}),
        " Continue →"
      ] })
    ] }) }) : /* @__PURE__ */ O.jsx("form", { className: "multi-step-form", onSubmit: (B) => {
      B.preventDefault(), Y(!1);
    }, noValidate: !0, children: /* @__PURE__ */ O.jsxs("div", { className: "form-step active", children: [
      /* @__PURE__ */ O.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ O.jsxs("label", { className: "step-field-label", htmlFor: `${y}-category`, children: [
          "Business category ",
          /* @__PURE__ */ O.jsx("span", { className: "optional-tag", children: "(optional)" })
        ] }),
        /* @__PURE__ */ O.jsxs(
          "select",
          {
            id: `${y}-category`,
            className: "form-input",
            value: ml.business_category || "",
            onChange: (B) => j({ ...ml, business_category: B.target.value || null }),
            children: [
              /* @__PURE__ */ O.jsx("option", { value: "", children: "Select your business category" }),
              Bh.map((B) => /* @__PURE__ */ O.jsx("option", { value: B, children: B }, B))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ O.jsxs("fieldset", { className: "step-fieldset mb-5", children: [
        /* @__PURE__ */ O.jsxs("legend", { className: "step-field-label", children: [
          "What is your biggest challenge? ",
          /* @__PURE__ */ O.jsx("span", { className: "optional-tag", children: "(optional)" })
        ] }),
        /* @__PURE__ */ O.jsx("div", { className: "options-grid--compact grid grid-cols-1 gap-2 sm:grid-cols-2", children: xh.map((B) => /* @__PURE__ */ O.jsx(
          Ed,
          {
            value: B,
            selected: ml.pain_point === B,
            onClick: () => j({
              ...ml,
              pain_point: ml.pain_point === B ? null : B
            })
          },
          B
        )) })
      ] }),
      /* @__PURE__ */ O.jsxs("fieldset", { className: "step-fieldset mb-5", children: [
        /* @__PURE__ */ O.jsxs("legend", { className: "step-field-label", children: [
          "How soon do you want to start? ",
          /* @__PURE__ */ O.jsx("span", { className: "optional-tag", children: "(optional)" })
        ] }),
        /* @__PURE__ */ O.jsx("div", { className: "options-grid--compact grid grid-cols-1 gap-2 sm:grid-cols-2", children: Gh.map((B) => /* @__PURE__ */ O.jsx(
          Ed,
          {
            value: B,
            selected: ml.start_timeline === B,
            onClick: () => j({
              ...ml,
              start_timeline: ml.start_timeline === B ? null : B
            })
          },
          B
        )) })
      ] }),
      /* @__PURE__ */ O.jsxs("div", { className: "grid grid-cols-1 gap-x-3 sm:grid-cols-2", children: [
        /* @__PURE__ */ O.jsxs("div", { className: "input-group", children: [
          /* @__PURE__ */ O.jsxs("label", { className: "step-field-label", htmlFor: `${y}-website`, children: [
            "Business Website ",
            /* @__PURE__ */ O.jsx("span", { className: "optional-tag", children: "(Optional)" })
          ] }),
          /* @__PURE__ */ O.jsx(
            "input",
            {
              id: `${y}-website`,
              className: "form-input",
              type: "text",
              inputMode: "url",
              placeholder: "yourbusiness.com",
              value: _,
              onChange: (B) => q(B.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ O.jsxs("div", { className: "input-group", children: [
          /* @__PURE__ */ O.jsxs("label", { className: "step-field-label", htmlFor: `${y}-instagram`, children: [
            "Business Instagram @handle ",
            /* @__PURE__ */ O.jsx("span", { className: "optional-tag", children: "(Optional)" })
          ] }),
          /* @__PURE__ */ O.jsxs("div", { className: "phone-input-wrap", children: [
            /* @__PURE__ */ O.jsx("span", { className: "phone-prefix", "aria-hidden": "true", children: "@" }),
            /* @__PURE__ */ O.jsx(
              "input",
              {
                id: `${y}-instagram`,
                className: "form-input phone-field",
                type: "text",
                placeholder: "yourbusiness",
                value: Tl.replace(/^@/, ""),
                onChange: (B) => ut(B.target.value.replace(/^@/, ""))
              }
            )
          ] })
        ] })
      ] }),
      pt && /* @__PURE__ */ O.jsx("p", { className: "mb-3 text-sm form-error", role: "alert", children: pt }),
      /* @__PURE__ */ O.jsxs("button", { className: "btn btn-cta btn-submit flex w-full items-center justify-center gap-2", type: "submit", disabled: El || kl, children: [
        (El || kl) && /* @__PURE__ */ O.jsx(Td, {}),
        " Get My Free Plan"
      ] }),
      /* @__PURE__ */ O.jsx(
        "button",
        {
          className: "mt-3 w-full text-center text-sm font-semibold form-muted underline disabled:opacity-50",
          type: "button",
          onClick: () => {
            Y(!0);
          },
          disabled: El || kl,
          children: "Skip & Finish"
        }
      )
    ] }) }),
    yt && /* @__PURE__ */ O.jsx("p", { className: "mt-4 text-center text-sm form-muted", role: "status", "aria-live": "polite", children: yt }),
    J && /* @__PURE__ */ O.jsx("a", { className: "btn btn-wa mt-3 flex w-full justify-center", href: Q, target: "_blank", rel: "noopener noreferrer", children: "Send on WhatsApp" })
  ] });
}
document.querySelectorAll("[data-lead-capture-root]").forEach((y) => {
  const E = y.dataset.leadCaptureRoot === "top" ? "top" : "main";
  Yh.createRoot(y).render(/* @__PURE__ */ O.jsx(t1, { location: E }));
});
