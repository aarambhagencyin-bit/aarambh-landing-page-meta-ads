var zs = { exports: {} }, an = {};
var a0;
function Ch() {
  if (a0) return an;
  a0 = 1;
  var d = /* @__PURE__ */ Symbol.for("react.transitional.element"), b = /* @__PURE__ */ Symbol.for("react.fragment");
  function N(r, p, Q) {
    var ul = null;
    if (Q !== void 0 && (ul = "" + Q), p.key !== void 0 && (ul = "" + p.key), "key" in p) {
      Q = {};
      for (var Nl in p)
        Nl !== "key" && (Q[Nl] = p[Nl]);
    } else Q = p;
    return p = Q.ref, {
      $$typeof: d,
      type: r,
      key: ul,
      ref: p !== void 0 ? p : null,
      props: Q
    };
  }
  return an.Fragment = b, an.jsx = N, an.jsxs = N, an;
}
var n0;
function Rh() {
  return n0 || (n0 = 1, zs.exports = Ch()), zs.exports;
}
var D = Rh(), Ns = { exports: {} }, nn = {}, Os = { exports: {} }, As = {};
var i0;
function Hh() {
  return i0 || (i0 = 1, (function(d) {
    function b(A, B) {
      var x = A.length;
      A.push(B);
      l: for (; 0 < x; ) {
        var ol = x - 1 >>> 1, tl = A[ol];
        if (0 < p(tl, B))
          A[ol] = B, A[x] = tl, x = ol;
        else break l;
      }
    }
    function N(A) {
      return A.length === 0 ? null : A[0];
    }
    function r(A) {
      if (A.length === 0) return null;
      var B = A[0], x = A.pop();
      if (x !== B) {
        A[0] = x;
        l: for (var ol = 0, tl = A.length, pl = tl >>> 1; ol < pl; ) {
          var X = 2 * (ol + 1) - 1, El = A[X], o = X + 1, z = A[o];
          if (0 > p(El, x))
            o < tl && 0 > p(z, El) ? (A[ol] = z, A[o] = x, ol = o) : (A[ol] = El, A[X] = x, ol = X);
          else if (o < tl && 0 > p(z, x))
            A[ol] = z, A[o] = x, ol = o;
          else break l;
        }
      }
      return B;
    }
    function p(A, B) {
      var x = A.sortIndex - B.sortIndex;
      return x !== 0 ? x : A.id - B.id;
    }
    if (d.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var Q = performance;
      d.unstable_now = function() {
        return Q.now();
      };
    } else {
      var ul = Date, Nl = ul.now();
      d.unstable_now = function() {
        return ul.now() - Nl;
      };
    }
    var hl = [], fl = [], Y = 1, _ = null, j = 3, vl = !1, lt = !1, Ul = !1, sl = !1, Kl = typeof setTimeout == "function" ? setTimeout : null, Tl = typeof clearTimeout == "function" ? clearTimeout : null, Zt = typeof setImmediate < "u" ? setImmediate : null;
    function ft(A) {
      for (var B = N(fl); B !== null; ) {
        if (B.callback === null) r(fl);
        else if (B.startTime <= A)
          r(fl), B.sortIndex = B.expirationTime, b(hl, B);
        else break;
        B = N(fl);
      }
    }
    function At(A) {
      if (Ul = !1, ft(A), !lt)
        if (N(hl) !== null)
          lt = !0, xl || (xl = !0, Yl());
        else {
          var B = N(fl);
          B !== null && Cl(At, B.startTime - A);
        }
    }
    var xl = !1, L = -1, $ = 5, vt = -1;
    function Ql() {
      return sl ? !0 : !(d.unstable_now() - vt < $);
    }
    function tt() {
      if (sl = !1, xl) {
        var A = d.unstable_now();
        vt = A;
        var B = !0;
        try {
          l: {
            lt = !1, Ul && (Ul = !1, Tl(L), L = -1), vl = !0;
            var x = j;
            try {
              t: {
                for (ft(A), _ = N(hl); _ !== null && !(_.expirationTime > A && Ql()); ) {
                  var ol = _.callback;
                  if (typeof ol == "function") {
                    _.callback = null, j = _.priorityLevel;
                    var tl = ol(
                      _.expirationTime <= A
                    );
                    if (A = d.unstable_now(), typeof tl == "function") {
                      _.callback = tl, ft(A), B = !0;
                      break t;
                    }
                    _ === N(hl) && r(hl), ft(A);
                  } else r(hl);
                  _ = N(hl);
                }
                if (_ !== null) B = !0;
                else {
                  var pl = N(fl);
                  pl !== null && Cl(
                    At,
                    pl.startTime - A
                  ), B = !1;
                }
              }
              break l;
            } finally {
              _ = null, j = x, vl = !1;
            }
            B = void 0;
          }
        } finally {
          B ? Yl() : xl = !1;
        }
      }
    }
    var Yl;
    if (typeof Zt == "function")
      Yl = function() {
        Zt(tt);
      };
    else if (typeof MessageChannel < "u") {
      var Dt = new MessageChannel(), Lt = Dt.port2;
      Dt.port1.onmessage = tt, Yl = function() {
        Lt.postMessage(null);
      };
    } else
      Yl = function() {
        Kl(tt, 0);
      };
    function Cl(A, B) {
      L = Kl(function() {
        A(d.unstable_now());
      }, B);
    }
    d.unstable_IdlePriority = 5, d.unstable_ImmediatePriority = 1, d.unstable_LowPriority = 4, d.unstable_NormalPriority = 3, d.unstable_Profiling = null, d.unstable_UserBlockingPriority = 2, d.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, d.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : $ = 0 < A ? Math.floor(1e3 / A) : 5;
    }, d.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, d.unstable_next = function(A) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var B = 3;
          break;
        default:
          B = j;
      }
      var x = j;
      j = B;
      try {
        return A();
      } finally {
        j = x;
      }
    }, d.unstable_requestPaint = function() {
      sl = !0;
    }, d.unstable_runWithPriority = function(A, B) {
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
      var x = j;
      j = A;
      try {
        return B();
      } finally {
        j = x;
      }
    }, d.unstable_scheduleCallback = function(A, B, x) {
      var ol = d.unstable_now();
      switch (typeof x == "object" && x !== null ? (x = x.delay, x = typeof x == "number" && 0 < x ? ol + x : ol) : x = ol, A) {
        case 1:
          var tl = -1;
          break;
        case 2:
          tl = 250;
          break;
        case 5:
          tl = 1073741823;
          break;
        case 4:
          tl = 1e4;
          break;
        default:
          tl = 5e3;
      }
      return tl = x + tl, A = {
        id: Y++,
        callback: B,
        priorityLevel: A,
        startTime: x,
        expirationTime: tl,
        sortIndex: -1
      }, x > ol ? (A.sortIndex = x, b(fl, A), N(hl) === null && A === N(fl) && (Ul ? (Tl(L), L = -1) : Ul = !0, Cl(At, x - ol))) : (A.sortIndex = tl, b(hl, A), lt || vl || (lt = !0, xl || (xl = !0, Yl()))), A;
    }, d.unstable_shouldYield = Ql, d.unstable_wrapCallback = function(A) {
      var B = j;
      return function() {
        var x = j;
        j = B;
        try {
          return A.apply(this, arguments);
        } finally {
          j = x;
        }
      };
    };
  })(As)), As;
}
var f0;
function qh() {
  return f0 || (f0 = 1, Os.exports = Hh()), Os.exports;
}
var Ds = { exports: {} }, Z = {};
var c0;
function jh() {
  if (c0) return Z;
  c0 = 1;
  var d = /* @__PURE__ */ Symbol.for("react.transitional.element"), b = /* @__PURE__ */ Symbol.for("react.portal"), N = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), p = /* @__PURE__ */ Symbol.for("react.profiler"), Q = /* @__PURE__ */ Symbol.for("react.consumer"), ul = /* @__PURE__ */ Symbol.for("react.context"), Nl = /* @__PURE__ */ Symbol.for("react.forward_ref"), hl = /* @__PURE__ */ Symbol.for("react.suspense"), fl = /* @__PURE__ */ Symbol.for("react.memo"), Y = /* @__PURE__ */ Symbol.for("react.lazy"), _ = /* @__PURE__ */ Symbol.for("react.activity"), j = /* @__PURE__ */ Symbol.for("react.view_transition"), vl = Symbol.iterator;
  function lt(o) {
    return o === null || typeof o != "object" ? null : (o = vl && o[vl] || o["@@iterator"], typeof o == "function" ? o : null);
  }
  var Ul = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, sl = Object.assign, Kl = {};
  function Tl(o, z, U) {
    this.props = o, this.context = z, this.refs = Kl, this.updater = U || Ul;
  }
  Tl.prototype.isReactComponent = {}, Tl.prototype.setState = function(o, z) {
    if (typeof o != "object" && typeof o != "function" && o != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, o, z, "setState");
  }, Tl.prototype.forceUpdate = function(o) {
    this.updater.enqueueForceUpdate(this, o, "forceUpdate");
  };
  function Zt() {
  }
  Zt.prototype = Tl.prototype;
  function ft(o, z, U) {
    this.props = o, this.context = z, this.refs = Kl, this.updater = U || Ul;
  }
  var At = ft.prototype = new Zt();
  At.constructor = ft, sl(At, Tl.prototype), At.isPureReactComponent = !0;
  var xl = Array.isArray;
  function L() {
  }
  var $ = { H: null, A: null, T: null, S: null }, vt = Object.prototype.hasOwnProperty;
  function Ql(o, z, U) {
    var H = U.ref;
    return {
      $$typeof: d,
      type: o,
      key: z,
      ref: H !== void 0 ? H : null,
      props: U
    };
  }
  function tt(o, z) {
    return Ql(o.type, z, o.props);
  }
  function Yl(o) {
    return typeof o == "object" && o !== null && o.$$typeof === d;
  }
  function Dt(o) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + o.replace(/[=:]/g, function(U) {
      return z[U];
    });
  }
  var Lt = /\/+/g;
  function Cl(o, z) {
    return typeof o == "object" && o !== null && o.key != null ? Dt("" + o.key) : z.toString(36);
  }
  function A(o) {
    switch (o.status) {
      case "fulfilled":
        return o.value;
      case "rejected":
        throw o.reason;
      default:
        switch (typeof o.status == "string" ? o.then(L, L) : (o.status = "pending", o.then(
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
  function B(o, z, U, H, ll) {
    var W = typeof o;
    (W === "undefined" || W === "boolean") && (o = null);
    var al = !1;
    if (o === null) al = !0;
    else
      switch (W) {
        case "bigint":
        case "string":
        case "number":
          al = !0;
          break;
        case "object":
          switch (o.$$typeof) {
            case d:
            case b:
              al = !0;
              break;
            case Y:
              return al = o._init, B(
                al(o._payload),
                z,
                U,
                H,
                ll
              );
          }
      }
    if (al)
      return ll = ll(o), al = H === "" ? "." + Cl(o, 0) : H, xl(ll) ? (U = "", al != null && (U = al.replace(Lt, "$&/") + "/"), B(ll, z, U, "", function(ae) {
        return ae;
      })) : ll != null && (Yl(ll) && (ll = tt(
        ll,
        U + (ll.key == null || o && o.key === ll.key ? "" : ("" + ll.key).replace(
          Lt,
          "$&/"
        ) + "/") + al
      )), z.push(ll)), 1;
    al = 0;
    var R = H === "" ? "." : H + ":";
    if (xl(o))
      for (var V = 0; V < o.length; V++)
        H = o[V], W = R + Cl(H, V), al += B(
          H,
          z,
          U,
          W,
          ll
        );
    else if (V = lt(o), typeof V == "function")
      for (o = V.call(o), V = 0; !(H = o.next()).done; )
        H = H.value, W = R + Cl(H, V++), al += B(
          H,
          z,
          U,
          W,
          ll
        );
    else if (W === "object") {
      if (typeof o.then == "function")
        return B(
          A(o),
          z,
          U,
          H,
          ll
        );
      throw z = String(o), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return al;
  }
  function x(o, z, U) {
    if (o == null) return o;
    var H = [], ll = 0;
    return B(o, H, "", "", function(W) {
      return z.call(U, W, ll++);
    }), H;
  }
  function ol(o) {
    if (o._status === -1) {
      var z = o._result, U = z();
      U.then(
        function(H) {
          (o._status === 0 || o._status === -1) && (o._status = 1, o._result = H, U.status === void 0 && (U.status = "fulfilled", U.value = H));
        },
        function(H) {
          (o._status === 0 || o._status === -1) && (o._status = 2, o._result = H, U.status === void 0 && (U.status = "rejected", U.reason = H));
        }
      ), o._status === -1 && (o._status = 0, o._result = U);
    }
    if (o._status === 1) return o._result.default;
    throw o._result;
  }
  var tl = typeof reportError == "function" ? reportError : function(o) {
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
  function pl(o) {
    var z = $.T, U = {};
    U.types = z !== null ? z.types : null, $.T = U;
    try {
      var H = o(), ll = $.S;
      ll !== null && ll(U, H), typeof H == "object" && H !== null && typeof H.then == "function" && H.then(L, tl);
    } catch (W) {
      tl(W);
    } finally {
      z !== null && U.types !== null && (z.types = U.types), $.T = z;
    }
  }
  function X(o) {
    var z = $.T;
    if (z !== null) {
      var U = z.types;
      U === null ? z.types = [o] : U.indexOf(o) === -1 && U.push(o);
    } else pl(X.bind(null, o));
  }
  var El = {
    map: x,
    forEach: function(o, z, U) {
      x(
        o,
        function() {
          z.apply(this, arguments);
        },
        U
      );
    },
    count: function(o) {
      var z = 0;
      return x(o, function() {
        z++;
      }), z;
    },
    toArray: function(o) {
      return x(o, function(z) {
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
  return Z.Activity = _, Z.Children = El, Z.Component = Tl, Z.Fragment = N, Z.Profiler = p, Z.PureComponent = ft, Z.StrictMode = r, Z.Suspense = hl, Z.ViewTransition = j, Z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = $, Z.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(o) {
      return $.H.useMemoCache(o);
    }
  }, Z.addTransitionType = X, Z.cache = function(o) {
    return function() {
      return o.apply(null, arguments);
    };
  }, Z.cacheSignal = function() {
    return null;
  }, Z.cloneElement = function(o, z, U) {
    if (o == null)
      throw Error(
        "The argument must be a React element, but you passed " + o + "."
      );
    var H = sl({}, o.props), ll = o.key;
    if (z != null)
      for (W in z.key !== void 0 && (ll = "" + z.key), z)
        !vt.call(z, W) || W === "key" || W === "__self" || W === "__source" || W === "ref" && z.ref === void 0 || (H[W] = z[W]);
    var W = arguments.length - 2;
    if (W === 1) H.children = U;
    else if (1 < W) {
      for (var al = Array(W), R = 0; R < W; R++)
        al[R] = arguments[R + 2];
      H.children = al;
    }
    return Ql(o.type, ll, H);
  }, Z.createContext = function(o) {
    return o = {
      $$typeof: ul,
      _currentValue: o,
      _currentValue2: o,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, o.Provider = o, o.Consumer = {
      $$typeof: Q,
      _context: o
    }, o;
  }, Z.createElement = function(o, z, U) {
    var H, ll = {}, W = null;
    if (z != null)
      for (H in z.key !== void 0 && (W = "" + z.key), z)
        vt.call(z, H) && H !== "key" && H !== "__self" && H !== "__source" && (ll[H] = z[H]);
    var al = arguments.length - 2;
    if (al === 1) ll.children = U;
    else if (1 < al) {
      for (var R = Array(al), V = 0; V < al; V++)
        R[V] = arguments[V + 2];
      ll.children = R;
    }
    if (o && o.defaultProps)
      for (H in al = o.defaultProps, al)
        ll[H] === void 0 && (ll[H] = al[H]);
    return Ql(o, W, ll);
  }, Z.createRef = function() {
    return { current: null };
  }, Z.forwardRef = function(o) {
    return { $$typeof: Nl, render: o };
  }, Z.isValidElement = Yl, Z.lazy = function(o) {
    return {
      $$typeof: Y,
      _payload: { _status: -1, _result: o },
      _init: ol
    };
  }, Z.memo = function(o, z) {
    return {
      $$typeof: fl,
      type: o,
      compare: z === void 0 ? null : z
    };
  }, Z.startTransition = pl, Z.unstable_useCacheRefresh = function() {
    return $.H.useCacheRefresh();
  }, Z.use = function(o) {
    return $.H.use(o);
  }, Z.useActionState = function(o, z, U) {
    return $.H.useActionState(o, z, U);
  }, Z.useCallback = function(o, z) {
    return $.H.useCallback(o, z);
  }, Z.useContext = function(o) {
    return $.H.useContext(o);
  }, Z.useDebugValue = function() {
  }, Z.useDeferredValue = function(o, z) {
    return $.H.useDeferredValue(o, z);
  }, Z.useEffect = function(o, z) {
    return $.H.useEffect(o, z);
  }, Z.useEffectEvent = function(o) {
    return $.H.useEffectEvent(o);
  }, Z.useId = function() {
    return $.H.useId();
  }, Z.useImperativeHandle = function(o, z, U) {
    return $.H.useImperativeHandle(o, z, U);
  }, Z.useInsertionEffect = function(o, z) {
    return $.H.useInsertionEffect(o, z);
  }, Z.useLayoutEffect = function(o, z) {
    return $.H.useLayoutEffect(o, z);
  }, Z.useMemo = function(o, z) {
    return $.H.useMemo(o, z);
  }, Z.useOptimistic = function(o, z) {
    return $.H.useOptimistic(o, z);
  }, Z.useReducer = function(o, z, U) {
    return $.H.useReducer(o, z, U);
  }, Z.useRef = function(o) {
    return $.H.useRef(o);
  }, Z.useState = function(o) {
    return $.H.useState(o);
  }, Z.useSyncExternalStore = function(o, z, U) {
    return $.H.useSyncExternalStore(
      o,
      z,
      U
    );
  }, Z.useTransition = function() {
    return $.H.useTransition();
  }, Z.version = "19.3.1", Z;
}
var s0;
function Us() {
  return s0 || (s0 = 1, Ds.exports = jh()), Ds.exports;
}
var ps = { exports: {} }, Pl = {};
var o0;
function Bh() {
  if (o0) return Pl;
  o0 = 1;
  var d = Us();
  function b(Y) {
    var _ = "https://react.dev/errors/" + Y;
    if (1 < arguments.length) {
      _ += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        _ += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + Y + "; visit " + _ + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function N() {
  }
  var r = {
    d: {
      f: N,
      r: function() {
        throw Error(b(522));
      },
      D: N,
      C: N,
      L: N,
      m: N,
      X: N,
      S: N,
      M: N
    },
    p: 0,
    findDOMNode: null
  }, p = /* @__PURE__ */ Symbol.for("react.portal"), Q = /* @__PURE__ */ Symbol.for("react.recoverable"), ul = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function Nl(Y, _, j) {
    var vl = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: p,
      key: vl == null ? null : vl === ul ? ul : "" + vl,
      children: Y,
      containerInfo: _,
      implementation: j
    };
  }
  var hl = d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function fl(Y, _) {
    if (Y === "font") return "";
    if (typeof _ == "string")
      return _ === "use-credentials" ? _ : "";
  }
  return Pl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Pl.browser = function(Y) {
    return { $$typeof: Q, _reason: Y };
  }, Pl.createPortal = function(Y, _) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!_ || _.nodeType !== 1 && _.nodeType !== 9 && _.nodeType !== 11)
      throw Error(b(299));
    return Nl(Y, _, null, j);
  }, Pl.flushSync = function(Y) {
    var _ = hl.T, j = r.p;
    try {
      if (hl.T = null, r.p = 2, Y) return Y();
    } finally {
      hl.T = _, r.p = j, r.d.f();
    }
  }, Pl.preconnect = function(Y, _) {
    typeof Y == "string" && (_ ? (_ = _.crossOrigin, _ = typeof _ == "string" ? _ === "use-credentials" ? _ : "" : void 0) : _ = null, r.d.C(Y, _));
  }, Pl.prefetchDNS = function(Y) {
    typeof Y == "string" && r.d.D(Y);
  }, Pl.preinit = function(Y, _) {
    if (typeof Y == "string" && _ && typeof _.as == "string") {
      var j = _.as, vl = fl(j, _.crossOrigin), lt = typeof _.integrity == "string" ? _.integrity : void 0, Ul = typeof _.fetchPriority == "string" ? _.fetchPriority : void 0;
      j === "style" ? r.d.S(
        Y,
        typeof _.precedence == "string" ? _.precedence : void 0,
        {
          crossOrigin: vl,
          integrity: lt,
          fetchPriority: Ul
        }
      ) : j === "script" && r.d.X(Y, {
        crossOrigin: vl,
        integrity: lt,
        fetchPriority: Ul,
        nonce: typeof _.nonce == "string" ? _.nonce : void 0
      });
    }
  }, Pl.preinitModule = function(Y, _) {
    if (typeof Y == "string")
      if (typeof _ == "object" && _ !== null) {
        if (_.as == null || _.as === "script") {
          var j = fl(
            _.as,
            _.crossOrigin
          );
          r.d.M(Y, {
            crossOrigin: j,
            integrity: typeof _.integrity == "string" ? _.integrity : void 0,
            nonce: typeof _.nonce == "string" ? _.nonce : void 0,
            fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0
          });
        }
      } else _ == null && r.d.M(Y);
  }, Pl.preload = function(Y, _) {
    if (typeof Y == "string" && typeof _ == "object" && _ !== null && typeof _.as == "string") {
      var j = _.as, vl = fl(j, _.crossOrigin);
      r.d.L(Y, j, {
        crossOrigin: vl,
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
  }, Pl.preloadModule = function(Y, _) {
    if (typeof Y == "string")
      if (_) {
        var j = fl(_.as, _.crossOrigin);
        r.d.m(Y, {
          as: typeof _.as == "string" && _.as !== "script" ? _.as : void 0,
          crossOrigin: j,
          integrity: typeof _.integrity == "string" ? _.integrity : void 0,
          nonce: typeof _.nonce == "string" ? _.nonce : void 0,
          fetchPriority: typeof _.fetchPriority == "string" ? _.fetchPriority : void 0
        });
      } else r.d.m(Y);
  }, Pl.requestFormReset = function(Y) {
    r.d.r(Y);
  }, Pl.unstable_batchedUpdates = function(Y, _) {
    return Y(_);
  }, Pl.useFormState = function(Y, _, j) {
    return hl.H.useFormState(Y, _, j);
  }, Pl.useFormStatus = function() {
    return hl.H.useHostTransitionStatus();
  }, Pl.version = "19.3.1", Pl;
}
var r0;
function xh() {
  if (r0) return ps.exports;
  r0 = 1;
  function d() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(d);
      } catch (b) {
        console.error(b);
      }
  }
  return d(), ps.exports = Bh(), ps.exports;
}
var d0;
function Yh() {
  if (d0) return nn;
  d0 = 1;
  var d = qh(), b = Us(), N = xh();
  function r(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function p(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function Q(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function ul(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Nl(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function hl(l) {
    if (Q(l) !== l)
      throw Error(r(188));
  }
  function fl(l) {
    var t = l.alternate;
    if (!t) {
      if (t = Q(l), t === null) throw Error(r(188));
      return t !== l ? null : l;
    }
    for (var e = l, u = t; ; ) {
      var a = e.return;
      if (a === null) break;
      var n = a.alternate;
      if (n === null) {
        if (u = a.return, u !== null) {
          e = u;
          continue;
        }
        break;
      }
      if (a.child === n.child) {
        for (n = a.child; n; ) {
          if (n === e) return hl(a), l;
          if (n === u) return hl(a), t;
          n = n.sibling;
        }
        throw Error(r(188));
      }
      if (e.return !== u.return) e = a, u = n;
      else {
        for (var i = !1, f = a.child; f; ) {
          if (f === e) {
            i = !0, e = a, u = n;
            break;
          }
          if (f === u) {
            i = !0, u = a, e = n;
            break;
          }
          f = f.sibling;
        }
        if (!i) {
          for (f = n.child; f; ) {
            if (f === e) {
              i = !0, e = n, u = a;
              break;
            }
            if (f === u) {
              i = !0, u = n, e = a;
              break;
            }
            f = f.sibling;
          }
          if (!i) throw Error(r(189));
        }
      }
      if (e.alternate !== u) throw Error(r(190));
    }
    if (e.tag !== 3) throw Error(r(188));
    return e.stateNode.current === e ? l : t;
  }
  function Y(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = Y(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function _(l, t, e, u, a, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, u, a, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && _(
        l.child,
        t,
        e,
        u,
        a,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function j(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function vl(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function lt(l) {
    var t = [null, null], e = j(l);
    return e === null || Ul(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function Ul(l, t, e, u) {
    for (; e !== null; ) {
      if (e === t) u.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (u.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && Ul(
        l,
        t,
        e.child,
        u
      ))
        return !0;
      e = e.sibling;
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
  var Kl = null, Tl = null;
  function Zt(l, t, e) {
    return l === e ? !0 : l === t ? (Kl = l, !0) : !1;
  }
  function ft(l, t, e) {
    return l === e ? (Tl = l, !1) : l === t ? (Tl !== null && (Kl = l), !0) : !1;
  }
  function At(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function xl(l, t, e) {
    for (var u = 0, a = l; a; a = e(a)) u++;
    a = 0;
    for (var n = t; n; n = e(n)) a++;
    for (; 0 < u - a; ) l = e(l), u--;
    for (; 0 < a - u; ) t = e(t), a--;
    for (; u--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = e(l), t = e(t);
    }
    return null;
  }
  var L = Object.assign, $ = /* @__PURE__ */ Symbol.for("react.element"), vt = /* @__PURE__ */ Symbol.for("react.transitional.element"), Ql = /* @__PURE__ */ Symbol.for("react.portal"), tt = /* @__PURE__ */ Symbol.for("react.fragment"), Yl = /* @__PURE__ */ Symbol.for("react.strict_mode"), Dt = /* @__PURE__ */ Symbol.for("react.profiler"), Lt = /* @__PURE__ */ Symbol.for("react.consumer"), Cl = /* @__PURE__ */ Symbol.for("react.context"), A = /* @__PURE__ */ Symbol.for("react.forward_ref"), B = /* @__PURE__ */ Symbol.for("react.suspense"), x = /* @__PURE__ */ Symbol.for("react.suspense_list"), ol = /* @__PURE__ */ Symbol.for("react.memo"), tl = /* @__PURE__ */ Symbol.for("react.lazy"), pl = /* @__PURE__ */ Symbol.for("react.activity"), X = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), El = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), o = /* @__PURE__ */ Symbol.for("react.view_transition"), z = /* @__PURE__ */ Symbol.for("react.recoverable"), U = Symbol.iterator;
  function H(l) {
    return l === null || typeof l != "object" ? null : (l = U && l[U] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var ll = /* @__PURE__ */ Symbol.for("react.client.reference");
  function W(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === ll ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case tt:
        return "Fragment";
      case Dt:
        return "Profiler";
      case Yl:
        return "StrictMode";
      case B:
        return "Suspense";
      case x:
        return "SuspenseList";
      case pl:
        return "Activity";
      case o:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Ql:
          return "Portal";
        case Cl:
          return l.displayName || "Context";
        case Lt:
          return (l._context.displayName || "Context") + ".Consumer";
        case A:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case ol:
          return t = l.displayName || null, t !== null ? t : W(l.type) || "Memo";
        case tl:
          t = l._payload, l = l._init;
          try {
            return W(l(t));
          } catch {
          }
      }
    return null;
  }
  var al = Array.isArray, R = b.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, V = N.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Xi = [], Su = -1;
  function Kt(l) {
    return { current: l };
  }
  function wl(l) {
    0 > Su || (l.current = Xi[Su], Xi[Su] = null, Su--);
  }
  function Sl(l, t) {
    Su++, Xi[Su] = l.current, l.current = t;
  }
  var wt = Kt(null), oa = Kt(null), be = Kt(null), sn = Kt(null);
  function on(l, t) {
    switch (Sl(be, t), Sl(oa, l), Sl(wt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? mm(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = mm(t), l = vm(t, l);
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
    wl(wt), Sl(wt, l);
  }
  function _u() {
    wl(wt), wl(oa), wl(be);
  }
  function Vi(l) {
    var t = l.memoizedState;
    t !== null && (ia._currentValue = t.memoizedState, Sl(sn, l)), t = wt.current;
    var e = vm(t, l.type);
    t !== e && (Sl(oa, l), Sl(wt, e));
  }
  function rn(l) {
    oa.current === l && (wl(wt), wl(oa)), sn.current === l && (wl(sn), ia._currentValue = ae);
  }
  var Zi, Hs;
  function Te(l) {
    if (Zi === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Zi = t && t[1] || "", Hs = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zi + l + Hs;
  }
  var Li = !1;
  function Ki(l, t) {
    if (!l || Li) return "";
    Li = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var u = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var E = function() {
                throw Error();
              };
              if (Object.defineProperty(E.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(E, []);
                } catch (O) {
                  var m = O;
                }
                Reflect.construct(l, [], E);
              } else {
                try {
                  E.call();
                } catch (O) {
                  m = O;
                }
                E = !1;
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
                  }), E = !0, new l();
                } finally {
                  E && (g !== void 0 ? Object.defineProperty(l.prototype, "props", g) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                m = O;
              }
              (E = l()) && typeof E.catch == "function" && E.catch(function() {
              });
            }
          } catch (O) {
            if (O && m && typeof O.stack == "string")
              return [O.stack, m.stack];
          }
          return [null, null];
        }
      };
      u.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        u.DetermineComponentFrameRoot,
        "name"
      );
      a && a.configurable && Object.defineProperty(
        u.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = u.DetermineComponentFrameRoot(), i = n[0], f = n[1];
      if (i && f) {
        var c = i.split(`
`), y = f.split(`
`);
        for (a = u = 0; u < c.length && !c[u].includes("DetermineComponentFrameRoot"); )
          u++;
        for (; a < y.length && !y[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (u === c.length || a === y.length)
          for (u = c.length - 1, a = y.length - 1; 1 <= u && 0 <= a && c[u] !== y[a]; )
            a--;
        for (; 1 <= u && 0 <= a; u--, a--)
          if (c[u] !== y[a]) {
            if (u !== 1 || a !== 1)
              do
                if (u--, a--, 0 > a || c[u] !== y[a]) {
                  var S = `
` + c[u].replace(" at new ", " at ");
                  return l.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", l.displayName)), S;
                }
              while (1 <= u && 0 <= a);
            break;
          }
      }
    } finally {
      Li = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? Te(e) : "";
  }
  function j0(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Te(l.type);
      case 16:
        return Te("Lazy");
      case 13:
        return l.child !== t && t !== null ? Te("Suspense Fallback") : Te("Suspense");
      case 19:
        return Te("SuspenseList");
      case 0:
      case 15:
        return Ki(l.type, !1);
      case 11:
        return Ki(l.type.render, !1);
      case 1:
        return Ki(l.type, !0);
      case 31:
        return Te("Activity");
      case 30:
        return Te("ViewTransition");
      default:
        return "";
    }
  }
  function qs(l) {
    try {
      var t = "", e = null;
      do
        t += j0(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (u) {
      return `
Error generating stack: ` + u.message + `
` + u.stack;
    }
  }
  var wi = Object.prototype.hasOwnProperty, Ji = d.unstable_scheduleCallback, $i = d.unstable_cancelCallback, B0 = d.unstable_shouldYield, x0 = d.unstable_requestPaint, yt = d.unstable_now, Y0 = d.unstable_getCurrentPriorityLevel, js = d.unstable_ImmediatePriority, Bs = d.unstable_UserBlockingPriority, dn = d.unstable_NormalPriority, G0 = d.unstable_LowPriority, xs = d.unstable_IdlePriority, Q0 = d.log, X0 = d.unstable_setDisableYieldValue, ra = null, ht = null;
  function Ee(l) {
    if (typeof Q0 == "function" && X0(l), ht && typeof ht.setStrictMode == "function")
      try {
        ht.setStrictMode(ra, l);
      } catch {
      }
  }
  var gt = Math.clz32 ? Math.clz32 : L0, V0 = Math.log, Z0 = Math.LN2;
  function L0(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (V0(l) / Z0 | 0) | 0;
  }
  var mn = 256, vn = 262144, yn = 4194304;
  function We(l) {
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
  function hn(l, t, e) {
    var u = l.pendingLanes;
    if (u === 0) return 0;
    var a = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var f = u & 134217727;
    return f !== 0 ? (u = f & ~n, u !== 0 ? a = We(u) : (i &= f, i !== 0 ? a = We(i) : e || (e = f & ~l, e !== 0 && (a = We(e))))) : (f = u & ~n, f !== 0 ? a = We(f) : i !== 0 ? a = We(i) : e || (e = u & ~l, e !== 0 && (a = We(e)))), a === 0 ? 0 : t !== 0 && t !== a && (t & n) === 0 && (n = a & -a, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : a;
  }
  function da(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Ys(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var u = 31 - gt(e), a = 1 << u;
        t |= l[u], e &= ~a;
      }
    return t;
  }
  function K0(l, t) {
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
  function Gs() {
    var l = yn;
    return yn <<= 1, (yn & 62914560) === 0 && (yn = 4194304), l;
  }
  function Wi(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function ma(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function w0(l, t, e, u, a, n) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var f = l.entanglements, c = l.expirationTimes, y = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var S = 31 - gt(e), E = 1 << S;
      f[S] = 0, c[S] = -1;
      var m = y[S];
      if (m !== null)
        for (y[S] = null, S = 0; S < m.length; S++) {
          var g = m[S];
          g !== null && (g.lane &= -536870913);
        }
      e &= ~E;
    }
    u !== 0 && Qs(l, u, 0), n !== 0 && a === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Qs(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var u = 31 - gt(t);
    l.entangledLanes |= t, l.entanglements[u] = l.entanglements[u] | 1073741824 | e & 261930;
  }
  function Xs(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var u = 31 - gt(e), a = 1 << u;
      a & t | l[u] & t && (l[u] |= t), e &= ~a;
    }
  }
  function Vs(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : Fi(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function Fi(l) {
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
  function Ii(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Zs() {
    var l = V.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Im(l.type));
  }
  function Ls(l, t) {
    var e = V.p;
    try {
      return V.p = l, t();
    } finally {
      V.p = e;
    }
  }
  var ne = Math.random().toString(36).slice(2), Jl = "__reactFiber$" + ne, ct = "__reactProps$" + ne, bu = "__reactContainer$" + ne, Ks = "__reactEvents$" + ne, J0 = "__reactListeners$" + ne, $0 = "__reactHandles$" + ne, ws = "__reactResources$" + ne, va = "__reactMarker$" + ne, gn = "__reactLoad$" + ne;
  function Sn(l) {
    delete l[Jl], delete l[ct], delete l[J0], delete l[$0];
  }
  function Fe(l) {
    var t;
    if (t = l[Jl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[bu] || e[Jl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = Cm(l); l !== null; ) {
            if (e = l[Jl]) return e;
            l = Cm(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function Tu(l) {
    if (l = l[Jl] || l[bu]) {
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
  function Eu(l) {
    var t = l[ws];
    return t || (t = l[ws] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Xl(l) {
    l[va] = !0;
  }
  function Js(l) {
    l[gn] = void 0;
  }
  var $s = /* @__PURE__ */ new Set(), Ws = {};
  function Ie(l, t) {
    zu(l, t), zu(l + "Capture", t);
  }
  function zu(l, t) {
    for (Ws[l] = t, l = 0; l < t.length; l++)
      $s.add(t[l]);
  }
  var W0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Fs = {}, Is = {};
  function F0(l) {
    return wi.call(Is, l) ? !0 : wi.call(Fs, l) ? !1 : W0.test(l) ? Is[l] = !0 : (Fs[l] = !0, !1);
  }
  var nl = !1;
  function ks() {
    var l = nl;
    return nl = !1, l;
  }
  function _n(l, t, e) {
    if (F0(t))
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var u = t.toLowerCase().slice(0, 5);
            if (u !== "data-" && u !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, e);
      }
  }
  function bn(l, t, e) {
    if (e === null) l.removeAttribute(t);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, e);
    }
  }
  function ie(l, t, e, u) {
    if (u === null) l.removeAttribute(e);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(e);
          return;
      }
      l.setAttributeNS(t, e, u);
    }
  }
  function St(l) {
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
  function Ps(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function I0(l, t, e) {
    var u = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof u < "u" && typeof u.get == "function" && typeof u.set == "function") {
      var a = u.get, n = u.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return a.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: u.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function ki(l) {
    if (!l._valueTracker) {
      var t = Ps(l) ? "checked" : "value";
      l._valueTracker = I0(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function lo(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), u = "";
    return l && (u = Ps(l) ? l.checked ? "true" : "false" : l.value), l = u, l !== e ? (t.setValue(l), !0) : !1;
  }
  var k0 = /[\n"\\]/g;
  function pt(l) {
    return l.replace(
      k0,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Pi(l, t, e, u, a, n, i, f) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + St(t)) : l.value !== "" + St(t) && (l.value = "" + St(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? lf(l, St(l.value)) : lf(l, St(t)) : e != null ? lf(l, St(e)) : u != null && l.removeAttribute("value"), a == null && n != null && (l.defaultChecked = !!n), a != null && (l.checked = a && typeof a != "function" && typeof a != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.name = "" + St(f) : l.removeAttribute("name");
  }
  function to(l, t, e, u, a, n, i, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        ki(l);
        return;
      }
      e = e != null ? "" + St(e) : "", t = t != null ? "" + St(t) : e, f || t === l.value || (l.value = t), l.defaultValue = t;
    }
    u = u ?? a, u = typeof u != "function" && typeof u != "symbol" && !!u, l.checked = f ? l.checked : !!u, l.defaultChecked = !!u, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), ki(l);
  }
  function lf(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Nu(l, t, e, u) {
    if (l = l.options, t) {
      t = {};
      for (var a = 0; a < e.length; a++)
        t["$" + e[a]] = !0;
      for (e = 0; e < l.length; e++)
        a = t.hasOwnProperty("$" + l[e].value), l[e].selected !== a && (l[e].selected = a), a && u && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + St(e), t = null, a = 0; a < l.length; a++) {
        if (l[a].value === e) {
          l[a].selected = !0, u && (l[a].defaultSelected = !0);
          return;
        }
        t !== null || l[a].disabled || (t = l[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function eo(l, t, e) {
    if (t != null && (t = "" + St(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + St(e) : "";
  }
  function uo(l, t, e, u) {
    if (t == null) {
      if (u != null) {
        if (e != null) throw Error(r(92));
        if (al(u)) {
          if (1 < u.length) throw Error(r(93));
          u = u[0];
        }
        e = u;
      }
      e == null && (e = ""), t = e;
    }
    e = St(t), l.defaultValue = e, u = l.textContent, u === e && u !== "" && u !== null && (l.value = u), ki(l);
  }
  function Ou(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var P0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ao(l, t, e) {
    var u = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? u ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : u ? l.setProperty(t, e) : typeof e != "number" || e === 0 || P0.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function no(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (l = l.style, e != null) {
      for (var u in e)
        !e.hasOwnProperty(u) || t != null && t.hasOwnProperty(u) || (u.indexOf("--") === 0 ? l.setProperty(u, "") : u === "float" ? l.cssFloat = "" : l[u] = "", nl = !0);
      for (var a in t)
        u = t[a], t.hasOwnProperty(a) && e[a] !== u && (ao(l, a, u), nl = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && ao(l, n, t[n]);
  }
  function tf(l) {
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
  var lv = /* @__PURE__ */ new Map([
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
  ]), tv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Tn(l) {
    return tv.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Jt() {
  }
  var ef = null;
  function uf(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Au = null, Du = null;
  function io(l) {
    var t = Tu(l);
    if (t && (l = t.stateNode)) {
      var e = l[ct] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (Pi(
            l,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), t = e.name, e.type === "radio" && t != null) {
            for (e = l; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + pt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var u = e[t];
              if (u !== l && u.form === l.form) {
                var a = u[ct] || null;
                if (!a) throw Error(r(90));
                Pi(
                  u,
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
            for (t = 0; t < e.length; t++)
              u = e[t], u.form === l.form && lo(u);
          }
          break l;
        case "textarea":
          eo(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && Nu(l, !!e.multiple, t, !1);
      }
    }
  }
  var af = !1;
  function fo(l, t, e) {
    if (af) return l(t, e);
    af = !0;
    try {
      var u = l(t);
      return u;
    } finally {
      if (af = !1, (Au !== null || Du !== null) && (Ti(), Au && (t = Au, l = Du, Du = Au = null, io(t), l)))
        for (t = 0; t < l.length; t++) io(l[t]);
    }
  }
  function ha(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var u = e[ct] || null;
    if (u === null) return null;
    e = u[t];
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
        (u = !u.disabled) || (l = l.type, u = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !u;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (e && typeof e != "function")
      throw Error(
        r(231, t, typeof e)
      );
    return e;
  }
  var fe = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), nf = !1;
  if (fe)
    try {
      var ga = {};
      Object.defineProperty(ga, "passive", {
        get: function() {
          nf = !0;
        }
      }), window.addEventListener("test", ga, ga), window.removeEventListener("test", ga, ga);
    } catch {
      nf = !1;
    }
  var ze = null, ff = null, En = null;
  function co() {
    if (En) return En;
    var l, t = ff, e = t.length, u, a = "value" in ze ? ze.value : ze.textContent, n = a.length;
    for (l = 0; l < e && t[l] === a[l]; l++) ;
    var i = e - l;
    for (u = 1; u <= i && t[e - u] === a[n - u]; u++) ;
    return En = a.slice(l, 1 < u ? 1 - u : void 0);
  }
  function zn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function Nn() {
    return !0;
  }
  function so() {
    return !1;
  }
  function ut(l) {
    function t(e, u, a, n, i) {
      this._reactName = e, this._targetInst = a, this.type = u, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var f in l)
        l.hasOwnProperty(f) && (e = l[f], this[f] = e ? e(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Nn : so, this.isPropagationStopped = so, this;
    }
    return L(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Nn);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Nn);
      },
      persist: function() {
      },
      isPersistent: Nn
    }), t;
  }
  var Ne = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, On = ut(Ne), Sa = L({}, Ne, { view: 0, detail: 0 }), ev = ut(Sa), cf, sf, _a, An = L({}, Sa, {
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
    getModifierState: rf,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== _a && (_a && l.type === "mousemove" ? (cf = l.screenX - _a.screenX, sf = l.screenY - _a.screenY) : sf = cf = 0, _a = l), cf);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : sf;
    }
  }), oo = ut(An), uv = L({}, An, { dataTransfer: 0 }), av = ut(uv), nv = L({}, Sa, { relatedTarget: 0 }), of = ut(nv), iv = L({}, Ne, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), fv = ut(iv), cv = L({}, Ne, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), sv = ut(cv), ov = L({}, Ne, { data: 0 }), ro = ut(ov), rv = {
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
  }, dv = {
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
  }, mv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function vv(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = mv[l]) ? !!t[l] : !1;
  }
  function rf() {
    return vv;
  }
  var yv = L({}, Sa, {
    key: function(l) {
      if (l.key) {
        var t = rv[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = zn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? dv[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: rf,
    charCode: function(l) {
      return l.type === "keypress" ? zn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? zn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), hv = ut(yv), gv = L({}, An, {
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
  }), mo = ut(gv), Sv = L({}, Ne, { submitter: 0 }), _v = ut(Sv), bv = L({}, Sa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: rf
  }), Tv = ut(bv), Ev = L({}, Ne, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), zv = ut(Ev), Nv = L({}, An, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Ov = ut(Nv), Av = L({}, Ne, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Dv = ut(Av), pv = [9, 13, 27, 32], df = fe && "CompositionEvent" in window, ba = null;
  fe && "documentMode" in document && (ba = document.documentMode);
  var Mv = fe && "TextEvent" in window && !ba, vo = fe && (!df || ba && 8 < ba && 11 >= ba), yo = " ", ho = !1;
  function go(l, t) {
    switch (l) {
      case "keyup":
        return pv.indexOf(t.keyCode) !== -1;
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
  function So(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var pu = !1;
  function Uv(l, t) {
    switch (l) {
      case "compositionend":
        return So(t);
      case "keypress":
        return t.which !== 32 ? null : (ho = !0, yo);
      case "textInput":
        return l = t.data, l === yo && ho ? null : l;
      default:
        return null;
    }
  }
  function Cv(l, t) {
    if (pu)
      return l === "compositionend" || !df && go(l, t) ? (l = co(), En = ff = ze = null, pu = !1, l) : null;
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
        return vo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Rv = {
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
  function _o(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!Rv[l.type] : t === "textarea";
  }
  function bo(l, t, e, u) {
    Au ? Du ? Du.push(u) : Du = [u] : Au = u, t = Di(t, "onChange"), 0 < t.length && (e = new On(
      "onChange",
      "change",
      null,
      e,
      u
    ), l.push({ event: e, listeners: t }));
  }
  var Ta = null, Ea = null;
  function Hv(l) {
    fm(l, 0);
  }
  function Dn(l) {
    var t = ya(l);
    if (lo(t)) return l;
  }
  function To(l, t) {
    if (l === "change") return t;
  }
  var Eo = !1;
  if (fe) {
    var mf;
    if (fe) {
      var vf = "oninput" in document;
      if (!vf) {
        var zo = document.createElement("div");
        zo.setAttribute("oninput", "return;"), vf = typeof zo.oninput == "function";
      }
      mf = vf;
    } else mf = !1;
    Eo = mf && (!document.documentMode || 9 < document.documentMode);
  }
  function No() {
    Ta && (Ta.detachEvent("onpropertychange", Oo), Ea = Ta = null);
  }
  function Oo(l) {
    if (l.propertyName === "value" && Dn(Ea)) {
      var t = [];
      bo(
        t,
        Ea,
        l,
        uf(l)
      ), fo(Hv, t);
    }
  }
  function qv(l, t, e) {
    l === "focusin" ? (No(), Ta = t, Ea = e, Ta.attachEvent("onpropertychange", Oo)) : l === "focusout" && No();
  }
  function jv(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return Dn(Ea);
  }
  function Bv(l, t) {
    if (l === "click") return Dn(t);
  }
  function xv(l, t) {
    if (l === "input" || l === "change")
      return Dn(t);
  }
  function Yv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var _t = typeof Object.is == "function" ? Object.is : Yv;
  function za(l, t) {
    if (_t(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), u = Object.keys(t);
    if (e.length !== u.length) return !1;
    for (u = 0; u < e.length; u++) {
      var a = e[u];
      if (!wi.call(t, a) || !_t(l[a], t[a]))
        return !1;
    }
    return !0;
  }
  function yf(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function Ao(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Do(l, t) {
    var e = Ao(l);
    l = 0;
    for (var u; e; ) {
      if (e.nodeType === 3) {
        if (u = l + e.textContent.length, l <= t && u >= t)
          return { node: e, offset: t - l };
        l = u;
      }
      l: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break l;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = Ao(e);
    }
  }
  function po(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? po(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Mo(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = yf(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = yf(l.document);
    }
    return t;
  }
  function hf(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var Gv = fe && "documentMode" in document && 11 >= document.documentMode, Mu = null, gf = null, Na = null, Sf = !1;
  function Uo(l, t, e) {
    var u = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    Sf || Mu == null || Mu !== yf(u) || (u = Mu, "selectionStart" in u && hf(u) ? u = { start: u.selectionStart, end: u.selectionEnd } : (u = (u.ownerDocument && u.ownerDocument.defaultView || window).getSelection(), u = {
      anchorNode: u.anchorNode,
      anchorOffset: u.anchorOffset,
      focusNode: u.focusNode,
      focusOffset: u.focusOffset
    }), Na && za(Na, u) || (Na = u, u = Di(gf, "onSelect"), 0 < u.length && (t = new On(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: u }), t.target = Mu)));
  }
  function ke(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Uu = {
    animationend: ke("Animation", "AnimationEnd"),
    animationiteration: ke("Animation", "AnimationIteration"),
    animationstart: ke("Animation", "AnimationStart"),
    transitionrun: ke("Transition", "TransitionRun"),
    transitionstart: ke("Transition", "TransitionStart"),
    transitioncancel: ke("Transition", "TransitionCancel"),
    transitionend: ke("Transition", "TransitionEnd")
  }, _f = {}, Co = {};
  fe && (Co = document.createElement("div").style, "AnimationEvent" in window || (delete Uu.animationend.animation, delete Uu.animationiteration.animation, delete Uu.animationstart.animation), "TransitionEvent" in window || delete Uu.transitionend.transition);
  function Pe(l) {
    if (_f[l]) return _f[l];
    if (!Uu[l]) return l;
    var t = Uu[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in Co)
        return _f[l] = t[e];
    return l;
  }
  var Ro = Pe("animationend"), Ho = Pe("animationiteration"), qo = Pe("animationstart"), Qv = Pe("transitionrun"), Xv = Pe("transitionstart"), Vv = Pe("transitioncancel"), jo = Pe("transitionend"), Bo = /* @__PURE__ */ new Map(), bf = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  bf.push("scrollEnd");
  function xt(l, t) {
    Bo.set(l, t), Ie(t, [l]);
  }
  var Zv = 0;
  function ce(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Xt.identifierPrefix;
    var e = Zv++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function xo(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = Fu;
    if (e !== null)
      for (var u = 0; u < e.length; u++) {
        var a = l[e[u]];
        if (a != null) {
          if (a === "none") return "none";
          t = t == null ? a : t + (" " + a);
        }
      }
    return t ?? l.default;
  }
  function se(l, t) {
    return l = xo(l), t = xo(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var pn = typeof reportError == "function" ? reportError : function(l) {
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
  }, Mt = [], Cu = 0, Tf = 0;
  function Mn() {
    for (var l = Cu, t = Tf = Cu = 0; t < l; ) {
      var e = Mt[t];
      Mt[t++] = null;
      var u = Mt[t];
      Mt[t++] = null;
      var a = Mt[t];
      Mt[t++] = null;
      var n = Mt[t];
      if (Mt[t++] = null, u !== null && a !== null) {
        var i = u.pending;
        i === null ? a.next = a : (a.next = i.next, i.next = a), u.pending = a;
      }
      n !== 0 && Yo(e, a, n);
    }
  }
  function Un(l, t, e, u) {
    Mt[Cu++] = l, Mt[Cu++] = t, Mt[Cu++] = e, Mt[Cu++] = u, Tf |= u, l.lanes |= u, l = l.alternate, l !== null && (l.lanes |= u);
  }
  function Ef(l, t, e, u) {
    return Un(l, t, e, u), Cn(l);
  }
  function lu(l, t) {
    return Un(l, null, null, t), Cn(l);
  }
  function Yo(l, t, e) {
    l.lanes |= e;
    var u = l.alternate;
    u !== null && (u.lanes |= e);
    for (var a = !1, n = l.return; n !== null; )
      n.childLanes |= e, u = n.alternate, u !== null && (u.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (a = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, a && t !== null && (a = 31 - gt(e), l = n.hiddenUpdates, u = l[a], u === null ? l[a] = [t] : u.push(t), t.lane = e | 536870912), n) : null;
  }
  function Cn(l) {
    if (50 < wa)
      throw wa = 0, bi = null, Error(r(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ru = {};
  function Lv(l, t, e, u) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = u, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function st(l, t, e, u) {
    return new Lv(l, t, e, u);
  }
  function zf(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function oe(l, t) {
    var e = l.alternate;
    return e === null ? (e = st(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function Go(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Rn(l, t, e, u, a, n) {
    var i = 0;
    if (u = l, typeof u == "function") zf(u) && (i = 1);
    else if (typeof u == "string")
      i = Sh(
        l,
        e,
        wt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (u) {
        case pl:
          return l = st(31, e, t, a), l.elementType = pl, l.lanes = n, l;
        case tt:
          return tu(e.children, a, n, t);
        case Yl:
          i = 8, a |= 24;
          break;
        case Dt:
          return l = st(12, e, t, a | 2), l.elementType = Dt, l.lanes = n, l;
        case B:
          return l = st(13, e, t, a), l.elementType = B, l.lanes = n, l;
        case x:
          return l = st(19, e, t, a), l.elementType = x, l.lanes = n, l;
        case X:
        case o:
          return l = a | 32, l = st(30, e, t, l), l.elementType = o, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof u == "object" && u !== null)
            switch (u.$$typeof) {
              case Cl:
                i = 10;
                break l;
              case Lt:
                i = 9;
                break l;
              case A:
                i = 11;
                break l;
              case ol:
                i = 14;
                break l;
              case tl:
                i = 16, u = null;
                break l;
            }
          i = 29, e = Error(
            r(130, l === null ? "null" : typeof l, "")
          ), u = null;
      }
    return t = st(i, e, t, a), t.elementType = l, t.type = u, t.lanes = n, t;
  }
  function tu(l, t, e, u) {
    return l = st(7, l, u, t), l.lanes = e, l;
  }
  function Nf(l, t, e) {
    return l = st(6, l, null, t), l.lanes = e, l;
  }
  function Qo(l) {
    var t = st(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Of(l, t, e) {
    return t = st(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = e, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var Xo = /* @__PURE__ */ new WeakMap();
  function Ut(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = Xo.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: qs(t)
      }, Xo.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: qs(t)
    };
  }
  var Hu = [], qu = 0, Hn = null, Oa = 0, Ct = [], Rt = 0, Oe = null, $t = 1, Wt = "";
  function re(l, t) {
    Hu[qu++] = Oa, Hu[qu++] = Hn, Hn = l, Oa = t;
  }
  function Vo(l, t, e) {
    Ct[Rt++] = $t, Ct[Rt++] = Wt, Ct[Rt++] = Oe, Oe = l;
    var u = $t;
    l = Wt;
    var a = 32 - gt(u) - 1;
    u &= ~(1 << a), e += 1;
    var n = 32 - gt(t) + a;
    if (30 < n) {
      var i = a - a % 5;
      n = (u & (1 << i) - 1).toString(32), u >>= i, a -= i, $t = 1 << 32 - gt(t) + a | e << a | u, Wt = n + l;
    } else
      $t = 1 << n | e << a | u, Wt = l;
  }
  function qn(l) {
    l.return !== null && (re(l, 1), Vo(l, 1, 0));
  }
  function Af(l) {
    for (; l === Hn; )
      Hn = Hu[--qu], Hu[qu] = null, Oa = Hu[--qu], Hu[qu] = null;
    for (; l === Oe; )
      Oe = Ct[--Rt], Ct[Rt] = null, Wt = Ct[--Rt], Ct[Rt] = null, $t = Ct[--Rt], Ct[Rt] = null;
  }
  function Zo(l, t) {
    Ct[Rt++] = $t, Ct[Rt++] = Wt, Ct[Rt++] = Oe, $t = t.id, Wt = t.overflow, Oe = l;
  }
  var Vl = null, _l = null, J = !1, Ae = null, Ht = !1, Df = Error(r(519));
  function De(l) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Aa(Ut(t, l)), Df;
  }
  function Lo(l) {
    var t = l.stateNode, e = l.type, u = l.memoizedProps;
    switch (t[Jl] = l, t[ct] = u, e) {
      case "dialog":
        I("cancel", t), I("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        I("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < $a.length; e++)
          I($a[e], t);
        break;
      case "source":
        I("error", t);
        break;
      case "img":
      case "image":
      case "link":
        I("error", t), I("load", t);
        break;
      case "details":
        I("toggle", t);
        break;
      case "input":
        I("invalid", t), to(
          t,
          u.value,
          u.defaultValue,
          u.checked,
          u.defaultChecked,
          u.type,
          u.name,
          !0
        );
        break;
      case "select":
        I("invalid", t);
        break;
      case "textarea":
        I("invalid", t), uo(t, u.value, u.defaultValue, u.children);
    }
    e = u.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || u.suppressHydrationWarning === !0 || rm(t.textContent, e) ? (u.popover != null && (I("beforetoggle", t), I("toggle", t)), u.onScroll != null && I("scroll", t), u.onScrollEnd != null && I("scrollend", t), u.onClick != null && (t.onclick = Jt), t = !0) : t = !1, t || De(l, !0);
  }
  function jn(l) {
    for (Vl = l.return; Vl; )
      switch (Vl.tag) {
        case 5:
        case 31:
        case 13:
          Ht = !1;
          return;
        case 27:
        case 3:
          Ht = !0;
          return;
        default:
          Vl = Vl.return;
      }
  }
  function ju(l) {
    if (l !== Vl) return !1;
    if (!J) return jn(l), J = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || us(l.type, l.memoizedProps)), e = !e), e && _l && De(l), jn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      _l = Um(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      _l = Um(l);
    } else
      t === 27 ? (t = _l, Ze(l.type) ? (l = ds, ds = null, _l = l) : _l = t) : _l = Vl ? jt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function eu() {
    _l = Vl = null, J = !1;
  }
  function pf() {
    var l = Ae;
    return l !== null && (dt === null ? dt = l : dt.push.apply(
      dt,
      l
    ), Ae = null), l;
  }
  function Aa(l) {
    Ae === null ? Ae = [l] : Ae.push(l);
  }
  var Mf = Kt(null), uu = null, de = null;
  function pe(l, t, e) {
    Sl(Mf, t._currentValue), t._currentValue = e;
  }
  function me(l) {
    l._currentValue = Mf.current, wl(Mf);
  }
  function Bn(l, t, e) {
    for (; l !== null; ) {
      var u = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, u !== null && (u.childLanes |= t)) : u !== null && (u.childLanes & t) !== t && (u.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Uf(l, t, e, u) {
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
              n.lanes |= e, f = n.alternate, f !== null && (f.lanes |= e), Bn(
                n.return,
                e,
                l
              ), u || (i = null);
              break l;
            }
          n = f.next;
        }
      } else if (a.tag === 18) {
        if (i = a.return, i === null) throw Error(r(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Bn(i, e, l), i = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= e, i = a.alternate, i !== null && (i.lanes |= e), Bn(
          a.return,
          e,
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
  function au(l, t, e, u) {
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
          _t(a.pendingProps.value, i.value) || (l !== null ? l.push(f) : l = [f]);
        }
      } else if (a === sn.current) {
        if (i = a.alternate, i === null) throw Error(r(387));
        i.memoizedState.memoizedState !== a.memoizedState.memoizedState && (l !== null ? l.push(ia) : l = [ia]);
      }
      a = a.return;
    }
    return l !== null && Uf(
      t,
      l,
      e,
      u
    ), t.flags |= 262144, l !== null;
  }
  function xn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!_t(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function nu(l) {
    uu = l, de = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function $l(l) {
    return Ko(uu, l);
  }
  function Yn(l, t) {
    return uu === null && nu(l), Ko(l, t);
  }
  function Ko(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, de === null) {
      if (l === null) throw Error(r(308));
      de = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else de = de.next = t;
    return e;
  }
  var Kv = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(e, u) {
        l.push(u);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(e) {
        return e();
      });
    };
  }, wv = d.unstable_scheduleCallback, Jv = d.unstable_NormalPriority, Rl = {
    $$typeof: Cl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Cf() {
    return {
      controller: new Kv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Da(l) {
    l.refCount--, l.refCount === 0 && wv(Jv, function() {
      l.controller.abort();
    });
  }
  function wo(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var u = t[l];
        e.indexOf(u) === -1 && e.push(u);
      }
    }
  }
  var pa = null;
  function $v(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Ma = null, Rf = 0, iu = 0, Bu = null;
  function Wv(l, t) {
    if (Ma === null) {
      var e = Ma = [];
      Rf = 0, iu = $c(), Bu = {
        status: "pending",
        value: void 0,
        then: function(u) {
          e.push(u);
        }
      };
    }
    return Rf++, t.then(Jo, Jo), t;
  }
  function Jo() {
    if (--Rf === 0 && (pa = null, Ma !== null)) {
      Bu !== null && (Bu.status = "fulfilled");
      var l = Ma;
      Ma = null, iu = 0, Bu = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Fv(l, t) {
    var e = [], u = {
      status: "pending",
      value: null,
      reason: null,
      then: function(a) {
        e.push(a);
      }
    };
    return l.then(
      function() {
        u.status = "fulfilled", u.value = t;
        for (var a = 0; a < e.length; a++) (0, e[a])(t);
      },
      function(a) {
        for (u.status = "rejected", u.reason = a, a = 0; a < e.length; a++)
          (0, e[a])(void 0);
      }
    ), u;
  }
  var $o = R.S;
  R.S = function(l, t) {
    if (Qd = yt(), typeof t == "object" && t !== null && typeof t.then == "function" && Wv(l, t), pa !== null)
      for (var e = la; e !== null; )
        wo(e, pa), e = e.next;
    if (e = l.types, e !== null) {
      for (var u = la; u !== null; )
        wo(u, e), u = u.next;
      if (iu !== 0) {
        u = pa, u === null && (u = pa = []);
        for (var a = 0; a < e.length; a++) {
          var n = e[a];
          u.indexOf(n) === -1 && u.push(n);
        }
      }
    }
    $o !== null && $o(l, t);
  };
  var fu = Kt(null);
  function Hf() {
    var l = fu.current;
    return l !== null ? l : gl.pooledCache;
  }
  function Gn(l, t) {
    t === null ? Sl(fu, fu.current) : Sl(fu, t.pool);
  }
  function Wo() {
    var l = Hf();
    return l === null ? null : { parent: Rl._currentValue, pool: l };
  }
  var xu = Error(r(460)), qf = Error(r(474)), Qn = Error(r(542)), Xn = { then: function() {
  } };
  function Fo(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Io(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Jt, Jt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Po(l), l === void 0 && !("reason" in t) ? Error(r(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Jt, Jt);
        else {
          if (l = gl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(r(482));
          l = t, l.status = "pending", l.then(
            function(u) {
              if (t.status === "pending") {
                var a = t;
                a.status = "fulfilled", a.value = u;
              }
            },
            function(u) {
              if (t.status === "pending") {
                var a = t;
                a.status = "rejected", a.reason = u;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, Po(l), l;
        }
        throw su = t, xu;
    }
  }
  function cu(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (su = e, xu) : e;
    }
  }
  var su = null;
  function ko() {
    if (su === null) throw Error(r(459));
    var l = su;
    return su = null, l;
  }
  function Po(l) {
    if (l === xu || l === Qn)
      throw Error(r(483));
  }
  var Yu = null, Ua = 0;
  function Vn(l) {
    var t = Ua;
    return Ua += 1, Yu === null && (Yu = []), Io(Yu, l, t);
  }
  function Me(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Zn(l, t) {
    throw t.$$typeof === $ ? Error(r(525)) : (l = Object.prototype.toString.call(t), Error(
      r(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function lr(l) {
    function t(v, s) {
      if (l) {
        var h = v.deletions;
        h === null ? (v.deletions = [s], v.flags |= 16) : h.push(s);
      }
    }
    function e(v, s) {
      if (!l) return null;
      for (; s !== null; )
        t(v, s), s = s.sibling;
      return null;
    }
    function u(v) {
      for (var s = /* @__PURE__ */ new Map(); v !== null; )
        v.key === null ? s.set(v.index, v) : s.set(v.key, v), v = v.sibling;
      return s;
    }
    function a(v, s) {
      return v = oe(v, s), v.index = 0, v.sibling = null, v;
    }
    function n(v, s, h) {
      return v.index = h, l ? (h = v.alternate, h !== null ? (h = h.index, h < s ? (v.flags |= 2, s) : h) : (v.flags |= 134217730, s)) : (v.flags |= 1048576, s);
    }
    function i(v) {
      return l && v.alternate === null && (v.flags |= 134217730), v;
    }
    function f(v, s, h, T) {
      return s === null || s.tag !== 6 ? (s = Nf(h, v.mode, T), s.return = v, s) : (s = a(s, h), s.return = v, s);
    }
    function c(v, s, h, T) {
      var M = h.type;
      return M === tt ? (v = S(
        v,
        s,
        h.props.children,
        T,
        h.key
      ), Me(v, h), v) : s !== null && (s.elementType === M || typeof M == "object" && M !== null && M.$$typeof === tl && cu(M) === s.type) ? (s = a(s, h.props), Me(s, h), s.return = v, s) : (s = Rn(
        h.type,
        h.key,
        h.props,
        null,
        v.mode,
        T
      ), Me(s, h), s.return = v, s);
    }
    function y(v, s, h, T) {
      return s === null || s.tag !== 4 || s.stateNode.containerInfo !== h.containerInfo || s.stateNode.implementation !== h.implementation ? (s = Of(h, v.mode, T), s.return = v, s) : (s = a(s, h.children || []), s.return = v, s);
    }
    function S(v, s, h, T, M) {
      return s === null || s.tag !== 7 ? (s = tu(
        h,
        v.mode,
        T,
        M
      ), s.return = v, s) : (s = a(s, h), s.return = v, s);
    }
    function E(v, s, h) {
      if (typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint")
        return s = Nf(
          "" + s,
          v.mode,
          h
        ), s.return = v, s;
      if (typeof s == "object" && s !== null) {
        switch (s.$$typeof) {
          case vt:
            return h = Rn(
              s.type,
              s.key,
              s.props,
              null,
              v.mode,
              h
            ), Me(h, s), h.return = v, h;
          case Ql:
            return s = Of(
              s,
              v.mode,
              h
            ), s.return = v, s;
          case tl:
            return s = cu(s), E(v, s, h);
        }
        if (al(s) || H(s))
          return s = tu(
            s,
            v.mode,
            h,
            null
          ), s.return = v, s;
        if (typeof s.then == "function")
          return E(v, Vn(s), h);
        if (s.$$typeof === Cl)
          return E(
            v,
            Yn(v, s),
            h
          );
        Zn(v, s);
      }
      return null;
    }
    function m(v, s, h, T) {
      var M = s !== null ? s.key : null;
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return M !== null ? null : f(v, s, "" + h, T);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case vt:
            return h.key === M ? c(v, s, h, T) : null;
          case Ql:
            return h.key === M ? y(v, s, h, T) : null;
          case tl:
            return h = cu(h), m(v, s, h, T);
        }
        if (al(h) || H(h))
          return M !== null ? null : S(v, s, h, T, null);
        if (typeof h.then == "function")
          return m(
            v,
            s,
            Vn(h),
            T
          );
        if (h.$$typeof === Cl)
          return m(
            v,
            s,
            Yn(v, h),
            T
          );
        Zn(v, h);
      }
      return null;
    }
    function g(v, s, h, T, M) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return v = v.get(h) || null, f(s, v, "" + T, M);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case vt:
            return v = v.get(
              T.key === null ? h : T.key
            ) || null, c(s, v, T, M);
          case Ql:
            return v = v.get(
              T.key === null ? h : T.key
            ) || null, y(s, v, T, M);
          case tl:
            return T = cu(T), g(
              v,
              s,
              h,
              T,
              M
            );
        }
        if (al(T) || H(T))
          return v = v.get(h) || null, S(s, v, T, M, null);
        if (typeof T.then == "function")
          return g(
            v,
            s,
            h,
            Vn(T),
            M
          );
        if (T.$$typeof === Cl)
          return g(
            v,
            s,
            h,
            Yn(s, T),
            M
          );
        Zn(s, T);
      }
      return null;
    }
    function O(v, s, h, T) {
      for (var M = null, P = null, q = s, G = s = 0, jl = null; q !== null && G < h.length; G++) {
        q.index > G ? (jl = q, q = null) : jl = q.sibling;
        var el = m(
          v,
          q,
          h[G],
          T
        );
        if (el === null) {
          q === null && (q = jl);
          break;
        }
        l && q && el.alternate === null && t(v, q), s = n(el, s, G), P === null ? M = el : P.sibling = el, P = el, q = jl;
      }
      if (G === h.length)
        return e(v, q), J && re(v, G), M;
      if (q === null) {
        for (; G < h.length; G++)
          q = E(v, h[G], T), q !== null && (s = n(
            q,
            s,
            G
          ), P === null ? M = q : P.sibling = q, P = q);
        return J && re(v, G), M;
      }
      for (q = u(q); G < h.length; G++)
        jl = g(
          q,
          v,
          G,
          h[G],
          T
        ), jl !== null && (l && (el = jl.alternate, el !== null && q.delete(el.key === null ? G : el.key)), s = n(
          jl,
          s,
          G
        ), P === null ? M = jl : P.sibling = jl, P = jl);
      return l && q.forEach(function($e) {
        return t(v, $e);
      }), J && re(v, G), M;
    }
    function C(v, s, h, T) {
      if (h == null) throw Error(r(151));
      for (var M = null, P = null, q = s, G = s = 0, jl = null, el = h.next(); q !== null && !el.done; G++, el = h.next()) {
        q.index > G ? (jl = q, q = null) : jl = q.sibling;
        var $e = m(v, q, el.value, T);
        if ($e === null) {
          q === null && (q = jl);
          break;
        }
        l && q && $e.alternate === null && t(v, q), s = n($e, s, G), P === null ? M = $e : P.sibling = $e, P = $e, q = jl;
      }
      if (el.done)
        return e(v, q), J && re(v, G), M;
      if (q === null) {
        for (; !el.done; G++, el = h.next())
          el = E(v, el.value, T), el !== null && (s = n(el, s, G), P === null ? M = el : P.sibling = el, P = el);
        return J && re(v, G), M;
      }
      for (q = u(q); !el.done; G++, el = h.next())
        el = g(q, v, G, el.value, T), el !== null && (l && (jl = el.alternate, jl !== null && q.delete(
          jl.key === null ? G : jl.key
        )), s = n(el, s, G), P === null ? M = el : P.sibling = el, P = el);
      return l && q.forEach(function(Uh) {
        return t(v, Uh);
      }), J && re(v, G), M;
    }
    function w(v, s, h, T) {
      if (typeof h == "object" && h !== null && h.type === tt && h.key === null && h.props.ref === void 0 && (h = h.props.children), typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case vt:
            l: {
              for (var M = h.key; s !== null; ) {
                if (s.key === M) {
                  if (M = h.type, M === tt) {
                    if (s.tag === 7) {
                      e(
                        v,
                        s.sibling
                      ), T = a(
                        s,
                        h.props.children
                      ), Me(T, h), T.return = v, v = T;
                      break l;
                    }
                  } else if (s.elementType === M || typeof M == "object" && M !== null && M.$$typeof === tl && cu(M) === s.type) {
                    e(
                      v,
                      s.sibling
                    ), T = a(s, h.props), Me(T, h), T.return = v, v = T;
                    break l;
                  }
                  e(v, s);
                  break;
                } else t(v, s);
                s = s.sibling;
              }
              h.type === tt ? (T = tu(
                h.props.children,
                v.mode,
                T,
                h.key
              ), Me(T, h), T.return = v, v = T) : (T = Rn(
                h.type,
                h.key,
                h.props,
                null,
                v.mode,
                T
              ), Me(T, h), T.return = v, v = T);
            }
            return i(v);
          case Ql:
            l: {
              for (M = h.key; s !== null; ) {
                if (s.key === M)
                  if (s.tag === 4 && s.stateNode.containerInfo === h.containerInfo && s.stateNode.implementation === h.implementation) {
                    e(
                      v,
                      s.sibling
                    ), T = a(s, h.children || []), T.return = v, v = T;
                    break l;
                  } else {
                    e(v, s);
                    break;
                  }
                else t(v, s);
                s = s.sibling;
              }
              T = Of(h, v.mode, T), T.return = v, v = T;
            }
            return i(v);
          case tl:
            return h = cu(h), w(
              v,
              s,
              h,
              T
            );
        }
        if (al(h))
          return O(
            v,
            s,
            h,
            T
          );
        if (H(h)) {
          if (M = H(h), typeof M != "function") throw Error(r(150));
          return h = M.call(h), C(
            v,
            s,
            h,
            T
          );
        }
        if (typeof h.then == "function")
          return w(
            v,
            s,
            Vn(h),
            T
          );
        if (h.$$typeof === Cl)
          return w(
            v,
            s,
            Yn(v, h),
            T
          );
        Zn(v, h);
      }
      return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, s !== null && s.tag === 6 ? (e(v, s.sibling), T = a(s, h), T.return = v, v = T) : (e(v, s), T = Nf(h, v.mode, T), T.return = v, v = T), i(v)) : e(v, s);
    }
    return function(v, s, h, T) {
      try {
        Ua = 0;
        var M = w(
          v,
          s,
          h,
          T
        );
        return Yu = null, M;
      } catch (q) {
        if (q === xu || q === Qn) throw q;
        var P = st(29, q, null, v.mode);
        return P.lanes = T, P.return = v, P;
      }
    };
  }
  var ou = lr(!0), tr = lr(!1), Ue = !1;
  function jf(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Bf(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Ce(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Re(l, t, e) {
    var u = l.updateQueue;
    if (u === null) return null;
    if (u = u.shared, (il & 2) !== 0) {
      var a = u.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), u.pending = t, t = Cn(l), Yo(l, null, e), t;
    }
    return Un(l, u, t, e), Cn(l);
  }
  function Ca(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var u = t.lanes;
      u &= l.pendingLanes, e |= u, t.lanes = e, Xs(l, e);
    }
  }
  function xf(l, t) {
    var e = l.updateQueue, u = l.alternate;
    if (u !== null && (u = u.updateQueue, e === u)) {
      var a = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? a = n = i : n = n.next = i, e = e.next;
        } while (e !== null);
        n === null ? a = n = t : n = n.next = t;
      } else a = n = t;
      e = {
        baseState: u.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: n,
        shared: u.shared,
        callbacks: u.callbacks
      }, l.updateQueue = e;
      return;
    }
    l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
  }
  var Yf = !1;
  function Ra() {
    if (Yf) {
      var l = Bu;
      if (l !== null) throw l;
    }
  }
  function Ha(l, t, e, u) {
    Yf = !1;
    var a = l.updateQueue;
    Ue = !1;
    var n = a.firstBaseUpdate, i = a.lastBaseUpdate, f = a.shared.pending;
    if (f !== null) {
      a.shared.pending = null;
      var c = f, y = c.next;
      c.next = null, i === null ? n = y : i.next = y, i = c;
      var S = l.alternate;
      S !== null && (S = S.updateQueue, f = S.lastBaseUpdate, f !== i && (f === null ? S.firstBaseUpdate = y : f.next = y, S.lastBaseUpdate = c));
    }
    if (n !== null) {
      var E = a.baseState;
      i = 0, S = y = c = null, f = n;
      do {
        var m = f.lane & -536870913, g = m !== f.lane;
        if (g ? (k & m) === m : (u & m) === m) {
          m !== 0 && m === iu && (Yf = !0), S !== null && (S = S.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          l: {
            var O = l, C = f;
            m = t;
            var w = e;
            switch (C.tag) {
              case 1:
                if (O = C.payload, typeof O == "function") {
                  E = O.call(w, E, m);
                  break l;
                }
                E = O;
                break l;
              case 3:
                O.flags = O.flags & -65537 | 128;
              case 0:
                if (O = C.payload, m = typeof O == "function" ? O.call(w, E, m) : O, m == null) break l;
                E = L({}, E, m);
                break l;
              case 2:
                Ue = !0;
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
          }, S === null ? (y = S = g, c = E) : S = S.next = g, i |= m;
        if (f = f.next, f === null) {
          if (f = a.shared.pending, f === null)
            break;
          g = f, f = g.next, g.next = null, a.lastBaseUpdate = g, a.shared.pending = null;
        }
      } while (!0);
      S === null && (c = E), a.baseState = c, a.firstBaseUpdate = y, a.lastBaseUpdate = S, n === null && (a.shared.lanes = 0), Ge |= i, l.lanes = i, l.memoizedState = E;
    }
  }
  function er(l, t) {
    if (typeof l != "function")
      throw Error(r(191, l));
    l.call(t);
  }
  function ur(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        er(e[l], t);
  }
  var He = Kt(null), Ln = Kt(0);
  function ar(l, t) {
    l = Se, Sl(Ln, l), Sl(He, t), Se = l | t.baseLanes;
  }
  function Gf() {
    Sl(Ln, Se), Sl(He, He.current);
  }
  function Qf() {
    Se = Ln.current, wl(He), wl(Ln);
  }
  var Wl = Kt(null), et = null;
  function qe(l) {
    var t = l.alternate;
    Sl(Fl, Fl.current & 1), Sl(Wl, l), et === null && (t === null || He.current !== null || t.memoizedState !== null) && (et = l);
  }
  function Xf(l) {
    Sl(Fl, Fl.current), Sl(Wl, l), et === null && (et = l);
  }
  function nr(l) {
    l.tag === 22 ? (Sl(Fl, Fl.current), Sl(Wl, l), et === null && (et = l)) : je();
  }
  function je() {
    Sl(Fl, Fl.current), Sl(Wl, Wl.current);
  }
  function bt(l) {
    wl(Wl), et === l && (et = null), wl(Fl);
  }
  var Fl = Kt(0);
  function qa(l, t) {
    Sl(Wl, Wl.current), Sl(Fl, t);
  }
  function Vf(l) {
    wl(Fl), wl(Wl), et === l && (et = null);
  }
  function Kn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || os(e) || rs(e)))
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
  var ve = 0, K = null, yl = null, Hl = null, wn = !1, Gu = !1, ru = !1, Jn = 0, ja = 0, Qu = null, Iv = 0;
  function Al() {
    throw Error(r(321));
  }
  function Zf(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!_t(l[e], t[e])) return !1;
    return !0;
  }
  function Lf(l, t, e, u, a, n) {
    return ve = n, K = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, R.H = l === null || l.memoizedState === null ? Vr : Zr, ru = !1, n = e(u, a), ru = !1, Gu && (n = fr(
      t,
      e,
      u,
      a
    )), ir(l), n;
  }
  function ir(l) {
    R.H = li;
    var t = yl !== null && yl.next !== null;
    if (ve = 0, Hl = yl = K = null, wn = !1, ja = 0, Qu = null, t) throw Error(r(300));
    l === null || ql || (l = l.dependencies, l !== null && xn(l) && (ql = !0));
  }
  function fr(l, t, e, u) {
    K = l;
    var a = 0;
    do {
      if (Gu && (Qu = null), ja = 0, Gu = !1, 25 <= a) throw Error(r(301));
      if (a += 1, Hl = yl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      R.H = ny, n = t(e, u);
    } while (Gu);
    return n;
  }
  function kv() {
    var l = R.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Ba(t) : t, l = l.useState()[0], (yl !== null ? yl.memoizedState : null) !== l && (K.flags |= 1024), t;
  }
  function Kf() {
    var l = Jn !== 0;
    return Jn = 0, l;
  }
  function wf(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function Jf(l) {
    if (wn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      wn = !1;
    }
    ve = 0, Hl = yl = K = null, Gu = !1, ja = Jn = 0, Qu = null;
  }
  function at() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Hl === null ? K.memoizedState = Hl = l : Hl = Hl.next = l, Hl;
  }
  function Ml() {
    if (yl === null) {
      var l = K.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = yl.next;
    var t = Hl === null ? K.memoizedState : Hl.next;
    if (t !== null)
      Hl = t, yl = l;
    else {
      if (l === null)
        throw K.alternate === null ? Error(r(467)) : Error(r(310));
      yl = l, l = {
        memoizedState: yl.memoizedState,
        baseState: yl.baseState,
        baseQueue: yl.baseQueue,
        queue: yl.queue,
        next: null
      }, Hl === null ? K.memoizedState = Hl = l : Hl = Hl.next = l;
    }
    return Hl;
  }
  function $n() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ba(l) {
    var t = ja;
    return ja += 1, Qu === null && (Qu = []), l = Io(Qu, l, t), t = K, (Hl === null ? t.memoizedState : Hl.next) === null && (t = t.alternate, R.H = t === null || t.memoizedState === null ? Vr : Zr), l;
  }
  function Wn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Ba(l);
      if (l.$$typeof === z) return;
      if (l.$$typeof === Cl) return $l(l);
    }
    throw Error(r(438, String(l)));
  }
  function $f(l) {
    var t = null, e = K.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var u = K.alternate;
      u !== null && (u = u.updateQueue, u !== null && (u = u.memoCache, u != null && (t = {
        data: u.data.map(function(a) {
          return a.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = $n(), K.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), u = 0; u < l; u++)
        e[u] = El;
    return t.index++, e;
  }
  function ye(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Fn(l) {
    var t = Ml();
    return Wf(t, yl, l);
  }
  function Wf(l, t, e) {
    var u = l.queue;
    if (u === null) throw Error(r(311));
    u.lastRenderedReducer = e;
    var a = l.baseQueue, n = u.pending;
    if (n !== null) {
      if (a !== null) {
        var i = a.next;
        a.next = n.next, n.next = i;
      }
      t.baseQueue = a = n, u.pending = null;
    }
    if (n = l.baseState, a === null) l.memoizedState = n;
    else {
      t = a.next;
      var f = i = null, c = null, y = t, S = !1;
      do {
        var E = y.lane & -536870913;
        if (E !== y.lane ? (k & E) === E : (ve & E) === E) {
          var m = y.revertLane;
          if (m === 0)
            c !== null && (c = c.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }), E === iu && (S = !0);
          else if ((ve & m) === m) {
            y = y.next, m === iu && (S = !0);
            continue;
          } else
            E = {
              lane: 0,
              revertLane: y.revertLane,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }, c === null ? (f = c = E, i = n) : c = c.next = E, K.lanes |= m, Ge |= m;
          E = y.action, ru && e(n, E), n = y.hasEagerState ? y.eagerState : e(n, E);
        } else
          m = {
            lane: E,
            revertLane: y.revertLane,
            gesture: y.gesture,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null
          }, c === null ? (f = c = m, i = n) : c = c.next = m, K.lanes |= E, Ge |= E;
        y = y.next;
      } while (y !== null && y !== t);
      if (c === null ? i = n : c.next = f, !_t(n, l.memoizedState) && (ql = !0, S && (e = Bu, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = i, l.baseQueue = c, u.lastRenderedState = n;
    }
    return a === null && (u.lanes = 0), [l.memoizedState, u.dispatch];
  }
  function Ff(l) {
    var t = Ml(), e = t.queue;
    if (e === null) throw Error(r(311));
    e.lastRenderedReducer = l;
    var u = e.dispatch, a = e.pending, n = t.memoizedState;
    if (a !== null) {
      e.pending = null;
      var i = a = a.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== a);
      _t(n, t.memoizedState) || (ql = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, u];
  }
  function cr(l, t, e) {
    var u = K, a = Ml(), n = J;
    if (n) {
      if (e === void 0) throw Error(r(407));
      e = e();
    } else e = t();
    var i = !_t(
      (yl || a).memoizedState,
      e
    );
    if (i && (a.memoizedState = e, ql = !0), a = a.queue, Pf(rr.bind(null, u, a, l), [
      l
    ]), l = a.getSnapshot !== t || i || Hl !== null && (Hl.memoizedState.tag & 1) !== 0, Xu(
      l ? 9 : 8,
      { destroy: void 0 },
      or.bind(null, u, a, e, t),
      null
    ), l) {
      if (u.flags |= 2048, gl === null) throw Error(r(349));
      n || (ve & 127) !== 0 || sr(u, t, e);
    }
    return e;
  }
  function sr(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = K.updateQueue, t === null ? (t = $n(), K.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function or(l, t, e, u) {
    t.value = e, t.getSnapshot = u, dr(t) && mr(l);
  }
  function rr(l, t, e) {
    return e(function() {
      dr(t) && mr(l);
    });
  }
  function dr(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !_t(l, e);
    } catch {
      return !0;
    }
  }
  function mr(l) {
    var t = lu(l, 2);
    t !== null && mt(t, l, 2);
  }
  function If(l) {
    var t = at();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), ru) {
        Ee(!0);
        try {
          e();
        } finally {
          Ee(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ye,
      lastRenderedState: l
    }, t;
  }
  function vr(l, t, e, u) {
    return l.baseState = e, Wf(
      l,
      yl,
      typeof u == "function" ? u : ye
    );
  }
  function Pv(l, t, e, u, a) {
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
      R.T !== null ? e(!0) : n.isTransition = !1, u(n), e = t.pending, e === null ? (n.next = t.pending = n, yr(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function yr(l, t) {
    var e = t.action, u = t.payload, a = l.state;
    if (t.isTransition) {
      var n = R.T, i = {};
      i.types = n !== null ? n.types : null, R.T = i;
      try {
        var f = e(a, u), c = R.S;
        c !== null && c(i, f), hr(l, t, f);
      } catch (y) {
        kf(l, t, y);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), R.T = n;
      }
    } else
      try {
        n = e(a, u), hr(l, t, n);
      } catch (y) {
        kf(l, t, y);
      }
  }
  function hr(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(u) {
        gr(l, t, u);
      },
      function(u) {
        return kf(l, t, u);
      }
    ) : gr(l, t, e);
  }
  function gr(l, t, e) {
    t.status = "fulfilled", t.value = e, Sr(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, yr(l, e)));
  }
  function kf(l, t, e) {
    var u = l.pending;
    if (l.pending = null, u !== null) {
      u = u.next;
      do
        t.status = "rejected", t.reason = e, Sr(t), t = t.next;
      while (t !== u);
    }
    l.action = null;
  }
  function Sr(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function _r(l, t) {
    return t;
  }
  function br(l, t) {
    if (J) {
      var e = gl.formState;
      if (e !== null) {
        l: {
          var u = K;
          if (J) {
            if (_l) {
              t: {
                for (var a = _l, n = Ht; a.nodeType !== 8; ) {
                  if (!n) {
                    a = null;
                    break t;
                  }
                  if (a = jt(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break t;
                  }
                }
                n = a.data, a = n === "F!" || n === "F" ? a : null;
              }
              if (a) {
                _l = jt(
                  a.nextSibling
                ), u = a.data === "F!";
                break l;
              }
            }
            De(u);
          }
          u = !1;
        }
        u && (t = e[0]);
      }
    }
    return e = at(), e.memoizedState = e.baseState = t, u = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: _r,
      lastRenderedState: t
    }, e.queue = u, e = Gr.bind(
      null,
      K,
      u
    ), u.dispatch = e, u = If(!1), n = ac.bind(
      null,
      K,
      !1,
      u.queue
    ), u = at(), a = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, u.queue = a, e = Pv.bind(
      null,
      K,
      a,
      n,
      e
    ), a.dispatch = e, u.memoizedState = l, [t, e, !1];
  }
  function Tr(l) {
    var t = Ml();
    return Er(t, yl, l);
  }
  function Er(l, t, e) {
    if (t = Wf(
      l,
      t,
      _r
    )[0], l = Fn(ye)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var u = Ba(t);
      } catch (i) {
        throw i === xu ? Qn : i;
      }
    else u = t;
    t = Ml();
    var a = t.queue, n = a.dispatch;
    return e !== t.memoizedState && (K.flags |= 2048, Xu(
      9,
      { destroy: void 0 },
      ly.bind(null, a, e),
      null
    )), [u, n, l];
  }
  function ly(l, t) {
    l.action = t;
  }
  function zr(l) {
    var t = Ml(), e = yl;
    if (e !== null)
      return Er(t, e, l);
    Ml(), t = t.memoizedState, e = Ml();
    var u = e.queue.dispatch;
    return e.memoizedState = l, [t, u, !1];
  }
  function Xu(l, t, e, u) {
    return l = { tag: l, create: e, deps: u, inst: t, next: null }, t = K.updateQueue, t === null && (t = $n(), K.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (u = e.next, e.next = l, l.next = u, t.lastEffect = l), l;
  }
  function Nr() {
    return Ml().memoizedState;
  }
  function In(l, t, e, u) {
    var a = at();
    K.flags |= l, a.memoizedState = Xu(
      1 | t,
      { destroy: void 0 },
      e,
      u === void 0 ? null : u
    );
  }
  function kn(l, t, e, u) {
    var a = Ml();
    u = u === void 0 ? null : u;
    var n = a.memoizedState.inst;
    yl !== null && u !== null && Zf(u, yl.memoizedState.deps) ? a.memoizedState = Xu(t, n, e, u) : (K.flags |= l, a.memoizedState = Xu(
      1 | t,
      n,
      e,
      u
    ));
  }
  function Or(l, t) {
    In(8390656, 8, l, t);
  }
  function Pf(l, t) {
    kn(2048, 8, l, t);
  }
  function ty(l) {
    K.flags |= 4;
    var t = K.updateQueue;
    if (t === null)
      t = $n(), K.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function Ar(l) {
    var t = Ml().memoizedState;
    return ty({ ref: t, nextImpl: l }), function() {
      if ((il & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Dr(l, t) {
    return kn(4, 2, l, t);
  }
  function pr(l, t) {
    return kn(4, 4, l, t);
  }
  function Mr(l, t) {
    if (typeof t == "function") {
      l = l();
      var e = t(l);
      return function() {
        typeof e == "function" ? e() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function Ur(l, t, e) {
    e = e != null ? e.concat([l]) : null, kn(4, 4, Mr.bind(null, t, l), e);
  }
  function lc() {
  }
  function Cr(l, t) {
    var e = Ml();
    t = t === void 0 ? null : t;
    var u = e.memoizedState;
    return t !== null && Zf(t, u[1]) ? u[0] : (e.memoizedState = [l, t], l);
  }
  function Rr(l, t) {
    var e = Ml();
    t = t === void 0 ? null : t;
    var u = e.memoizedState;
    if (t !== null && Zf(t, u[1]))
      return u[0];
    if (u = l(), ru) {
      Ee(!0);
      try {
        l();
      } finally {
        Ee(!1);
      }
    }
    return e.memoizedState = [u, t], u;
  }
  function tc(l, t, e) {
    return e === void 0 || (ve & 1073741824) !== 0 && (k & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Vd(), K.lanes |= l, Ge |= l, e);
  }
  function Hr(l, t, e, u) {
    return _t(e, t) ? e : He.current !== null ? (l = tc(l, e, u), _t(l, t) || (ql = !0), l) : (ve & 106) === 0 || (ve & 1073741824) !== 0 && (k & 261930) === 0 ? (ql = !0, l.memoizedState = e) : (l = Vd(), K.lanes |= l, Ge |= l, t);
  }
  function qr(l, t, e, u, a) {
    var n = V.p;
    V.p = n !== 0 && 8 > n ? n : 8;
    var i = R.T, f = {};
    f.types = i !== null ? i.types : null, R.T = f, ac(l, !1, t, e);
    try {
      var c = a(), y = R.S;
      if (y !== null && y(f, c), c !== null && typeof c == "object" && typeof c.then == "function") {
        var S = Fv(
          c,
          u
        );
        xa(
          l,
          t,
          S,
          Nt(l)
        );
      } else
        xa(
          l,
          t,
          u,
          Nt(l)
        );
    } catch (E) {
      xa(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: E },
        Nt()
      );
    } finally {
      V.p = n, i !== null && f.types !== null && (i.types = f.types), R.T = i;
    }
  }
  function ey() {
  }
  function ec(l, t, e, u) {
    if (l.tag !== 5) throw Error(r(476));
    var a = jr(l).queue;
    qr(
      l,
      a,
      t,
      ae,
      e === null ? ey : function() {
        return Br(l), e(u);
      }
    );
  }
  function jr(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ae,
      baseState: ae,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ye,
        lastRenderedState: ae
      },
      next: null
    };
    var e = {};
    return t.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ye,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Br(l) {
    var t = jr(l);
    t.next === null && (t = l.alternate.memoizedState), xa(
      l,
      t.next.queue,
      {},
      Nt()
    );
  }
  function uc() {
    return $l(ia);
  }
  function xr() {
    return Ml().memoizedState;
  }
  function Yr() {
    return Ml().memoizedState;
  }
  function uy(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = Nt();
          l = Ce(e);
          var u = Re(t, l, e);
          u !== null && (mt(u, t, e), Ca(u, t, e)), t = { cache: Cf() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function ay(l, t, e) {
    var u = Nt();
    e = {
      lane: u,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l) ? Qr(t, e) : (e = Ef(l, t, e, u), e !== null && (mt(e, l, u), Xr(e, t, u)));
  }
  function Gr(l, t, e) {
    var u = Nt();
    xa(l, t, e, u);
  }
  function xa(l, t, e, u) {
    var a = {
      lane: u,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Pn(l)) Qr(t, a);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, f = n(i, e);
          if (a.hasEagerState = !0, a.eagerState = f, _t(f, i))
            return Un(l, t, a, 0), gl === null && Mn(), !1;
        } catch {
        }
      if (e = Ef(l, t, a, u), e !== null)
        return mt(e, l, u), Xr(e, t, u), !0;
    }
    return !1;
  }
  function ac(l, t, e, u) {
    if (u = {
      lane: 2,
      revertLane: $c(),
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Pn(l)) {
      if (t) throw Error(r(479));
    } else
      t = Ef(
        l,
        e,
        u,
        2
      ), t !== null && mt(t, l, 2);
  }
  function Pn(l) {
    var t = l.alternate;
    return l === K || t !== null && t === K;
  }
  function Qr(l, t) {
    Gu = wn = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Xr(l, t, e) {
    if ((e & 4194048) !== 0) {
      var u = t.lanes;
      u &= l.pendingLanes, e |= u, t.lanes = e, Xs(l, e);
    }
  }
  var li = {
    readContext: $l,
    use: Wn,
    useCallback: Al,
    useContext: Al,
    useEffect: Al,
    useImperativeHandle: Al,
    useLayoutEffect: Al,
    useInsertionEffect: Al,
    useMemo: Al,
    useReducer: Al,
    useRef: Al,
    useState: Al,
    useDebugValue: Al,
    useDeferredValue: Al,
    useTransition: Al,
    useSyncExternalStore: Al,
    useId: Al,
    useHostTransitionStatus: Al,
    useFormState: Al,
    useActionState: Al,
    useOptimistic: Al,
    useMemoCache: Al,
    useCacheRefresh: Al,
    useEffectEvent: Al
  }, Vr = {
    readContext: $l,
    use: Wn,
    useCallback: function(l, t) {
      return at().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: $l,
    useEffect: Or,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, In(
        4194308,
        4,
        Mr.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return In(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      In(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = at();
      t = t === void 0 ? null : t;
      var u = l();
      if (ru) {
        Ee(!0);
        try {
          l();
        } finally {
          Ee(!1);
        }
      }
      return e.memoizedState = [u, t], u;
    },
    useReducer: function(l, t, e) {
      var u = at();
      if (e !== void 0) {
        var a = e(t);
        if (ru) {
          Ee(!0);
          try {
            e(t);
          } finally {
            Ee(!1);
          }
        }
      } else a = t;
      return u.memoizedState = u.baseState = a, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: a
      }, u.queue = l, l = l.dispatch = ay.bind(
        null,
        K,
        l
      ), [u.memoizedState, l];
    },
    useRef: function(l) {
      var t = at();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = If(l);
      var t = l.queue, e = Gr.bind(null, K, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: lc,
    useDeferredValue: function(l, t) {
      var e = at();
      return tc(e, l, t);
    },
    useTransition: function() {
      var l = If(!1);
      return l = qr.bind(
        null,
        K,
        l.queue,
        !0,
        !1
      ), at().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var u = K, a = at();
      if (J) {
        if (e === void 0)
          throw Error(r(407));
        e = e();
      } else {
        if (e = t(), gl === null)
          throw Error(r(349));
        (k & 127) !== 0 || sr(u, t, e);
      }
      a.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return a.queue = n, Or(rr.bind(null, u, n, l), [
        l
      ]), u.flags |= 2048, Xu(
        9,
        { destroy: void 0 },
        or.bind(
          null,
          u,
          n,
          e,
          t
        ),
        null
      ), e;
    },
    useId: function() {
      var l = at(), t = gl.identifierPrefix;
      if (J) {
        var e = Wt, u = $t;
        e = (u & ~(1 << 32 - gt(u) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = Jn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = Iv++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: uc,
    useFormState: br,
    useActionState: br,
    useOptimistic: function(l) {
      var t = at();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = ac.bind(
        null,
        K,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: $f,
    useCacheRefresh: function() {
      return at().memoizedState = uy.bind(
        null,
        K
      );
    },
    useEffectEvent: function(l) {
      var t = at(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((il & 2) !== 0)
          throw Error(r(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Zr = {
    readContext: $l,
    use: Wn,
    useCallback: Cr,
    useContext: $l,
    useEffect: Pf,
    useImperativeHandle: Ur,
    useInsertionEffect: Dr,
    useLayoutEffect: pr,
    useMemo: Rr,
    useReducer: Fn,
    useRef: Nr,
    useState: function() {
      return Fn(ye);
    },
    useDebugValue: lc,
    useDeferredValue: function(l, t) {
      var e = Ml();
      return Hr(
        e,
        yl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Fn(ye)[0], t = Ml().memoizedState;
      return [
        typeof l == "boolean" ? l : Ba(l),
        t
      ];
    },
    useSyncExternalStore: cr,
    useId: xr,
    useHostTransitionStatus: uc,
    useFormState: Tr,
    useActionState: Tr,
    useOptimistic: function(l, t) {
      var e = Ml();
      return vr(e, yl, l, t);
    },
    useMemoCache: $f,
    useCacheRefresh: Yr,
    useEffectEvent: Ar
  }, ny = {
    readContext: $l,
    use: Wn,
    useCallback: Cr,
    useContext: $l,
    useEffect: Pf,
    useImperativeHandle: Ur,
    useInsertionEffect: Dr,
    useLayoutEffect: pr,
    useMemo: Rr,
    useReducer: Ff,
    useRef: Nr,
    useState: function() {
      return Ff(ye);
    },
    useDebugValue: lc,
    useDeferredValue: function(l, t) {
      var e = Ml();
      return yl === null ? tc(e, l, t) : Hr(
        e,
        yl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Ff(ye)[0], t = Ml().memoizedState;
      return [
        typeof l == "boolean" ? l : Ba(l),
        t
      ];
    },
    useSyncExternalStore: cr,
    useId: xr,
    useHostTransitionStatus: uc,
    useFormState: zr,
    useActionState: zr,
    useOptimistic: function(l, t) {
      var e = Ml();
      return yl !== null ? vr(e, yl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: $f,
    useCacheRefresh: Yr,
    useEffectEvent: Ar
  };
  function nc(l, t, e, u) {
    t = l.memoizedState, e = e(u, t), e = e == null ? t : L({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var ic = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var u = Nt(), a = Ce(u);
      a.payload = t, e != null && (a.callback = e), t = Re(l, a, u), t !== null && (mt(t, l, u), Ca(t, l, u));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var u = Nt(), a = Ce(u);
      a.tag = 1, a.payload = t, e != null && (a.callback = e), t = Re(l, a, u), t !== null && (mt(t, l, u), Ca(t, l, u));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = Nt(), u = Ce(e);
      u.tag = 2, t != null && (u.callback = t), t = Re(l, u, e), t !== null && (mt(t, l, e), Ca(t, l, e));
    }
  };
  function Lr(l, t, e, u, a, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(u, n, i) : t.prototype && t.prototype.isPureReactComponent ? !za(e, u) || !za(a, n) : !0;
  }
  function Kr(l, t, e, u) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, u), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, u), t.state !== l && ic.enqueueReplaceState(t, t.state, null);
  }
  function du(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var u in t)
        u !== "ref" && (e[u] = t[u]);
    }
    if (l = l.defaultProps) {
      e === t && (e = L({}, e));
      for (var a in l)
        e[a] === void 0 && (e[a] = l[a]);
    }
    return e;
  }
  function wr(l) {
    pn(l);
  }
  function Jr(l) {
    console.error(l);
  }
  function $r(l) {
    pn(l);
  }
  function ti(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Wr(l, t, e) {
    try {
      var u = l.onCaughtError;
      u(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function fc(l, t, e) {
    return e = Ce(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      ti(l, t);
    }, e;
  }
  function Fr(l) {
    return l = Ce(l), l.tag = 3, l;
  }
  function Ir(l, t, e, u) {
    var a = e.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var n = u.value;
      l.payload = function() {
        return a(n);
      }, l.callback = function() {
        Wr(t, e, u);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      Wr(t, e, u), typeof a != "function" && (Qe === null ? Qe = /* @__PURE__ */ new Set([this]) : Qe.add(this));
      var f = u.stack;
      this.componentDidCatch(u.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function iy(l, t, e, u, a) {
    if (e.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
      if (t = e.alternate, t !== null && au(
        t,
        e,
        a,
        !0
      ), e = Wl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return et === null ? Ei() : e.alternate === null && Dl === 0 && (Dl = 3), e.flags &= -257, e.flags |= 65536, e.lanes = a, u === Xn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([u]) : t.add(u), Kc(l, u, a)), !1;
          case 22:
            return e.flags |= 65536, u === Xn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([u])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([u]) : e.add(u)), Kc(l, u, a)), !1;
        }
        throw Error(r(435, e.tag));
      }
      return Kc(l, u, a), Ei(), !1;
    }
    if (J)
      return t = Wl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = a, u !== Df && (l = Error(r(422), { cause: u }), Aa(Ut(l, e)))) : (u !== Df && (t = Error(r(423), {
        cause: u
      }), Aa(
        Ut(t, e)
      )), l = l.current.alternate, l.flags |= 65536, a &= -a, l.lanes |= a, u = Ut(u, e), a = fc(
        l.stateNode,
        u,
        a
      ), xf(l, a), Dl !== 4 && (Dl = 2)), !1;
    var n = Error(r(520), { cause: u });
    if (n = Ut(n, e), Ka === null ? Ka = [n] : Ka.push(n), Dl !== 4 && (Dl = 2), t === null) return !0;
    u = Ut(u, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = a & -a, e.lanes |= l, l = fc(e.stateNode, u, l), xf(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Qe === null || !Qe.has(n))))
            return e.flags |= 65536, a &= -a, e.lanes |= a, a = Fr(a), Ir(
              a,
              l,
              e,
              u
            ), xf(e, a), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var cc = Error(r(461)), ql = !1;
  function Gl(l, t, e, u) {
    t.child = l === null ? tr(t, null, e, u) : ou(
      t,
      l.child,
      e,
      u
    );
  }
  function kr(l, t, e, u, a) {
    e = e.render;
    var n = t.ref;
    if ("ref" in u) {
      var i = {};
      for (var f in u)
        f !== "ref" && (i[f] = u[f]);
    } else i = u;
    return nu(t), u = Lf(
      l,
      t,
      e,
      i,
      n,
      a
    ), f = Kf(), l !== null && !ql ? (wf(l, t, a), he(l, t, a)) : (J && f && qn(t), t.flags |= 1, Gl(l, t, u, a), t.child);
  }
  function Pr(l, t, e, u, a) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !zf(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, ld(
        l,
        t,
        n,
        u,
        a
      )) : (l = Rn(
        e.type,
        null,
        u,
        t,
        t.mode,
        a
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !hc(l, a)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : za, e(i, u) && l.ref === t.ref)
        return he(l, t, a);
    }
    return t.flags |= 1, l = oe(n, u), l.ref = t.ref, l.return = t, t.child = l;
  }
  function ld(l, t, e, u, a) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (za(n, u) && l.ref === t.ref)
        if (ql = !1, t.pendingProps = u = n, hc(l, a))
          (l.flags & 131072) !== 0 && (ql = !0);
        else
          return t.lanes = l.lanes, he(l, t, a);
    }
    return sc(
      l,
      t,
      e,
      u,
      a
    );
  }
  function td(l, t, e, u) {
    var a = u.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), u.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, l !== null) {
          for (u = t.child = l.child, a = 0; u !== null; )
            a = a | u.lanes | u.childLanes, u = u.sibling;
          u = a & ~n;
        } else u = 0, t.child = null;
        return ed(
          l,
          t,
          n,
          e,
          u
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Gn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? ar(t, n) : Gf(), nr(t);
      else
        return u = t.lanes = 536870912, ed(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          u
        );
    } else
      n !== null ? (Gn(t, n.cachePool), ar(t, n), je(), t.memoizedState = null) : (l !== null && Gn(t, null), Gf(), je());
    return Gl(l, t, a, e), t.child;
  }
  function Ya(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function ed(l, t, e, u, a) {
    var n = Hf();
    return n = n === null ? null : { parent: Rl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && Gn(t, null), Gf(), nr(t), l !== null && au(l, t, u, !0), t.childLanes = a, null;
  }
  function ei(l, t) {
    return t = ui(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function ud(l, t, e) {
    return ou(t, l.child, null, e), l = ei(t, t.pendingProps), l.flags |= 2, bt(t), t.memoizedState = null, l;
  }
  function fy(l, t, e) {
    var u = t.pendingProps, a = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (J) {
        if (u.mode === "hidden")
          return l = ei(t, u), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Ya(null, l);
        if (Xf(t), (l = _l) ? (l = Mm(
          l,
          Ht
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Oe !== null ? { id: $t, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Qo(l), e.return = t, t.child = e, Vl = t, _l = null)) : l = null, l === null) throw De(t);
        return t.lanes = 536870912, null;
      }
      return ei(t, u);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Xf(t), a)
        if (t.flags & 256)
          t.flags &= -257, t = ud(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (ql || au(l, t, e, !1), a = (e & l.childLanes) !== 0, ql || a) {
        if (He.current === null) {
          if (u = gl, u !== null && (i = Vs(u, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, lu(l, i), mt(u, l, i), cc;
          Ei();
        }
        t = ud(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, _l = jt(i.nextSibling), Vl = t, J = !0, Ae = null, Ht = !1, l !== null && Zo(t, l), t = ei(t, u), t.flags |= 134221824;
      return t;
    }
    return l = oe(l.child, {
      mode: u.mode,
      children: u.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Vu(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(r(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function sc(l, t, e, u, a) {
    return nu(t), e = Lf(
      l,
      t,
      e,
      u,
      void 0,
      a
    ), u = Kf(), l !== null && !ql ? (wf(l, t, a), he(l, t, a)) : (J && u && qn(t), t.flags |= 1, Gl(l, t, e, a), t.child);
  }
  function ad(l, t, e, u, a, n) {
    return nu(t), t.updateQueue = null, e = fr(
      t,
      u,
      e,
      a
    ), ir(l), u = Kf(), l !== null && !ql ? (wf(l, t, n), he(l, t, n)) : (J && u && qn(t), t.flags |= 1, Gl(l, t, e, n), t.child);
  }
  function nd(l, t, e, u, a) {
    if (nu(t), t.stateNode === null) {
      var n = Ru, i = e.contextType;
      typeof i == "object" && i !== null && (n = $l(i)), n = new e(u, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ic, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = u, n.state = t.memoizedState, n.refs = {}, jf(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? $l(i) : Ru, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (nc(
        t,
        e,
        i,
        u
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && ic.enqueueReplaceState(n, n.state, null), Ha(t, u, n, a), Ra(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), u = !0;
    } else if (l === null) {
      n = t.stateNode;
      var f = t.memoizedProps, c = du(e, f);
      n.props = c;
      var y = n.context, S = e.contextType;
      i = Ru, typeof S == "object" && S !== null && (i = $l(S));
      var E = e.getDerivedStateFromProps;
      S = typeof E == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = t.pendingProps !== f, S || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || y !== i) && Kr(
        t,
        n,
        u,
        i
      ), Ue = !1;
      var m = t.memoizedState;
      n.state = m, Ha(t, u, n, a), Ra(), y = t.memoizedState, f || m !== y || Ue ? (typeof E == "function" && (nc(
        t,
        e,
        E,
        u
      ), y = t.memoizedState), (c = Ue || Lr(
        t,
        e,
        c,
        u,
        m,
        y,
        i
      )) ? (S || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = u, t.memoizedState = y), n.props = u, n.state = y, n.context = i, u = c) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), u = !1);
    } else {
      n = t.stateNode, Bf(l, t), i = t.memoizedProps, S = du(e, i), n.props = S, E = t.pendingProps, m = n.context, y = e.contextType, c = Ru, typeof y == "object" && y !== null && (c = $l(y)), f = e.getDerivedStateFromProps, (y = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== E || m !== c) && Kr(
        t,
        n,
        u,
        c
      ), Ue = !1, m = t.memoizedState, n.state = m, Ha(t, u, n, a), Ra();
      var g = t.memoizedState;
      i !== E || m !== g || Ue || l !== null && l.dependencies !== null && xn(l.dependencies) ? (typeof f == "function" && (nc(
        t,
        e,
        f,
        u
      ), g = t.memoizedState), (S = Ue || Lr(
        t,
        e,
        S,
        u,
        m,
        g,
        c
      ) || l !== null && l.dependencies !== null && xn(l.dependencies)) ? (y || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(u, g, c), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        u,
        g,
        c
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), t.memoizedProps = u, t.memoizedState = g), n.props = u, n.state = g, n.context = c, u = S) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), u = !1);
    }
    return n = u, Vu(l, t), u = (t.flags & 128) !== 0, n || u ? (n = t.stateNode, e = u && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && u ? (t.child = ou(
      t,
      l.child,
      null,
      a
    ), t.child = ou(
      t,
      null,
      e,
      a
    )) : Gl(l, t, e, a), t.memoizedState = n.state, l = t.child) : l = he(
      l,
      t,
      a
    ), l;
  }
  function id(l, t, e, u) {
    return eu(), t.flags |= 256, Gl(l, t, e, u), t.child;
  }
  var oc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function rc(l) {
    return { baseLanes: l, cachePool: Wo() };
  }
  function dc(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= zt), l;
  }
  function fd(l, t, e) {
    var u = t.pendingProps, a = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (Fl.current & 2) !== 0), i && (a = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (J) {
        if (a ? qe(t) : je(), (l = _l) ? (l = Mm(
          l,
          Ht
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Oe !== null ? { id: $t, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Qo(l), e.return = t, t.child = e, Vl = t, _l = null)) : l = null, l === null) throw De(t);
        return rs(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = u.children, u = u.fallback, a ? (je(), a = t.mode, n = ui(
        { mode: "hidden", children: n },
        a
      ), u = tu(
        u,
        a,
        e,
        null
      ), n.return = t, u.return = t, n.sibling = u, t.child = n, u = t.child, u.memoizedState = rc(e), u.childLanes = dc(
        l,
        i,
        e
      ), t.memoizedState = oc, Ya(null, u)) : (qe(t), mc(t, n));
    }
    var f = l.memoizedState;
    if (f !== null) {
      var c = f.dehydrated;
      if (c !== null)
        return cy(
          l,
          t,
          n,
          i,
          u,
          c,
          f,
          e
        );
    }
    return a ? (je(), a = u.fallback, n = t.mode, f = l.child, c = f.sibling, u = oe(f, {
      mode: "hidden",
      children: u.children
    }), u.subtreeFlags = f.subtreeFlags & 1206910976, c !== null ? a = oe(c, a) : (a = tu(
      a,
      n,
      e,
      null
    ), a.flags |= 2), a.return = t, u.return = t, u.sibling = a, t.child = u, Ya(null, u), u = t.child, a = l.child.memoizedState, a === null ? a = rc(e) : (n = a.cachePool, n !== null ? (f = Rl._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = Wo(), a = {
      baseLanes: a.baseLanes | e,
      cachePool: n
    }), u.memoizedState = a, u.childLanes = dc(
      l,
      i,
      e
    ), t.memoizedState = oc, Ya(l.child, u)) : (qe(t), e = l.child, l = e.sibling, e = oe(e, {
      mode: "visible",
      children: u.children
    }), e.return = t, e.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function mc(l, t) {
    return t = ui(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function ui(l, t) {
    return l = st(22, l, null, t), l.lanes = 0, l;
  }
  function ai(l, t, e) {
    return ou(t, l.child, null, e), l = mc(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function cy(l, t, e, u, a, n, i, f) {
    if (e)
      return t.flags & 256 ? (qe(t), t.flags &= -257, ai(
        l,
        t,
        f
      )) : t.memoizedState !== null ? (je(), t.child = l.child, t.flags |= 128, null) : (je(), n = a.fallback, i = t.mode, a = ui(
        { mode: "visible", children: a.children },
        i
      ), n = tu(
        n,
        i,
        f,
        null
      ), n.flags |= 2, a.return = t, n.return = t, a.sibling = n, t.child = a, ou(t, l.child, null, f), a = t.child, a.memoizedState = rc(f), a.childLanes = dc(
        l,
        u,
        f
      ), t.memoizedState = oc, Ya(null, a));
    if (qe(t), rs(n)) {
      if (u = n.nextSibling && n.nextSibling.dataset, u) var c = u.dgst;
      return u = c, u !== "" && (a = Error(r(419)), a.stack = "", a.digest = u, Aa({ value: a, source: null, stack: null })), ai(
        l,
        t,
        f
      );
    }
    if (ql || au(l, t, f, !1), u = (f & l.childLanes) !== 0, ql || u) {
      if (He.current !== null)
        return ai(
          l,
          t,
          f
        );
      if (u = gl, u !== null && (a = Vs(
        u,
        f
      ), a !== 0 && a !== i.retryLane))
        throw i.retryLane = a, lu(l, a), mt(u, l, a), cc;
      return os(n) || Ei(), ai(
        l,
        t,
        f
      );
    }
    return os(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, _l = jt(n.nextSibling), Vl = t, J = !0, Ae = null, Ht = !1, l !== null && Zo(t, l), t = mc(
      t,
      a.children
    ), t.flags |= 134221824, t);
  }
  function cd(l, t, e) {
    l.lanes |= t;
    var u = l.alternate;
    u !== null && (u.lanes |= t), Bn(l.return, t, e);
  }
  function sd(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && Kn(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ni(l, t, e, u, a, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: u,
      tail: e,
      tailMode: a,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = u, i.tail = e, i.tailMode = a, i.treeForkCount = n);
  }
  function vc(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function yc(l, t, e) {
    var u = t.pendingProps, a = u.revealOrder, n = u.tail;
    u = u.children;
    var i = Fl.current;
    if (t.flags & 128)
      return qa(t, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, qa(t, i), a === "backwards" && l !== null ? (vc(l), Gl(l, t, u, e), vc(l)) : Gl(l, t, u, e), u = J ? Oa : 0, !f && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && cd(l, e, t);
        else if (l.tag === 19)
          cd(l, e, t);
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
        e = sd(t.child), e === null ? (a = t.child, t.child = null) : (a = e.sibling, e.sibling = null, vc(t)), ni(
          t,
          !0,
          a,
          null,
          n,
          u
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, a = t.child, t.child = null; a !== null; ) {
          if (l = a.alternate, l !== null && Kn(l) === null) {
            t.child = a;
            break;
          }
          l = a.sibling, a.sibling = e, e = a, a = l;
        }
        ni(
          t,
          !0,
          e,
          null,
          n,
          u
        );
        break;
      case "together":
        ni(
          t,
          !1,
          null,
          null,
          void 0,
          u
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        e = sd(t.child), e === null ? (a = t.child, t.child = null) : (a = e.sibling, e.sibling = null), ni(
          t,
          !1,
          a,
          e,
          n,
          u
        );
    }
    return t.child;
  }
  function od(l, t, e) {
    var u = t.pendingProps;
    return pe(t, t.type, u.value), Gl(l, t, u.children, e), t.child;
  }
  function he(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), Ge |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (au(
          l,
          t,
          e,
          !1
        ), (e & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (l = t.child, e = oe(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = oe(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function hc(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && xn(l)));
  }
  function sy(l, t, e) {
    switch (t.tag) {
      case 3:
        on(t, t.stateNode.containerInfo), pe(t, Rl, l.memoizedState.cache), eu();
        break;
      case 27:
      case 5:
        Vi(t);
        break;
      case 4:
        on(t, t.stateNode.containerInfo);
        break;
      case 10:
        pe(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Xf(t), null;
        break;
      case 13:
        var u = t.memoizedState;
        if (u !== null) {
          if (u.dehydrated !== null)
            return qe(t), t.flags |= 128, null;
          u = au(
            l,
            t,
            e,
            !1
          );
          var a = t.child.childLanes;
          return u || (e & a) !== 0 ? fd(l, t, e) : (qe(t), l = he(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        qe(t);
        break;
      case 19:
        if (t.flags & 128)
          return yc(
            l,
            t,
            e
          );
        if (a = (l.flags & 128) !== 0, u = (e & t.childLanes) !== 0, u || (au(
          l,
          t,
          e,
          !1
        ), u = (e & t.childLanes) !== 0), a) {
          if (u)
            return yc(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), qa(t, Fl.current), u) break;
        return null;
      case 22:
        return t.lanes = 0, td(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        pe(t, Rl, l.memoizedState.cache);
    }
    return he(l, t, e);
  }
  function rd(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        ql = !0;
      else {
        if (!hc(l, e) && (t.flags & 128) === 0)
          return ql = !1, sy(
            l,
            t,
            e
          );
        ql = (l.flags & 131072) !== 0;
      }
    else
      ql = !1, J && (t.flags & 1048576) !== 0 && Vo(t, Oa, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var u = t.pendingProps;
          if (l = cu(t.elementType), t.type = l, typeof l == "function")
            zf(l) ? (u = du(l, u), t.tag = 1, t = nd(
              null,
              t,
              l,
              u,
              e
            )) : (t.tag = 0, t = sc(
              null,
              t,
              l,
              u,
              e
            ));
          else {
            if (l != null) {
              var a = l.$$typeof;
              if (a === A) {
                t.tag = 11, t = kr(
                  null,
                  t,
                  l,
                  u,
                  e
                );
                break l;
              } else if (a === ol) {
                t.tag = 14, t = Pr(
                  null,
                  t,
                  l,
                  u,
                  e
                );
                break l;
              } else if (a === Cl) {
                t.tag = 10, t.type = l, t = od(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = W(l) || l, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return sc(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 1:
        return u = t.type, a = du(
          u,
          t.pendingProps
        ), nd(
          l,
          t,
          u,
          a,
          e
        );
      case 3:
        l: {
          if (on(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(r(387));
          u = t.pendingProps;
          var n = t.memoizedState;
          a = n.element, Bf(l, t), Ha(t, u, null, e);
          var i = t.memoizedState;
          if (u = i.cache, pe(t, Rl, u), u !== n.cache && Uf(
            t,
            [Rl],
            e,
            !0
          ), Ra(), u = i.element, n.isDehydrated)
            if (n = {
              element: u,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = id(
                l,
                t,
                u,
                e
              );
              break l;
            } else if (u !== a) {
              a = Ut(
                Error(r(424)),
                t
              ), Aa(a), t = id(
                l,
                t,
                u,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, _l = jt(l.firstChild), Vl = t, J = !0, Ae = null, Ht = !0, e = tr(
                t,
                null,
                u,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (eu(), u === a) {
              t = he(
                l,
                t,
                e
              );
              break l;
            }
            Gl(l, t, u, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Vu(l, t), l === null ? (e = Bm(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : J || (t.stateNode = ym(
          t.type,
          t.pendingProps,
          be.current,
          t
        )) : t.memoizedState = Bm(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Vi(t), l === null && J && (u = t.stateNode = Rm(
          t.type,
          t.pendingProps,
          be.current
        ), Vl = t, Ht = !0, a = _l, Ze(t.type) ? (ds = a, _l = jt(u.firstChild)) : _l = a), Gl(
          l,
          t,
          t.pendingProps.children,
          e
        ), Vu(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && J && ((a = u = _l) && (u = uh(
          u,
          t.type,
          t.pendingProps,
          Ht
        ), u !== null ? (t.stateNode = u, Vl = t, _l = jt(u.firstChild), Ht = !1, a = !0) : a = !1), a || De(t)), Vi(t), a = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, u = n.children, us(a, n) ? u = null : i !== null && us(a, i) && (t.flags |= 32), t.memoizedState !== null && (a = Lf(
          l,
          t,
          kv,
          null,
          null,
          e
        ), ia._currentValue = a), Vu(l, t), Gl(l, t, u, e), t.child;
      case 6:
        return l === null && J && ((l = e = _l) && (e = ah(
          e,
          t.pendingProps,
          Ht
        ), e !== null ? (t.stateNode = e, Vl = t, _l = null, l = !0) : l = !1), l || De(t)), null;
      case 13:
        return fd(l, t, e);
      case 4:
        return on(
          t,
          t.stateNode.containerInfo
        ), u = t.pendingProps, l === null ? t.child = ou(
          t,
          null,
          u,
          e
        ) : Gl(l, t, u, e), t.child;
      case 11:
        return kr(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return u = t.pendingProps, Vu(l, t), Gl(l, t, u, e), t.child;
      case 8:
        return Gl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Gl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return od(l, t, e);
      case 9:
        return a = t.type._context, u = t.pendingProps.children, nu(t), a = $l(a), u = u(a), t.flags |= 1, Gl(l, t, u, e), t.child;
      case 14:
        return Pr(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return ld(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return yc(l, t, e);
      case 31:
        return fy(l, t, e);
      case 22:
        return td(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return nu(t), u = $l(Rl), l === null ? (a = Hf(), a === null && (a = gl, n = Cf(), a.pooledCache = n, n.refCount++, n !== null && (a.pooledCacheLanes |= e), a = n), t.memoizedState = { parent: u, cache: a }, jf(t), pe(t, Rl, a)) : ((l.lanes & e) !== 0 && (Bf(l, t), Ha(t, null, null, e), Ra()), a = l.memoizedState, n = t.memoizedState, a.parent !== u ? (a = { parent: u, cache: u }, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), pe(t, Rl, u)) : (u = n.cache, pe(t, Rl, u), u !== a.cache && Uf(
          t,
          [Rl],
          e,
          !0
        ))), Gl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), u = t.pendingProps, u.name != null && u.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : J && qn(t), l !== null && l.memoizedProps.name !== u.name ? t.flags |= 4194816 : Vu(l, t), Gl(l, t, u.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function ge(l) {
    l.flags |= 4;
  }
  function gc(l, t, e, u, a) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? Qm(t, u) : Qm(t, u) && (u.src !== e.src || u.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (a & 335544128) === a)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (wd()) l.flags |= 8192;
        else
          throw su = Xn, qf;
    } else l.flags &= -16777217;
  }
  function dd(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Xm(t))
      if (wd()) l.flags |= 8192;
      else
        throw su = Xn, qf;
  }
  function ii(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Gs() : 536870912, l.lanes |= t, Ju |= t);
  }
  function Ga(l, t) {
    if (!J)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = l.tail, u = null; e !== null; )
            e.alternate !== null && (u = e), e = e.sibling;
          u === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : u.sibling = null;
          break;
        default:
          for (t = l.tail, e = null; t !== null; )
            t.alternate !== null && (e = t), t = t.sibling;
          e === null ? l.tail = null : e.sibling = null;
      }
  }
  function bl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, u = 0;
    if (t)
      for (var a = l.child; a !== null; )
        e |= a.lanes | a.childLanes, u |= a.subtreeFlags & 1206910976, u |= a.flags & 1206910976, a.return = l, a = a.sibling;
    else
      for (a = l.child; a !== null; )
        e |= a.lanes | a.childLanes, u |= a.subtreeFlags, u |= a.flags, a.return = l, a = a.sibling;
    return l.subtreeFlags |= u, l.childLanes = e, t;
  }
  function oy(l, t, e) {
    var u = t.pendingProps;
    switch (Af(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return bl(t), null;
      case 1:
        return bl(t), null;
      case 3:
        return e = t.stateNode, u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), me(Rl), _u(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (ju(t) ? ge(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, pf())), bl(t), null;
      case 26:
        var a = t.type, n = t.memoizedState;
        return l === null ? (ge(t), n !== null ? (bl(t), dd(t, n)) : (bl(t), gc(
          t,
          a,
          null,
          u,
          e
        ))) : n ? n !== l.memoizedState ? (ge(t), bl(t), dd(t, n)) : (bl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== u && ge(t), bl(t), gc(
          t,
          a,
          l,
          u,
          e
        )), null;
      case 27:
        if (rn(t), e = be.current, a = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== u && ge(t);
        else {
          if (!u) {
            if (t.stateNode === null)
              throw Error(r(166));
            return bl(t), t.subtreeFlags &= -33554433, null;
          }
          l = wt.current, ju(t) ? Lo(t) : (l = Rm(a, u, e), t.stateNode = l, ge(t));
        }
        return bl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (rn(t), a = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== u && ge(t);
        else {
          if (!u) {
            if (t.stateNode === null)
              throw Error(r(166));
            return bl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = wt.current, ju(t))
            Lo(t);
          else {
            var i = Fa(
              be.current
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
                    n = typeof u.is == "string" ? i.createElement("select", {
                      is: u.is
                    }) : i.createElement("select"), u.multiple ? n.multiple = !0 : u.size && (n.size = u.size);
                    break;
                  default:
                    n = typeof u.is == "string" ? i.createElement(a, { is: u.is }) : i.createElement(a);
                }
            }
            n[Jl] = t, n[ct] = u;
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
            l: switch (kl(n, a, u), a) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                u = !!u.autoFocus;
                break l;
              case "img":
                u = !0;
                break l;
              default:
                u = !1;
            }
            u && ge(t);
          }
        }
        return bl(t), t.subtreeFlags &= -33554433, gc(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== u && ge(t);
        else {
          if (typeof u != "string" && t.stateNode === null)
            throw Error(r(166));
          if (l = be.current, ju(t)) {
            if (l = t.stateNode, e = t.memoizedProps, u = null, a = Vl, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  u = a.memoizedProps;
              }
            l[Jl] = t, l = !!(l.nodeValue === e || u !== null && u.suppressHydrationWarning === !0 || rm(l.nodeValue, e)), l || De(t, !0);
          } else
            l = Fa(l).createTextNode(
              u
            ), l[Jl] = t, t.stateNode = l;
        }
        return bl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (u = ju(t), e !== null) {
            if (l === null) {
              if (!u) throw Error(r(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(557));
              l[Jl] = t;
            } else
              eu(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            bl(t), l = !1;
          } else
            e = pf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (bt(t), t) : (bt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return bl(t), null;
      case 13:
        if (u = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (a = ju(t), u !== null && u.dehydrated !== null) {
            if (l === null) {
              if (!a) throw Error(r(318));
              if (a = t.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(r(317));
              a[Jl] = t;
            } else
              eu(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            bl(t), a = !1;
          } else
            a = pf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return t.flags & 256 ? (bt(t), t) : (bt(t), null);
        }
        return bt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = u !== null, l = l !== null && l.memoizedState !== null, e && (u = t.child, a = null, u.alternate !== null && u.alternate.memoizedState !== null && u.alternate.memoizedState.cachePool !== null && (a = u.alternate.memoizedState.cachePool.pool), n = null, u.memoizedState !== null && u.memoizedState.cachePool !== null && (n = u.memoizedState.cachePool.pool), n !== a && (u.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), ii(t, t.updateQueue), bl(t), null);
      case 4:
        return _u(), l === null && kc(t.stateNode.containerInfo), t.flags |= 67108864, bl(t), null;
      case 10:
        return me(t.type), bl(t), null;
      case 19:
        if (Vf(t), u = t.memoizedState, u === null) return bl(t), null;
        if (a = (t.flags & 128) !== 0, n = u.rendering, n === null)
          if (a) Ga(u, !1);
          else {
            if (Dl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Kn(l), n !== null) {
                  for (t.flags |= 128, Ga(u, !1), l = n.updateQueue, t.updateQueue = l, ii(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Go(e, l), e = e.sibling;
                  return qa(
                    t,
                    Fl.current & 1 | 2
                  ), J && re(t, u.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            u.tail !== null && yt() > Si && (t.flags |= 128, a = !0, Ga(u, !1), t.lanes = 4194304);
          }
        else {
          if (!a)
            if (l = Kn(n), l !== null) {
              if (t.flags |= 128, a = !0, l = l.updateQueue, t.updateQueue = l, ii(t, l), Ga(u, !0), u.tail === null && u.tailMode !== "collapsed" && u.tailMode !== "visible" && !n.alternate && !J)
                return bl(t), null;
            } else
              2 * yt() - u.renderingStartTime > Si && e !== 536870912 && (t.flags |= 128, a = !0, Ga(u, !1), t.lanes = 4194304);
          u.isBackwards ? (n.sibling = t.child, t.child = n) : (l = u.last, l !== null ? l.sibling = n : t.child = n, u.last = n);
        }
        if (u.tail !== null) {
          l = u.tail;
          l: {
            for (e = l; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break l;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return u.rendering = l, u.tail = l.sibling, u.renderingStartTime = yt(), l.sibling = null, n = Fl.current, n = a ? n & 1 | 2 : n & 1, u.tailMode === "visible" || u.tailMode === "collapsed" || !e || J ? qa(t, n) : (e = n, Sl(Wl, t), Sl(Fl, e), et === null && (et = t)), J && re(t, u.treeForkCount), l;
        }
        return bl(t), null;
      case 22:
      case 23:
        return bt(t), Qf(), u = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== u && (t.flags |= 8192) : u && (t.flags |= 8192), u ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (bl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : bl(t), e = t.updateQueue, e !== null && ii(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), u = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (u = t.memoizedState.cachePool.pool), u !== e && (t.flags |= 2048), l !== null && wl(fu), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), me(Rl), bl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, bl(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function ry(l, t) {
    switch (Af(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return me(Rl), _u(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return rn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (bt(t), t.alternate === null)
            throw Error(r(340));
          eu();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (bt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          eu();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Vf(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return _u(), null;
      case 10:
        return me(t.type), null;
      case 22:
      case 23:
        return bt(t), Qf(), l !== null && wl(fu), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return me(Rl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function md(l, t) {
    switch (Af(t), t.tag) {
      case 3:
        me(Rl), _u();
        break;
      case 26:
      case 27:
      case 5:
        rn(t);
        break;
      case 4:
        _u();
        break;
      case 31:
        t.memoizedState !== null && bt(t);
        break;
      case 13:
        bt(t);
        break;
      case 19:
        Vf(t);
        break;
      case 10:
        me(t.type);
        break;
      case 22:
      case 23:
        bt(t), Qf(), l !== null && wl(fu);
        break;
      case 24:
        me(Rl);
    }
  }
  function Qa(l, t) {
    try {
      var e = t.updateQueue, u = e !== null ? e.lastEffect : null;
      if (u !== null) {
        var a = u.next;
        e = a;
        do {
          if ((e.tag & l) === l) {
            u = void 0;
            var n = e.create, i = e.inst;
            u = n(), i.destroy = u;
          }
          e = e.next;
        } while (e !== a);
      }
    } catch (f) {
      dl(t, t.return, f);
    }
  }
  function Be(l, t, e) {
    try {
      var u = t.updateQueue, a = u !== null ? u.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        u = n;
        do {
          if ((u.tag & l) === l) {
            var i = u.inst, f = i.destroy;
            if (f !== void 0) {
              i.destroy = void 0, a = t;
              var c = e, y = f;
              try {
                y();
              } catch (S) {
                dl(
                  a,
                  c,
                  S
                );
              }
            }
          }
          u = u.next;
        } while (u !== n);
      }
    } catch (S) {
      dl(t, t.return, S);
    }
  }
  function vd(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        ur(t, e);
      } catch (u) {
        dl(l, l.return, u);
      }
    }
  }
  function yd(l, t, e) {
    e.props = du(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (u) {
      dl(l, t, u);
    }
  }
  function Ft(l, t) {
    try {
      var e = l.ref;
      if (e !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var u = l.stateNode;
            break;
          case 30:
            var a = l.stateNode, n = ce(l.memoizedProps, a);
            (a.ref === null || a.ref.name !== n) && (a.ref = Em(n)), u = a.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new Ot(l);
              _(
                l.child,
                !1,
                th,
                i,
                void 0,
                void 0
              ), l.stateNode = i;
            }
            u = l.stateNode;
            break;
          default:
            u = l.stateNode;
        }
        typeof e == "function" ? l.refCleanup = e(u) : e.current = u;
      }
    } catch (f) {
      dl(l, t, f);
    }
  }
  function Il(l, t) {
    var e = l.ref, u = l.refCleanup;
    if (e !== null)
      if (typeof u == "function")
        try {
          u();
        } catch (a) {
          dl(l, t, a);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (a) {
          dl(l, t, a);
        }
      else e.current = null;
  }
  function fi(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        pm(
          l.stateNode,
          t[e]
        );
  }
  function hd(l) {
    for (var t = l.return; t !== null && (_c(t) && pm(l.stateNode, t.stateNode), !Sc(t)); )
      t = t.return;
  }
  function Xa(l) {
    for (var t = l.return; t !== null && (_c(t) && eh(l.stateNode, t.stateNode), !Sc(t)); )
      t = t.return;
  }
  function Sc(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function _c(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function bc(l) {
    var t = l.type, e = l.memoizedProps, u = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && u.focus();
          break l;
        case "img":
          e.src ? u.src = e.src : e.srcSet && (u.srcset = e.srcSet);
      }
    } catch (a) {
      dl(l, l.return, a);
    }
  }
  function Tc(l, t, e) {
    try {
      var u = l.stateNode;
      xy(u, l.type, e, t), u[ct] = t;
    } catch (a) {
      dl(l, l.return, a);
    }
  }
  function gd(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Ze(l.type) || l.tag === 4;
  }
  function Ec(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || gd(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Ze(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function zc(l, t, e, u) {
    var a = l.tag;
    if (a === 5 || a === 6)
      a = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(a, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(a), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Jt)), fi(l, u), nl = !0;
    else if (a !== 4 && (a === 27 && (fi(l, u), u = null, Ze(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (zc(
        l,
        t,
        e,
        u
      ), l = l.sibling; l !== null; )
        zc(
          l,
          t,
          e,
          u
        ), l = l.sibling;
  }
  function ci(l, t, e, u) {
    var a = l.tag;
    if (a === 5 || a === 6)
      a = l.stateNode, t ? e.insertBefore(a, t) : e.appendChild(a), fi(l, u), nl = !0;
    else if (a !== 4 && (a === 27 && (fi(l, u), u = null, Ze(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (ci(
        l,
        t,
        e,
        u
      ), l = l.sibling; l !== null; )
        ci(
          l,
          t,
          e,
          u
        ), l = l.sibling;
  }
  function Sd(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var u = l.type, a = t.attributes; a.length; )
        t.removeAttributeNode(a[0]);
      kl(t, u, e), t[Jl] = l, t[ct] = e;
    } catch (n) {
      dl(l, l.return, n);
    }
  }
  var si = !1, Tt = null;
  function _d(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (si = !0);
  }
  var It = null;
  function bd() {
    var l = It;
    return It = null, l;
  }
  var ot = 0;
  function Zu(l, t, e, u, a) {
    return ot = 0, Td(
      l.child,
      t,
      e,
      u,
      a
    );
  }
  function Td(l, t, e, u, a) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (u !== null) {
          var f = is(i);
          u.push(f), f.view && (n = !0);
        } else
          n || is(i).view && (n = !0);
        si = !0, bm(
          i,
          ot === 0 ? t : t + "_" + ot,
          e
        ), ot++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && a || Td(
        l.child,
        t,
        e,
        u,
        a
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function kt(l, t) {
    for (; l !== null; )
      l.tag === 5 ? Tm(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || kt(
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
          var e = t.name;
          t = se(t.default, t.share), t !== "none" && (Zu(
            l,
            e,
            t,
            null,
            !1
          ) || kt(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function Nc(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, u = l.memoizedProps, a = ce(u, e), n = se(
        u.default,
        e.paired ? u.share : u.enter
      );
      n !== "none" ? Zu(l, a, n, null, !1) ? (oi(l), e.paired || t || Iu(l, u.onEnter)) : kt(l.child, !1) : oi(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Nc(l, t), l = l.sibling;
    else oi(l);
  }
  function Oc(l) {
    if (Tt !== null && Tt.size !== 0) {
      var t = Tt;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, u = e.name;
              if (u != null && u !== "auto") {
                var a = t.get(u);
                if (a !== void 0) {
                  var n = se(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (Zu(
                    l,
                    u,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, a.paired = n, n.paired = a, Iu(l, e.onShare)) : kt(l.child, !1)), t.delete(u), t.size === 0) break;
                }
              }
            }
            Oc(l);
          }
          l = l.sibling;
        }
    }
  }
  function Ac(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = ce(t, l.stateNode), u = Tt !== null ? Tt.get(e) : void 0, a = se(
        t.default,
        u !== void 0 ? t.share : t.exit
      );
      a !== "none" && (Zu(l, e, a, null, !1) ? u !== void 0 ? (a = l.stateNode, u.paired = a, a.paired = u, Tt.delete(e), Iu(l, t.onShare)) : Iu(l, t.onExit) : kt(l.child, !1)), Tt !== null && Oc(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Ac(l), l = l.sibling;
    else
      Tt !== null && Oc(l);
  }
  function Ed(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = ce(t, l.stateNode);
        t = se(t.default, t.update), l.flags &= -5, t !== "none" && Zu(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && Ed(l);
      l = l.sibling;
    }
  }
  function Dc(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, kt(l.child, !1));
          }
          Dc(l);
        }
        l = l.sibling;
      }
  }
  function ri(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, kt(l.child, !1), Dc(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        ri(l), l = l.sibling;
    else Dc(l);
  }
  function zd(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? kt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && zd(l), l = l.sibling;
  }
  function pc(l, t, e, u, a, n, i) {
    for (var f = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (n !== null && ot < n.length) {
          var y = n[ot], S = is(c);
          (y.view || S.view) && (f = !0);
          var E;
          if (E = (l.flags & 4) === 0)
            if (S.clip) E = !0;
            else {
              E = y.rect;
              var m = S.rect;
              E = E.y !== m.y || E.x !== m.x || E.height !== m.height || E.width !== m.width;
            }
          E && (l.flags |= 4), S.abs ? S = !y.abs : (y = y.rect, S = S.rect, S = y.height !== S.height || y.width !== S.width), S && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && bm(
          c,
          ot === 0 ? e : e + "_" + ot,
          a
        ), f && (l.flags & 4) !== 0 || (It === null && (It = []), It.push(
          c,
          ot === 0 ? u : u + "_" + ot,
          t.memoizedProps
        )), ot++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : pc(
        l,
        t.child,
        e,
        u,
        a,
        n,
        i
      ) && (f = !0));
      t = t.sibling;
    }
    return f;
  }
  function Nd(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, u = l.stateNode, a = ce(e, u), n = se(e.default, e.update), i;
        i = l.memoizedState, l.memoizedState = null, u = l;
        var f = l.child;
        ot = 0, a = pc(
          u,
          f,
          a,
          a,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && a && Iu(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Nd(l);
      l = l.sibling;
    }
  }
  var Zl = !1, cl = !1, Pt = !1, Mc = !1, Od = typeof WeakSet == "function" ? WeakSet : Set, Ll = null, le = !1, Va = !1, di = !1, Uc = !1;
  function dy(l, t, e) {
    if (l = l.containerInfo, ts = fa, l = Mo(l), hf(l)) {
      if ("selectionStart" in l)
        var u = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          u = (u = l.ownerDocument) && u.defaultView || window;
          var a = u.getSelection && u.getSelection();
          if (a && a.rangeCount !== 0) {
            u = a.anchorNode;
            var n = a.anchorOffset, i = a.focusNode;
            a = a.focusOffset;
            try {
              u.nodeType, i.nodeType;
            } catch {
              u = null;
              break l;
            }
            var f = 0, c = -1, y = -1, S = 0, E = 0, m = l, g = null;
            t: for (; ; ) {
              for (var O; m !== u || n !== 0 && m.nodeType !== 3 || (c = f + n), m !== i || a !== 0 && m.nodeType !== 3 || (y = f + a), m.nodeType === 3 && (f += m.nodeValue.length), (O = m.firstChild) !== null; )
                g = m, m = O;
              for (; ; ) {
                if (m === l) break t;
                if (g === u && ++S === n && (c = f), g === i && ++E === a && (y = f), (O = m.nextSibling) !== null) break;
                m = g, g = m.parentNode;
              }
              m = O;
            }
            u = c === -1 || y === -1 ? null : { start: c, end: y };
          } else u = null;
        }
      u = u || { start: 0, end: 0 };
    } else u = null;
    for (es = { focusedElem: l, selectionRange: u }, fa = !1, e = (e & 335544064) === e, Ll = t, t = e ? 9270 : 1024; Ll !== null; ) {
      if (l = Ll, e && (u = l.deletions, u !== null))
        for (n = 0; n < u.length; n++)
          e && Ac(u[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && _d(l), mi(e);
      else {
        if (l.tag === 22) {
          if (u = l.alternate, l.memoizedState !== null) {
            u !== null && u.memoizedState === null && e && Ac(u), mi(e);
            continue;
          } else if (u !== null && u.memoizedState !== null) {
            e && _d(l), mi(e);
            continue;
          }
        }
        u = l.child, (l.subtreeFlags & t) !== 0 && u !== null ? (u.return = l, Ll = u) : (e && Ed(l), mi(e));
      }
    }
    Tt = null;
  }
  function mi(l) {
    for (; Ll !== null; ) {
      var t = Ll, e = l, u = t.alternate, a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && u !== null) {
            e = void 0, a = u.memoizedProps, u = u.memoizedState;
            var n = t.stateNode;
            try {
              var i = du(
                t.type,
                a
              );
              e = n.getSnapshotBeforeUpdate(
                i,
                u
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (f) {
              dl(t, t.return, f);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (u = t.stateNode.containerInfo, e = u.nodeType, e === 9)
              ss(u);
            else if (e === 1)
              switch (u.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ss(u);
                  break;
                default:
                  u.textContent = "";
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
          e && u !== null && (e = ce(
            u.memoizedProps,
            u.stateNode
          ), a = t.memoizedProps, a = se(a.default, a.update), a !== "none" && Zu(
            u,
            e,
            a,
            u.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(r(163));
      }
      if (u = t.sibling, u !== null) {
        u.return = t.return, Ll = u;
        break;
      }
      Ll = t.return;
    }
  }
  function Ad(l, t, e) {
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        te(l, e), u & 4 && Qa(5, e);
        break;
      case 1:
        if (te(l, e), u & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              dl(e, e.return, i);
            }
          else {
            var a = du(
              e.type,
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
              dl(
                e,
                e.return,
                i
              );
            }
          }
        u & 64 && vd(e), u & 512 && Ft(e, e.return);
        break;
      case 3:
        if (te(l, e), u & 64 && (l = e.updateQueue, l !== null)) {
          if (t = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                t = e.child.stateNode;
                break;
              case 1:
                t = e.child.stateNode;
            }
          try {
            ur(l, t);
          } catch (i) {
            dl(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && u & 4 && Sd(e);
      case 26:
      case 5:
        te(l, e), t === null && u & 4 && bc(e), u & 512 && Ft(e, e.return);
        break;
      case 12:
        te(l, e);
        break;
      case 31:
        te(l, e), u & 4 && Ud(l, e);
        break;
      case 13:
        te(l, e), u & 4 && Cd(l, e), u & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = Ny.bind(
          null,
          e
        ), nh(l, e))));
        break;
      case 22:
        if (u = e.memoizedState !== null || Zl, !u) {
          var n = t !== null && t.memoizedState !== null || cl;
          t = Zl, a = cl, Zl = u, (cl = n) && !a ? (u = 2, (e.subtreeFlags & 8772) !== 0 && (u |= 1), Qt(
            l,
            e,
            u
          )) : te(l, e), Zl = t, cl = a;
        }
        break;
      case 30:
        te(l, e), u & 512 && Ft(e, e.return);
        break;
      case 7:
        u & 512 && Ft(e, e.return);
      default:
        te(l, e);
    }
  }
  function Cc(l, t) {
    for (l = l.child; l !== null; )
      Dd(l, t), l = l.sibling;
  }
  function Dd(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var e = l.stateNode;
          if (t) {
            var u = e.style;
            typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none";
          } else {
            var a = l.stateNode, n = l.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            a.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (c) {
          dl(l, l.return, c);
        }
        Rc(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, nl = !0;
        } catch (c) {
          dl(l, l.return, c);
        }
        break;
      case 18:
        try {
          var f = l.stateNode;
          t ? _m(f, !0) : _m(l.stateNode, !1);
        } catch (c) {
          dl(l, l.return, c);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Cc(l, t);
        break;
      default:
        Cc(l, t);
    }
  }
  function Rc(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, u = t;
          switch (e.tag) {
            case 4:
              Dd(e, u);
              break l;
            case 22:
              e.memoizedState === null && Rc(e, u);
              break l;
            default:
              Rc(e, u);
          }
        }
        l = l.sibling;
      }
  }
  function pd(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, pd(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && Sn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var zl = null, rt = !1;
  function Yt(l, t, e) {
    for (e = e.child; e !== null; )
      Md(l, t, e), e = e.sibling;
  }
  function Md(l, t, e) {
    if (ht && typeof ht.onCommitFiberUnmount == "function")
      try {
        ht.onCommitFiberUnmount(ra, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        cl || Il(e, t), Yt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !cl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        cl || Il(e, t), Xa(e);
        var u = zl, a = rt;
        Ze(e.type) && (zl = e.stateNode, rt = !1), Yt(
          l,
          t,
          e
        ), Hm(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), zl = u, rt = a;
        break;
      case 5:
        cl || Il(e, t), Xa(e);
      case 6:
        if (e.tag === 6 && Xa(e), u = zl, a = rt, zl = null, Yt(
          l,
          t,
          e
        ), zl = u, rt = a, zl !== null)
          if (rt)
            try {
              (zl.nodeType === 9 ? zl.body : zl.nodeName === "HTML" ? zl.ownerDocument.body : zl).removeChild(e.stateNode), nl = !0;
            } catch (n) {
              dl(
                e,
                t,
                n
              );
            }
          else
            try {
              zl.removeChild(e.stateNode), nl = !0;
            } catch (n) {
              dl(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        zl !== null && (rt ? (l = zl, Sm(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), ca(l)) : Sm(zl, e.stateNode));
        break;
      case 4:
        u = zl, a = rt, zl = e.stateNode.containerInfo, rt = !0, Yt(
          l,
          t,
          e
        ), zl = u, rt = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Be(2, e, t), cl || Be(4, e, t), Yt(
          l,
          t,
          e
        );
        break;
      case 1:
        cl || (Il(e, t), u = e.stateNode, typeof u.componentWillUnmount == "function" && yd(
          e,
          t,
          u
        )), Yt(
          l,
          t,
          e
        );
        break;
      case 21:
        Yt(
          l,
          t,
          e
        );
        break;
      case 22:
        cl = (u = cl) || e.memoizedState !== null, Yt(
          l,
          t,
          e
        ), cl = u;
        break;
      case 30:
        Il(e, t), Yt(
          l,
          t,
          e
        );
        break;
      case 7:
        cl || Il(e, t), Yt(
          l,
          t,
          e
        );
        break;
      default:
        Yt(
          l,
          t,
          e
        );
    }
  }
  function Ud(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        ca(l);
      } catch (e) {
        dl(t, t.return, e);
      }
    }
  }
  function Cd(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ca(l);
      } catch (e) {
        dl(t, t.return, e);
      }
  }
  function my(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Od()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Od()), t;
      default:
        throw Error(r(435, l.tag));
    }
  }
  function vi(l, t) {
    var e = my(l);
    t.forEach(function(u) {
      if (!e.has(u)) {
        e.add(u);
        var a = Oy.bind(null, l, u);
        u.then(a, a);
      }
    });
  }
  function nt(l, t, e) {
    var u = t.deletions;
    if (u !== null)
      for (var a = 0; a < u.length; a++) {
        var n = u[a], i = l, f = t, c = f;
        l: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (Ze(c.type)) {
                zl = c.stateNode, rt = !1;
                break l;
              }
              break;
            case 5:
              zl = c.stateNode, rt = !1;
              break l;
            case 3:
            case 4:
              zl = c.stateNode.containerInfo, rt = !0;
              break l;
          }
          c = c.return;
        }
        if (zl === null) throw Error(r(160));
        Md(i, f, n), zl = null, rt = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Rd(t, l, e), t = t.sibling;
  }
  var Gt = null;
  function Rd(l, t, e) {
    var u = l.alternate, a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a & 4 && (u = l.updateQueue, u = u !== null ? u.events : null, u !== null))
          for (var n = 0; n < u.length; n++) {
            var i = u[n];
            i.ref.impl = i.nextImpl;
          }
        nt(t, l, e), it(l), a & 4 && (Be(3, l, l.return), Qa(3, l), Be(5, l, l.return));
        break;
      case 1:
        nt(t, l, e), it(l), a & 512 && (cl || u === null || Il(u, u.return)), a & 64 && Zl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Gt, nt(t, l, e), it(l), a & 512 && (cl || u === null || Il(u, u.return)), a & 4)
          if (a = u !== null ? u.memoizedState : null, e = l.memoizedState, u === null)
            if (e === null)
              if (l.stateNode === null)
                if (Zl)
                  l.stateNode = ym(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, e = l.memoizedProps, a = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        u = a.getElementsByTagName("title")[0], (!u || u[va] || u[Jl] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = a.createElement(t), a.head.insertBefore(
                          u,
                          a.querySelector("head > title")
                        )), kl(u, t, e), u[Jl] = l, Xl(u), t = u;
                        break l;
                      case "link":
                        if (n = Gm(
                          "link",
                          "href",
                          a
                        ).get(t + (e.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (u = n[i], u.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && u.getAttribute("rel") === (e.rel == null ? null : e.rel) && u.getAttribute("title") === (e.title == null ? null : e.title) && u.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        u = a.createElement(t), kl(u, t, e), a.head.appendChild(u);
                        break;
                      case "meta":
                        if (n = Gm(
                          "meta",
                          "content",
                          a
                        ).get(t + (e.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (u = n[i], u.getAttribute("content") === (e.content == null ? null : "" + e.content) && u.getAttribute("name") === (e.name == null ? null : e.name) && u.getAttribute("property") === (e.property == null ? null : e.property) && u.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && u.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        u = a.createElement(t), kl(u, t, e), a.head.appendChild(u);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    u[Jl] = l, Xl(u), t = u;
                  }
                  l.stateNode = t;
                }
              else
                Zl || hs(n, l.type, l.stateNode);
            else
              l.stateNode = Ym(
                n,
                e,
                l.memoizedProps
              );
          else
            a !== e ? (a === null ? (t = u.stateNode, t === null || cl || t.parentNode.removeChild(t)) : a.count--, e === null ? Zl || hs(n, l.type, l.stateNode) : Ym(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Tc(
              l,
              l.memoizedProps,
              u.memoizedProps
            );
        break;
      case 27:
        nt(t, l, e), it(l), a & 512 && (cl || u === null || Il(u, u.return)), u !== null && a & 4 && Tc(
          l,
          l.memoizedProps,
          u.memoizedProps
        );
        break;
      case 5:
        if (n = Pt, Pt = !1, nt(t, l, e), Pt = n, it(l), a & 512 && (cl || u === null || Il(u, u.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Ou(t, ""), nl = !0;
          } catch (S) {
            dl(l, l.return, S);
          }
        }
        a & 4 && l.stateNode != null && (t = l.memoizedProps, Tc(
          l,
          t,
          u !== null ? u.memoizedProps : t
        )), a & 1024 && (Mc = !0);
        break;
      case 6:
        if (nt(t, l, e), it(l), a & 4) {
          if (l.stateNode === null)
            throw Error(r(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, nl = !0;
          } catch (S) {
            dl(l, l.return, S);
          }
        }
        break;
      case 3:
        if (nl = !1, Mi = null, n = Gt, Gt = Ia(t.containerInfo), nt(t, l, e), Gt = n, it(l), a & 4 && u !== null && u.memoizedState.isDehydrated)
          try {
            ca(t.containerInfo);
          } catch (S) {
            dl(l, l.return, S);
          }
        Mc && (Mc = !1, Hd(l)), nl = !1;
        break;
      case 4:
        a = Pt, Pt = Zl, u = ks(), n = Gt, Gt = Ia(
          l.stateNode.containerInfo
        ), nt(t, l, e), it(l), Gt = n, nl && Va && (di = !0), nl = u, Pt = a;
        break;
      case 12:
        nt(t, l, e), it(l);
        break;
      case 31:
        nt(t, l, e), it(l), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 13:
        nt(t, l, e), it(l), l.child.flags & 8192 && l.memoizedState !== null != (u !== null && u.memoizedState !== null) && (gi = yt()), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = u !== null && u.memoizedState !== null;
        var f = Zl, c = cl, y = Pt;
        Zl = f || n, Pt = y || n, cl = c || i, nt(t, l, e), cl = c, Pt = y, Zl = f, it(l), a & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || u === null || i || Zl || cl || (t = i || cl, e = Zl, u = cl, Zl = n || Zl, cl = t, xe(l, 2), Zl = e, cl = u), !n && Pt || Cc(l, n)), a & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, vi(l, e))));
        break;
      case 19:
        nt(t, l, e), it(l), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 30:
        a & 512 && (cl || u === null || Il(u, u.return)), a = ks(), n = Va, i = (e & 335544064) === e, f = l.memoizedProps, Va = i && se(
          f.default,
          f.update
        ) !== "none", nt(t, l, e), it(l), i && u !== null && nl && (l.flags |= 4), Va = n, nl = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (cl || u === null || Il(u, u.return)), u && u.stateNode !== null && (u.stateNode._fragmentFiber = l);
      default:
        nt(t, l, e), it(l);
    }
  }
  function it(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, u = l.return; u !== null; ) {
          if (gd(u)) {
            e = u;
            break;
          }
          u = u.return;
        }
        u = null;
        for (var a = l.return; a !== null; ) {
          if (_c(a)) {
            var n = a.stateNode;
            u === null ? u = [n] : u.push(n);
          }
          if (Sc(a)) break;
          a = a.return;
        }
        var i = u;
        if (e == null) throw Error(r(160));
        switch (e.tag) {
          case 27:
            var f = e.stateNode, c = Ec(l);
            ci(
              l,
              c,
              f,
              i
            );
            break;
          case 5:
            var y = e.stateNode;
            e.flags & 32 && (Ou(y, ""), e.flags &= -33);
            var S = Ec(l);
            ci(
              l,
              S,
              y,
              i
            );
            break;
          case 3:
          case 4:
            var E = e.stateNode.containerInfo, m = Ec(l);
            zc(
              l,
              m,
              E,
              i
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (g) {
        dl(l, l.return, g);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Hd(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Hd(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, fa = !0, t.reset(), fa = !1), l = l.sibling;
      }
  }
  function Lu(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        qd(t, l), t = t.sibling;
    else Nd(t);
  }
  function qd(l, t) {
    var e = l.alternate;
    if (e === null) Nc(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Uc = le = !1, bd(), Lu(t, l), !le && !di) {
            if (l = It, l !== null)
              for (var u = 0; u < l.length; u += 3) {
                e = l[u];
                var a = l[u + 1];
                Tm(e, l[u + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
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
            )), Uc = !0;
          }
          It = null;
          break;
        case 5:
          Lu(t, l);
          break;
        case 4:
          u = le, le = !1, Lu(t, l), le && (di = !0), le = u;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Nc(l, !1) : Lu(t, l));
          break;
        case 30:
          u = le, a = bd(), le = !1, Lu(t, l), le && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = ce(n, i), i = ce(e.memoizedProps, i);
          var f = se(n.default, n.update);
          f === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, ot = 0, t = pc(
            l,
            e,
            t,
            i,
            f,
            n,
            !0
          ), ot !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (Iu(
            l,
            l.memoizedProps.onUpdate
          ), It = a) : a !== null && (a.push.apply(a, It), It = a), le = (l.flags & 32) !== 0 ? !0 : u;
          break;
        default:
          Lu(t, l);
      }
  }
  function te(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Ad(l, t.alternate, t), t = t.sibling;
  }
  function xe(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, u = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Be(4, e, e.return), xe(
            e,
            u
          );
          break;
        case 1:
          Il(e, e.return);
          var a = e.stateNode;
          typeof a.componentWillUnmount == "function" && yd(
            e,
            e.return,
            a
          ), xe(
            e,
            u
          );
          break;
        case 27:
          (u & 2) !== 0 && Hm(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          Il(e, e.return), e.tag !== 5 && e.tag !== 27 || Xa(e), xe(
            e,
            u
          );
          break;
        case 6:
          Xa(e);
          break;
        case 26:
          Il(e, e.return), a = e.stateNode, e.memoizedState !== null || a === null || cl || a.parentNode.removeChild(a), xe(
            e,
            u
          );
          break;
        case 22:
          e.memoizedState === null && xe(
            e,
            u
          );
          break;
        case 30:
          Il(e, e.return), xe(
            e,
            u
          );
          break;
        case 7:
          Il(e, e.return);
        default:
          xe(
            e,
            u
          );
      }
      l = l.sibling;
    }
  }
  function Qt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var u = t.alternate, a = l, n = t, i = n.flags, f = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Qt(
            a,
            n,
            e
          ), Qa(4, n);
          break;
        case 1:
          if (Qt(
            a,
            n,
            e
          ), u = n, a = u.stateNode, typeof a.componentDidMount == "function")
            try {
              a.componentDidMount();
            } catch (S) {
              dl(u, u.return, S);
            }
          if (u = n, a = u.updateQueue, a !== null) {
            var c = u.stateNode;
            try {
              var y = a.shared.hiddenCallbacks;
              if (y !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < y.length; a++)
                  er(y[a], c);
            } catch (S) {
              dl(u, u.return, S);
            }
          }
          f && i & 64 && vd(n), Ft(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && Sd(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || hd(n), Qt(
            a,
            n,
            e
          ), f && u === null && i & 4 && bc(n), Ft(n, n.return);
          break;
        case 6:
          hd(n);
          break;
        case 26:
          c = n.stateNode, n.memoizedState !== null || c === null || Zl || hs(
            Ia(c.ownerDocument),
            n.type,
            c
          ), Qt(
            a,
            n,
            e
          ), f && u === null && i & 4 && bc(n), Ft(n, n.return);
          break;
        case 12:
          Qt(
            a,
            n,
            e
          );
          break;
        case 31:
          Qt(
            a,
            n,
            e
          ), f && i & 4 && Ud(a, n);
          break;
        case 13:
          Qt(
            a,
            n,
            e
          ), f && i & 4 && Cd(a, n);
          break;
        case 22:
          n.memoizedState === null && Qt(
            a,
            n,
            e
          ), Ft(n, n.return);
          break;
        case 30:
          Qt(
            a,
            n,
            e
          ), Ft(n, n.return);
          break;
        case 7:
          Ft(n, n.return);
        default:
          Qt(
            a,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Hc(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Da(e));
  }
  function qc(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Da(l));
  }
  function qt(l, t, e, u) {
    var a = (e & 335544064) === e;
    if (t.subtreeFlags & (a ? 10262 : 10256))
      for (t = t.child; t !== null; )
        jd(
          l,
          t,
          e,
          u
        ), t = t.sibling;
    else a && zd(t);
  }
  function jd(l, t, e, u) {
    var a = (e & 335544064) === e;
    a && t.alternate === null && t.return !== null && t.return.alternate !== null && ri(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        qt(
          l,
          t,
          e,
          u
        ), n & 2048 && Qa(9, t);
        break;
      case 1:
        qt(
          l,
          t,
          e,
          u
        );
        break;
      case 3:
        qt(
          l,
          t,
          e,
          u
        ), a && Uc && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Da(n)));
        break;
      case 12:
        if (n & 2048) {
          qt(
            l,
            t,
            e,
            u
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
            dl(t, t.return, y);
          }
        } else
          qt(
            l,
            t,
            e,
            u
          );
        break;
      case 31:
        qt(
          l,
          t,
          e,
          u
        );
        break;
      case 13:
        qt(
          l,
          t,
          e,
          u
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, f = t.alternate, t.memoizedState !== null ? (a && f !== null && f.memoizedState === null && ri(f), i._visibility & 2 ? qt(
          l,
          t,
          e,
          u
        ) : Za(
          l,
          t
        )) : (a && f !== null && f.memoizedState !== null && ri(t), i._visibility & 2 ? qt(
          l,
          t,
          e,
          u
        ) : (i._visibility |= 2, Ku(
          l,
          t,
          e,
          u,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Hc(f, t);
        break;
      case 24:
        qt(
          l,
          t,
          e,
          u
        ), n & 2048 && qc(t.alternate, t);
        break;
      case 30:
        a && (n = t.alternate, n !== null && (kt(n.child, !0), kt(t.child, !0))), qt(
          l,
          t,
          e,
          u
        );
        break;
      default:
        qt(
          l,
          t,
          e,
          u
        );
    }
  }
  function Ku(l, t, e, u, a) {
    for (a = a && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, f = e, c = u, y = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ku(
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
          i.memoizedState !== null ? S._visibility & 2 ? Ku(
            n,
            i,
            f,
            c,
            a
          ) : Za(
            n,
            i
          ) : (S._visibility |= 2, Ku(
            n,
            i,
            f,
            c,
            a
          )), a && y & 2048 && Hc(
            i.alternate,
            i
          );
          break;
        case 24:
          Ku(
            n,
            i,
            f,
            c,
            a
          ), a && y & 2048 && qc(i.alternate, i);
          break;
        default:
          Ku(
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
        var e = l, u = t, a = u.flags;
        switch (u.tag) {
          case 22:
            Za(e, u), a & 2048 && Hc(
              u.alternate,
              u
            );
            break;
          case 24:
            Za(e, u), a & 2048 && qc(u.alternate, u);
            break;
          default:
            Za(e, u);
        }
        t = t.sibling;
      }
  }
  var mu = 8192;
  function vu(l, t, e) {
    if (l.subtreeFlags & mu)
      for (l = l.child; l !== null; )
        Bd(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Bd(l, t, e) {
    switch (l.tag) {
      case 26:
        vu(
          l,
          t,
          e
        ), l.flags & mu && (l.memoizedState !== null ? _h(
          e,
          Gt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Zm(e, l)));
        break;
      case 5:
        vu(
          l,
          t,
          e
        ), l.flags & mu && (l = l.stateNode, (t & 335544128) === t && Zm(e, l));
        break;
      case 3:
      case 4:
        var u = Gt;
        Gt = Ia(l.stateNode.containerInfo), vu(
          l,
          t,
          e
        ), Gt = u;
        break;
      case 22:
        l.memoizedState === null && (u = l.alternate, u !== null && u.memoizedState !== null ? (u = mu, mu = 16777216, vu(
          l,
          t,
          e
        ), mu = u) : vu(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & mu) !== 0 && (u = l.memoizedProps.name, u != null && u !== "auto")) {
          var a = l.stateNode;
          a.paired = null, Tt === null && (Tt = /* @__PURE__ */ new Map()), Tt.set(u, a);
        }
        vu(
          l,
          t,
          e
        );
        break;
      default:
        vu(
          l,
          t,
          e
        );
    }
  }
  function xd(l) {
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
        for (var e = 0; e < t.length; e++) {
          var u = t[e];
          Ll = u, Gd(
            u,
            l
          );
        }
      xd(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Yd(l), l = l.sibling;
  }
  function Yd(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        La(l), l.flags & 2048 && Be(9, l, l.return);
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
        for (var e = 0; e < t.length; e++) {
          var u = t[e];
          Ll = u, Gd(
            u,
            l
          );
        }
      xd(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Be(8, t, t.return), yi(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, yi(t));
          break;
        default:
          yi(t);
      }
      l = l.sibling;
    }
  }
  function Gd(l, t) {
    for (; Ll !== null; ) {
      var e = Ll;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Be(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var u = e.memoizedState.cachePool.pool;
            u != null && u.refCount++;
          }
          break;
        case 24:
          Da(e.memoizedState.cache);
      }
      if (u = e.child, u !== null) u.return = e, Ll = u;
      else
        l: for (e = l; Ll !== null; ) {
          u = Ll;
          var a = u.sibling, n = u.return;
          if (pd(u), u === e) {
            Ll = null;
            break l;
          }
          if (a !== null) {
            a.return = n, Ll = a;
            break l;
          }
          Ll = n;
        }
    }
  }
  var vy = {
    getCacheForType: function(l) {
      var t = $l(Rl), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return $l(Rl).controller.signal;
    }
  }, yy = typeof WeakMap == "function" ? WeakMap : Map, il = 0, gl = null, F = null, k = 0, rl = 0, Et = null, Ye = !1, wu = !1, jc = !1, Se = 0, Dl = 0, Ge = 0, yu = 0, hi = 0, zt = 0, Ju = 0, Ka = null, dt = null, Bc = !1, gi = 0, Qd = 0, Si = 1 / 0, _i = null, Qe = null, Ol = 0, Xt = null, hu = null, ee = 0, xc = 0, Yc = null, Xd = null, $u = null, Wu = null, Fu = null, wa = 0, bi = null;
  function Nt() {
    return (il & 2) !== 0 && k !== 0 ? k & -k : R.T !== null ? $c() : Zs();
  }
  function Vd() {
    if (zt === 0)
      if ((k & 536870912) === 0 || J) {
        var l = vn;
        vn <<= 1, (vn & 3932160) === 0 && (vn = 262144), zt = l;
      } else zt = 536870912;
    return l = Wl.current, l !== null && (l.flags |= 32), zt;
  }
  function Iu(l, t) {
    if (t != null) {
      var e = l.stateNode, u = e.ref;
      u === null && (u = e.ref = Em(
        ce(l.memoizedProps, e)
      )), Wu === null && (Wu = []), Wu.push(t.bind(null, u));
    }
  }
  function mt(l, t, e) {
    (l === gl && (rl === 2 || rl === 9) || l.cancelPendingCommit !== null) && (ku(l, 0), Xe(
      l,
      k,
      zt,
      !1
    )), ma(l, e), ((il & 2) === 0 || l !== gl) && (l === gl && ((il & 2) === 0 && (yu |= e), Dl === 4 && Xe(
      l,
      k,
      zt,
      !1
    )), ue(l));
  }
  function Zd(l, t, e) {
    if ((il & 6) !== 0) throw Error(r(327));
    var u = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || da(l, t), a = u ? Sy(l, t) : Qc(l, t, !0), n = u;
    do {
      if (a === 0) {
        wu && !u && Xe(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !hy(e)) {
          a = Qc(l, t, !1), n = !1;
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
              if (c && (ku(f, i).flags |= 256), i = Qc(
                f,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (jc && !c) {
                  f.errorRecoveryDisabledLanes |= n, yu |= n, a = 4;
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
          ku(l, 0), Xe(l, t, 0, !0);
          break;
        }
        l: {
          switch (u = l, n = a, n) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Xe(
                u,
                t,
                zt,
                !Ye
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
          if ((t & 62914560) === t && (a = gi + 300 - yt(), 10 < a)) {
            if (Xe(
              u,
              t,
              zt,
              !Ye
            ), hn(u, 0, !0) !== 0) break l;
            ee = t, u.timeoutHandle = ns(
              Ld.bind(
                null,
                u,
                e,
                dt,
                _i,
                Bc,
                t,
                zt,
                yu,
                Ju,
                Ye,
                n,
                "Throttled",
                -0,
                0
              ),
              a
            );
            break l;
          }
          Ld(
            u,
            e,
            dt,
            _i,
            Bc,
            t,
            zt,
            yu,
            Ju,
            Ye,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ue(l);
  }
  function Ld(l, t, e, u, a, n, i, f, c, y, S, E, m, g) {
    l.timeoutHandle = -1;
    var O = t.subtreeFlags, C = (n & 335544064) === n;
    if (E = null, (C || O & 8192 || (O & 16785408) === 16785408) && (E = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Jt
    }, Tt = null, Bd(
      t,
      n,
      E
    ), C && (O = E, C = l.containerInfo, C = (C.nodeType === 9 ? C : C.ownerDocument).__reactViewTransition, C != null && (O.count++, O.waitingForViewTransition = !0, O = ln.bind(O), C.finished.then(O, O))), O = (n & 62914560) === n ? gi - yt() : (n & 4194048) === n ? Qd - yt() : 0, O = bh(
      E,
      O
    ), O !== null)) {
      ee = n, l.cancelPendingCommit = O(
        kd.bind(
          null,
          l,
          t,
          n,
          e,
          u,
          a,
          i,
          f,
          c,
          y,
          S,
          E,
          null,
          m,
          g
        )
      ), Xe(l, n, i, !y);
      return;
    }
    kd(
      l,
      t,
      n,
      e,
      u,
      a,
      i,
      f,
      c,
      y,
      S,
      E
    );
  }
  function hy(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var u = 0; u < e.length; u++) {
          var a = e[u], n = a.getSnapshot;
          a = a.value;
          try {
            if (!_t(n(), a)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = t.child, t.subtreeFlags & 16384 && e !== null)
        e.return = t, t = e;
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
  function Xe(l, t, e, u) {
    t = Ys(l, t), t &= ~hi, t &= ~yu, l.suspendedLanes |= t, l.pingedLanes &= ~t, u && (l.warmLanes |= t), u = l.expirationTimes;
    for (var a = t; 0 < a; ) {
      var n = 31 - gt(a), i = 1 << n;
      u[n] = -1, a &= ~i;
    }
    e !== 0 && Qs(l, e, t);
  }
  function Ti() {
    return (il & 6) === 0 ? (Ja(0), !1) : !0;
  }
  function Gc() {
    if (F !== null) {
      if (rl === 0)
        var l = F.return;
      else
        l = F, de = uu = null, Jf(l), Yu = null, Ua = 0, l = F;
      for (; l !== null; )
        md(l.alternate, l), l = l.return;
      F = null;
    }
  }
  function ku(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, Qy(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), ee = 0, Gc(), gl = l, F = e = oe(l.current, null), k = t, rl = 0, Et = null, Ye = !1, wu = da(l, t), jc = !1, Ju = zt = hi = yu = Ge = Dl = 0, dt = Ka = null, Bc = !1, Se = Ys(l, t), Mn(), e;
  }
  function Kd(l, t) {
    K = null, R.H = li, t === xu || t === Qn ? (t = ko(), rl = 3) : t === qf ? (t = ko(), rl = 4) : rl = t === cc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Et = t, F === null && (Dl = 1, ti(
      l,
      Ut(t, l.current)
    ));
  }
  function wd() {
    var l = Wl.current;
    return l === null ? !0 : (k & 4194048) === k ? et === null : (k & 62914560) === k || (k & 536870912) !== 0 ? l === et : !1;
  }
  function Jd() {
    var l = R.H;
    return R.H = li, l === null ? li : l;
  }
  function $d() {
    var l = R.A;
    return R.A = vy, l;
  }
  function Ei() {
    Dl = 4, Ye || (k & 4194048) !== k && Wl.current !== null || (wu = !0), (Ge & 134217727) === 0 && (yu & 134217727) === 0 || gl === null || Xe(
      gl,
      k,
      zt,
      !1
    );
  }
  function Qc(l, t, e) {
    var u = il;
    il |= 2;
    var a = Jd(), n = $d();
    (gl !== l || k !== t) && (_i = null, ku(l, t)), t = !1;
    var i = Dl;
    l: do
      try {
        if (rl !== 0 && F !== null) {
          var f = F, c = Et;
          switch (rl) {
            case 8:
              Gc(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Wl.current === null && (t = !0);
              var y = rl;
              if (rl = 0, Et = null, Pu(l, f, c, y), e && wu) {
                i = 0;
                break l;
              }
              break;
            default:
              y = rl, rl = 0, Et = null, Pu(l, f, c, y);
          }
        }
        gy(), i = Dl;
        break;
      } catch (S) {
        Kd(l, S);
      }
    while (!0);
    return t && l.shellSuspendCounter++, de = uu = null, il = u, R.H = a, R.A = n, F === null && (gl = null, k = 0, Mn()), i;
  }
  function gy() {
    for (; F !== null; ) Wd(F);
  }
  function Sy(l, t) {
    var e = il;
    il |= 2;
    var u = Jd(), a = $d();
    gl !== l || k !== t ? (_i = null, Si = yt() + 500, ku(l, t)) : wu = da(
      l,
      t
    );
    l: do
      try {
        if (rl !== 0 && F !== null) {
          t = F;
          var n = Et;
          t: switch (rl) {
            case 1:
              rl = 0, Et = null, Pu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Fo(n)) {
                rl = 0, Et = null, Fd(t);
                break;
              }
              t = function() {
                rl !== 2 && rl !== 9 || gl !== l || (rl = 7), ue(l);
              }, n.then(t, t);
              break l;
            case 3:
              rl = 7;
              break l;
            case 4:
              rl = 5;
              break l;
            case 7:
              Fo(n) ? (rl = 0, Et = null, Fd(t)) : (rl = 0, Et = null, Pu(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (F.tag) {
                case 26:
                  i = F.memoizedState;
                case 5:
                case 27:
                  var f = F;
                  if (i ? Xm(i) : f.stateNode.complete) {
                    rl = 0, Et = null;
                    var c = f.sibling;
                    if (c !== null) F = c;
                    else {
                      var y = f.return;
                      y !== null ? (F = y, zi(y)) : F = null;
                    }
                    break t;
                  }
              }
              rl = 0, Et = null, Pu(l, t, n, 5);
              break;
            case 6:
              rl = 0, Et = null, Pu(l, t, n, 6);
              break;
            case 8:
              Gc(), Dl = 6;
              break l;
            default:
              throw Error(r(462));
          }
        }
        _y();
        break;
      } catch (S) {
        Kd(l, S);
      }
    while (!0);
    return de = uu = null, R.H = u, R.A = a, il = e, F !== null ? 0 : (gl = null, k = 0, Mn(), Dl);
  }
  function _y() {
    for (; F !== null && !B0(); )
      Wd(F);
  }
  function Wd(l) {
    var t = rd(l.alternate, l, Se);
    l.memoizedProps = l.pendingProps, t === null ? zi(l) : F = t;
  }
  function Fd(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = ad(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          k
        );
        break;
      case 11:
        t = ad(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          k
        );
        break;
      case 5:
        Jf(t);
        var u = t;
        u === Vl && (J ? (jn(u), u.tag === 5 && u.stateNode != null && (_l = u.stateNode)) : (jn(u), J = !0));
      default:
        md(e, t), t = F = Go(t, Se), t = rd(e, t, Se);
    }
    l.memoizedProps = l.pendingProps, t === null ? zi(l) : F = t;
  }
  function Pu(l, t, e, u) {
    de = uu = null, Jf(t), Yu = null, Ua = 0;
    var a = t.return;
    try {
      if (iy(
        l,
        a,
        t,
        e,
        k
      )) {
        Dl = 1, ti(
          l,
          Ut(e, l.current)
        ), F = null;
        return;
      }
    } catch (n) {
      if (a !== null) throw F = a, n;
      Dl = 1, ti(
        l,
        Ut(e, l.current)
      ), F = null;
      return;
    }
    t.flags & 32768 ? (J || u === 1 ? l = !0 : wu || (k & 536870912) !== 0 ? l = !1 : (Ye = l = !0, (u === 2 || u === 9 || u === 3 || u === 6) && (u = Wl.current, u !== null && u.tag === 13 && (u.flags |= 16384))), Id(t, l)) : zi(t);
  }
  function zi(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Id(
          t,
          Ye
        );
        return;
      }
      l = t.return;
      var e = oy(
        t.alternate,
        t,
        Se
      );
      if (e !== null) {
        F = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        F = t;
        return;
      }
      F = t = l;
    } while (t !== null);
    Dl === 0 && (Dl = 5);
  }
  function Id(l, t) {
    do {
      var e = ry(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, F = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        F = l;
        return;
      }
      F = l = e;
    } while (l !== null);
    Dl = 6, F = null;
  }
  function kd(l, t, e, u, a, n, i, f, c, y, S, E) {
    l.cancelPendingCommit = null;
    do
      Ni();
    while (Ol !== 0);
    if ((il & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === l.current) throw Error(r(177));
      l === gl && (F = gl = null, k = 0), hu = t, Xt = l, ee = e, Yc = a, Xd = u, by(
        l,
        t,
        e,
        i,
        f,
        c,
        E
      );
    }
  }
  function by(l, t, e, u, a, n, i) {
    var f = t.lanes | t.childLanes;
    if (xc = f, f |= Tf, w0(
      l,
      e,
      f,
      u,
      a,
      n
    ), Wu = null, (e & 335544064) === e ? (Fu = $v(l), u = 10262) : (Fu = null, u = 10256), (t.subtreeFlags & u) !== 0 || (t.flags & u) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, Ay(dn, function() {
      return Lc(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), si = !1, u = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || u) {
      u = R.T, R.T = null, a = V.p, V.p = 2, n = il, il |= 4;
      try {
        dy(l, t, e);
      } finally {
        il = n, V.p = a, R.T = u;
      }
    }
    Ol = 1, si ? $u = wy(
      i,
      l.containerInfo,
      Fu,
      Xc,
      Vc,
      Ey,
      Zc,
      Lc,
      Ty
    ) : (Xc(), Vc(), Zc());
  }
  function Ty(l) {
    if (Ol !== 0) {
      var t = Xt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function Ey() {
    Ol === 3 && (Ol = 0, qd(hu, Xt), Ol = 4);
  }
  function Xc() {
    if (Ol === 1) {
      Ol = 0;
      var l = Xt, t = hu, e = ee, u = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || u) {
        u = R.T, R.T = null;
        var a = V.p;
        V.p = 2;
        var n = il;
        il |= 4;
        try {
          Va = di = !1, Rd(t, l, e), e = es;
          var i = Mo(l.containerInfo), f = e.focusedElem, c = e.selectionRange;
          if (i !== f && f && f.ownerDocument && po(
            f.ownerDocument.documentElement,
            f
          )) {
            if (c !== null && hf(f)) {
              var y = c.start, S = c.end;
              if (S === void 0 && (S = y), "selectionStart" in f)
                f.selectionStart = y, f.selectionEnd = Math.min(
                  S,
                  f.value.length
                );
              else {
                var E = f.ownerDocument || document, m = E && E.defaultView || window;
                if (m.getSelection) {
                  var g = m.getSelection(), O = f.textContent.length, C = Math.min(c.start, O), w = c.end === void 0 ? C : Math.min(c.end, O);
                  !g.extend && C > w && (i = w, w = C, C = i);
                  var v = Do(
                    f,
                    C
                  ), s = Do(
                    f,
                    w
                  );
                  if (v && s && (g.rangeCount !== 1 || g.anchorNode !== v.node || g.anchorOffset !== v.offset || g.focusNode !== s.node || g.focusOffset !== s.offset)) {
                    var h = E.createRange();
                    h.setStart(v.node, v.offset), g.removeAllRanges(), C > w ? (g.addRange(h), g.extend(s.node, s.offset)) : (h.setEnd(s.node, s.offset), g.addRange(h));
                  }
                }
              }
            }
            for (E = [], g = f; g = g.parentNode; )
              g.nodeType === 1 && E.push({
                element: g,
                left: g.scrollLeft,
                top: g.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < E.length; f++) {
              var T = E[f];
              T.element.scrollLeft = T.left, T.element.scrollTop = T.top;
            }
          }
          fa = !!ts, es = ts = null;
        } finally {
          il = n, V.p = a, R.T = u;
        }
      }
      l.current = t, Ol = 2;
    }
  }
  function Vc() {
    if (Ol === 2) {
      Ol = 0;
      var l = Xt, t = hu, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = R.T, R.T = null;
        var u = V.p;
        V.p = 2;
        var a = il;
        il |= 4;
        try {
          Ad(l, t.alternate, t);
        } finally {
          il = a, V.p = u, R.T = e;
        }
      }
      Ol = 3;
    }
  }
  function Zc() {
    if (Ol === 4 || Ol === 3) {
      Ol = 0;
      var l = $u;
      $u = null, x0();
      var t = Xt, e = hu, u = ee, a = Xd, n = (u & 335544064) === u ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Ol = 5 : (Ol = 0, hu = Xt = null, Pd(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Qe = null), Ii(u), e = e.stateNode, ht && typeof ht.onCommitFiberRoot == "function")
        try {
          ht.onCommitFiberRoot(
            ra,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        e = R.T, n = V.p, V.p = 2, R.T = null;
        try {
          for (var i = t.onRecoverableError, f = 0; f < a.length; f++) {
            var c = a[f];
            i(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          R.T = e, V.p = n;
        }
      }
      if (a = Wu, i = Fu, Fu = null, a !== null && (Wu = null, i === null && (i = []), l !== null))
        for (c = 0; c < a.length; c++)
          e = (0, a[c])(
            i
          ), e !== void 0 && l.finished.finally(e);
      (ee & 3) !== 0 && Ni(), ue(t), n = t.pendingLanes, (u & 261930) !== 0 && (n & 42) !== 0 ? t === bi ? wa++ : (wa = 0, bi = t) : (wa = 0, bi = null), Ja(0);
    }
  }
  function Pd(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Da(t)));
  }
  function Ni() {
    return $u !== null && ($u.skipTransition(), $u = null), Xc(), Vc(), Zc(), Lc();
  }
  function Lc() {
    if (Ol !== 5) return !1;
    var l = Xt, t = xc;
    xc = 0;
    var e = Ii(ee), u = R.T, a = V.p;
    try {
      V.p = 32 > e ? 32 : e, R.T = null, e = Yc, Yc = null;
      var n = Xt, i = ee;
      if (Ol = 0, hu = Xt = null, ee = 0, (il & 6) !== 0) throw Error(r(331));
      var f = il;
      if (il |= 4, Yd(n.current), jd(
        n,
        n.current,
        i,
        e
      ), il = f, Ja(0, !1), ht && typeof ht.onPostCommitFiberRoot == "function")
        try {
          ht.onPostCommitFiberRoot(ra, n);
        } catch {
        }
      return !0;
    } finally {
      V.p = a, R.T = u, Pd(l, t);
    }
  }
  function lm(l, t, e) {
    t = Ut(e, t), t = fc(l.stateNode, t, 2), l = Re(l, t, 2), l !== null && (ma(l, 2), ue(l));
  }
  function dl(l, t, e) {
    if (l.tag === 3)
      lm(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          lm(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var u = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof u.componentDidCatch == "function" && (Qe === null || !Qe.has(u))) {
            l = Ut(e, l), e = Fr(2), u = Re(t, e, 2), u !== null && (Ir(
              e,
              u,
              t,
              l
            ), ma(u, 2), ue(u));
            break;
          }
        }
        t = t.return;
      }
  }
  function Kc(l, t, e) {
    var u = l.pingCache;
    if (u === null) {
      u = l.pingCache = new yy();
      var a = /* @__PURE__ */ new Set();
      u.set(t, a);
    } else
      a = u.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), u.set(t, a));
    a.has(e) || (jc = !0, a.add(e), l = zy.bind(null, l, t, e), t.then(l, l));
  }
  function zy(l, t, e) {
    var u = l.pingCache;
    u !== null && u.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, gl === l && (k & e) === e && ((Dl === 4 || Dl === 3 && (k & 62914560) === k && 300 > yt() - gi) && (il & 2) === 0 ? ku(l, 0) : hi |= e, Ju === k && (Ju = 0)), ue(l);
  }
  function tm(l, t) {
    t === 0 && (t = Gs()), l = lu(l, t), l !== null && (ma(l, t), ue(l));
  }
  function Ny(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), tm(l, e);
  }
  function Oy(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var u = l.stateNode, a = l.memoizedState;
        a !== null && (e = a.retryLane);
        break;
      case 19:
        u = l.stateNode;
        break;
      case 22:
        u = l.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    u !== null && u.delete(t), tm(l, e);
  }
  function Ay(l, t) {
    return Ji(l, t);
  }
  var la = null, ta = null, wc = !1, Oi = !1, Jc = !1, Ve = 0;
  function ue(l) {
    l !== ta && l.next === null && (ta === null ? la = ta = l : ta = ta.next = l), Oi = !0, wc || (wc = !0, py());
  }
  function Ja(l, t) {
    if (!Jc && Oi) {
      Jc = !0;
      do
        for (var e = !1, u = la; u !== null; ) {
          if (l !== 0) {
            var a = u.pendingLanes;
            if (a === 0) var n = 0;
            else {
              var i = u.suspendedLanes, f = u.pingedLanes;
              n = (1 << 31 - gt(42 | l) + 1) - 1, n &= a & ~(i & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, nm(u, n));
          } else
            n = k, n = hn(
              u,
              u === gl ? n : 0,
              u.cancelPendingCommit !== null || u.timeoutHandle !== -1
            ), (n & 3) === 0 || da(u, n) || (e = !0, nm(u, n));
          u = u.next;
        }
      while (e);
      Jc = !1;
    }
  }
  function Dy() {
    em();
  }
  function em() {
    Oi = wc = !1;
    var l = 0;
    Ve !== 0 && Gy() && (l = Ve);
    for (var t = yt(), e = null, u = la; u !== null; ) {
      var a = u.next, n = um(u, t);
      n === 0 ? (u.next = null, e === null ? la = a : e.next = a, a === null && (ta = e)) : (e = u, (l !== 0 || (n & 3) !== 0) && (Oi = !0)), u = a;
    }
    Ol !== 0 && Ol !== 5 || Ja(l), Ve !== 0 && (Ve = 0);
  }
  function um(l, t) {
    for (var e = l.suspendedLanes, u = l.pingedLanes, a = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - gt(n), f = 1 << i, c = a[i];
      c === -1 ? ((f & e) === 0 || (f & u) !== 0) && (a[i] = K0(f, t)) : c <= t && (l.expiredLanes |= f), n &= ~f;
    }
    if (t = gl, e = k, e = hn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), u = l.callbackNode, e === 0 || l === t && (rl === 2 || rl === 9) || l.cancelPendingCommit !== null)
      return u !== null && u !== null && $i(u), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || da(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (u !== null && $i(u), Ii(e)) {
        case 2:
        case 8:
          e = Bs;
          break;
        case 32:
          e = dn;
          break;
        case 268435456:
          e = xs;
          break;
        default:
          e = dn;
      }
      return u = am.bind(null, l), e = Ji(e, u), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return u !== null && u !== null && $i(u), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function am(l, t) {
    if (Ol !== 0 && Ol !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (Ni() && l.callbackNode !== e)
      return null;
    var u = k;
    return u = hn(
      l,
      l === gl ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), u === 0 ? null : (Zd(l, u, t), um(l, yt()), l.callbackNode != null && l.callbackNode === e ? am.bind(null, l) : null);
  }
  function nm(l, t) {
    if (Ni()) return null;
    Zd(l, t, !0);
  }
  function py() {
    Xy(function() {
      (il & 6) !== 0 ? Ji(
        js,
        Dy
      ) : em();
    });
  }
  function $c() {
    if (Ve === 0) {
      var l = iu;
      l === 0 && (l = mn, mn <<= 1, (mn & 261888) === 0 && (mn = 256)), Ve = l;
    }
    return Ve;
  }
  function im(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Tn(l);
  }
  function My(l, t, e, u, a) {
    if (t === "submit" && e && e.stateNode === a) {
      var n = im(
        (a[ct] || null).action
      ), i = u.submitter;
      i && (t = (t = i[ct] || null) ? im(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var f = new On(
        "action",
        "action",
        null,
        u,
        a
      );
      l.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (u.defaultPrevented) {
                if (Ve !== 0) {
                  var c = new FormData(a, i);
                  ec(
                    e,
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
                typeof n == "function" && (f.preventDefault(), c = new FormData(a, i), ec(
                  e,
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
  for (var Wc = 0; Wc < bf.length; Wc++) {
    var Fc = bf[Wc], Uy = Fc.toLowerCase(), Cy = Fc[0].toUpperCase() + Fc.slice(1);
    xt(
      Uy,
      "on" + Cy
    );
  }
  xt(Ro, "onAnimationEnd"), xt(Ho, "onAnimationIteration"), xt(qo, "onAnimationStart"), xt("dblclick", "onDoubleClick"), xt("focusin", "onFocus"), xt("focusout", "onBlur"), xt(Qv, "onTransitionRun"), xt(Xv, "onTransitionStart"), xt(Vv, "onTransitionCancel"), xt(jo, "onTransitionEnd"), zu("onMouseEnter", ["mouseout", "mouseover"]), zu("onMouseLeave", ["mouseout", "mouseover"]), zu("onPointerEnter", ["pointerout", "pointerover"]), zu("onPointerLeave", ["pointerout", "pointerover"]), Ie(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ie(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ie("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ie(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ie(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ie(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var $a = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Ry = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($a)
  );
  function fm(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var u = l[e], a = u.event;
      u = u.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = u.length - 1; 0 <= i; i--) {
            var f = u[i], c = f.instance, y = f.currentTarget;
            if (f = f.listener, c !== n && a.isPropagationStopped())
              break l;
            n = f, a.currentTarget = y;
            try {
              n(a);
            } catch (S) {
              pn(S);
            }
            a.currentTarget = null, n = c;
          }
        else
          for (i = 0; i < u.length; i++) {
            if (f = u[i], c = f.instance, y = f.currentTarget, f = f.listener, c !== n && a.isPropagationStopped())
              break l;
            n = f, a.currentTarget = y;
            try {
              n(a);
            } catch (S) {
              pn(S);
            }
            a.currentTarget = null, n = c;
          }
      }
    }
  }
  function I(l, t) {
    var e = t[Ks];
    e === void 0 && (e = t[Ks] = /* @__PURE__ */ new Set());
    var u = l + "__bubble";
    e.has(u) || (cm(t, l, 2, !1), e.add(u));
  }
  function Ic(l, t, e) {
    var u = 0;
    t && (u |= 4), cm(
      e,
      l,
      u,
      t
    );
  }
  var Ai = "_reactListening" + Math.random().toString(36).slice(2);
  function kc(l) {
    if (!l[Ai]) {
      l[Ai] = !0, $s.forEach(function(e) {
        e !== "selectionchange" && (Ry.has(e) || Ic(e, !1, l), Ic(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Ai] || (t[Ai] = !0, Ic("selectionchange", !1, t));
    }
  }
  function cm(l, t, e, u) {
    switch (Im(t)) {
      case 2:
        var a = Nh;
        break;
      case 8:
        a = Oh;
        break;
      default:
        a = Ss;
    }
    e = a.bind(
      null,
      t,
      e,
      l
    ), a = void 0, !nf || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), u ? a !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: a
    }) : l.addEventListener(t, e, !0) : a !== void 0 ? l.addEventListener(t, e, {
      passive: a
    }) : l.addEventListener(t, e, !1);
  }
  function Pc(l, t, e, u, a) {
    var n = u;
    if ((t & 1) === 0 && (t & 2) === 0 && u !== null)
      l: for (; ; ) {
        if (u === null) return;
        var i = u.tag;
        if (i === 3 || i === 4) {
          var f = u.stateNode.containerInfo;
          if (f === a) break;
          if (i === 4)
            for (i = u.return; i !== null; ) {
              var c = i.tag;
              if ((c === 3 || c === 4) && i.stateNode.containerInfo === a)
                return;
              i = i.return;
            }
          for (; f !== null; ) {
            if (i = Fe(f), i === null) return;
            if (c = i.tag, c === 5 || c === 6 || c === 26 || c === 27) {
              u = n = i;
              continue l;
            }
            f = f.parentNode;
          }
        }
        u = u.return;
      }
    fo(function() {
      var y = n, S = uf(e), E = [];
      l: {
        var m = Bo.get(l);
        if (m !== void 0) {
          var g = On, O = l;
          switch (l) {
            case "keypress":
              if (zn(e) === 0) break l;
            case "keydown":
            case "keyup":
              g = hv;
              break;
            case "focusin":
              O = "focus", g = of;
              break;
            case "focusout":
              O = "blur", g = of;
              break;
            case "beforeblur":
            case "afterblur":
              g = of;
              break;
            case "click":
              if (e.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              g = oo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g = av;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g = Tv;
              break;
            case Ro:
            case Ho:
            case qo:
              g = fv;
              break;
            case jo:
              g = zv;
              break;
            case "scroll":
            case "scrollend":
              g = ev;
              break;
            case "wheel":
              g = Ov;
              break;
            case "copy":
            case "cut":
            case "paste":
              g = sv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g = mo;
              break;
            case "submit":
              g = _v;
              break;
            case "toggle":
            case "beforetoggle":
              g = Dv;
          }
          var C = (t & 4) !== 0, w = !C && (l === "scroll" || l === "scrollend"), v = C ? m !== null ? m + "Capture" : null : m;
          C = [];
          for (var s = y, h; s !== null; ) {
            var T = s;
            if (h = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || h === null || v === null || (T = ha(s, v), T != null && C.push(
              Wa(s, T, h)
            )), w) break;
            s = s.return;
          }
          0 < C.length && (m = new g(
            m,
            O,
            null,
            e,
            S
          ), E.push({ event: m, listeners: C }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (g = l === "mouseover" || l === "pointerover", m = l === "mouseout" || l === "pointerout", g && e !== ef && (O = e.relatedTarget || e.fromElement) && (Fe(O) || O[bu]))
            break l;
          (m || g) && (O = S.window === S ? S : (g = S.ownerDocument) ? g.defaultView || g.parentWindow : window, m ? (g = e.relatedTarget || e.toElement, m = y, g = g ? Fe(g) : null, g !== null && (w = Q(g), C = g.tag, g !== w || C !== 5 && C !== 27 && C !== 6) && (g = null)) : (m = null, g = y), m !== g && (C = oo, T = "onMouseLeave", v = "onMouseEnter", s = "mouse", (l === "pointerout" || l === "pointerover") && (C = mo, T = "onPointerLeave", v = "onPointerEnter", s = "pointer"), w = m == null ? O : ya(m), h = g == null ? O : ya(g), O = new C(
            T,
            s + "leave",
            m,
            e,
            S
          ), O.target = w, O.relatedTarget = h, T = null, Fe(S) === y && (C = new C(
            v,
            s + "enter",
            g,
            e,
            S
          ), C.target = h, C.relatedTarget = w, T = C), w = T, C = m && g ? xl(
            m,
            g,
            Hy
          ) : null, m !== null && sm(
            E,
            O,
            m,
            C,
            !1
          ), g !== null && w !== null && sm(
            E,
            w,
            g,
            C,
            !0
          )));
        }
        l: {
          if (m = y ? ya(y) : window, g = m.nodeName && m.nodeName.toLowerCase(), g === "select" || g === "input" && m.type === "file")
            var M = To;
          else if (_o(m))
            if (Eo)
              M = xv;
            else {
              M = jv;
              var P = qv;
            }
          else
            g = m.nodeName, !g || g.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? y && tf(y.elementType) && (M = To) : M = Bv;
          if (M && (M = M(l, y))) {
            bo(
              E,
              M,
              e,
              S
            );
            break l;
          }
          P && P(l, m, y);
        }
        switch (P = y ? ya(y) : window, l) {
          case "focusin":
            (_o(P) || P.contentEditable === "true") && (Mu = P, gf = y, Na = null);
            break;
          case "focusout":
            Na = gf = Mu = null;
            break;
          case "mousedown":
            Sf = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Sf = !1, Uo(E, e, S);
            break;
          case "selectionchange":
            if (Gv) break;
          case "keydown":
          case "keyup":
            Uo(E, e, S);
        }
        var q;
        if (df)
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
          pu ? go(l, e) && (G = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (G = "onCompositionStart");
        G && (vo && e.locale !== "ko" && (pu || G !== "onCompositionStart" ? G === "onCompositionEnd" && pu && (q = co()) : (ze = S, ff = "value" in ze ? ze.value : ze.textContent, pu = !0)), P = Di(y, G), 0 < P.length && (G = new ro(
          G,
          l,
          null,
          e,
          S
        ), E.push({ event: G, listeners: P }), q ? G.data = q : (q = So(e), q !== null && (G.data = q)))), (q = Mv ? Uv(l, e) : Cv(l, e)) && (G = Di(y, "onBeforeInput"), 0 < G.length && (P = new ro(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          S
        ), E.push({
          event: P,
          listeners: G
        }), P.data = q)), My(
          E,
          l,
          y,
          e,
          S
        );
      }
      fm(E, t);
    });
  }
  function Wa(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function Di(l, t) {
    for (var e = t + "Capture", u = []; l !== null; ) {
      var a = l, n = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || n === null || (a = ha(l, e), a != null && u.unshift(
        Wa(l, a, n)
      ), a = ha(l, t), a != null && u.push(
        Wa(l, a, n)
      )), l.tag === 3) return u;
      l = l.return;
    }
    return [];
  }
  function Hy(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function sm(l, t, e, u, a) {
    for (var n = t._reactName, i = []; e !== null && e !== u; ) {
      var f = e, c = f.alternate, y = f.stateNode;
      if (f = f.tag, c !== null && c === u) break;
      f !== 5 && f !== 26 && f !== 27 || y === null || (c = y, a ? (y = ha(e, n), y != null && i.unshift(
        Wa(e, y, c)
      )) : a || (y = ha(e, n), y != null && i.push(
        Wa(e, y, c)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var qy = /\r\n?/g, jy = /\u0000|\uFFFD/g;
  function om(l) {
    return (typeof l == "string" ? l : "" + l).replace(qy, `
`).replace(jy, "");
  }
  function rm(l, t) {
    return t = om(t), om(l) === t;
  }
  function ml(l, t, e, u, a, n) {
    switch (e) {
      case "children":
        if (typeof u == "string")
          t === "body" || t === "textarea" && u === "" || Ou(l, u);
        else if (typeof u == "number" || typeof u == "bigint")
          t !== "body" && Ou(l, "" + u);
        else return;
        break;
      case "className":
        bn(l, "class", u);
        break;
      case "tabIndex":
        bn(l, "tabindex", u);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        bn(l, e, u);
        break;
      case "style":
        no(l, u, n);
        return;
      case "data":
        if (t !== "object") {
          bn(l, "data", u);
          break;
        }
      case "src":
      case "href":
        if (u === "" && (t !== "a" || e !== "href")) {
          l.removeAttribute(e);
          break;
        }
        if (u == null || typeof u == "function" || typeof u == "symbol" || typeof u == "boolean") {
          l.removeAttribute(e);
          break;
        }
        u = Tn(u), l.setAttribute(e, u);
        break;
      case "action":
      case "formAction":
        if (typeof u == "function") {
          l.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (t !== "input" && ml(l, t, "name", a.name, a, null), ml(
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
        if (u == null || typeof u == "symbol" || typeof u == "boolean") {
          l.removeAttribute(e);
          break;
        }
        u = Tn(u), l.setAttribute(e, u);
        break;
      case "onClick":
        u != null && (l.onclick = Jt);
        return;
      case "onScroll":
        u != null && I("scroll", l);
        return;
      case "onScrollEnd":
        u != null && I("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (u != null) {
          if (typeof u != "object" || !("__html" in u))
            throw Error(r(61));
          if (e = u.__html, e != null) {
            if (a.children != null) throw Error(r(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "multiple":
        l.multiple = u && typeof u != "function" && typeof u != "symbol";
        break;
      case "muted":
        l.muted = u && typeof u != "function" && typeof u != "symbol";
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
        if (u == null || typeof u == "function" || typeof u == "boolean" || typeof u == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        e = Tn(u), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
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
        u != null && typeof u != "function" && typeof u != "symbol" ? l.setAttribute(e, u) : l.removeAttribute(e);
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
        u && typeof u != "function" && typeof u != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
        break;
      case "capture":
      case "download":
        u === !0 ? l.setAttribute(e, "") : u !== !1 && u != null && typeof u != "function" && typeof u != "symbol" ? l.setAttribute(e, u) : l.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        u != null && typeof u != "function" && typeof u != "symbol" && !isNaN(u) && 1 <= u ? l.setAttribute(e, u) : l.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        u == null || typeof u == "function" || typeof u == "symbol" || isNaN(u) ? l.removeAttribute(e) : l.setAttribute(e, u);
        break;
      case "popover":
        I("beforetoggle", l), I("toggle", l), _n(l, "popover", u);
        break;
      case "xlinkActuate":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          u
        );
        break;
      case "xlinkArcrole":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          u
        );
        break;
      case "xlinkRole":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          u
        );
        break;
      case "xlinkShow":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          u
        );
        break;
      case "xlinkTitle":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          u
        );
        break;
      case "xlinkType":
        ie(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          u
        );
        break;
      case "xmlBase":
        ie(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          u
        );
        break;
      case "xmlLang":
        ie(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          u
        );
        break;
      case "xmlSpace":
        ie(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          u
        );
        break;
      case "is":
        _n(l, "is", u);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = lv.get(e) || e, _n(l, e, u);
        else return;
    }
    nl = !0;
  }
  function ls(l, t, e, u, a, n) {
    switch (e) {
      case "style":
        no(l, u, n);
        return;
      case "dangerouslySetInnerHTML":
        if (u != null) {
          if (typeof u != "object" || !("__html" in u))
            throw Error(r(61));
          if (e = u.__html, e != null) {
            if (a.children != null) throw Error(r(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof u == "string") Ou(l, u);
        else if (typeof u == "number" || typeof u == "bigint")
          Ou(l, "" + u);
        else return;
        break;
      case "onScroll":
        u != null && I("scroll", l);
        return;
      case "onScrollEnd":
        u != null && I("scrollend", l);
        return;
      case "onClick":
        u != null && (l.onclick = Jt);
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
        if (!Ws.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (a = e.endsWith("Capture"), n = e.slice(2, a ? e.length - 7 : void 0), t = l[ct] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, a), typeof u == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, u, a);
              break l;
            }
            nl = !0, e in l ? l[e] = u : u === !0 ? l.setAttribute(e, "") : _n(l, e, u);
          }
        return;
    }
    nl = !0;
  }
  function kl(l, t, e) {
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
        I("error", l), I("load", l);
        var u = !1, a = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  u = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  ml(l, t, n, i, e, null);
              }
          }
        a && ml(l, t, "srcSet", e.srcSet, e, null), u && ml(l, t, "src", e.src, e, null);
        return;
      case "input":
        I("invalid", l);
        var f = n = i = a = null, c = null, y = null;
        for (u in e)
          if (e.hasOwnProperty(u)) {
            var S = e[u];
            if (S != null)
              switch (u) {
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
                  ml(l, t, u, S, e, null);
              }
          }
        to(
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
        I("invalid", l), u = i = n = null;
        for (a in e)
          if (e.hasOwnProperty(a) && (f = e[a], f != null))
            switch (a) {
              case "value":
                n = f;
                break;
              case "defaultValue":
                i = f;
                break;
              case "multiple":
                u = f;
              default:
                ml(l, t, a, f, e, null);
            }
        t = n, e = i, l.multiple = !!u, t != null ? Nu(l, !!u, t, !1) : e != null && Nu(l, !!u, e, !0);
        return;
      case "textarea":
        I("invalid", l), n = a = u = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (f = e[i], f != null))
            switch (i) {
              case "value":
                u = f;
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
                ml(l, t, i, f, e, null);
            }
        uo(l, u, a, n);
        return;
      case "option":
        for (c in e)
          e.hasOwnProperty(c) && (u = e[c], u != null) && (c === "selected" ? l.selected = u && typeof u != "function" && typeof u != "symbol" : ml(l, t, c, u, e, null));
        return;
      case "dialog":
        I("beforetoggle", l), I("toggle", l), I("cancel", l), I("close", l);
        break;
      case "iframe":
      case "object":
        I("load", l);
        break;
      case "video":
      case "audio":
        for (u = 0; u < $a.length; u++)
          I($a[u], l);
        break;
      case "image":
        I("error", l), I("load", l);
        break;
      case "details":
        I("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        I("error", l), I("load", l);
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
        for (y in e)
          if (e.hasOwnProperty(y) && (u = e[y], u != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                ml(l, t, y, u, e, null);
            }
        return;
      default:
        if (tf(t)) {
          for (S in e)
            e.hasOwnProperty(S) && (u = e[S], u !== void 0 && ls(
              l,
              t,
              S,
              u,
              e,
              void 0
            ));
          return;
        }
    }
    for (f in e)
      e.hasOwnProperty(f) && (u = e[f], u != null && ml(l, t, f, u, e, null));
  }
  var By = {};
  function xy(l, t, e, u) {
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
        for (g in e) {
          var E = e[g];
          if (e.hasOwnProperty(g) && E != null)
            switch (g) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                c = E;
              default:
                u.hasOwnProperty(g) || ml(l, t, g, null, u, E);
            }
        }
        for (var m in u) {
          var g = u[m];
          if (E = e[m], u.hasOwnProperty(m) && (g != null || E != null))
            switch (m) {
              case "type":
                g !== E && (nl = !0), n = g;
                break;
              case "name":
                g !== E && (nl = !0), a = g;
                break;
              case "checked":
                g !== E && (nl = !0), y = g;
                break;
              case "defaultChecked":
                g !== E && (nl = !0), S = g;
                break;
              case "value":
                g !== E && (nl = !0), i = g;
                break;
              case "defaultValue":
                g !== E && (nl = !0), f = g;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(r(137, t));
                break;
              default:
                g !== E && ml(
                  l,
                  t,
                  m,
                  g,
                  u,
                  E
                );
            }
        }
        Pi(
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
        g = i = f = m = null;
        for (n in e)
          if (c = e[n], e.hasOwnProperty(n) && c != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                g = c;
              default:
                u.hasOwnProperty(n) || ml(
                  l,
                  t,
                  n,
                  null,
                  u,
                  c
                );
            }
        for (a in u)
          if (n = u[a], c = e[a], u.hasOwnProperty(a) && (n != null || c != null))
            switch (a) {
              case "value":
                n !== c && (nl = !0), m = n;
                break;
              case "defaultValue":
                n !== c && (nl = !0), f = n;
                break;
              case "multiple":
                n !== c && (nl = !0), i = n;
              default:
                n !== c && ml(
                  l,
                  t,
                  a,
                  n,
                  u,
                  c
                );
            }
        t = f, e = i, u = g, m != null ? Nu(l, !!e, m, !1) : !!u != !!e && (t != null ? Nu(l, !!e, t, !0) : Nu(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        g = m = null;
        for (f in e)
          if (a = e[f], e.hasOwnProperty(f) && a != null && !u.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                ml(l, t, f, null, u, a);
            }
        for (i in u)
          if (a = u[i], n = e[i], u.hasOwnProperty(i) && (a != null || n != null))
            switch (i) {
              case "value":
                a !== n && (nl = !0), m = a;
                break;
              case "defaultValue":
                a !== n && (nl = !0), g = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(r(91));
                break;
              default:
                a !== n && ml(l, t, i, a, u, n);
            }
        eo(l, m, g);
        return;
      case "option":
        for (var O in e)
          m = e[O], e.hasOwnProperty(O) && m != null && !u.hasOwnProperty(O) && (O === "selected" ? l.selected = !1 : ml(
            l,
            t,
            O,
            null,
            u,
            m
          ));
        for (c in u)
          m = u[c], g = e[c], u.hasOwnProperty(c) && m !== g && (m != null || g != null) && (c === "selected" ? (m !== g && (nl = !0), l.selected = m && typeof m != "function" && typeof m != "symbol") : ml(
            l,
            t,
            c,
            m,
            u,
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
        for (var C in e)
          m = e[C], e.hasOwnProperty(C) && m != null && !u.hasOwnProperty(C) && ml(l, t, C, null, u, m);
        for (y in u)
          if (m = u[y], g = e[y], u.hasOwnProperty(y) && m !== g && (m != null || g != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null)
                  throw Error(r(137, t));
                break;
              default:
                ml(
                  l,
                  t,
                  y,
                  m,
                  u,
                  g
                );
            }
        return;
      default:
        if (tf(t)) {
          for (var w in e)
            m = e[w], e.hasOwnProperty(w) && m !== void 0 && !u.hasOwnProperty(w) && ls(
              l,
              t,
              w,
              void 0,
              u,
              m
            );
          for (S in u)
            m = u[S], g = e[S], !u.hasOwnProperty(S) || m === g || m === void 0 && g === void 0 || ls(
              l,
              t,
              S,
              m,
              u,
              g
            );
          return;
        }
    }
    for (var v in e)
      m = e[v], e.hasOwnProperty(v) && m != null && !u.hasOwnProperty(v) && ml(l, t, v, null, u, m);
    for (E in u)
      m = u[E], g = e[E], !u.hasOwnProperty(E) || m === g || m == null && g == null || ml(l, t, E, m, u, g);
  }
  function dm(l) {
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
  function Yy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), u = 0; u < e.length; u++) {
        var a = e[u], n = a.transferSize, i = a.initiatorType, f = a.duration;
        if (n && f && dm(i)) {
          for (i = 0, f = a.responseEnd, u += 1; u < e.length; u++) {
            var c = e[u], y = c.startTime;
            if (y > f) break;
            var S = c.transferSize, E = c.initiatorType;
            S && dm(E) && (c = c.responseEnd, i += S * (c < f ? 1 : (f - y) / (c - y)));
          }
          if (--u, t += 8 * (n + i) / (a.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var ts = null, es = null;
  function Fa(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function mm(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function vm(l, t) {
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
  function ym(l, t, e, u) {
    return e = Fa(
      e
    ).createElement(l), e[Jl] = u, e[ct] = t, kl(e, l, t), Xl(e), e;
  }
  function us(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var as = null;
  function Gy() {
    var l = window.event;
    return l && l.type === "popstate" ? l === as ? !1 : (as = l, !0) : (as = null, !1);
  }
  var ns = typeof setTimeout == "function" ? setTimeout : void 0, Qy = typeof clearTimeout == "function" ? clearTimeout : void 0, hm = typeof Promise == "function" ? Promise : void 0, gm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ns, Xy = typeof queueMicrotask == "function" ? queueMicrotask : typeof hm < "u" ? function(l) {
    return hm.resolve(null).then(l).catch(Vy);
  } : ns;
  function Vy(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Ze(l) {
    return l === "head";
  }
  function Sm(l, t) {
    var e = t, u = 0;
    do {
      var a = e.nextSibling;
      if (l.removeChild(e), a && a.nodeType === 8)
        if (e = a.data, e === "/$" || e === "/&") {
          if (u === 0) {
            l.removeChild(a), ca(t);
            return;
          }
          u--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          u++;
        else if (e === "html")
          ms(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, ms(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, f = n.nodeName;
            n[va] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && ms(l.ownerDocument.body);
      e = a;
    } while (e);
    ca(t);
  }
  function _m(l, t) {
    var e = l;
    l = 0;
    do {
      var u = e.nextSibling;
      if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), u && u.nodeType === 8)
        if (e = u.data, e === "/$") {
          if (l === 0) break;
          l--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
      e = u;
    } while (e);
  }
  function bm(l, t, e) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, e != null && (l.style.viewTransitionClass = e), e = getComputedStyle(l), e.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var u = 1;
      else
        for (var a = u = 0; a < t.length; a++) {
          var n = t[a];
          0 < n.width && 0 < n.height && u++;
        }
      u === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + e.paddingTop, l.marginBottom = "-" + e.paddingBottom);
    }
  }
  function Tm(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Zy(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function is(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return Zy(t, e, l);
  }
  function Ly(l) {
    return l.documentElement.clientHeight;
  }
  function Ky(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function wy(l, t, e, u, a, n, i, f, c) {
    var y = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var S = y.startViewTransition({
        update: function() {
          var m = y.defaultView, g = m.navigation && m.navigation.transition, O = y.fonts.status;
          u();
          var C = [];
          if (O === "loaded" && (Ly(y), y.fonts.status === "loading" && C.push(y.fonts.ready)), O = C.length, l !== null)
            for (var w = l.suspenseyImages, v = 0, s = 0; s < w.length; s++) {
              var h = w[s];
              if (!h.complete) {
                var T = h.getBoundingClientRect();
                if (0 < T.bottom && 0 < T.right && T.top < m.innerHeight && T.left < m.innerWidth) {
                  if (v += Vm(h), v > Ui) {
                    C.length = O;
                    break;
                  }
                  h = new Promise(
                    Ky.bind(h)
                  ), C.push(h);
                }
              }
            }
          if (0 < C.length)
            return m = Promise.race([
              Promise.all(C),
              new Promise(function(M) {
                return setTimeout(M, 500);
              })
            ]).then(a, a), (g ? Promise.allSettled([g.finished, m]) : m).then(n, n);
          if (a(), g)
            return g.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      y.__reactViewTransition = S;
      var E = [];
      return S.ready.then(
        function() {
          for (var m = y.documentElement.getAnimations({
            subtree: !0
          }), g = 0; g < m.length; g++) {
            var O = m[g], C = O.effect, w = C.pseudoElement;
            if (w != null && w.startsWith("::view-transition")) {
              E.push(O), O = C.getKeyframes();
              for (var v = w = void 0, s = !0, h = 0; h < O.length; h++) {
                var T = O[h], M = T.width;
                if (w === void 0) w = M;
                else if (w !== M) {
                  s = !1;
                  break;
                }
                if (M = T.height, v === void 0) v = M;
                else if (v !== M) {
                  s = !1;
                  break;
                }
                delete T.width, delete T.height, T.transform === "none" && delete T.transform;
              }
              s && w !== void 0 && v !== void 0 && (C.setKeyframes(O), s = getComputedStyle(
                C.target,
                C.pseudoElement
              ), s.width !== w || s.height !== v) && (s = O[0], s.width = w, s.height = v, s = O[O.length - 1], s.width = w, s.height = v, C.setKeyframes(O));
            }
          }
          i();
        },
        function(m) {
          y.__reactViewTransition === S && (y.__reactViewTransition = null);
          try {
            typeof m == "object" && m !== null && m.name === "InvalidStateError" && (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null), m !== null && c(m);
          } finally {
            u(), a(), i();
          }
        }
      ), S.finished.finally(function() {
        for (var m = 0; m < E.length; m++)
          E[m].cancel();
        y.__reactViewTransition === S && (y.__reactViewTransition = null), f();
      }), S;
    } catch {
      return u(), a(), i(), null;
    }
  }
  function gu(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  gu.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : L({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, gu.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), u = [], a = 0; a < e.length; a++) {
      var n = e[a].effect;
      n !== null && n.target === l && n.pseudoElement === t && u.push(e[a]);
    }
    return u;
  }, gu.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Em(l) {
    return {
      name: l,
      group: new gu("group", l),
      imagePair: new gu("image-pair", l),
      old: new gu("old", l),
      new: new gu("new", l)
    };
  }
  function Ot(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  Ot.prototype.addEventListener = function(l, t, e) {
    var u = null, a = null;
    if (!(e != null && typeof e != "boolean" && (u = e.signal || null, u !== null && u.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Nm(n, l, t, e) === -1) {
        var i = this, f = t;
        e != null && typeof e != "boolean" && e.once === !0 && (f = function(c) {
          i.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, c) : t.handleEvent(c);
        }), u !== null && (a = i.removeEventListener.bind(
          i,
          l,
          t,
          e
        ), u.addEventListener("abort", a, { once: !0 }), a = u.removeEventListener.bind(u, "abort", a)), u = ea(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: f,
          cleanup: a
        }), _(
          this._fragmentFiber.child,
          !1,
          Jy,
          l,
          f,
          u
        );
      }
      this._eventListeners = n;
    }
  };
  function Jy(l, t, e, u) {
    return sl(l).addEventListener(
      t,
      e,
      u
    ), !1;
  }
  Ot.prototype.removeEventListener = function(l, t, e) {
    var u = this._eventListeners;
    if (u !== null && (t = Nm(
      u,
      l,
      t,
      e
    ), t !== -1)) {
      var a = u[t];
      e = a.attachedListener;
      var n = a.cleanup;
      a = ea(a.optionsOrUseCapture), _(
        this._fragmentFiber.child,
        !1,
        $y,
        l,
        e,
        a
      ), u.splice(t, 1), n !== null && n();
    }
  };
  function $y(l, t, e, u) {
    return sl(l).removeEventListener(
      t,
      e,
      u
    ), !1;
  }
  function ea(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function zm(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Nm(l, t, e, u) {
    if (l.length === 0) return -1;
    u = zm(u);
    for (var a = 0; a < l.length; a++) {
      var n = l[a];
      if (n.type === t && n.listener === e && zm(n.optionsOrUseCapture) === u)
        return a;
    }
    return -1;
  }
  Ot.prototype.dispatchEvent = function(l) {
    var t = j(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = sl(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var u = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var a = 0; a < e.length; a++) {
          var n = e[a];
          u.addEventListener(
            n.type,
            n.attachedListener,
            ea(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(u), l = u.dispatchEvent(l), e)
        for (a = 0; a < e.length; a++)
          n = e[a], u.removeEventListener(
            n.type,
            n.attachedListener,
            ea(n.optionsOrUseCapture)
          );
      return t.removeChild(u), l;
    }
    return t.dispatchEvent(l);
  }, Ot.prototype.focus = function(l) {
    _(
      this._fragmentFiber.child,
      !0,
      Om,
      l,
      void 0,
      void 0
    );
  };
  function Om(l, t) {
    return l.tag === 6 ? !1 : (l = sl(l), ih(l, t));
  }
  Ot.prototype.focusLast = function(l) {
    var t = [];
    _(
      this._fragmentFiber.child,
      !0,
      fs,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !Om(t[e], l); e--) ;
  };
  function fs(l, t) {
    return t.push(l), !1;
  }
  Ot.prototype.blur = function() {
    var l = j(
      this._fragmentFiber
    );
    l !== null && (l = sl(l), l = Fa(l).activeElement, l !== null && _(
      this._fragmentFiber.child,
      !1,
      Wy,
      l,
      void 0,
      void 0
    ));
  };
  function Wy(l, t) {
    return l.tag === 6 ? !1 : (l = sl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  Ot.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), _(
      this._fragmentFiber.child,
      !1,
      Fy,
      l,
      void 0,
      void 0
    );
  };
  function Fy(l, t) {
    return l.tag === 6 || (l = sl(l), t.observe(l)), !1;
  }
  Ot.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), _(
        this._fragmentFiber.child,
        !1,
        Iy,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Vt.length; e++) {
        var u = Vt[e];
        u.fragmentInstance === this && u.observer === l ? l.unobserve(u.instance) : Vt[t++] = u;
      }
      Vt.length = t;
    }
  };
  function Iy(l, t) {
    return l.tag === 6 || (l = sl(l), t.unobserve(l)), !1;
  }
  var Vt = [], cs = !1;
  function ky(l, t, e) {
    Vt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), cs || (cs = !0, fh(function() {
      cs = !1;
      var u = Vt;
      Vt = [];
      for (var a = 0; a < u.length; a++) {
        var n = u[a];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Ot.prototype.getClientRects = function() {
    var l = [];
    return _(
      this._fragmentFiber.child,
      !1,
      Py,
      l,
      void 0,
      void 0
    ), l;
  };
  function Py(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = sl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  Ot.prototype.getRootNode = function(l) {
    var t = j(
      this._fragmentFiber
    );
    return t === null ? this : sl(t).getRootNode(l);
  }, Ot.prototype.compareDocumentPosition = function(l) {
    var t = j(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    _(
      this._fragmentFiber.child,
      !1,
      fs,
      e,
      void 0,
      void 0
    );
    var u = sl(t);
    if (e.length === 0) {
      if (e = u, vl(this._fragmentFiber)) {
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
        t != null && (e = t);
      }
      t = this._fragmentFiber;
      var a = u = e.compareDocumentPosition(l);
      return e === l ? a = Node.DOCUMENT_POSITION_CONTAINS : u & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = lt(t)[1], e === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (l = sl(e).compareDocumentPosition(
        l
      ), a = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = sl(e[0]), a = sl(e[e.length - 1]);
    var n = vl(this._fragmentFiber) ? t.parentElement : u;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    u = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), f = a.compareDocumentPosition(l), c = i & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = u && n && i & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, t = u && t === l || n && a === l || c || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !u && t === l || !n && a === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || lh(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function lh(l, t, e, u, a) {
    var n = Fe(a);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              e = !0;
              break l;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = a.ownerDocument, a === n || a === n.documentElement || a === n.body;
      l: {
        for (n = t, t = j(t); n !== null; ) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = xl(
      e,
      n,
      At
    ), t === null ? t = !1 : (_(
      t,
      !0,
      Zt,
      n,
      e
    ), n = Kl, Kl = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === u) && (t = xl(
      u,
      n,
      At
    ), t === null ? t = !1 : (_(
      t,
      !0,
      ft,
      n,
      u
    ), n = Kl, Tl = Kl = null, t = n !== null)), t) : !1;
  }
  function Am(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  Ot.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(r(566));
    var t = [];
    _(
      this._fragmentFiber.child,
      !1,
      fs,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var u = lt(
        this._fragmentFiber
      );
      if (u = e ? u[1] || u[0] || j(this._fragmentFiber) : u[0] || u[1], u === null) return;
      if (u.tag === 6) {
        l = sl(u), Am(l, e);
        return;
      }
      if (u = sl(u), u.nodeType !== 9) {
        if (u.nodeType === 11) {
          e = "host" in u ? u.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        u.scrollIntoView(l);
      }
    }
    for (u = e ? t.length - 1 : 0; u !== (e ? -1 : t.length); ) {
      var a = t[u];
      a.tag === 6 ? (a = sl(a), Am(a, e)) : sl(a).scrollIntoView(l), u += e ? -1 : 1;
    }
  };
  function th(l, t) {
    return l = sl(l), Dm(l, t), !1;
  }
  function Dm(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function pm(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var u = 0; u < e.length; u++) {
        var a = e[u];
        l.addEventListener(
          a.type,
          a.attachedListener,
          ea(a.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var i = 0, f = 0; f < Vt.length; f++) {
        var c = Vt[f];
        (c.fragmentInstance !== t || c.observer !== n || c.instance !== l) && (Vt[i++] = c);
      }
      Vt.length = i, n.observe(l);
    }), Dm(l, t));
  }
  function eh(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var u = 0; u < e.length; u++) {
        var a = e[u];
        l.removeEventListener(
          a.type,
          a.attachedListener,
          ea(a.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? ky(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function ss(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ss(e), Sn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(e);
    }
  }
  function uh(l, t, e, u) {
    for (; l.nodeType === 1; ) {
      var a = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!u && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (u) {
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
      if (l = jt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function ah(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = jt(l.nextSibling), l === null)) return null;
    return l;
  }
  function Mm(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = jt(l.nextSibling), l === null)) return null;
    return l;
  }
  function os(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function rs(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function nh(l, t) {
    var e = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || e.readyState !== "loading")
      t();
    else {
      var u = function() {
        t(), e.removeEventListener("DOMContentLoaded", u);
      };
      e.addEventListener("DOMContentLoaded", u), l._reactRetry = u;
    }
  }
  function jt(l) {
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
  var ds = null;
  function Um(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return jt(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function Cm(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (t === 0) return l;
          t--;
        } else e !== "/$" && e !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function ih(l, t) {
    function e() {
      u = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var u = !1;
    try {
      l.ownerDocument.addEventListener("focus", e, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", e, !0);
    }
    return u;
  }
  function fh(l) {
    gm(function() {
      gm(function(t) {
        return l(t);
      });
    });
  }
  function Rm(l, t, e) {
    switch (t = Fa(e), l) {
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
  function Hm(l, t, e) {
    for (var u in e) {
      var a = e[u];
      e.hasOwnProperty(u) && a != null && ml(l, t, u, null, By, a);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Jt && (l.onclick = null), Sn(l);
  }
  function ms(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    Sn(l);
  }
  var Bt = /* @__PURE__ */ new Map(), qm = /* @__PURE__ */ new Set();
  function Ia(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var _e = V.d;
  V.d = {
    f: ch,
    r: sh,
    D: oh,
    C: rh,
    L: dh,
    m: mh,
    X: yh,
    S: vh,
    M: hh
  };
  function ch() {
    var l = _e.f(), t = Ti();
    return l || t;
  }
  function sh(l) {
    var t = Tu(l);
    t !== null && t.tag === 5 && t.type === "form" ? Br(t) : _e.r(l);
  }
  var ua = typeof document > "u" ? null : document;
  function jm(l, t, e) {
    var u = ua;
    if (u && typeof t == "string" && t) {
      var a = pt(t);
      a = 'link[rel="' + l + '"][href="' + a + '"]', typeof e == "string" && (a += '[crossorigin="' + e + '"]'), qm.has(a) || (qm.add(a), l = { rel: l, crossOrigin: e, href: t }, u.querySelector(a) === null && (t = u.createElement("link"), kl(t, "link", l), Xl(t), u.head.appendChild(t)));
    }
  }
  function oh(l) {
    _e.D(l), jm("dns-prefetch", l, null);
  }
  function rh(l, t) {
    _e.C(l, t), jm("preconnect", l, t);
  }
  function dh(l, t, e) {
    _e.L(l, t, e);
    var u = ua;
    if (u && l && t) {
      var a = 'link[rel="preload"][as="' + pt(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (a += '[imagesrcset="' + pt(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (a += '[imagesizes="' + pt(
        e.imageSizes
      ) + '"]')) : a += '[href="' + pt(l) + '"]';
      var n = a;
      switch (t) {
        case "style":
          n = aa(l);
          break;
        case "script":
          n = na(l);
      }
      if (!(Bt.has(n) || (l = L(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Bt.set(n, l), u.querySelector(a) !== null || t === "style" && u.querySelector(ka(n)) || t === "script" && u.querySelector(Pa(n))))) {
        var i = u.createElement("link");
        kl(i, "link", l), t === "style" && (i[gn] = !0, i.onload = i.onerror = function() {
          Js(i);
        }), Xl(i), u.head.appendChild(i);
      }
    }
  }
  function mh(l, t) {
    _e.m(l, t);
    var e = ua;
    if (e && l) {
      var u = t && typeof t.as == "string" ? t.as : "script", a = 'link[rel="modulepreload"][as="' + pt(u) + '"][href="' + pt(l) + '"]', n = a;
      switch (u) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = na(l);
      }
      if (!Bt.has(n) && (l = L({ rel: "modulepreload", href: l }, t), Bt.set(n, l), e.querySelector(a) === null)) {
        switch (u) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(Pa(n)))
              return;
        }
        u = e.createElement("link"), kl(u, "link", l), Xl(u), e.head.appendChild(u);
      }
    }
  }
  function vh(l, t, e) {
    _e.S(l, t, e);
    var u = ua;
    if (u && l) {
      var a = Eu(u).hoistableStyles, n = aa(l);
      t = t || "default";
      var i = a.get(n);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = u.querySelector(
          ka(n)
        ))
          f.loading = 5;
        else {
          l = L(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Bt.get(n)) && vs(l, e);
          var c = i = u.createElement("link");
          Xl(c), kl(c, "link", l), c._p = new Promise(function(y, S) {
            c.onload = y, c.onerror = S;
          }), c.addEventListener("load", function() {
            f.loading |= 1;
          }), c.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, pi(i, t, u);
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
  function yh(l, t) {
    _e.X(l, t);
    var e = ua;
    if (e && l) {
      var u = Eu(e).hoistableScripts, a = na(l), n = u.get(a);
      n || (n = e.querySelector(Pa(a)), n || (l = L({ src: l, async: !0 }, t), (t = Bt.get(a)) && ys(l, t), n = e.createElement("script"), Xl(n), kl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, u.set(a, n));
    }
  }
  function hh(l, t) {
    _e.M(l, t);
    var e = ua;
    if (e && l) {
      var u = Eu(e).hoistableScripts, a = na(l), n = u.get(a);
      n || (n = e.querySelector(Pa(a)), n || (l = L({ src: l, async: !0, type: "module" }, t), (t = Bt.get(a)) && ys(l, t), n = e.createElement("script"), Xl(n), kl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, u.set(a, n));
    }
  }
  function Bm(l, t, e, u) {
    var a = (a = be.current) ? Ia(a) : null;
    if (!a) throw Error(r(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = aa(e.href), t = Eu(
          a
        ).hoistableStyles, u = t.get(e), u || (u = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, u)), u) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = aa(e.href);
          var n = Eu(
            a
          ).hoistableStyles, i = n.get(l);
          if (i || (a = a.ownerDocument || a, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = a.querySelector(
            ka(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = Bt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Bt.set(l, n)), gh(
            a,
            l,
            n,
            i.state
          ))), t && u === null)
            throw Error(r(528, ""));
          return i;
        }
        if (t && u !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = na(e), t = Eu(
          a
        ).hoistableScripts, u = t.get(e), u || (u = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, u)), u) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, l));
    }
  }
  function aa(l) {
    return 'href="' + pt(l) + '"';
  }
  function ka(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function xm(l) {
    return L({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function gh(l, t, e, u) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[gn] !== !0) {
        u.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[gn] = !0, t.onload = t.onerror = Js.bind(null, t), kl(t, "link", e), Xl(t), l.head.appendChild(t);
    u.preload = t, t.addEventListener("load", function() {
      return u.loading |= 1;
    }), t.addEventListener("error", function() {
      return u.loading |= 2;
    });
  }
  function na(l) {
    return '[src="' + pt(l) + '"]';
  }
  function Pa(l) {
    return "script[async]" + l;
  }
  function Ym(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var u = l.querySelector(
            'style[data-href~="' + pt(e.href) + '"]'
          );
          if (u)
            return t.instance = u, Xl(u), u;
          var a = L({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return u = (l.ownerDocument || l).createElement(
            "style"
          ), Xl(u), kl(u, "style", a), pi(u, e.precedence, l), t.instance = u;
        case "stylesheet":
          a = aa(e.href);
          var n = l.querySelector(
            ka(a)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Xl(n), n;
          u = xm(e), (a = Bt.get(a)) && vs(u, a), n = (l.ownerDocument || l).createElement("link"), Xl(n);
          var i = n;
          return i._p = new Promise(function(f, c) {
            i.onload = f, i.onerror = c;
          }), kl(n, "link", u), t.state.loading |= 4, pi(n, e.precedence, l), t.instance = n;
        case "script":
          return n = na(e.src), (a = l.querySelector(
            Pa(n)
          )) ? (t.instance = a, Xl(a), a) : (u = e, (a = Bt.get(n)) && (u = L({}, e), ys(u, a)), l = l.ownerDocument || l, a = l.createElement("script"), Xl(a), kl(a, "link", u), l.head.appendChild(a), t.instance = a);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (u = t.instance, t.state.loading |= 4, pi(u, e.precedence, l));
    return t.instance;
  }
  function pi(l, t, e) {
    for (var u = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), a = u.length ? u[u.length - 1] : null, n = a, i = 0; i < u.length; i++) {
      var f = u[i];
      if (f.dataset.precedence === t) n = f;
      else if (n !== a) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function vs(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function ys(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Mi = null;
  function Gm(l, t, e) {
    if (Mi === null) {
      var u = /* @__PURE__ */ new Map(), a = Mi = /* @__PURE__ */ new Map();
      a.set(e, u);
    } else
      a = Mi, u = a.get(e), u || (u = /* @__PURE__ */ new Map(), a.set(e, u));
    if (u.has(l)) return u;
    for (u.set(l, null), e = e.getElementsByTagName(l), a = 0; a < e.length; a++) {
      var n = e[a];
      if (!(n[va] || n[Jl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var f = u.get(i);
        f ? f.push(n) : u.set(i, [n]);
      }
    }
    return u;
  }
  function hs(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function Sh(l, t, e) {
    if (e === 1 || t.itemProp != null) return !1;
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
  function Qm(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Xm(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Vm(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Zm(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Vm(t), l.suspenseyImages.push(t)), l = Th.bind(l), t.decode().then(l, l));
  }
  function _h(l, t, e, u) {
    if (e.type === "stylesheet" && (typeof u.media != "string" || matchMedia(u.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var a = aa(u.href), n = t.querySelector(
          ka(a)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ln.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Xl(n);
          return;
        }
        n = t.ownerDocument || t, u = xm(u), (a = Bt.get(a)) && vs(u, a), n = n.createElement("link"), Xl(n);
        var i = n;
        i._p = new Promise(function(f, c) {
          i.onload = f, i.onerror = c;
        }), kl(n, "link", u), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = ln.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Ui = 0;
  function bh(l, t) {
    return l.stylesheets && l.count === 0 && Ri(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var u = setTimeout(function() {
        if (l.stylesheets && Ri(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Ui === 0 && (Ui = 62500 * Yy());
      var a = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Ri(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Ui ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(u), clearTimeout(a);
      };
    } : null;
  }
  function Lm(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Ri(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function ln() {
    this.count--, Lm(this);
  }
  function Th() {
    this.imgCount--, Lm(this);
  }
  var Ci = null;
  function Ri(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Ci = /* @__PURE__ */ new Map(), t.forEach(Eh, l), Ci = null, ln.call(l));
  }
  function Eh(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Ci.get(l);
      if (e) var u = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Ci.set(l, e);
        for (var a = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < a.length; n++) {
          var i = a[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), u = i);
        }
        u && e.set(null, u);
      }
      a = t.instance, i = a.getAttribute("data-precedence"), n = e.get(i) || u, n === u && e.set(null, a), e.set(i, a), this.count++, u = ln.bind(this), a.addEventListener("load", u), a.addEventListener("error", u), n ? n.parentNode.insertBefore(a, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(a, l.firstChild)), t.state.loading |= 4;
    }
  }
  var ia = {
    $$typeof: Cl,
    Provider: null,
    Consumer: null,
    _currentValue: ae,
    _currentValue2: ae,
    _threadCount: 0
  };
  function zh(l, t, e, u, a, n, i, f, c) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Wi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Wi(0), this.hiddenUpdates = Wi(null), this.identifierPrefix = u, this.onUncaughtError = a, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Km(l, t, e, u, a, n, i, f, c, y, S, E) {
    return l = new zh(
      l,
      t,
      e,
      i,
      c,
      y,
      S,
      E,
      f
    ), t = 1, n === !0 && (t |= 24), n = st(3, null, null, t), l.current = n, n.stateNode = l, t = Cf(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: u,
      isDehydrated: e,
      cache: t
    }, jf(n), l;
  }
  function wm(l) {
    return l ? (l = Ru, l) : Ru;
  }
  function Jm(l, t, e, u, a, n) {
    a = wm(a), u.context === null ? u.context = a : u.pendingContext = a, u = Ce(t), u.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (u.callback = n), e = Re(l, u, t), e !== null && (mt(e, l, t), Ca(e, l, t));
  }
  function $m(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function gs(l, t) {
    $m(l, t), (l = l.alternate) && $m(l, t);
  }
  function Wm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = lu(l, 67108864);
      t !== null && mt(t, l, 67108864), gs(l, 67108864);
    }
  }
  function Fm(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Nt();
      t = Fi(t);
      var e = lu(l, t);
      e !== null && mt(e, l, t), gs(l, t);
    }
  }
  var fa = !0;
  function Nh(l, t, e, u) {
    var a = R.T;
    R.T = null;
    var n = V.p;
    try {
      V.p = 2, Ss(l, t, e, u);
    } finally {
      V.p = n, R.T = a;
    }
  }
  function Oh(l, t, e, u) {
    var a = R.T;
    R.T = null;
    var n = V.p;
    try {
      V.p = 8, Ss(l, t, e, u);
    } finally {
      V.p = n, R.T = a;
    }
  }
  function Ss(l, t, e, u) {
    if (fa) {
      var a = _s(u);
      if (a === null)
        Pc(
          l,
          t,
          u,
          Hi,
          e
        ), km(l, u);
      else if (Dh(
        a,
        l,
        t,
        e,
        u
      ))
        u.stopPropagation();
      else if (km(l, u), t & 4 && -1 < Ah.indexOf(l)) {
        for (; a !== null; ) {
          var n = Tu(a);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = We(n.pendingLanes);
                  if (i !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var c = 1 << 31 - gt(i);
                      f.entanglements[1] |= c, i &= ~c;
                    }
                    ue(n), (il & 6) === 0 && (Si = yt() + 500, Ja(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = lu(n, 2), f !== null && mt(f, n, 2), Ti(), gs(n, 2);
            }
          if (n = _s(u), n === null && Pc(
            l,
            t,
            u,
            Hi,
            e
          ), n === a) break;
          a = n;
        }
        a !== null && u.stopPropagation();
      } else
        Pc(
          l,
          t,
          u,
          null,
          e
        );
    }
  }
  function _s(l) {
    return l = uf(l), bs(l);
  }
  var Hi = null;
  function bs(l) {
    if (Hi = null, l = Fe(l), l !== null) {
      var t = Q(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = ul(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = Nl(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Hi = l, null;
  }
  function Im(l) {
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
        switch (Y0()) {
          case js:
            return 2;
          case Bs:
            return 8;
          case dn:
          case G0:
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
  var Ts = !1, Le = null, Ke = null, we = null, tn = /* @__PURE__ */ new Map(), en = /* @__PURE__ */ new Map(), Je = [], Ah = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function km(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Le = null;
        break;
      case "dragenter":
      case "dragleave":
        Ke = null;
        break;
      case "mouseover":
      case "mouseout":
        we = null;
        break;
      case "pointerover":
      case "pointerout":
        tn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        en.delete(t.pointerId);
    }
  }
  function un(l, t, e, u, a, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: u,
      nativeEvent: n,
      targetContainers: [a]
    }, t !== null && (t = Tu(t), t !== null && Wm(t)), l) : (l.eventSystemFlags |= u, t = l.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), l);
  }
  function Dh(l, t, e, u, a) {
    switch (t) {
      case "focusin":
        return Le = un(
          Le,
          l,
          t,
          e,
          u,
          a
        ), !0;
      case "dragenter":
        return Ke = un(
          Ke,
          l,
          t,
          e,
          u,
          a
        ), !0;
      case "mouseover":
        return we = un(
          we,
          l,
          t,
          e,
          u,
          a
        ), !0;
      case "pointerover":
        var n = a.pointerId;
        return tn.set(
          n,
          un(
            tn.get(n) || null,
            l,
            t,
            e,
            u,
            a
          )
        ), !0;
      case "gotpointercapture":
        return n = a.pointerId, en.set(
          n,
          un(
            en.get(n) || null,
            l,
            t,
            e,
            u,
            a
          )
        ), !0;
    }
    return !1;
  }
  function Pm(l) {
    var t = Fe(l.target);
    if (t !== null) {
      var e = Q(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = ul(e), t !== null) {
            l.blockedOn = t, Ls(l.priority, function() {
              Fm(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = Nl(e), t !== null) {
            l.blockedOn = t, Ls(l.priority, function() {
              Fm(e);
            });
            return;
          }
        } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function qi(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = _s(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var u = new e.constructor(
          e.type,
          e
        );
        ef = u, e.target.dispatchEvent(u), ef = null;
      } else
        return t = Tu(e), t !== null && Wm(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function l0(l, t, e) {
    qi(l) && e.delete(t);
  }
  function ph() {
    Ts = !1, Le !== null && qi(Le) && (Le = null), Ke !== null && qi(Ke) && (Ke = null), we !== null && qi(we) && (we = null), tn.forEach(l0), en.forEach(l0);
  }
  function ji(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Ts || (Ts = !0, d.unstable_scheduleCallback(
      d.unstable_NormalPriority,
      ph
    )));
  }
  var Bi = null;
  function t0(l) {
    Bi !== l && (Bi = l, d.unstable_scheduleCallback(
      d.unstable_NormalPriority,
      function() {
        Bi === l && (Bi = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], u = l[t + 1], a = l[t + 2];
          if (typeof u != "function") {
            if (bs(u || e) === null)
              continue;
            break;
          }
          var n = Tu(e);
          n !== null && (l.splice(t, 3), t -= 3, ec(
            n,
            {
              pending: !0,
              data: a,
              method: e.method,
              action: u
            },
            u,
            a
          ));
        }
      }
    ));
  }
  function ca(l) {
    function t(c) {
      return ji(c, l);
    }
    Le !== null && ji(Le, l), Ke !== null && ji(Ke, l), we !== null && ji(we, l), tn.forEach(t), en.forEach(t);
    for (var e = 0; e < Je.length; e++) {
      var u = Je[e];
      u.blockedOn === l && (u.blockedOn = null);
    }
    for (; 0 < Je.length && (e = Je[0], e.blockedOn === null); )
      Pm(e), e.blockedOn === null && Je.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (u = 0; u < e.length; u += 3) {
        var a = e[u], n = e[u + 1], i = a[ct] || null;
        if (typeof n == "function")
          i || t0(e);
        else if (i) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (a = n, i = n[ct] || null)
              f = i.formAction;
            else if (bs(a) !== null) continue;
          } else f = i.action;
          typeof f == "function" ? e[u + 1] = f : (e.splice(u, 3), u -= 3), t0(e);
        }
      }
  }
  function e0() {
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
      a !== null && (a(), a = null), u || setTimeout(e, 20);
    }
    function e() {
      if (!u && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var u = !1, a = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
        u = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), a !== null && (a(), a = null);
      };
    }
  }
  function Es(l) {
    this._internalRoot = l;
  }
  xi.prototype.render = Es.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var e = t.current, u = Nt();
    Jm(e, u, l, t, null, null);
  }, xi.prototype.unmount = Es.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Jm(l.current, 2, null, l, null, null), Ti(), t[bu] = null;
    }
  };
  function xi(l) {
    this._internalRoot = l;
  }
  xi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Zs();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < Je.length && t !== 0 && t < Je[e].priority; e++) ;
      Je.splice(e, 0, l), e === 0 && Pm(l);
    }
  };
  var u0 = b.version;
  if (u0 !== "19.3.1")
    throw Error(
      r(
        527,
        u0,
        "19.3.1"
      )
    );
  V.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(r(188)) : (l = Object.keys(l).join(","), Error(r(268, l)));
    return l = fl(t), l = l !== null ? Y(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var Mh = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: R,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Yi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Yi.isDisabled && Yi.supportsFiber)
      try {
        ra = Yi.inject(
          Mh
        ), ht = Yi;
      } catch {
      }
  }
  return nn.createRoot = function(l, t) {
    if (!p(l)) throw Error(r(299));
    var e = !1, u = "", a = wr, n = Jr, i = $r;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (u = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Km(
      l,
      1,
      !1,
      null,
      null,
      e,
      u,
      null,
      a,
      n,
      i,
      e0
    ), l[bu] = t.current, kc(l), new Es(t);
  }, nn.hydrateRoot = function(l, t, e) {
    if (!p(l)) throw Error(r(299));
    var u = !1, a = "", n = wr, i = Jr, f = $r, c = null;
    return e != null && (e.unstable_strictMode === !0 && (u = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError), e.formState !== void 0 && (c = e.formState)), t = Km(
      l,
      1,
      !0,
      t,
      e ?? null,
      u,
      a,
      c,
      n,
      i,
      f,
      e0
    ), t.context = wm(null), e = t.current, u = Nt(), u = Fi(u), a = Ce(u), a.callback = null, Re(e, a, u), e = u, t.current.lanes = e, ma(t, e), ue(t), l[bu] = t.current, kc(l), new xi(t);
  }, nn.version = "19.3.1", nn;
}
var m0;
function Gh() {
  if (m0) return Ns.exports;
  m0 = 1;
  function d() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(d);
      } catch (b) {
        console.error(b);
      }
  }
  return d(), Ns.exports = Yh(), Ns.exports;
}
var Qh = Gh(), Bl = Us();
const A0 = {
  healthcare: "Clinic / Doctor / Healthcare",
  real_estate: "Real Estate / Construction",
  ecommerce: "E-commerce / D2C Brand",
  coaching: "Coaching / EdTech / Agency",
  local_service: "Local Service / Retail / Other"
}, Xh = Object.values(A0), D0 = {
  poor_lead_quality: "Getting cheap leads that don't pick up or convert",
  poor_ad_roi: "High ad spend with poor ROI / ROAS",
  inconsistent_leads: "Not getting enough consistent leads or sales",
  exploring: "Just exploring or researching options"
}, Vh = Object.values(D0), p0 = {
  within_7_days: "Immediately (Within 7 days)",
  this_month: "This month (15-30 days)",
  one_to_three_months: "In 1-3 months",
  no_timeline: "Just checking prices / No timeline"
}, Zh = Object.values(p0);
function Lh(d) {
  let b = d.replace(/\D/g, "");
  return b.length > 10 && b.startsWith("91") && (b = b.slice(2)), b.slice(0, 10);
}
function M0(d) {
  const { fullName: b, phone: N, qualification: r } = d;
  let p = b.trim().length >= 2 && /^[6-9]\d{9}$/.test(N) ? 15 : 0;
  switch (r.start_timeline) {
    case "Immediately (Within 7 days)":
      p += 30;
      break;
    case "This month (15-30 days)":
      p += 20;
      break;
    case "In 1-3 months":
      p += 10;
      break;
  }
  switch (r.pain_point) {
    case "Getting cheap leads that don't pick up or convert":
    case "High ad spend with poor ROI / ROAS":
      p += 25;
      break;
    case "Not getting enough consistent leads or sales":
      p += 15;
      break;
  }
  switch (r.business_category) {
    case "Clinic / Doctor / Healthcare":
    case "Real Estate / Construction":
    case "E-commerce / D2C Brand":
    case "Coaching / EdTech / Agency":
      p += 15;
      break;
    case "Local Service / Retail / Other":
      p += 5;
      break;
  }
  r.website && r.instagram ? p += 15 : (r.website || r.instagram) && (p += 10), p = Math.min(100, p);
  const Q = p >= 80 ? "Tier A - Hot SQL" : p >= 50 ? "Tier B - Warm MQL" : "Tier C - Low Intent";
  return { lead_score: p, lead_tier: Q, is_qualified: p >= 80 };
}
const Kh = /* @__PURE__ */ new Set(["metaads", "meta_ads", "meta", "facebook", "fb", "instagram", "ig", "messenger", "msg", "an", "audience_network"]), wh = /* @__PURE__ */ new Set(["metaads", "meta_ads", "paid", "paid_social", "paidsocial", "cpc", "ppc", "social_paid", "social_ads", "paid_ads", "ads"]);
function v0(d) {
  return typeof d == "string" ? d.trim().toLowerCase().replace(/[\s-]+/g, "_") : "";
}
function cn(d) {
  return Kh.has(v0(d?.utm_source)) && wh.has(v0(d?.utm_medium));
}
const y0 = "aarambh_form_meta_attribution", Jh = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "ad_id",
  "adset_id",
  "campaign_id"
];
function h0(d) {
  const b = document.cookie.match(new RegExp(`(?:^|; )${d}=([^;]*)`));
  try {
    return b ? decodeURIComponent(b[1]) : null;
  } catch {
    return null;
  }
}
function $h() {
  const d = window;
  if (d.aarambhMetaExternalId) return d.aarambhMetaExternalId;
  let b = crypto.randomUUID();
  try {
    b = localStorage.getItem("aarambh_xid") || b, localStorage.setItem("aarambh_xid", b);
  } catch {
  }
  return d.aarambhMetaExternalId = b, b;
}
function sa(d) {
  let b = {};
  try {
    const fl = JSON.parse(sessionStorage.getItem(y0) || "{}");
    fl && typeof fl == "object" && !Array.isArray(fl) && (b = fl);
  } catch {
  }
  const N = new URLSearchParams(window.location.search), r = d || Object.fromEntries(
    Jh.map((fl) => [fl, N.get(fl) || null])
  ), p = cn(r), Q = p && (N.get("fbclid") || (d ? b.fbclid : null)) || null, ul = h0("_fbc"), Nl = Q ? ul?.endsWith(`.${Q}`) ? ul : b.fbclid === Q && b.fbc ? b.fbc : `fb.1.${Date.now()}.${Q}` : null, hl = {
    external_id: p ? $h() : null,
    fbclid: Q,
    fbc: Nl,
    fbp: p ? h0("_fbp") : null,
    client_ip_address: null,
    client_user_agent: navigator.userAgent,
    event_source_url: window.location.href,
    referrer_url: document.referrer || null,
    utms: r
  };
  try {
    sessionStorage.setItem(y0, JSON.stringify(hl));
  } catch {
  }
  return hl;
}
function Wh(d, b) {
  return cn(b.utms) && typeof window.fbq == "function" ? (window.fbq("track", "Lead", {}, { eventID: d }), !0) : !1;
}
class U0 extends Error {
  constructor(b) {
    super(b.message), this.detail = b;
  }
  detail;
}
const C0 = "aarambh_pending_crm_webhooks", Fh = "/api/lead";
let Gi = null;
function Ih() {
  return Fh;
}
function Qi() {
  try {
    const d = JSON.parse(localStorage.getItem(C0) || "[]");
    return Array.isArray(d) ? d.filter((b) => b?.schema_version === 2 && typeof b.form_id == "string" && typeof b.lead_session_id == "string" && Number.isInteger(b.revision)) : [];
  } catch {
    return [];
  }
}
function Cs(d) {
  try {
    return localStorage.setItem(C0, JSON.stringify(d)), !0;
  } catch {
    return !1;
  }
}
function g0(d) {
  const { visitor_context: b, ...N } = d;
  return JSON.stringify(N);
}
function kh(d) {
  const b = Qi(), N = b.find((r) => r.form_id === d.form_id && r.lead_session_id === d.lead_session_id && r.revision === d.revision);
  return N ? { queued: !0, conflict: g0(N) !== g0(d), payload: N } : (b.push(d), { queued: Cs(b), conflict: !1, payload: d });
}
async function R0(d) {
  if (d.visitor_context) return d;
  const b = await fetch("/api/lead?action=visitor-context", {
    mode: "same-origin",
    signal: AbortSignal.timeout(1e4)
  });
  if (!b.ok) throw new Error("Visitor context unavailable");
  const N = await b.json();
  if (!N || typeof N != "object") throw new Error("Invalid visitor context");
  if ("required" in N && N.required === !1) return d;
  if (!("context" in N) || !N.context || typeof N.context != "object" || !("signature" in N.context) || typeof N.context.signature != "string")
    throw new Error("Invalid visitor context");
  const r = { ...d, visitor_context: N.context }, p = Qi(), Q = p.findIndex((ul) => ul.form_id === d.form_id && ul.lead_session_id === d.lead_session_id && ul.revision === d.revision);
  if (Q >= 0 && (p[Q] = r, !Cs(p)))
    throw new Error("Could not preserve visitor context");
  return r;
}
function H0(d) {
  const b = Qi().filter((N) => N.form_id !== d.form_id || N.lead_session_id !== d.lead_session_id || N.revision > d.revision);
  Cs(b);
}
async function q0(d) {
  const b = await fetch(Ih(), {
    method: "POST",
    mode: "same-origin",
    keepalive: !0,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(d),
    signal: AbortSignal.timeout(25e3)
  });
  if (!b.ok) {
    let p;
    try {
      p = await b.json();
    } catch {
    }
    const Q = p && typeof p == "object" && "error" in p ? p.error : null;
    throw new U0({
      status: b.status,
      code: typeof Q?.code == "string" ? Q.code : "LEAD_DELIVERY_FAILED",
      message: typeof Q?.message == "string" ? Q.message : "We could not save your details. Please retry."
    });
  }
  const N = await b.json();
  if (typeof N != "object" || N === null) throw new Error("Invalid CRM receipt");
  if ("legacy" in N && N.legacy === !0) return;
  const r = N;
  if (typeof r.lead_id != "string" || !r.lead_id || r.lead_session_id !== d.lead_session_id || typeof r.saved_revision != "number" || r.saved_revision < d.revision || !["partial", "complete"].includes(r.status || "") || d.status === "complete" && r.status !== "complete")
    throw new Error("Invalid CRM receipt");
  return r;
}
async function S0(d) {
  const b = kh(d);
  if (b.conflict) return { delivered: !1, queued: !0, error: {
    status: 409,
    code: "LOCAL_REVISION_CONFLICT",
    message: "This form step was already saved with different details. Please contact us on WhatsApp."
  } };
  let N = b.payload;
  try {
    N = await R0(N);
  } catch {
    return { delivered: !1, queued: b.queued };
  }
  for (let r = 0; r < 2; r++)
    try {
      const p = await q0(N);
      return H0(N), p ? { delivered: !0, queued: !1, receipt: p } : { delivered: !0, queued: !1 };
    } catch (p) {
      if (p instanceof U0 && p.detail.status >= 400 && p.detail.status < 500 && p.detail.status !== 429)
        return { delivered: !1, queued: b.queued, error: p.detail };
    }
  return { delivered: !1, queued: b.queued };
}
function _0() {
  return Gi || (Gi = (async () => {
    const d = Qi();
    for (const b of d)
      try {
        const N = await R0(b);
        await q0(N), H0(N);
      } catch {
        break;
      }
  })().finally(() => {
    Gi = null;
  })), Gi;
}
function Rs(d) {
  return Object.fromEntries(Object.entries(d).map(([b, N]) => [N, b]));
}
const Ph = Rs(A0), l1 = Rs(D0), t1 = Rs(p0);
function fn(d, b, N, r, p = r) {
  return { question_id: d, label: b, type: N, value: r, display_value: p };
}
function e1(d) {
  const b = [];
  return d.business_category && b.push(fn(
    "business_category",
    "Business category",
    "single_select",
    Ph[d.business_category],
    d.business_category
  )), d.pain_point && b.push(fn(
    "pain_point",
    "What is your biggest challenge?",
    "single_select",
    l1[d.pain_point],
    d.pain_point
  )), d.start_timeline && b.push(fn(
    "start_timeline",
    "How soon do you want to start?",
    "single_select",
    t1[d.start_timeline],
    d.start_timeline
  )), d.website && b.push(fn(
    "website",
    "Business Website",
    "url",
    d.website
  )), d.instagram && b.push(fn(
    "instagram",
    "Business Instagram @handle",
    "text",
    d.instagram
  )), b;
}
function u1(d, b, N, r, p) {
  const Q = r === "complete", ul = cn(d.meta.utms);
  return {
    schema_version: 2,
    is_meta_ad_lead: ul,
    send_meta_events: ul,
    form_id: "meta_ads_landing",
    form_version: b,
    lead_session_id: d.sessionId,
    revision: N,
    status: r,
    step_id: p,
    submitted_at: (/* @__PURE__ */ new Date()).toISOString(),
    landing_page_url: d.meta.event_source_url,
    referrer_url: d.meta.referrer_url,
    contact: {
      full_name: d.fullName.trim(),
      phone_e164: `+91${d.phone}`
    },
    answers: N === 1 ? [] : e1(d.qualification),
    scoring: M0({
      fullName: d.fullName,
      phone: d.phone,
      qualification: N > 1 ? d.qualification : {
        business_category: null,
        pain_point: null,
        start_timeline: null,
        website: null,
        instagram: null
      }
    }),
    meta_capi_data: {
      external_id: ul ? d.meta.external_id : null,
      step1_lead_event_id: ul ? d.step1EventId : null,
      step2_qualified_event_id: ul && Q ? d.qualifiedEventId : null,
      fbclid: ul ? d.meta.fbclid : null,
      fbc: ul ? d.meta.fbc : null,
      fbp: ul ? d.meta.fbp : null,
      client_ip_address: d.clientIp,
      client_user_agent: d.meta.client_user_agent,
      event_source_url: d.meta.event_source_url
    },
    utms: d.meta.utms
  };
}
function a1(d) {
  const b = d.stage === "step_2_completed";
  return u1(
    d,
    "1",
    b ? 2 : 1,
    b ? "complete" : "partial",
    b ? "qualification" : "contact"
  );
}
function n1(d, b) {
  return b.delivered ? "received" : d.delivered ? "partial_only" : d.queued || b.queued ? "queued" : "failed";
}
function b0(d) {
  try {
    sessionStorage.setItem("aarambh_form_confirmation", JSON.stringify(d));
    const b = d.full_name.trim().toLowerCase().split(/\s+/);
    sessionStorage.setItem("aarambh_am", JSON.stringify({
      ph: d.phone_e164,
      fn: b[0] || "",
      ln: b.length > 1 ? b[b.length - 1] : ""
    }));
  } catch {
  }
  window.location.assign(`thank-you.html?delivery=${d.status}${d.is_meta_ad_lead ? "&meta_ad=1" : ""}`);
}
function i1(d) {
  const { fullName: b, phone: N, qualification: r } = d, p = [
    b.trim().length >= 2,
    /^[6-9]\d{9}$/.test(N),
    !!r.business_category,
    !!r.pain_point,
    !!r.start_timeline,
    !!r.website,
    !!r.instagram
  ].filter(Boolean).length;
  return { completed: p, total: 7, remaining: 7 - p, percent: Math.round(p / 7 * 100) };
}
const T0 = {
  business_category: null,
  pain_point: null,
  start_timeline: null,
  website: null,
  instagram: null
}, f1 = ["Leads don’t respond or convert", "Low return on ad spend", "Not enough enquiries or sales", "Exploring my options"], c1 = ["Within 7 days", "This month", "In 1–3 months", "Just exploring"];
function Ms() {
  if (typeof crypto.randomUUID == "function") return crypto.randomUUID();
  const d = crypto.getRandomValues(new Uint8Array(16));
  d[6] = d[6] & 15 | 64, d[8] = d[8] & 63 | 128;
  const b = Array.from(d, (N) => N.toString(16).padStart(2, "0")).join("");
  return `${b.slice(0, 8)}-${b.slice(8, 12)}-${b.slice(12, 16)}-${b.slice(16, 20)}-${b.slice(20)}`;
}
function E0(d) {
  const b = d.trim();
  if (!b) return null;
  const N = /^https?:\/\//i.test(b) ? b : `https://${b}`;
  try {
    const r = new URL(N);
    return ["http:", "https:"].includes(r.protocol) && r.hostname.includes(".") ? r.href : null;
  } catch {
    return null;
  }
}
function z0(d) {
  const b = d.trim().replace(/^@/, "");
  return b ? `@${b}` : null;
}
function N0() {
  return /* @__PURE__ */ D.jsx("span", { "aria-hidden": "true", className: "inline-block h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-white border-t-transparent" });
}
function O0() {
  return /* @__PURE__ */ D.jsx(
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
      children: /* @__PURE__ */ D.jsx("path", { d: "M5 12h14m-6-6 6 6-6 6" })
    }
  );
}
function s1({ location: d }) {
  const [b, N] = Bl.useState(1), [r, p] = Bl.useState(""), [Q, ul] = Bl.useState(""), [Nl, hl] = Bl.useState(T0), [fl, Y] = Bl.useState(""), [_, j] = Bl.useState(""), [vl, lt] = Bl.useState(!1), [Ul, sl] = Bl.useState(!1), [Kl, Tl] = Bl.useState(""), [Zt, ft] = Bl.useState(""), [At, xl] = Bl.useState(!1), L = Bl.useRef(null), $ = Bl.useRef(null), vt = Bl.useRef(!1), Ql = Bl.useRef(null), tt = Bl.useRef(null), Yl = Bl.useRef(null), Dt = Bl.useRef(null);
  Bl.useEffect(() => {
    b === 2 && (Dt.current?.focus({ preventScroll: !0 }), Dt.current?.scrollIntoView({ block: "start", behavior: "instant" }));
  }, [b]), Bl.useEffect(() => {
    L.current = sa(), _0();
    const X = () => {
      _0();
    };
    return window.addEventListener("online", X), () => window.removeEventListener("online", X);
  }, []);
  function Lt(X, El, o) {
    const z = sa();
    L.current = z;
    const U = $.current;
    if (!U) throw new Error("Lead session has not started");
    return { ...a1({
      stage: X,
      sessionId: U.session,
      step1EventId: U.step1Event,
      qualifiedEventId: o,
      fullName: r,
      phone: Q,
      qualification: El,
      meta: z,
      clientIp: null
    }), form_location: d };
  }
  function Cl(X) {
    if (X.preventDefault(), vl || Ql.current) return;
    if (r.trim().length < 2) {
      Tl("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(Q)) {
      Tl("Enter a valid 10-digit Indian WhatsApp number.");
      return;
    }
    Tl(""), $.current || ($.current = { session: Ms(), step1Event: Ms() }, L.current = sa());
    const El = Lt("step_1_partial", T0, null);
    tt.current = El, N(2), A(El);
  }
  function A(X) {
    sl(!0), xl(!1), ft("Saving your contact details…"), Ql.current = S0(X), Ql.current.then((El) => {
      sl(!1), ft(""), xl(!El.delivered), El.error && Tl(El.error.message), El.delivered && B();
    });
  }
  function B() {
    !vt.current && $.current && (vt.current = Wh($.current.step1Event, L.current || sa()));
  }
  async function x(X) {
    if (vl) return;
    Tl("");
    const El = E0(fl), o = z0(_), z = !o || /^@[a-zA-Z0-9._]{1,30}$/.test(o);
    if (!X) {
      if (fl.trim() && !El) {
        Tl("Enter a valid business website, or leave it empty.");
        return;
      }
      if (!z) {
        Tl("Enter an Instagram @handle, or leave it empty.");
        return;
      }
    }
    const U = { ...Nl, website: El, instagram: z ? o : null };
    lt(!0), ft("Saving your details…");
    try {
      const H = Ql.current ? await Ql.current : { delivered: !1, queued: !1 };
      if (H.error) {
        Tl(H.error.message), xl(!0);
        return;
      }
      if (!H.delivered) {
        Tl("Your contact details are still waiting to be saved. Please retry before finishing."), xl(!0);
        return;
      }
      if (!Yl.current) {
        const R = M0({ fullName: r, phone: Q, qualification: U }).lead_score >= 80 ? Ms() : null;
        Yl.current = Lt("step_2_completed", U, R);
      }
      const ll = Yl.current, W = await S0(ll);
      if (W.error) {
        Tl(W.error.message), xl(!0);
        return;
      }
      W.delivered && B(), b0({
        status: n1(H, W),
        is_meta_ad_lead: cn((L.current || sa()).utms),
        full_name: r.trim(),
        phone_e164: `91${Q}`,
        qualification: U
      });
    } catch {
      b0({
        status: "failed",
        is_meta_ad_lead: cn((L.current || sa()).utms),
        full_name: r.trim(),
        phone_e164: `91${Q}`,
        qualification: U
      });
    } finally {
      lt(!1);
    }
  }
  const ol = `https://wa.me/917016160667?text=${encodeURIComponent(
    `Hi Aarambh Agency, I filled out your form. My name is ${r.trim()} and my number is +91${Q}.`
  )}`, tl = z0(_), pl = i1({ fullName: r, phone: Q, qualification: {
    ...Nl,
    website: E0(fl),
    instagram: tl && /^@[a-zA-Z0-9._]{1,30}$/.test(tl) ? tl : null
  } });
  return /* @__PURE__ */ D.jsxs("div", { className: "lead-capture-root", "data-form-location": d, children: [
    /* @__PURE__ */ D.jsxs("div", { className: "form-header", children: [
      /* @__PURE__ */ D.jsx("h2", { ref: Dt, tabIndex: -1, id: `${d}-form-heading`, className: "form-title", children: b === 1 ? /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
        "Book your ",
        /* @__PURE__ */ D.jsx("mark", { className: "marketing-highlight", children: "free ads review" })
      ] }) : "Help us prepare your call" }),
      /* @__PURE__ */ D.jsx("p", { className: "form-subtitle", children: b === 1 ? "A free 30-minute call. We’ll contact you within 1 working day." : "These details help us understand your business and prepare your call. All fields are optional." })
    ] }),
    /* @__PURE__ */ D.jsxs("div", { className: "form-progress-wrap", children: [
      /* @__PURE__ */ D.jsxs("div", { className: "progress-info", children: [
        /* @__PURE__ */ D.jsxs("span", { children: [
          "Step ",
          b,
          " of 2"
        ] }),
        /* @__PURE__ */ D.jsxs("span", { className: "form-progress-percent", children: [
          pl.percent,
          "% added"
        ] })
      ] }),
      /* @__PURE__ */ D.jsx(
        "div",
        {
          className: "progress-track",
          role: "progressbar",
          "aria-label": "Form details answered",
          "aria-valuenow": pl.percent,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuetext": `${pl.completed} of ${pl.total} details answered; ${pl.remaining} remaining. Optional details may be skipped.`,
          children: /* @__PURE__ */ D.jsx("div", { className: "progress-bar", style: { width: `${pl.percent}%` } })
        }
      ),
      b === 2 && /* @__PURE__ */ D.jsx("p", { className: "form-progress-summary", "aria-live": "polite", "aria-atomic": "true", children: pl.remaining ? `${pl.completed} of ${pl.total} details added · optional` : "Ready to send" })
    ] }),
    b === 1 ? /* @__PURE__ */ D.jsx("form", { className: "multi-step-form", onSubmit: Cl, noValidate: !0, children: /* @__PURE__ */ D.jsxs("div", { className: "form-step active", children: [
      /* @__PURE__ */ D.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ D.jsxs("label", { className: "step-field-label", htmlFor: `${d}-full-name`, children: [
          "Full name ",
          /* @__PURE__ */ D.jsx("span", { className: "required", children: "*" })
        ] }),
        /* @__PURE__ */ D.jsx(
          "input",
          {
            id: `${d}-full-name`,
            className: "form-input",
            type: "text",
            name: "fullName",
            autoComplete: "name",
            required: !0,
            placeholder: "Your name",
            value: r,
            onChange: (X) => p(X.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ D.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ D.jsxs("label", { className: "step-field-label", htmlFor: `${d}-phone`, children: [
          "WhatsApp number ",
          /* @__PURE__ */ D.jsx("span", { className: "required", children: "*" })
        ] }),
        /* @__PURE__ */ D.jsxs("div", { className: "phone-input-wrap", children: [
          /* @__PURE__ */ D.jsx("span", { className: "phone-prefix", "aria-label": "Country code India", children: "+91" }),
          /* @__PURE__ */ D.jsx(
            "input",
            {
              id: `${d}-phone`,
              className: "form-input phone-field",
              type: "tel",
              name: "phone",
              autoComplete: "tel-national",
              required: !0,
              inputMode: "numeric",
              placeholder: "98765 43210",
              value: Q,
              onChange: (X) => ul(Lh(X.target.value))
            }
          )
        ] })
      ] }),
      Kl && /* @__PURE__ */ D.jsx("p", { className: "mb-3 text-sm form-error", role: "alert", children: Kl }),
      /* @__PURE__ */ D.jsxs("button", { className: "btn btn-cta btn-submit flex w-full items-center justify-center gap-2", type: "submit", disabled: vl, children: [
        vl && /* @__PURE__ */ D.jsx(N0, {}),
        " ",
        /* @__PURE__ */ D.jsx("span", { className: "btn-label", children: "Continue" }),
        /* @__PURE__ */ D.jsx(O0, {})
      ] }),
      /* @__PURE__ */ D.jsxs("p", { className: "field-note form-consent", children: [
        "By continuing, you agree we may save your details and contact you about this enquiry. ",
        /* @__PURE__ */ D.jsx("a", { className: "underline", href: "privacy.html", target: "_blank", rel: "noopener noreferrer", children: "Privacy Policy" })
      ] })
    ] }) }) : /* @__PURE__ */ D.jsx("form", { className: "multi-step-form", onSubmit: (X) => {
      X.preventDefault(), x(!1);
    }, noValidate: !0, children: /* @__PURE__ */ D.jsxs("div", { className: "form-step active", children: [
      /* @__PURE__ */ D.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ D.jsx("label", { className: "step-field-label", htmlFor: `${d}-category`, children: "Business category" }),
        /* @__PURE__ */ D.jsxs(
          "select",
          {
            id: `${d}-category`,
            className: "form-input",
            value: Nl.business_category || "",
            onChange: (X) => hl({ ...Nl, business_category: X.target.value || null }),
            children: [
              /* @__PURE__ */ D.jsx("option", { value: "", children: "Select your business category" }),
              Xh.map((X) => /* @__PURE__ */ D.jsx("option", { value: X, children: X }, X))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ D.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ D.jsx("label", { className: "step-field-label", htmlFor: `${d}-challenge`, children: "What is your biggest challenge?" }),
        /* @__PURE__ */ D.jsxs(
          "select",
          {
            id: `${d}-challenge`,
            className: "form-input",
            value: Nl.pain_point || "",
            onChange: (X) => hl({ ...Nl, pain_point: X.target.value || null }),
            children: [
              /* @__PURE__ */ D.jsx("option", { value: "", children: "Select your main challenge" }),
              Vh.map((X, El) => /* @__PURE__ */ D.jsx("option", { value: X, children: f1[El] }, X))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ D.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ D.jsx("label", { className: "step-field-label", htmlFor: `${d}-timeline`, children: "How soon do you want to start?" }),
        /* @__PURE__ */ D.jsxs(
          "select",
          {
            id: `${d}-timeline`,
            className: "form-input",
            value: Nl.start_timeline || "",
            onChange: (X) => hl({ ...Nl, start_timeline: X.target.value || null }),
            children: [
              /* @__PURE__ */ D.jsx("option", { value: "", children: "Select a start time" }),
              Zh.map((X, El) => /* @__PURE__ */ D.jsx("option", { value: X, children: c1[El] }, X))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ D.jsxs("div", { className: "form-online-fields grid grid-cols-1 gap-x-5 sm:grid-cols-2", children: [
        /* @__PURE__ */ D.jsxs("div", { className: "input-group", children: [
          /* @__PURE__ */ D.jsx("label", { className: "step-field-label", htmlFor: `${d}-website`, children: "Business website" }),
          /* @__PURE__ */ D.jsx(
            "input",
            {
              id: `${d}-website`,
              className: "form-input",
              type: "text",
              inputMode: "url",
              placeholder: "yourbusiness.com",
              value: fl,
              onChange: (X) => Y(X.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ D.jsxs("div", { className: "input-group", children: [
          /* @__PURE__ */ D.jsx("label", { className: "step-field-label", htmlFor: `${d}-instagram`, children: "Instagram handle" }),
          /* @__PURE__ */ D.jsxs("div", { className: "phone-input-wrap", children: [
            /* @__PURE__ */ D.jsx("span", { className: "phone-prefix", "aria-hidden": "true", children: "@" }),
            /* @__PURE__ */ D.jsx(
              "input",
              {
                id: `${d}-instagram`,
                className: "form-input phone-field",
                type: "text",
                placeholder: "yourbusiness",
                value: _.replace(/^@/, ""),
                onChange: (X) => j(X.target.value.replace(/^@/, ""))
              }
            )
          ] })
        ] })
      ] }),
      Kl && /* @__PURE__ */ D.jsx("p", { className: "mb-3 text-sm form-error", role: "alert", children: Kl }),
      /* @__PURE__ */ D.jsxs("button", { className: "btn btn-cta btn-submit flex w-full items-center justify-center gap-2", type: "submit", disabled: vl || Ul, children: [
        (vl || Ul) && /* @__PURE__ */ D.jsx(N0, {}),
        " ",
        /* @__PURE__ */ D.jsx("span", { className: "btn-label", children: "Book My Free Call" }),
        /* @__PURE__ */ D.jsx(O0, {})
      ] }),
      /* @__PURE__ */ D.jsx(
        "button",
        {
          className: "form-skip-action text-sm font-semibold form-muted underline disabled:opacity-50",
          type: "button",
          onClick: () => {
            x(!0);
          },
          disabled: vl || Ul,
          children: "Skip & Finish"
        }
      )
    ] }) }),
    Zt && /* @__PURE__ */ D.jsx("p", { className: "mt-4 text-center text-sm form-muted", role: "status", "aria-live": "polite", children: Zt }),
    At && /* @__PURE__ */ D.jsxs("div", { className: "form-delivery-actions", children: [
      /* @__PURE__ */ D.jsx(
        "button",
        {
          className: "btn btn-retry",
          type: "button",
          disabled: vl || Ul,
          onClick: () => {
            vl || Ul || (Yl.current ? x(!0) : tt.current && A(tt.current));
          },
          children: Yl.current ? "Retry saving submitted details" : "Retry saving contact details"
        }
      ),
      /* @__PURE__ */ D.jsx("a", { className: "btn btn-wa", href: ol, target: "_blank", rel: "noopener noreferrer", children: "Send on WhatsApp" })
    ] })
  ] });
}
document.querySelectorAll("[data-lead-capture-root]").forEach((d) => {
  const b = d.dataset.leadCaptureRoot === "top" ? "top" : "main";
  Qh.createRoot(d).render(/* @__PURE__ */ D.jsx(s1, { location: b }));
});
