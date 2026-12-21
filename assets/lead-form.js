var Es = { exports: {} }, an = {};
var id;
function Mh() {
  if (id) return an;
  id = 1;
  var d = /* @__PURE__ */ Symbol.for("react.transitional.element"), E = /* @__PURE__ */ Symbol.for("react.fragment");
  function D(r, q, w) {
    var dl = null;
    if (w !== void 0 && (dl = "" + w), q.key !== void 0 && (dl = "" + q.key), "key" in q) {
      w = {};
      for (var El in q)
        El !== "key" && (w[El] = q[El]);
    } else w = q;
    return q = w.ref, {
      $$typeof: d,
      type: r,
      key: dl,
      ref: q !== void 0 ? q : null,
      props: w
    };
  }
  return an.Fragment = E, an.jsx = D, an.jsxs = D, an;
}
var fd;
function Uh() {
  return fd || (fd = 1, Es.exports = Mh()), Es.exports;
}
var A = Uh(), zs = { exports: {} }, nn = {}, Ns = { exports: {} }, Os = {};
var cd;
function Ch() {
  return cd || (cd = 1, (function(d) {
    function E(O, B) {
      var x = O.length;
      O.push(B);
      l: for (; 0 < x; ) {
        var sl = x - 1 >>> 1, P = O[sl];
        if (0 < q(P, B))
          O[sl] = B, O[x] = P, x = sl;
        else break l;
      }
    }
    function D(O) {
      return O.length === 0 ? null : O[0];
    }
    function r(O) {
      if (O.length === 0) return null;
      var B = O[0], x = O.pop();
      if (x !== B) {
        O[0] = x;
        l: for (var sl = 0, P = O.length, Al = P >>> 1; sl < Al; ) {
          var Q = 2 * (sl + 1) - 1, pl = O[Q], o = Q + 1, z = O[o];
          if (0 > q(pl, x))
            o < P && 0 > q(z, pl) ? (O[sl] = z, O[o] = x, sl = o) : (O[sl] = pl, O[Q] = x, sl = Q);
          else if (o < P && 0 > q(z, x))
            O[sl] = z, O[o] = x, sl = o;
          else break l;
        }
      }
      return B;
    }
    function q(O, B) {
      var x = O.sortIndex - B.sortIndex;
      return x !== 0 ? x : O.id - B.id;
    }
    if (d.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var w = performance;
      d.unstable_now = function() {
        return w.now();
      };
    } else {
      var dl = Date, El = dl.now();
      d.unstable_now = function() {
        return dl.now() - El;
      };
    }
    var hl = [], il = [], Y = 1, _ = null, j = 3, vl = !1, lt = !1, Ml = !1, cl = !1, Kl = typeof setTimeout == "function" ? setTimeout : null, Ul = typeof clearTimeout == "function" ? clearTimeout : null, Lt = typeof setImmediate < "u" ? setImmediate : null;
    function ct(O) {
      for (var B = D(il); B !== null; ) {
        if (B.callback === null) r(il);
        else if (B.startTime <= O)
          r(il), B.sortIndex = B.expirationTime, E(hl, B);
        else break;
        B = D(il);
      }
    }
    function At(O) {
      if (Ml = !1, ct(O), !lt)
        if (D(hl) !== null)
          lt = !0, tt || (tt = !0, Bl());
        else {
          var B = D(il);
          B !== null && Cl(At, B.startTime - O);
        }
    }
    var tt = !1, K = -1, k = 5, Gl = -1;
    function Ql() {
      return cl ? !0 : !(d.unstable_now() - Gl < k);
    }
    function et() {
      if (cl = !1, tt) {
        var O = d.unstable_now();
        Gl = O;
        var B = !0;
        try {
          l: {
            lt = !1, Ml && (Ml = !1, Ul(K), K = -1), vl = !0;
            var x = j;
            try {
              t: {
                for (ct(O), _ = D(hl); _ !== null && !(_.expirationTime > O && Ql()); ) {
                  var sl = _.callback;
                  if (typeof sl == "function") {
                    _.callback = null, j = _.priorityLevel;
                    var P = sl(
                      _.expirationTime <= O
                    );
                    if (O = d.unstable_now(), typeof P == "function") {
                      _.callback = P, ct(O), B = !0;
                      break t;
                    }
                    _ === D(hl) && r(hl), ct(O);
                  } else r(hl);
                  _ = D(hl);
                }
                if (_ !== null) B = !0;
                else {
                  var Al = D(il);
                  Al !== null && Cl(
                    At,
                    Al.startTime - O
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
          B ? Bl() : tt = !1;
        }
      }
    }
    var Bl;
    if (typeof Lt == "function")
      Bl = function() {
        Lt(et);
      };
    else if (typeof MessageChannel < "u") {
      var pt = new MessageChannel(), Yt = pt.port2;
      pt.port1.onmessage = et, Bl = function() {
        Yt.postMessage(null);
      };
    } else
      Bl = function() {
        Kl(et, 0);
      };
    function Cl(O, B) {
      K = Kl(function() {
        O(d.unstable_now());
      }, B);
    }
    d.unstable_IdlePriority = 5, d.unstable_ImmediatePriority = 1, d.unstable_LowPriority = 4, d.unstable_NormalPriority = 3, d.unstable_Profiling = null, d.unstable_UserBlockingPriority = 2, d.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, d.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : k = 0 < O ? Math.floor(1e3 / O) : 5;
    }, d.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, d.unstable_next = function(O) {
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
        return O();
      } finally {
        j = x;
      }
    }, d.unstable_requestPaint = function() {
      cl = !0;
    }, d.unstable_runWithPriority = function(O, B) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var x = j;
      j = O;
      try {
        return B();
      } finally {
        j = x;
      }
    }, d.unstable_scheduleCallback = function(O, B, x) {
      var sl = d.unstable_now();
      switch (typeof x == "object" && x !== null ? (x = x.delay, x = typeof x == "number" && 0 < x ? sl + x : sl) : x = sl, O) {
        case 1:
          var P = -1;
          break;
        case 2:
          P = 250;
          break;
        case 5:
          P = 1073741823;
          break;
        case 4:
          P = 1e4;
          break;
        default:
          P = 5e3;
      }
      return P = x + P, O = {
        id: Y++,
        callback: B,
        priorityLevel: O,
        startTime: x,
        expirationTime: P,
        sortIndex: -1
      }, x > sl ? (O.sortIndex = x, E(il, O), D(hl) === null && O === D(il) && (Ml ? (Ul(K), K = -1) : Ml = !0, Cl(At, x - sl))) : (O.sortIndex = P, E(hl, O), lt || vl || (lt = !0, tt || (tt = !0, Bl()))), O;
    }, d.unstable_shouldYield = Ql, d.unstable_wrapCallback = function(O) {
      var B = j;
      return function() {
        var x = j;
        j = B;
        try {
          return O.apply(this, arguments);
        } finally {
          j = x;
        }
      };
    };
  })(Os)), Os;
}
var sd;
function Rh() {
  return sd || (sd = 1, Ns.exports = Ch()), Ns.exports;
}
var As = { exports: {} }, Z = {};
var od;
function Hh() {
  if (od) return Z;
  od = 1;
  var d = /* @__PURE__ */ Symbol.for("react.transitional.element"), E = /* @__PURE__ */ Symbol.for("react.portal"), D = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), q = /* @__PURE__ */ Symbol.for("react.profiler"), w = /* @__PURE__ */ Symbol.for("react.consumer"), dl = /* @__PURE__ */ Symbol.for("react.context"), El = /* @__PURE__ */ Symbol.for("react.forward_ref"), hl = /* @__PURE__ */ Symbol.for("react.suspense"), il = /* @__PURE__ */ Symbol.for("react.memo"), Y = /* @__PURE__ */ Symbol.for("react.lazy"), _ = /* @__PURE__ */ Symbol.for("react.activity"), j = /* @__PURE__ */ Symbol.for("react.view_transition"), vl = Symbol.iterator;
  function lt(o) {
    return o === null || typeof o != "object" ? null : (o = vl && o[vl] || o["@@iterator"], typeof o == "function" ? o : null);
  }
  var Ml = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, cl = Object.assign, Kl = {};
  function Ul(o, z, M) {
    this.props = o, this.context = z, this.refs = Kl, this.updater = M || Ml;
  }
  Ul.prototype.isReactComponent = {}, Ul.prototype.setState = function(o, z) {
    if (typeof o != "object" && typeof o != "function" && o != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, o, z, "setState");
  }, Ul.prototype.forceUpdate = function(o) {
    this.updater.enqueueForceUpdate(this, o, "forceUpdate");
  };
  function Lt() {
  }
  Lt.prototype = Ul.prototype;
  function ct(o, z, M) {
    this.props = o, this.context = z, this.refs = Kl, this.updater = M || Ml;
  }
  var At = ct.prototype = new Lt();
  At.constructor = ct, cl(At, Ul.prototype), At.isPureReactComponent = !0;
  var tt = Array.isArray;
  function K() {
  }
  var k = { H: null, A: null, T: null, S: null }, Gl = Object.prototype.hasOwnProperty;
  function Ql(o, z, M) {
    var R = M.ref;
    return {
      $$typeof: d,
      type: o,
      key: z,
      ref: R !== void 0 ? R : null,
      props: M
    };
  }
  function et(o, z) {
    return Ql(o.type, z, o.props);
  }
  function Bl(o) {
    return typeof o == "object" && o !== null && o.$$typeof === d;
  }
  function pt(o) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + o.replace(/[=:]/g, function(M) {
      return z[M];
    });
  }
  var Yt = /\/+/g;
  function Cl(o, z) {
    return typeof o == "object" && o !== null && o.key != null ? pt("" + o.key) : z.toString(36);
  }
  function O(o) {
    switch (o.status) {
      case "fulfilled":
        return o.value;
      case "rejected":
        throw o.reason;
      default:
        switch (typeof o.status == "string" ? o.then(K, K) : (o.status = "pending", o.then(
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
  function B(o, z, M, R, ll) {
    var tl = typeof o;
    (tl === "undefined" || tl === "boolean") && (o = null);
    var el = !1;
    if (o === null) el = !0;
    else
      switch (tl) {
        case "bigint":
        case "string":
        case "number":
          el = !0;
          break;
        case "object":
          switch (o.$$typeof) {
            case d:
            case E:
              el = !0;
              break;
            case Y:
              return el = o._init, B(
                el(o._payload),
                z,
                M,
                R,
                ll
              );
          }
      }
    if (el)
      return ll = ll(o), el = R === "" ? "." + Cl(o, 0) : R, tt(ll) ? (M = "", el != null && (M = el.replace(Yt, "$&/") + "/"), B(ll, z, M, "", function(au) {
        return au;
      })) : ll != null && (Bl(ll) && (ll = et(
        ll,
        M + (ll.key == null || o && o.key === ll.key ? "" : ("" + ll.key).replace(
          Yt,
          "$&/"
        ) + "/") + el
      )), z.push(ll)), 1;
    el = 0;
    var C = R === "" ? "." : R + ":";
    if (tt(o))
      for (var X = 0; X < o.length; X++)
        R = o[X], tl = C + Cl(R, X), el += B(
          R,
          z,
          M,
          tl,
          ll
        );
    else if (X = lt(o), typeof X == "function")
      for (o = X.call(o), X = 0; !(R = o.next()).done; )
        R = R.value, tl = C + Cl(R, X++), el += B(
          R,
          z,
          M,
          tl,
          ll
        );
    else if (tl === "object") {
      if (typeof o.then == "function")
        return B(
          O(o),
          z,
          M,
          R,
          ll
        );
      throw z = String(o), Error(
        "Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return el;
  }
  function x(o, z, M) {
    if (o == null) return o;
    var R = [], ll = 0;
    return B(o, R, "", "", function(tl) {
      return z.call(M, tl, ll++);
    }), R;
  }
  function sl(o) {
    if (o._status === -1) {
      var z = o._result, M = z();
      M.then(
        function(R) {
          (o._status === 0 || o._status === -1) && (o._status = 1, o._result = R, M.status === void 0 && (M.status = "fulfilled", M.value = R));
        },
        function(R) {
          (o._status === 0 || o._status === -1) && (o._status = 2, o._result = R, M.status === void 0 && (M.status = "rejected", M.reason = R));
        }
      ), o._status === -1 && (o._status = 0, o._result = M);
    }
    if (o._status === 1) return o._result.default;
    throw o._result;
  }
  var P = typeof reportError == "function" ? reportError : function(o) {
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
  function Al(o) {
    var z = k.T, M = {};
    M.types = z !== null ? z.types : null, k.T = M;
    try {
      var R = o(), ll = k.S;
      ll !== null && ll(M, R), typeof R == "object" && R !== null && typeof R.then == "function" && R.then(K, P);
    } catch (tl) {
      P(tl);
    } finally {
      z !== null && M.types !== null && (z.types = M.types), k.T = z;
    }
  }
  function Q(o) {
    var z = k.T;
    if (z !== null) {
      var M = z.types;
      M === null ? z.types = [o] : M.indexOf(o) === -1 && M.push(o);
    } else Al(Q.bind(null, o));
  }
  var pl = {
    map: x,
    forEach: function(o, z, M) {
      x(
        o,
        function() {
          z.apply(this, arguments);
        },
        M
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
      if (!Bl(o))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return o;
    }
  };
  return Z.Activity = _, Z.Children = pl, Z.Component = Ul, Z.Fragment = D, Z.Profiler = q, Z.PureComponent = ct, Z.StrictMode = r, Z.Suspense = hl, Z.ViewTransition = j, Z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = k, Z.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(o) {
      return k.H.useMemoCache(o);
    }
  }, Z.addTransitionType = Q, Z.cache = function(o) {
    return function() {
      return o.apply(null, arguments);
    };
  }, Z.cacheSignal = function() {
    return null;
  }, Z.cloneElement = function(o, z, M) {
    if (o == null)
      throw Error(
        "The argument must be a React element, but you passed " + o + "."
      );
    var R = cl({}, o.props), ll = o.key;
    if (z != null)
      for (tl in z.key !== void 0 && (ll = "" + z.key), z)
        !Gl.call(z, tl) || tl === "key" || tl === "__self" || tl === "__source" || tl === "ref" && z.ref === void 0 || (R[tl] = z[tl]);
    var tl = arguments.length - 2;
    if (tl === 1) R.children = M;
    else if (1 < tl) {
      for (var el = Array(tl), C = 0; C < tl; C++)
        el[C] = arguments[C + 2];
      R.children = el;
    }
    return Ql(o.type, ll, R);
  }, Z.createContext = function(o) {
    return o = {
      $$typeof: dl,
      _currentValue: o,
      _currentValue2: o,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, o.Provider = o, o.Consumer = {
      $$typeof: w,
      _context: o
    }, o;
  }, Z.createElement = function(o, z, M) {
    var R, ll = {}, tl = null;
    if (z != null)
      for (R in z.key !== void 0 && (tl = "" + z.key), z)
        Gl.call(z, R) && R !== "key" && R !== "__self" && R !== "__source" && (ll[R] = z[R]);
    var el = arguments.length - 2;
    if (el === 1) ll.children = M;
    else if (1 < el) {
      for (var C = Array(el), X = 0; X < el; X++)
        C[X] = arguments[X + 2];
      ll.children = C;
    }
    if (o && o.defaultProps)
      for (R in el = o.defaultProps, el)
        ll[R] === void 0 && (ll[R] = el[R]);
    return Ql(o, tl, ll);
  }, Z.createRef = function() {
    return { current: null };
  }, Z.forwardRef = function(o) {
    return { $$typeof: El, render: o };
  }, Z.isValidElement = Bl, Z.lazy = function(o) {
    return {
      $$typeof: Y,
      _payload: { _status: -1, _result: o },
      _init: sl
    };
  }, Z.memo = function(o, z) {
    return {
      $$typeof: il,
      type: o,
      compare: z === void 0 ? null : z
    };
  }, Z.startTransition = Al, Z.unstable_useCacheRefresh = function() {
    return k.H.useCacheRefresh();
  }, Z.use = function(o) {
    return k.H.use(o);
  }, Z.useActionState = function(o, z, M) {
    return k.H.useActionState(o, z, M);
  }, Z.useCallback = function(o, z) {
    return k.H.useCallback(o, z);
  }, Z.useContext = function(o) {
    return k.H.useContext(o);
  }, Z.useDebugValue = function() {
  }, Z.useDeferredValue = function(o, z) {
    return k.H.useDeferredValue(o, z);
  }, Z.useEffect = function(o, z) {
    return k.H.useEffect(o, z);
  }, Z.useEffectEvent = function(o) {
    return k.H.useEffectEvent(o);
  }, Z.useId = function() {
    return k.H.useId();
  }, Z.useImperativeHandle = function(o, z, M) {
    return k.H.useImperativeHandle(o, z, M);
  }, Z.useInsertionEffect = function(o, z) {
    return k.H.useInsertionEffect(o, z);
  }, Z.useLayoutEffect = function(o, z) {
    return k.H.useLayoutEffect(o, z);
  }, Z.useMemo = function(o, z) {
    return k.H.useMemo(o, z);
  }, Z.useOptimistic = function(o, z) {
    return k.H.useOptimistic(o, z);
  }, Z.useReducer = function(o, z, M) {
    return k.H.useReducer(o, z, M);
  }, Z.useRef = function(o) {
    return k.H.useRef(o);
  }, Z.useState = function(o) {
    return k.H.useState(o);
  }, Z.useSyncExternalStore = function(o, z, M) {
    return k.H.useSyncExternalStore(
      o,
      z,
      M
    );
  }, Z.useTransition = function() {
    return k.H.useTransition();
  }, Z.version = "19.3.1", Z;
}
var rd;
function Rs() {
  return rd || (rd = 1, As.exports = Hh()), As.exports;
}
var ps = { exports: {} }, Pl = {};
var md;
function qh() {
  if (md) return Pl;
  md = 1;
  var d = Rs();
  function E(Y) {
    var _ = "https://react.dev/errors/" + Y;
    if (1 < arguments.length) {
      _ += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        _ += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + Y + "; visit " + _ + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, q = /* @__PURE__ */ Symbol.for("react.portal"), w = /* @__PURE__ */ Symbol.for("react.recoverable"), dl = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function El(Y, _, j) {
    var vl = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: q,
      key: vl == null ? null : vl === dl ? dl : "" + vl,
      children: Y,
      containerInfo: _,
      implementation: j
    };
  }
  var hl = d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function il(Y, _) {
    if (Y === "font") return "";
    if (typeof _ == "string")
      return _ === "use-credentials" ? _ : "";
  }
  return Pl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Pl.browser = function(Y) {
    return { $$typeof: w, _reason: Y };
  }, Pl.createPortal = function(Y, _) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!_ || _.nodeType !== 1 && _.nodeType !== 9 && _.nodeType !== 11)
      throw Error(E(299));
    return El(Y, _, null, j);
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
      var j = _.as, vl = il(j, _.crossOrigin), lt = typeof _.integrity == "string" ? _.integrity : void 0, Ml = typeof _.fetchPriority == "string" ? _.fetchPriority : void 0;
      j === "style" ? r.d.S(
        Y,
        typeof _.precedence == "string" ? _.precedence : void 0,
        {
          crossOrigin: vl,
          integrity: lt,
          fetchPriority: Ml
        }
      ) : j === "script" && r.d.X(Y, {
        crossOrigin: vl,
        integrity: lt,
        fetchPriority: Ml,
        nonce: typeof _.nonce == "string" ? _.nonce : void 0
      });
    }
  }, Pl.preinitModule = function(Y, _) {
    if (typeof Y == "string")
      if (typeof _ == "object" && _ !== null) {
        if (_.as == null || _.as === "script") {
          var j = il(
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
      var j = _.as, vl = il(j, _.crossOrigin);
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
        var j = il(_.as, _.crossOrigin);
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
var dd;
function jh() {
  if (dd) return ps.exports;
  dd = 1;
  function d() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(d);
      } catch (E) {
        console.error(E);
      }
  }
  return d(), ps.exports = qh(), ps.exports;
}
var vd;
function Bh() {
  if (vd) return nn;
  vd = 1;
  var d = Rh(), E = Rs(), D = jh();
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
  function w(l) {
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
  function El(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function hl(l) {
    if (w(l) !== l)
      throw Error(r(188));
  }
  function il(l) {
    var t = l.alternate;
    if (!t) {
      if (t = w(l), t === null) throw Error(r(188));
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
          if (n === u) return hl(a), l;
          if (n === e) return hl(a), t;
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
  function Y(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = Y(l), t !== null) return t;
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
    var t = [null, null], u = j(l);
    return u === null || Ml(
      t,
      l,
      u.child,
      { foundSelf: !1 }
    ), t;
  }
  function Ml(l, t, u, e) {
    for (; u !== null; ) {
      if (u === t) e.foundSelf = !0;
      else if (u.tag === 5 || u.tag === 27 || u.tag === 6) {
        if (e.foundSelf) return l[1] = u, !0;
        l[0] = u;
      } else if ((u.tag !== 22 || u.memoizedState === null) && Ml(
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
  var Kl = null, Ul = null;
  function Lt(l, t, u) {
    return l === u ? !0 : l === t ? (Kl = l, !0) : !1;
  }
  function ct(l, t, u) {
    return l === u ? (Ul = l, !1) : l === t ? (Ul !== null && (Kl = l), !0) : !1;
  }
  function At(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function tt(l, t, u) {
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
  var K = Object.assign, k = /* @__PURE__ */ Symbol.for("react.element"), Gl = /* @__PURE__ */ Symbol.for("react.transitional.element"), Ql = /* @__PURE__ */ Symbol.for("react.portal"), et = /* @__PURE__ */ Symbol.for("react.fragment"), Bl = /* @__PURE__ */ Symbol.for("react.strict_mode"), pt = /* @__PURE__ */ Symbol.for("react.profiler"), Yt = /* @__PURE__ */ Symbol.for("react.consumer"), Cl = /* @__PURE__ */ Symbol.for("react.context"), O = /* @__PURE__ */ Symbol.for("react.forward_ref"), B = /* @__PURE__ */ Symbol.for("react.suspense"), x = /* @__PURE__ */ Symbol.for("react.suspense_list"), sl = /* @__PURE__ */ Symbol.for("react.memo"), P = /* @__PURE__ */ Symbol.for("react.lazy"), Al = /* @__PURE__ */ Symbol.for("react.activity"), Q = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), pl = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), o = /* @__PURE__ */ Symbol.for("react.view_transition"), z = /* @__PURE__ */ Symbol.for("react.recoverable"), M = Symbol.iterator;
  function R(l) {
    return l === null || typeof l != "object" ? null : (l = M && l[M] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var ll = /* @__PURE__ */ Symbol.for("react.client.reference");
  function tl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === ll ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case et:
        return "Fragment";
      case pt:
        return "Profiler";
      case Bl:
        return "StrictMode";
      case B:
        return "Suspense";
      case x:
        return "SuspenseList";
      case Al:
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
        case Yt:
          return (l._context.displayName || "Context") + ".Consumer";
        case O:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case sl:
          return t = l.displayName || null, t !== null ? t : tl(l.type) || "Memo";
        case P:
          t = l._payload, l = l._init;
          try {
            return tl(l(t));
          } catch {
          }
      }
    return null;
  }
  var el = Array.isArray, C = E.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = D.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, au = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Qi = [], _e = -1;
  function Kt(l) {
    return { current: l };
  }
  function Jl(l) {
    0 > _e || (l.current = Qi[_e], Qi[_e] = null, _e--);
  }
  function Sl(l, t) {
    _e++, Qi[_e] = l.current, l.current = t;
  }
  var Jt = Kt(null), oa = Kt(null), bu = Kt(null), sn = Kt(null);
  function on(l, t) {
    switch (Sl(bu, t), Sl(oa, l), Sl(Jt, null), t.nodeType) {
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
    Jl(Jt), Sl(Jt, l);
  }
  function be() {
    Jl(Jt), Jl(oa), Jl(bu);
  }
  function Xi(l) {
    var t = l.memoizedState;
    t !== null && (fa._currentValue = t.memoizedState, Sl(sn, l)), t = Jt.current;
    var u = h0(t, l.type);
    t !== u && (Sl(oa, l), Sl(Jt, u));
  }
  function rn(l) {
    oa.current === l && (Jl(Jt), Jl(oa)), sn.current === l && (Jl(sn), fa._currentValue = au);
  }
  var Zi, js;
  function Tu(l) {
    if (Zi === void 0)
      try {
        throw Error();
      } catch (u) {
        var t = u.stack.trim().match(/\n( *(at )?)/);
        Zi = t && t[1] || "", js = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Zi + l + js;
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
  var Ki = Object.prototype.hasOwnProperty, Ji = d.unstable_scheduleCallback, wi = d.unstable_cancelCallback, qd = d.unstable_shouldYield, jd = d.unstable_requestPaint, yt = d.unstable_now, Bd = d.unstable_getCurrentPriorityLevel, Ys = d.unstable_ImmediatePriority, xs = d.unstable_UserBlockingPriority, mn = d.unstable_NormalPriority, Yd = d.unstable_LowPriority, Gs = d.unstable_IdlePriority, xd = d.log, Gd = d.unstable_setDisableYieldValue, ra = null, ht = null;
  function Eu(l) {
    if (typeof xd == "function" && Gd(l), ht && typeof ht.setStrictMode == "function")
      try {
        ht.setStrictMode(ra, l);
      } catch {
      }
  }
  var gt = Math.clz32 ? Math.clz32 : Zd, Qd = Math.log, Xd = Math.LN2;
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
        var e = 31 - gt(u), a = 1 << e;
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
      var S = 31 - gt(u), T = 1 << S;
      f[S] = 0, c[S] = -1;
      var m = y[S];
      if (m !== null)
        for (y[S] = null, S = 0; S < m.length; S++) {
          var g = m[S];
          g !== null && (g.lane &= -536870913);
        }
      u &= ~T;
    }
    e !== 0 && Zs(l, e, 0), n !== 0 && a === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Zs(l, t, u) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var e = 31 - gt(t);
    l.entangledLanes |= t, l.entanglements[e] = l.entanglements[e] | 1073741824 | u & 261930;
  }
  function Vs(l, t) {
    var u = l.entangledLanes |= t;
    for (l = l.entanglements; u; ) {
      var e = 31 - gt(u), a = 1 << e;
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
  var nu = Math.random().toString(36).slice(2), wl = "__reactFiber$" + nu, st = "__reactProps$" + nu, Te = "__reactContainer$" + nu, ws = "__reactEvents$" + nu, Kd = "__reactListeners$" + nu, Jd = "__reactHandles$" + nu, $s = "__reactResources$" + nu, va = "__reactMarker$" + nu, gn = "__reactLoad$" + nu;
  function Sn(l) {
    delete l[wl], delete l[st], delete l[Kd], delete l[Jd];
  }
  function Fu(l) {
    var t;
    if (t = l[wl]) return t;
    for (var u = l.parentNode; u; ) {
      if (t = u[Te] || u[wl]) {
        if (u = t.alternate, t.child !== null || u !== null && u.child !== null)
          for (l = H0(l); l !== null; ) {
            if (u = l[wl]) return u;
            l = H0(l);
          }
        return t;
      }
      l = u, u = l.parentNode;
    }
    return null;
  }
  function Ee(l) {
    if (l = l[wl] || l[Te]) {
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
  function ze(l) {
    var t = l[$s];
    return t || (t = l[$s] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Xl(l) {
    l[va] = !0;
  }
  function Ws(l) {
    l[gn] = void 0;
  }
  var Fs = /* @__PURE__ */ new Set(), Is = {};
  function Iu(l, t) {
    Ne(l, t), Ne(l + "Capture", t);
  }
  function Ne(l, t) {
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
  function Dt(l) {
    return l.replace(
      Fd,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ki(l, t, u, e, a, n, i, f) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + St(t)) : l.value !== "" + St(t) && (l.value = "" + St(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? Pi(l, St(l.value)) : Pi(l, St(t)) : u != null ? Pi(l, St(u)) : e != null && l.removeAttribute("value"), a == null && n != null && (l.defaultChecked = !!n), a != null && (l.checked = a && typeof a != "function" && typeof a != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.name = "" + St(f) : l.removeAttribute("name");
  }
  function eo(l, t, u, e, a, n, i, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || u != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Ii(l);
        return;
      }
      u = u != null ? "" + St(u) : "", t = t != null ? "" + St(t) : u, f || t === l.value || (l.value = t), l.defaultValue = t;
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
      for (u = "" + St(u), t = null, a = 0; a < l.length; a++) {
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
    if (t != null && (t = "" + St(t), t !== l.value && (l.value = t), u == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = u != null ? "" + St(u) : "";
  }
  function no(l, t, u, e) {
    if (t == null) {
      if (e != null) {
        if (u != null) throw Error(r(92));
        if (el(e)) {
          if (1 < e.length) throw Error(r(93));
          e = e[0];
        }
        u = e;
      }
      u == null && (u = ""), t = u;
    }
    u = St(t), l.defaultValue = u, e = l.textContent, e === u && e !== "" && e !== null && (l.value = e), Ii(l);
  }
  function Ae(l, t) {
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
  var pe = null, De = null;
  function co(l) {
    var t = Ee(l);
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
              'input[name="' + Dt(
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
      if (ef = !1, (pe !== null || De !== null) && (Ti(), pe && (t = pe, l = De, De = pe = null, co(t), l)))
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
  function Nn() {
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
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Nn : ro, this.isPropagationStopped = ro, this;
    }
    return K(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var u = this.nativeEvent;
        u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1), this.isDefaultPrevented = Nn);
      },
      stopPropagation: function() {
        var u = this.nativeEvent;
        u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0), this.isPropagationStopped = Nn);
      },
      persist: function() {
      },
      isPersistent: Nn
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
  }, On = at(Nu), Sa = K({}, Nu, { view: 0, detail: 0 }), lv = at(Sa), ff, cf, _a, An = K({}, Sa, {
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
  }), mo = at(An), tv = K({}, An, { dataTransfer: 0 }), uv = at(tv), ev = K({}, Sa, { relatedTarget: 0 }), sf = at(ev), av = K({}, Nu, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), nv = at(av), iv = K({}, Nu, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), fv = at(iv), cv = K({}, Nu, { data: 0 }), vo = at(cv), sv = {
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
  var dv = K({}, Sa, {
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
  }), vv = at(dv), yv = K({}, An, {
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
  }), yo = at(yv), hv = K({}, Nu, { submitter: 0 }), gv = at(hv), Sv = K({}, Sa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: of
  }), _v = at(Sv), bv = K({}, Nu, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Tv = at(bv), Ev = K({}, An, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), zv = at(Ev), Nv = K({}, Nu, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Ov = at(Nv), Av = [9, 13, 27, 32], rf = fu && "CompositionEvent" in window, ba = null;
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
  var Me = !1;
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
    if (Me)
      return l === "compositionend" || !rf && _o(l, t) ? (l = oo(), En = nf = zu = null, Me = !1, l) : null;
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
    pe ? De ? De.push(e) : De = [e] : pe = e, t = pi(t, "onChange"), 0 < t.length && (u = new On(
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
  var No = !1;
  if (fu) {
    var mf;
    if (fu) {
      var df = "oninput" in document;
      if (!df) {
        var Oo = document.createElement("div");
        Oo.setAttribute("oninput", "return;"), df = typeof Oo.oninput == "function";
      }
      mf = df;
    } else mf = !1;
    No = mf && (!document.documentMode || 9 < document.documentMode);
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
  function qv(l, t) {
    if (l === "click") return pn(t);
  }
  function jv(l, t) {
    if (l === "input" || l === "change")
      return pn(t);
  }
  function Bv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var _t = typeof Object.is == "function" ? Object.is : Bv;
  function za(l, t) {
    if (_t(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var u = Object.keys(l), e = Object.keys(t);
    if (u.length !== e.length) return !1;
    for (e = 0; e < u.length; e++) {
      var a = u[e];
      if (!Ki.call(t, a) || !_t(l[a], t[a]))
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
  var Yv = fu && "documentMode" in document && 11 >= document.documentMode, Ue = null, hf = null, Na = null, gf = !1;
  function Ro(l, t, u) {
    var e = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
    gf || Ue == null || Ue !== vf(e) || (e = Ue, "selectionStart" in e && yf(e) ? e = { start: e.selectionStart, end: e.selectionEnd } : (e = (e.ownerDocument && e.ownerDocument.defaultView || window).getSelection(), e = {
      anchorNode: e.anchorNode,
      anchorOffset: e.anchorOffset,
      focusNode: e.focusNode,
      focusOffset: e.focusOffset
    }), Na && za(Na, e) || (Na = e, e = pi(hf, "onSelect"), 0 < e.length && (t = new On(
      "onSelect",
      "select",
      null,
      t,
      u
    ), l.push({ event: t, listeners: e }), t.target = Ue)));
  }
  function ku(l, t) {
    var u = {};
    return u[l.toLowerCase()] = t.toLowerCase(), u["Webkit" + l] = "webkit" + t, u["Moz" + l] = "moz" + t, u;
  }
  var Ce = {
    animationend: ku("Animation", "AnimationEnd"),
    animationiteration: ku("Animation", "AnimationIteration"),
    animationstart: ku("Animation", "AnimationStart"),
    transitionrun: ku("Transition", "TransitionRun"),
    transitionstart: ku("Transition", "TransitionStart"),
    transitioncancel: ku("Transition", "TransitionCancel"),
    transitionend: ku("Transition", "TransitionEnd")
  }, Sf = {}, Ho = {};
  fu && (Ho = document.createElement("div").style, "AnimationEvent" in window || (delete Ce.animationend.animation, delete Ce.animationiteration.animation, delete Ce.animationstart.animation), "TransitionEvent" in window || delete Ce.transitionend.transition);
  function Pu(l) {
    if (Sf[l]) return Sf[l];
    if (!Ce[l]) return l;
    var t = Ce[l], u;
    for (u in t)
      if (t.hasOwnProperty(u) && u in Ho)
        return Sf[l] = t[u];
    return l;
  }
  var qo = Pu("animationend"), jo = Pu("animationiteration"), Bo = Pu("animationstart"), xv = Pu("transitionrun"), Gv = Pu("transitionstart"), Qv = Pu("transitioncancel"), Yo = Pu("transitionend"), xo = /* @__PURE__ */ new Map(), _f = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  _f.push("scrollEnd");
  function xt(l, t) {
    xo.set(l, t), Iu(t, [l]);
  }
  var Xv = 0;
  function cu(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Zt.identifierPrefix;
    var u = Xv++;
    return l = "_" + l + "t_" + u.toString(32) + "_", t.autoName = l;
  }
  function Go(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, u = Ie;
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
  }, Mt = [], Re = 0, bf = 0;
  function Mn() {
    for (var l = Re, t = bf = Re = 0; t < l; ) {
      var u = Mt[t];
      Mt[t++] = null;
      var e = Mt[t];
      Mt[t++] = null;
      var a = Mt[t];
      Mt[t++] = null;
      var n = Mt[t];
      if (Mt[t++] = null, e !== null && a !== null) {
        var i = e.pending;
        i === null ? a.next = a : (a.next = i.next, i.next = a), e.pending = a;
      }
      n !== 0 && Qo(u, a, n);
    }
  }
  function Un(l, t, u, e) {
    Mt[Re++] = l, Mt[Re++] = t, Mt[Re++] = u, Mt[Re++] = e, bf |= e, l.lanes |= e, l = l.alternate, l !== null && (l.lanes |= e);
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
    return l.tag === 3 ? (n = l.stateNode, a && t !== null && (a = 31 - gt(u), l = n.hiddenUpdates, e = l[a], e === null ? l[a] = [t] : e.push(t), t.lane = u | 536870912), n) : null;
  }
  function Cn(l) {
    if (50 < Ja)
      throw Ja = 0, bi = null, Error(r(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var He = {};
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
        case Al:
          return l = ot(31, u, t, a), l.elementType = Al, l.lanes = n, l;
        case et:
          return te(u.children, a, n, t);
        case Bl:
          i = 8, a |= 24;
          break;
        case pt:
          return l = ot(12, u, t, a | 2), l.elementType = pt, l.lanes = n, l;
        case B:
          return l = ot(13, u, t, a), l.elementType = B, l.lanes = n, l;
        case x:
          return l = ot(19, u, t, a), l.elementType = x, l.lanes = n, l;
        case Q:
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
              case Cl:
                i = 10;
                break l;
              case Yt:
                i = 9;
                break l;
              case O:
                i = 11;
                break l;
              case sl:
                i = 14;
                break l;
              case P:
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
  function Nf(l, t, u) {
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
  function Ut(l, t) {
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
  var qe = [], je = 0, Hn = null, Oa = 0, Ct = [], Rt = 0, Ou = null, $t = 1, Wt = "";
  function ru(l, t) {
    qe[je++] = Oa, qe[je++] = Hn, Hn = l, Oa = t;
  }
  function Lo(l, t, u) {
    Ct[Rt++] = $t, Ct[Rt++] = Wt, Ct[Rt++] = Ou, Ou = l;
    var e = $t;
    l = Wt;
    var a = 32 - gt(e) - 1;
    e &= ~(1 << a), u += 1;
    var n = 32 - gt(t) + a;
    if (30 < n) {
      var i = a - a % 5;
      n = (e & (1 << i) - 1).toString(32), e >>= i, a -= i, $t = 1 << 32 - gt(t) + a | u << a | e, Wt = n + l;
    } else
      $t = 1 << n | u << a | e, Wt = l;
  }
  function qn(l) {
    l.return !== null && (ru(l, 1), Lo(l, 1, 0));
  }
  function Of(l) {
    for (; l === Hn; )
      Hn = qe[--je], qe[je] = null, Oa = qe[--je], qe[je] = null;
    for (; l === Ou; )
      Ou = Ct[--Rt], Ct[Rt] = null, Wt = Ct[--Rt], Ct[Rt] = null, $t = Ct[--Rt], Ct[Rt] = null;
  }
  function Ko(l, t) {
    Ct[Rt++] = $t, Ct[Rt++] = Wt, Ct[Rt++] = Ou, $t = t.id, Wt = t.overflow, Ou = l;
  }
  var Zl = null, _l = null, J = !1, Au = null, Ht = !1, Af = Error(r(519));
  function pu(l) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Aa(Ut(t, l)), Af;
  }
  function Jo(l) {
    var t = l.stateNode, u = l.type, e = l.memoizedProps;
    switch (t[wl] = l, t[st] = e, u) {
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
        for (u = 0; u < $a.length; u++)
          W($a[u], t);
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
        W("invalid", t), eo(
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
        W("invalid", t), no(t, e.value, e.defaultValue, e.children);
    }
    u = e.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || t.textContent === "" + u || e.suppressHydrationWarning === !0 || d0(t.textContent, u) ? (e.popover != null && (W("beforetoggle", t), W("toggle", t)), e.onScroll != null && W("scroll", t), e.onScrollEnd != null && W("scrollend", t), e.onClick != null && (t.onclick = wt), t = !0) : t = !1, t || pu(l, !0);
  }
  function jn(l) {
    for (Zl = l.return; Zl; )
      switch (Zl.tag) {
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
          Zl = Zl.return;
      }
  }
  function Be(l) {
    if (l !== Zl) return !1;
    if (!J) return jn(l), J = !0, !1;
    var t = l.tag, u;
    if ((u = t !== 3 && t !== 27) && ((u = t === 5) && (u = l.type, u = !(u !== "form" && u !== "button") || us(l.type, l.memoizedProps)), u = !u), u && _l && pu(l), jn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      _l = R0(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(317));
      _l = R0(l);
    } else
      t === 27 ? (t = _l, Vu(l.type) ? (l = rs, rs = null, _l = l) : _l = t) : _l = Zl ? jt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function ue() {
    _l = Zl = null, J = !1;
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
    Sl(Df, t._currentValue), t._currentValue = u;
  }
  function du(l) {
    l._currentValue = Df.current, Jl(Df);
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
          _t(a.pendingProps.value, i.value) || (l !== null ? l.push(f) : l = [f]);
        }
      } else if (a === sn.current) {
        if (i = a.alternate, i === null) throw Error(r(387));
        i.memoizedState.memoizedState !== a.memoizedState.memoizedState && (l !== null ? l.push(fa) : l = [fa]);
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
      if (!_t(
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
  function $l(l) {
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
  }, Lv = d.unstable_scheduleCallback, Kv = d.unstable_NormalPriority, Rl = {
    $$typeof: Cl,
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
  var Ma = null, Cf = 0, ie = 0, Ye = null;
  function wv(l, t) {
    if (Ma === null) {
      var u = Ma = [];
      Cf = 0, ie = wc(), Ye = {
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
      Ye !== null && (Ye.status = "fulfilled");
      var l = Ma;
      Ma = null, ie = 0, Ye = null;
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
  var Fo = C.S;
  C.S = function(l, t) {
    if (Zm = yt(), typeof t == "object" && t !== null && typeof t.then == "function" && wv(l, t), Da !== null)
      for (var u = ta; u !== null; )
        $o(u, Da), u = u.next;
    if (u = l.types, u !== null) {
      for (var e = ta; e !== null; )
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
    return l !== null ? l : gl.pooledCache;
  }
  function Gn(l, t) {
    t === null ? Sl(fe, fe.current) : Sl(fe, t.pool);
  }
  function Io() {
    var l = Rf();
    return l === null ? null : { parent: Rl._currentValue, pool: l };
  }
  var xe = Error(r(460)), Hf = Error(r(474)), Qn = Error(r(542)), Xn = { then: function() {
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
          if (l = gl, l !== null && 100 < l.shellSuspendCounter)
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
        throw se = t, xe;
    }
  }
  function ce(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (u) {
      throw u !== null && typeof u == "object" && typeof u.then == "function" ? (se = u, xe) : u;
    }
  }
  var se = null;
  function lr() {
    if (se === null) throw Error(r(459));
    var l = se;
    return se = null, l;
  }
  function tr(l) {
    if (l === xe || l === Qn)
      throw Error(r(483));
  }
  var Ge = null, Ua = 0;
  function Zn(l) {
    var t = Ua;
    return Ua += 1, Ge === null && (Ge = []), Po(Ge, l, t);
  }
  function Mu(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Vn(l, t) {
    throw t.$$typeof === k ? Error(r(525)) : (l = Object.prototype.toString.call(t), Error(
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
      return p === et ? (v = S(
        v,
        s,
        h.props.children,
        b,
        h.key
      ), Mu(v, h), v) : s !== null && (s.elementType === p || typeof p == "object" && p !== null && p.$$typeof === P && ce(p) === s.type) ? (s = a(s, h.props), Mu(s, h), s.return = v, s) : (s = Rn(
        h.type,
        h.key,
        h.props,
        null,
        v.mode,
        b
      ), Mu(s, h), s.return = v, s);
    }
    function y(v, s, h, b) {
      return s === null || s.tag !== 4 || s.stateNode.containerInfo !== h.containerInfo || s.stateNode.implementation !== h.implementation ? (s = Nf(h, v.mode, b), s.return = v, s) : (s = a(s, h.children || []), s.return = v, s);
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
          case Gl:
            return h = Rn(
              s.type,
              s.key,
              s.props,
              null,
              v.mode,
              h
            ), Mu(h, s), h.return = v, h;
          case Ql:
            return s = Nf(
              s,
              v.mode,
              h
            ), s.return = v, s;
          case P:
            return s = ce(s), T(v, s, h);
        }
        if (el(s) || R(s))
          return s = te(
            s,
            v.mode,
            h,
            null
          ), s.return = v, s;
        if (typeof s.then == "function")
          return T(v, Zn(s), h);
        if (s.$$typeof === Cl)
          return T(
            v,
            xn(v, s),
            h
          );
        Vn(v, s);
      }
      return null;
    }
    function m(v, s, h, b) {
      var p = s !== null ? s.key : null;
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return p !== null ? null : f(v, s, "" + h, b);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Gl:
            return h.key === p ? c(v, s, h, b) : null;
          case Ql:
            return h.key === p ? y(v, s, h, b) : null;
          case P:
            return h = ce(h), m(v, s, h, b);
        }
        if (el(h) || R(h))
          return p !== null ? null : S(v, s, h, b, null);
        if (typeof h.then == "function")
          return m(
            v,
            s,
            Zn(h),
            b
          );
        if (h.$$typeof === Cl)
          return m(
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
          case Gl:
            return v = v.get(
              b.key === null ? h : b.key
            ) || null, c(s, v, b, p);
          case Ql:
            return v = v.get(
              b.key === null ? h : b.key
            ) || null, y(s, v, b, p);
          case P:
            return b = ce(b), g(
              v,
              s,
              h,
              b,
              p
            );
        }
        if (el(b) || R(b))
          return v = v.get(h) || null, S(s, v, b, p, null);
        if (typeof b.then == "function")
          return g(
            v,
            s,
            h,
            Zn(b),
            p
          );
        if (b.$$typeof === Cl)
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
    function N(v, s, h, b) {
      for (var p = null, I = null, H = s, G = s = 0, jl = null; H !== null && G < h.length; G++) {
        H.index > G ? (jl = H, H = null) : jl = H.sibling;
        var ul = m(
          v,
          H,
          h[G],
          b
        );
        if (ul === null) {
          H === null && (H = jl);
          break;
        }
        l && H && ul.alternate === null && t(v, H), s = n(ul, s, G), I === null ? p = ul : I.sibling = ul, I = ul, H = jl;
      }
      if (G === h.length)
        return u(v, H), J && ru(v, G), p;
      if (H === null) {
        for (; G < h.length; G++)
          H = T(v, h[G], b), H !== null && (s = n(
            H,
            s,
            G
          ), I === null ? p = H : I.sibling = H, I = H);
        return J && ru(v, G), p;
      }
      for (H = e(H); G < h.length; G++)
        jl = g(
          H,
          v,
          G,
          h[G],
          b
        ), jl !== null && (l && (ul = jl.alternate, ul !== null && H.delete(ul.key === null ? G : ul.key)), s = n(
          jl,
          s,
          G
        ), I === null ? p = jl : I.sibling = jl, I = jl);
      return l && H.forEach(function($u) {
        return t(v, $u);
      }), J && ru(v, G), p;
    }
    function U(v, s, h, b) {
      if (h == null) throw Error(r(151));
      for (var p = null, I = null, H = s, G = s = 0, jl = null, ul = h.next(); H !== null && !ul.done; G++, ul = h.next()) {
        H.index > G ? (jl = H, H = null) : jl = H.sibling;
        var $u = m(v, H, ul.value, b);
        if ($u === null) {
          H === null && (H = jl);
          break;
        }
        l && H && $u.alternate === null && t(v, H), s = n($u, s, G), I === null ? p = $u : I.sibling = $u, I = $u, H = jl;
      }
      if (ul.done)
        return u(v, H), J && ru(v, G), p;
      if (H === null) {
        for (; !ul.done; G++, ul = h.next())
          ul = T(v, ul.value, b), ul !== null && (s = n(ul, s, G), I === null ? p = ul : I.sibling = ul, I = ul);
        return J && ru(v, G), p;
      }
      for (H = e(H); !ul.done; G++, ul = h.next())
        ul = g(H, v, G, ul.value, b), ul !== null && (l && (jl = ul.alternate, jl !== null && H.delete(
          jl.key === null ? G : jl.key
        )), s = n(ul, s, G), I === null ? p = ul : I.sibling = ul, I = ul);
      return l && H.forEach(function(Dh) {
        return t(v, Dh);
      }), J && ru(v, G), p;
    }
    function L(v, s, h, b) {
      if (typeof h == "object" && h !== null && h.type === et && h.key === null && h.props.ref === void 0 && (h = h.props.children), typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Gl:
            l: {
              for (var p = h.key; s !== null; ) {
                if (s.key === p) {
                  if (p = h.type, p === et) {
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
                  } else if (s.elementType === p || typeof p == "object" && p !== null && p.$$typeof === P && ce(p) === s.type) {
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
              h.type === et ? (b = te(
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
          case Ql:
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
              b = Nf(h, v.mode, b), b.return = v, v = b;
            }
            return i(v);
          case P:
            return h = ce(h), L(
              v,
              s,
              h,
              b
            );
        }
        if (el(h))
          return N(
            v,
            s,
            h,
            b
          );
        if (R(h)) {
          if (p = R(h), typeof p != "function") throw Error(r(150));
          return h = p.call(h), U(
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
        if (h.$$typeof === Cl)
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
        return Ge = null, p;
      } catch (H) {
        if (H === xe || H === Qn) throw H;
        var I = ot(29, H, null, v.mode);
        return I.lanes = b, I.return = v, I;
      }
    };
  }
  var oe = ur(!0), er = ur(!1), Uu = !1;
  function qf(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function jf(l, t) {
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
    if (e = e.shared, (nl & 2) !== 0) {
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
      var l = Ye;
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
        var m = f.lane & -536870913, g = m !== f.lane;
        if (g ? (F & m) === m : (e & m) === m) {
          m !== 0 && m === ie && (Yf = !0), S !== null && (S = S.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          l: {
            var N = l, U = f;
            m = t;
            var L = u;
            switch (U.tag) {
              case 1:
                if (N = U.payload, typeof N == "function") {
                  T = N.call(L, T, m);
                  break l;
                }
                T = N;
                break l;
              case 3:
                N.flags = N.flags & -65537 | 128;
              case 0:
                if (N = U.payload, m = typeof N == "function" ? N.call(L, T, m) : N, m == null) break l;
                T = K({}, T, m);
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
          }, S === null ? (y = S = g, c = T) : S = S.next = g, i |= m;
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
    l = Su, Sl(Ln, l), Sl(Hu, t), Su = l | t.baseLanes;
  }
  function xf() {
    Sl(Ln, Su), Sl(Hu, Hu.current);
  }
  function Gf() {
    Su = Ln.current, Jl(Hu), Jl(Ln);
  }
  var Wl = Kt(null), ut = null;
  function qu(l) {
    var t = l.alternate;
    Sl(Fl, Fl.current & 1), Sl(Wl, l), ut === null && (t === null || Hu.current !== null || t.memoizedState !== null) && (ut = l);
  }
  function Qf(l) {
    Sl(Fl, Fl.current), Sl(Wl, l), ut === null && (ut = l);
  }
  function fr(l) {
    l.tag === 22 ? (Sl(Fl, Fl.current), Sl(Wl, l), ut === null && (ut = l)) : ju();
  }
  function ju() {
    Sl(Fl, Fl.current), Sl(Wl, Wl.current);
  }
  function bt(l) {
    Jl(Wl), ut === l && (ut = null), Jl(Fl);
  }
  var Fl = Kt(0);
  function qa(l, t) {
    Sl(Wl, Wl.current), Sl(Fl, t);
  }
  function Xf(l) {
    Jl(Fl), Jl(Wl), ut === l && (ut = null);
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
  var vu = 0, V = null, yl = null, Hl = null, Jn = !1, Qe = !1, re = !1, wn = 0, ja = 0, Xe = null, Wv = 0;
  function Nl() {
    throw Error(r(321));
  }
  function Zf(l, t) {
    if (t === null) return !1;
    for (var u = 0; u < t.length && u < l.length; u++)
      if (!_t(l[u], t[u])) return !1;
    return !0;
  }
  function Vf(l, t, u, e, a, n) {
    return vu = n, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, C.H = l === null || l.memoizedState === null ? Lr : Kr, re = !1, n = u(e, a), re = !1, Qe && (n = sr(
      t,
      u,
      e,
      a
    )), cr(l), n;
  }
  function cr(l) {
    C.H = li;
    var t = yl !== null && yl.next !== null;
    if (vu = 0, Hl = yl = V = null, Jn = !1, ja = 0, Xe = null, t) throw Error(r(300));
    l === null || ql || (l = l.dependencies, l !== null && Yn(l) && (ql = !0));
  }
  function sr(l, t, u, e) {
    V = l;
    var a = 0;
    do {
      if (Qe && (Xe = null), ja = 0, Qe = !1, 25 <= a) throw Error(r(301));
      if (a += 1, Hl = yl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      C.H = ey, n = t(u, e);
    } while (Qe);
    return n;
  }
  function Fv() {
    var l = C.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Ba(t) : t, l = l.useState()[0], (yl !== null ? yl.memoizedState : null) !== l && (V.flags |= 1024), t;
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
    vu = 0, Hl = yl = V = null, Qe = !1, ja = wn = 0, Xe = null;
  }
  function nt() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Hl === null ? V.memoizedState = Hl = l : Hl = Hl.next = l, Hl;
  }
  function Dl() {
    if (yl === null) {
      var l = V.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = yl.next;
    var t = Hl === null ? V.memoizedState : Hl.next;
    if (t !== null)
      Hl = t, yl = l;
    else {
      if (l === null)
        throw V.alternate === null ? Error(r(467)) : Error(r(310));
      yl = l, l = {
        memoizedState: yl.memoizedState,
        baseState: yl.baseState,
        baseQueue: yl.baseQueue,
        queue: yl.queue,
        next: null
      }, Hl === null ? V.memoizedState = Hl = l : Hl = Hl.next = l;
    }
    return Hl;
  }
  function $n() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ba(l) {
    var t = ja;
    return ja += 1, Xe === null && (Xe = []), l = Po(Xe, l, t), t = V, (Hl === null ? t.memoizedState : Hl.next) === null && (t = t.alternate, C.H = t === null || t.memoizedState === null ? Lr : Kr), l;
  }
  function Wn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Ba(l);
      if (l.$$typeof === z) return;
      if (l.$$typeof === Cl) return $l(l);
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
        u[e] = pl;
    return t.index++, u;
  }
  function yu(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Fn(l) {
    var t = Dl();
    return $f(t, yl, l);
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
        if (T !== y.lane ? (F & T) === T : (vu & T) === T) {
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
            }), T === ie && (S = !0);
          else if ((vu & m) === m) {
            y = y.next, m === ie && (S = !0);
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
            }, c === null ? (f = c = T, i = n) : c = c.next = T, V.lanes |= m, Gu |= m;
          T = y.action, re && u(n, T), n = y.hasEagerState ? y.eagerState : u(n, T);
        } else
          m = {
            lane: T,
            revertLane: y.revertLane,
            gesture: y.gesture,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null
          }, c === null ? (f = c = m, i = n) : c = c.next = m, V.lanes |= T, Gu |= T;
        y = y.next;
      } while (y !== null && y !== t);
      if (c === null ? i = n : c.next = f, !_t(n, l.memoizedState) && (ql = !0, S && (u = Ye, u !== null)))
        throw u;
      l.memoizedState = n, l.baseState = i, l.baseQueue = c, e.lastRenderedState = n;
    }
    return a === null && (e.lanes = 0), [l.memoizedState, e.dispatch];
  }
  function Wf(l) {
    var t = Dl(), u = t.queue;
    if (u === null) throw Error(r(311));
    u.lastRenderedReducer = l;
    var e = u.dispatch, a = u.pending, n = t.memoizedState;
    if (a !== null) {
      u.pending = null;
      var i = a = a.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== a);
      _t(n, t.memoizedState) || (ql = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), u.lastRenderedState = n;
    }
    return [n, e];
  }
  function or(l, t, u) {
    var e = V, a = Dl(), n = J;
    if (n) {
      if (u === void 0) throw Error(r(407));
      u = u();
    } else u = t();
    var i = !_t(
      (yl || a).memoizedState,
      u
    );
    if (i && (a.memoizedState = u, ql = !0), a = a.queue, kf(dr.bind(null, e, a, l), [
      l
    ]), l = a.getSnapshot !== t || i || Hl !== null && (Hl.memoizedState.tag & 1) !== 0, Ze(
      l ? 9 : 8,
      { destroy: void 0 },
      mr.bind(null, e, a, u, t),
      null
    ), l) {
      if (e.flags |= 2048, gl === null) throw Error(r(349));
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
      return !_t(l, u);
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
      yl,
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
      C.T !== null ? u(!0) : n.isTransition = !1, e(n), u = t.pending, u === null ? (n.next = t.pending = n, gr(t, n)) : (n.next = u.next, t.pending = u.next = n);
    }
  }
  function gr(l, t) {
    var u = t.action, e = t.payload, a = l.state;
    if (t.isTransition) {
      var n = C.T, i = {};
      i.types = n !== null ? n.types : null, C.T = i;
      try {
        var f = u(a, e), c = C.S;
        c !== null && c(i, f), Sr(l, t, f);
      } catch (y) {
        If(l, t, y);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), C.T = n;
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
    if (J) {
      var u = gl.formState;
      if (u !== null) {
        l: {
          var e = V;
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
    var t = Dl();
    return Nr(t, yl, l);
  }
  function Nr(l, t, u) {
    if (t = $f(
      l,
      t,
      Tr
    )[0], l = Fn(yu)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var e = Ba(t);
      } catch (i) {
        throw i === xe ? Qn : i;
      }
    else e = t;
    t = Dl();
    var a = t.queue, n = a.dispatch;
    return u !== t.memoizedState && (V.flags |= 2048, Ze(
      9,
      { destroy: void 0 },
      kv.bind(null, a, u),
      null
    )), [e, n, l];
  }
  function kv(l, t) {
    l.action = t;
  }
  function Or(l) {
    var t = Dl(), u = yl;
    if (u !== null)
      return Nr(t, u, l);
    Dl(), t = t.memoizedState, u = Dl();
    var e = u.queue.dispatch;
    return u.memoizedState = l, [t, e, !1];
  }
  function Ze(l, t, u, e) {
    return l = { tag: l, create: u, deps: e, inst: t, next: null }, t = V.updateQueue, t === null && (t = $n(), V.updateQueue = t), u = t.lastEffect, u === null ? t.lastEffect = l.next = l : (e = u.next, u.next = l, l.next = e, t.lastEffect = l), l;
  }
  function Ar() {
    return Dl().memoizedState;
  }
  function In(l, t, u, e) {
    var a = nt();
    V.flags |= l, a.memoizedState = Ze(
      1 | t,
      { destroy: void 0 },
      u,
      e === void 0 ? null : e
    );
  }
  function kn(l, t, u, e) {
    var a = Dl();
    e = e === void 0 ? null : e;
    var n = a.memoizedState.inst;
    yl !== null && e !== null && Zf(e, yl.memoizedState.deps) ? a.memoizedState = Ze(t, n, u, e) : (V.flags |= l, a.memoizedState = Ze(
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
    var t = Dl().memoizedState;
    return Pv({ ref: t, nextImpl: l }), function() {
      if ((nl & 2) !== 0) throw Error(r(440));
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
    var u = Dl();
    t = t === void 0 ? null : t;
    var e = u.memoizedState;
    return t !== null && Zf(t, e[1]) ? e[0] : (u.memoizedState = [l, t], l);
  }
  function qr(l, t) {
    var u = Dl();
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
    return u === void 0 || (vu & 1073741824) !== 0 && (F & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = u, l = Lm(), V.lanes |= l, Gu |= l, u);
  }
  function jr(l, t, u, e) {
    return _t(u, t) ? u : Hu.current !== null ? (l = lc(l, u, e), _t(l, t) || (ql = !0), l) : (vu & 106) === 0 || (vu & 1073741824) !== 0 && (F & 261930) === 0 ? (ql = !0, l.memoizedState = u) : (l = Lm(), V.lanes |= l, Gu |= l, t);
  }
  function Br(l, t, u, e, a) {
    var n = X.p;
    X.p = n !== 0 && 8 > n ? n : 8;
    var i = C.T, f = {};
    f.types = i !== null ? i.types : null, C.T = f, ec(l, !1, t, u);
    try {
      var c = a(), y = C.S;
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
      X.p = n, i !== null && f.types !== null && (i.types = f.types), C.T = i;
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
    return $l(fa);
  }
  function Gr() {
    return Dl().memoizedState;
  }
  function Qr() {
    return Dl().memoizedState;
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
          if (a.hasEagerState = !0, a.eagerState = f, _t(f, i))
            return Un(l, t, a, 0), gl === null && Mn(), !1;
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
    Qe = Jn = !0;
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
    readContext: $l,
    use: Wn,
    useCallback: Nl,
    useContext: Nl,
    useEffect: Nl,
    useImperativeHandle: Nl,
    useLayoutEffect: Nl,
    useInsertionEffect: Nl,
    useMemo: Nl,
    useReducer: Nl,
    useRef: Nl,
    useState: Nl,
    useDebugValue: Nl,
    useDeferredValue: Nl,
    useTransition: Nl,
    useSyncExternalStore: Nl,
    useId: Nl,
    useHostTransitionStatus: Nl,
    useFormState: Nl,
    useActionState: Nl,
    useOptimistic: Nl,
    useMemoCache: Nl,
    useCacheRefresh: Nl,
    useEffectEvent: Nl
  }, Lr = {
    readContext: $l,
    use: Wn,
    useCallback: function(l, t) {
      return nt().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: $l,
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
      if (J) {
        if (u === void 0)
          throw Error(r(407));
        u = u();
      } else {
        if (u = t(), gl === null)
          throw Error(r(349));
        (F & 127) !== 0 || rr(e, t, u);
      }
      a.memoizedState = u;
      var n = { value: u, getSnapshot: t };
      return a.queue = n, pr(dr.bind(null, e, n, l), [
        l
      ]), e.flags |= 2048, Ze(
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
      var l = nt(), t = gl.identifierPrefix;
      if (J) {
        var u = Wt, e = $t;
        u = (e & ~(1 << 32 - gt(e) - 1)).toString(32) + u, t = "_" + t + "R_" + u, u = wn++, 0 < u && (t += "H" + u.toString(32)), t += "_";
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
        if ((nl & 2) !== 0)
          throw Error(r(440));
        return u.impl.apply(void 0, arguments);
      };
    }
  }, Kr = {
    readContext: $l,
    use: Wn,
    useCallback: Hr,
    useContext: $l,
    useEffect: kf,
    useImperativeHandle: Rr,
    useInsertionEffect: Mr,
    useLayoutEffect: Ur,
    useMemo: qr,
    useReducer: Fn,
    useRef: Ar,
    useState: function() {
      return Fn(yu);
    },
    useDebugValue: Pf,
    useDeferredValue: function(l, t) {
      var u = Dl();
      return jr(
        u,
        yl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Fn(yu)[0], t = Dl().memoizedState;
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
      var u = Dl();
      return hr(u, yl, l, t);
    },
    useMemoCache: wf,
    useCacheRefresh: Qr,
    useEffectEvent: Dr
  }, ey = {
    readContext: $l,
    use: Wn,
    useCallback: Hr,
    useContext: $l,
    useEffect: kf,
    useImperativeHandle: Rr,
    useInsertionEffect: Mr,
    useLayoutEffect: Ur,
    useMemo: qr,
    useReducer: Wf,
    useRef: Ar,
    useState: function() {
      return Wf(yu);
    },
    useDebugValue: Pf,
    useDeferredValue: function(l, t) {
      var u = Dl();
      return yl === null ? lc(u, l, t) : jr(
        u,
        yl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Wf(yu)[0], t = Dl().memoizedState;
      return [
        typeof l == "boolean" ? l : Ba(l),
        t
      ];
    },
    useSyncExternalStore: or,
    useId: Gr,
    useHostTransitionStatus: uc,
    useFormState: Or,
    useActionState: Or,
    useOptimistic: function(l, t) {
      var u = Dl();
      return yl !== null ? hr(u, yl, l, t) : (u.baseState = l, [l, u.queue.dispatch]);
    },
    useMemoCache: wf,
    useCacheRefresh: Qr,
    useEffectEvent: Dr
  };
  function ac(l, t, u, e) {
    t = l.memoizedState, u = u(e, t), u = u == null ? t : K({}, t, u), l.memoizedState = u, l.lanes === 0 && (l.updateQueue.baseState = u);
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
      u === t && (u = K({}, u));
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
      ), u = Wl.current, u !== null) {
        switch (u.tag) {
          case 31:
          case 13:
          case 19:
            return ut === null ? Ei() : u.alternate === null && Ol === 0 && (Ol = 3), u.flags &= -257, u.flags |= 65536, u.lanes = a, e === Xn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? u.updateQueue = /* @__PURE__ */ new Set([e]) : t.add(e), Lc(l, e, a)), !1;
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
    if (J)
      return t = Wl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = a, e !== Af && (l = Error(r(422), { cause: e }), Aa(Ut(l, u)))) : (e !== Af && (t = Error(r(423), {
        cause: e
      }), Aa(
        Ut(t, u)
      )), l = l.current.alternate, l.flags |= 65536, a &= -a, l.lanes |= a, e = Ut(e, u), a = ic(
        l.stateNode,
        e,
        a
      ), Bf(l, a), Ol !== 4 && (Ol = 2)), !1;
    var n = Error(r(520), { cause: e });
    if (n = Ut(n, u), Ka === null ? Ka = [n] : Ka.push(n), Ol !== 4 && (Ol = 2), t === null) return !0;
    e = Ut(e, u), u = t;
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
  var fc = Error(r(461)), ql = !1;
  function Yl(l, t, u, e) {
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
    ), f = Lf(), l !== null && !ql ? (Kf(l, t, a), hu(l, t, a)) : (J && f && qn(t), t.flags |= 1, Yl(l, t, e, a), t.child);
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
        if (ql = !1, t.pendingProps = e = n, yc(l, a))
          (l.flags & 131072) !== 0 && (ql = !0);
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
      n !== null ? (Gn(t, n.cachePool), ir(t, n), ju(), t.memoizedState = null) : (l !== null && Gn(t, null), xf(), ju());
    return Yl(l, t, a, u), t.child;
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
    return n = n === null ? null : { parent: Rl._currentValue, pool: n }, t.memoizedState = {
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
    return oe(t, l.child, null, u), l = ui(t, t.pendingProps), l.flags |= 2, bt(t), t.memoizedState = null, l;
  }
  function ny(l, t, u) {
    var e = t.pendingProps, a = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (J) {
        if (e.mode === "hidden")
          return l = ui(t, e), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, xa(null, l);
        if (Qf(t), (l = _l) ? (l = C0(
          l,
          Ht
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ou !== null ? { id: $t, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Zo(l), u.return = t, t.child = u, Zl = t, _l = null)) : l = null, l === null) throw pu(t);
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
      else if (ql || ae(l, t, u, !1), a = (u & l.childLanes) !== 0, ql || a) {
        if (Hu.current === null) {
          if (e = gl, e !== null && (i = Ls(e, u), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, le(l, i), vt(e, l, i), fc;
          Ei();
        }
        t = nm(
          l,
          t,
          u
        );
      } else
        l = n.treeContext, _l = jt(i.nextSibling), Zl = t, J = !0, Au = null, Ht = !1, l !== null && Ko(t, l), t = ui(t, e), t.flags |= 134221824;
      return t;
    }
    return l = ou(l.child, {
      mode: e.mode,
      children: e.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Ve(l, t) {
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
    ), e = Lf(), l !== null && !ql ? (Kf(l, t, a), hu(l, t, a)) : (J && e && qn(t), t.flags |= 1, Yl(l, t, u, a), t.child);
  }
  function im(l, t, u, e, a, n) {
    return ne(t), t.updateQueue = null, u = sr(
      t,
      e,
      u,
      a
    ), cr(l), e = Lf(), l !== null && !ql ? (Kf(l, t, n), hu(l, t, n)) : (J && e && qn(t), t.flags |= 1, Yl(l, t, u, n), t.child);
  }
  function fm(l, t, u, e, a) {
    if (ne(t), t.stateNode === null) {
      var n = He, i = u.contextType;
      typeof i == "object" && i !== null && (n = $l(i)), n = new u(e, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = nc, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = e, n.state = t.memoizedState, n.refs = {}, qf(t), i = u.contextType, n.context = typeof i == "object" && i !== null ? $l(i) : He, n.state = t.memoizedState, i = u.getDerivedStateFromProps, typeof i == "function" && (ac(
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
      i = He, typeof S == "object" && S !== null && (i = $l(S));
      var T = u.getDerivedStateFromProps;
      S = typeof T == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = t.pendingProps !== f, S || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || y !== i) && wr(
        t,
        n,
        e,
        i
      ), Uu = !1;
      var m = t.memoizedState;
      n.state = m, Ha(t, e, n, a), Ra(), y = t.memoizedState, f || m !== y || Uu ? (typeof T == "function" && (ac(
        t,
        u,
        T,
        e
      ), y = t.memoizedState), (c = Uu || Jr(
        t,
        u,
        c,
        e,
        m,
        y,
        i
      )) ? (S || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = e, t.memoizedState = y), n.props = e, n.state = y, n.context = i, e = c) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), e = !1);
    } else {
      n = t.stateNode, jf(l, t), i = t.memoizedProps, S = me(u, i), n.props = S, T = t.pendingProps, m = n.context, y = u.contextType, c = He, typeof y == "object" && y !== null && (c = $l(y)), f = u.getDerivedStateFromProps, (y = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== T || m !== c) && wr(
        t,
        n,
        e,
        c
      ), Uu = !1, m = t.memoizedState, n.state = m, Ha(t, e, n, a), Ra();
      var g = t.memoizedState;
      i !== T || m !== g || Uu || l !== null && l.dependencies !== null && Yn(l.dependencies) ? (typeof f == "function" && (ac(
        t,
        u,
        f,
        e
      ), g = t.memoizedState), (S = Uu || Jr(
        t,
        u,
        S,
        e,
        m,
        g,
        c
      ) || l !== null && l.dependencies !== null && Yn(l.dependencies)) ? (y || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(e, g, c), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        e,
        g,
        c
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), t.memoizedProps = e, t.memoizedState = g), n.props = e, n.state = g, n.context = c, e = S) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), e = !1);
    }
    return n = e, Ve(l, t), e = (t.flags & 128) !== 0, n || e ? (n = t.stateNode, u = e && typeof u.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && e ? (t.child = oe(
      t,
      l.child,
      null,
      a
    ), t.child = oe(
      t,
      null,
      u,
      a
    )) : Yl(l, t, u, a), t.memoizedState = n.state, l = t.child) : l = hu(
      l,
      t,
      a
    ), l;
  }
  function cm(l, t, u, e) {
    return ue(), t.flags |= 256, Yl(l, t, u, e), t.child;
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
    return l = l !== null ? l.childLanes & ~u : 0, t && (l |= zt), l;
  }
  function sm(l, t, u) {
    var e = t.pendingProps, a = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (Fl.current & 2) !== 0), i && (a = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (J) {
        if (a ? qu(t) : ju(), (l = _l) ? (l = C0(
          l,
          Ht
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: Ou !== null ? { id: $t, overflow: Wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Zo(l), u.return = t, t.child = u, Zl = t, _l = null)) : l = null, l === null) throw pu(t);
        return os(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = e.children, e = e.fallback, a ? (ju(), a = t.mode, n = ei(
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
      ), t.memoizedState = sc, xa(null, e)) : (qu(t), mc(t, n));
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
    return a ? (ju(), a = e.fallback, n = t.mode, f = l.child, c = f.sibling, e = ou(f, {
      mode: "hidden",
      children: e.children
    }), e.subtreeFlags = f.subtreeFlags & 1206910976, c !== null ? a = ou(c, a) : (a = te(
      a,
      n,
      u,
      null
    ), a.flags |= 2), a.return = t, e.return = t, e.sibling = a, t.child = e, xa(null, e), e = t.child, a = l.child.memoizedState, a === null ? a = oc(u) : (n = a.cachePool, n !== null ? (f = Rl._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = Io(), a = {
      baseLanes: a.baseLanes | u,
      cachePool: n
    }), e.memoizedState = a, e.childLanes = rc(
      l,
      i,
      u
    ), t.memoizedState = sc, xa(l.child, e)) : (qu(t), u = l.child, l = u.sibling, u = ou(u, {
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
      return t.flags & 256 ? (qu(t), t.flags &= -257, ai(
        l,
        t,
        f
      )) : t.memoizedState !== null ? (ju(), t.child = l.child, t.flags |= 128, null) : (ju(), n = a.fallback, i = t.mode, a = ei(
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
    if (qu(t), os(n)) {
      if (e = n.nextSibling && n.nextSibling.dataset, e) var c = e.dgst;
      return e = c, e !== "" && (a = Error(r(419)), a.stack = "", a.digest = e, Aa({ value: a, source: null, stack: null })), ai(
        l,
        t,
        f
      );
    }
    if (ql || ae(l, t, f, !1), e = (f & l.childLanes) !== 0, ql || e) {
      if (Hu.current !== null)
        return ai(
          l,
          t,
          f
        );
      if (e = gl, e !== null && (a = Ls(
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
    return ss(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, _l = jt(n.nextSibling), Zl = t, J = !0, Au = null, Ht = !1, l !== null && Ko(t, l), t = mc(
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
    var i = Fl.current;
    if (t.flags & 128)
      return qa(t, i), null;
    var f = (i & 2) !== 0;
    if (f ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, qa(t, i), a === "backwards" && l !== null ? (dc(l), Yl(l, t, e, u), dc(l)) : Yl(l, t, e, u), e = J ? Oa : 0, !f && l !== null && (l.flags & 128) !== 0)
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
    return Du(t, t.type, e.value), Yl(l, t, e.children, u), t.child;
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
        on(t, t.stateNode.containerInfo), Du(t, Rl, l.memoizedState.cache), ue();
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
            return qu(t), t.flags |= 128, null;
          e = ae(
            l,
            t,
            u,
            !1
          );
          var a = t.child.childLanes;
          return e || (u & a) !== 0 ? sm(l, t, u) : (qu(t), l = hu(
            l,
            t,
            u
          ), l !== null ? l.sibling : null);
        }
        qu(t);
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
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), qa(t, Fl.current), e) break;
        return null;
      case 22:
        return t.lanes = 0, em(
          l,
          t,
          u,
          t.pendingProps
        );
      case 24:
        Du(t, Rl, l.memoizedState.cache);
    }
    return hu(l, t, u);
  }
  function dm(l, t, u) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        ql = !0;
      else {
        if (!yc(l, u) && (t.flags & 128) === 0)
          return ql = !1, fy(
            l,
            t,
            u
          );
        ql = (l.flags & 131072) !== 0;
      }
    else
      ql = !1, J && (t.flags & 1048576) !== 0 && Lo(t, Oa, t.index);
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
              if (a === O) {
                t.tag = 11, t = lm(
                  null,
                  t,
                  l,
                  e,
                  u
                );
                break l;
              } else if (a === sl) {
                t.tag = 14, t = tm(
                  null,
                  t,
                  l,
                  e,
                  u
                );
                break l;
              } else if (a === Cl) {
                t.tag = 10, t.type = l, t = mm(
                  null,
                  t,
                  u
                );
                break l;
              }
            }
            throw t = tl(l) || l, Error(r(306, t, ""));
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
          a = n.element, jf(l, t), Ha(t, e, null, u);
          var i = t.memoizedState;
          if (e = i.cache, Du(t, Rl, e), e !== n.cache && Mf(
            t,
            [Rl],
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
              a = Ut(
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
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, _l = jt(l.firstChild), Zl = t, J = !0, Au = null, Ht = !0, u = er(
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
            Yl(l, t, e, u);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ve(l, t), l === null ? (u = x0(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = u : J || (t.stateNode = g0(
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
        return Xi(t), l === null && J && (e = t.stateNode = q0(
          t.type,
          t.pendingProps,
          bu.current
        ), Zl = t, Ht = !0, a = _l, Vu(t.type) ? (rs = a, _l = jt(e.firstChild)) : _l = a), Yl(
          l,
          t,
          t.pendingProps.children,
          u
        ), Ve(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && J && ((a = e = _l) && (e = th(
          e,
          t.type,
          t.pendingProps,
          Ht
        ), e !== null ? (t.stateNode = e, Zl = t, _l = jt(e.firstChild), Ht = !1, a = !0) : a = !1), a || pu(t)), Xi(t), a = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, e = n.children, us(a, n) ? e = null : i !== null && us(a, i) && (t.flags |= 32), t.memoizedState !== null && (a = Vf(
          l,
          t,
          Fv,
          null,
          null,
          u
        ), fa._currentValue = a), Ve(l, t), Yl(l, t, e, u), t.child;
      case 6:
        return l === null && J && ((l = u = _l) && (u = uh(
          u,
          t.pendingProps,
          Ht
        ), u !== null ? (t.stateNode = u, Zl = t, _l = null, l = !0) : l = !1), l || pu(t)), null;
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
        ) : Yl(l, t, e, u), t.child;
      case 11:
        return lm(
          l,
          t,
          t.type,
          t.pendingProps,
          u
        );
      case 7:
        return e = t.pendingProps, Ve(l, t), Yl(l, t, e, u), t.child;
      case 8:
        return Yl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 12:
        return Yl(
          l,
          t,
          t.pendingProps.children,
          u
        ), t.child;
      case 10:
        return mm(l, t, u);
      case 9:
        return a = t.type._context, e = t.pendingProps.children, ne(t), a = $l(a), e = e(a), t.flags |= 1, Yl(l, t, e, u), t.child;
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
        return ne(t), e = $l(Rl), l === null ? (a = Rf(), a === null && (a = gl, n = Uf(), a.pooledCache = n, n.refCount++, n !== null && (a.pooledCacheLanes |= u), a = n), t.memoizedState = { parent: e, cache: a }, qf(t), Du(t, Rl, a)) : ((l.lanes & u) !== 0 && (jf(l, t), Ha(t, null, null, u), Ra()), a = l.memoizedState, n = t.memoizedState, a.parent !== e ? (a = { parent: e, cache: e }, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Du(t, Rl, e)) : (e = n.cache, Du(t, Rl, e), e !== a.cache && Mf(
          t,
          [Rl],
          u,
          !0
        ))), Yl(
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
        }), e = t.pendingProps, e.name != null && e.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : J && qn(t), l !== null && l.memoizedProps.name !== e.name ? t.flags |= 4194816 : Ve(l, t), Yl(l, t, e.children, u), t.child;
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
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Xs() : 536870912, l.lanes |= t, $e |= t);
  }
  function Ga(l, t) {
    if (!J)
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
  function bl(l) {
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
    switch (Of(t), t.tag) {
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
        return u = t.stateNode, e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), du(Rl), be(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (l === null || l.child === null) && (Be(t) ? gu(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, pf())), bl(t), null;
      case 26:
        var a = t.type, n = t.memoizedState;
        return l === null ? (gu(t), n !== null ? (bl(t), vm(t, n)) : (bl(t), hc(
          t,
          a,
          null,
          e,
          u
        ))) : n ? n !== l.memoizedState ? (gu(t), bl(t), vm(t, n)) : (bl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== e && gu(t), bl(t), hc(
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
            return bl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Jt.current, Be(t) ? Jo(t) : (l = q0(a, e, u), t.stateNode = l, gu(t));
        }
        return bl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (rn(t), a = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== e && gu(t);
        else {
          if (!e) {
            if (t.stateNode === null)
              throw Error(r(166));
            return bl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Jt.current, Be(t))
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
            n[wl] = t, n[st] = e;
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
            l: switch (kl(n, a, e), a) {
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
        return bl(t), t.subtreeFlags &= -33554433, hc(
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
          if (l = bu.current, Be(t)) {
            if (l = t.stateNode, u = t.memoizedProps, e = null, a = Zl, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  e = a.memoizedProps;
              }
            l[wl] = t, l = !!(l.nodeValue === u || e !== null && e.suppressHydrationWarning === !0 || d0(l.nodeValue, u)), l || pu(t, !0);
          } else
            l = Fa(l).createTextNode(
              e
            ), l[wl] = t, t.stateNode = l;
        }
        return bl(t), null;
      case 31:
        if (u = t.memoizedState, l === null || l.memoizedState !== null) {
          if (e = Be(t), u !== null) {
            if (l === null) {
              if (!e) throw Error(r(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(r(557));
              l[wl] = t;
            } else
              ue(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            bl(t), l = !1;
          } else
            u = pf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), l = !0;
          if (!l)
            return t.flags & 256 ? (bt(t), t) : (bt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return bl(t), null;
      case 13:
        if (e = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (a = Be(t), e !== null && e.dehydrated !== null) {
            if (l === null) {
              if (!a) throw Error(r(318));
              if (a = t.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(r(317));
              a[wl] = t;
            } else
              ue(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            bl(t), a = !1;
          } else
            a = pf(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return t.flags & 256 ? (bt(t), t) : (bt(t), null);
        }
        return bt(t), (t.flags & 128) !== 0 ? (t.lanes = u, t) : (u = e !== null, l = l !== null && l.memoizedState !== null, u && (e = t.child, a = null, e.alternate !== null && e.alternate.memoizedState !== null && e.alternate.memoizedState.cachePool !== null && (a = e.alternate.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== a && (e.flags |= 2048)), u !== l && u && (t.child.flags |= 8192), ii(t, t.updateQueue), bl(t), null);
      case 4:
        return be(), l === null && Ic(t.stateNode.containerInfo), t.flags |= 67108864, bl(t), null;
      case 10:
        return du(t.type), bl(t), null;
      case 19:
        if (Xf(t), e = t.memoizedState, e === null) return bl(t), null;
        if (a = (t.flags & 128) !== 0, n = e.rendering, n === null)
          if (a) Ga(e, !1);
          else {
            if (Ol !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Kn(l), n !== null) {
                  for (t.flags |= 128, Ga(e, !1), l = n.updateQueue, t.updateQueue = l, ii(t, l), t.subtreeFlags = 0, l = u, u = t.child; u !== null; )
                    Xo(u, l), u = u.sibling;
                  return qa(
                    t,
                    Fl.current & 1 | 2
                  ), J && ru(t, e.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            e.tail !== null && yt() > Si && (t.flags |= 128, a = !0, Ga(e, !1), t.lanes = 4194304);
          }
        else {
          if (!a)
            if (l = Kn(n), l !== null) {
              if (t.flags |= 128, a = !0, l = l.updateQueue, t.updateQueue = l, ii(t, l), Ga(e, !0), e.tail === null && e.tailMode !== "collapsed" && e.tailMode !== "visible" && !n.alternate && !J)
                return bl(t), null;
            } else
              2 * yt() - e.renderingStartTime > Si && u !== 536870912 && (t.flags |= 128, a = !0, Ga(e, !1), t.lanes = 4194304);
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
          return e.rendering = l, e.tail = l.sibling, e.renderingStartTime = yt(), l.sibling = null, n = Fl.current, n = a ? n & 1 | 2 : n & 1, e.tailMode === "visible" || e.tailMode === "collapsed" || !u || J ? qa(t, n) : (u = n, Sl(Wl, t), Sl(Fl, u), ut === null && (ut = t)), J && ru(t, e.treeForkCount), l;
        }
        return bl(t), null;
      case 22:
      case 23:
        return bt(t), Gf(), e = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== e && (t.flags |= 8192) : e && (t.flags |= 8192), e ? (u & 536870912) !== 0 && (t.flags & 128) === 0 && (bl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : bl(t), u = t.updateQueue, u !== null && ii(t, u.retryQueue), u = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== u && (t.flags |= 2048), l !== null && Jl(fe), null;
      case 24:
        return u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), du(Rl), bl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, bl(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function sy(l, t) {
    switch (Of(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return du(Rl), be(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return rn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (bt(t), t.alternate === null)
            throw Error(r(340));
          ue();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (bt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          ue();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return Xf(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return be(), null;
      case 10:
        return du(t.type), null;
      case 22:
      case 23:
        return bt(t), Gf(), l !== null && Jl(fe), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return du(Rl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ym(l, t) {
    switch (Of(t), t.tag) {
      case 3:
        du(Rl), be();
        break;
      case 26:
      case 27:
      case 5:
        rn(t);
        break;
      case 4:
        be();
        break;
      case 31:
        t.memoizedState !== null && bt(t);
        break;
      case 13:
        bt(t);
        break;
      case 19:
        Xf(t);
        break;
      case 10:
        du(t.type);
        break;
      case 22:
      case 23:
        bt(t), Gf(), l !== null && Jl(fe);
        break;
      case 24:
        du(Rl);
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
            (a.ref === null || a.ref.name !== n) && (a.ref = N0(n)), e = a.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new Ot(l);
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
  function Il(l, t) {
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
      jy(e, l.type, u, t), e[st] = t;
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
      kl(t, e, u), t[wl] = l, t[st] = u;
    } catch (n) {
      rl(l, l.return, n);
    }
  }
  var si = !1, Tt = null;
  function Tm(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (si = !0);
  }
  var It = null;
  function Em() {
    var l = It;
    return It = null, l;
  }
  var rt = 0;
  function Le(l, t, u, e, a) {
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
          t = su(t.default, t.share), t !== "none" && (Le(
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
      n !== "none" ? Le(l, a, n, null, !1) ? (oi(l), u.paired || t || ke(l, e.onEnter)) : kt(l.child, !1) : oi(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        zc(l, t), l = l.sibling;
    else oi(l);
  }
  function Nc(l) {
    if (Tt !== null && Tt.size !== 0) {
      var t = Tt;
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
                  if (n !== "none" && (Le(
                    l,
                    e,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, a.paired = n, n.paired = a, ke(l, u.onShare)) : kt(l.child, !1)), t.delete(e), t.size === 0) break;
                }
              }
            }
            Nc(l);
          }
          l = l.sibling;
        }
    }
  }
  function Oc(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, u = cu(t, l.stateNode), e = Tt !== null ? Tt.get(u) : void 0, a = su(
        t.default,
        e !== void 0 ? t.share : t.exit
      );
      a !== "none" && (Le(l, u, a, null, !1) ? e !== void 0 ? (a = l.stateNode, e.paired = a, a.paired = e, Tt.delete(u), ke(l, t.onShare)) : ke(l, t.onExit) : kt(l.child, !1)), Tt !== null && Nc(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Oc(l), l = l.sibling;
    else
      Tt !== null && Nc(l);
  }
  function Nm(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, u = cu(t, l.stateNode);
        t = su(t.default, t.update), l.flags &= -5, t !== "none" && Le(
          l,
          u,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && Nm(l);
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
  function Om(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? kt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && Om(l), l = l.sibling;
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
              var m = S.rect;
              T = T.y !== m.y || T.x !== m.x || T.height !== m.height || T.width !== m.width;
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
        ), (l.flags & 4) !== 0 && a && ke(l, u.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Am(l);
      l = l.sibling;
    }
  }
  var Vl = !1, fl = !1, Pt = !1, Dc = !1, pm = typeof WeakSet == "function" ? WeakSet : Set, Ll = null, lu = !1, Za = !1, mi = !1, Mc = !1;
  function oy(l, t, u) {
    if (l = l.containerInfo, ls = ca, l = Co(l), yf(l)) {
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
            var f = 0, c = -1, y = -1, S = 0, T = 0, m = l, g = null;
            t: for (; ; ) {
              for (var N; m !== e || n !== 0 && m.nodeType !== 3 || (c = f + n), m !== i || a !== 0 && m.nodeType !== 3 || (y = f + a), m.nodeType === 3 && (f += m.nodeValue.length), (N = m.firstChild) !== null; )
                g = m, m = N;
              for (; ; ) {
                if (m === l) break t;
                if (g === e && ++S === n && (c = f), g === i && ++T === a && (y = f), (N = m.nextSibling) !== null) break;
                m = g, g = m.parentNode;
              }
              m = N;
            }
            e = c === -1 || y === -1 ? null : { start: c, end: y };
          } else e = null;
        }
      e = e || { start: 0, end: 0 };
    } else e = null;
    for (ts = { focusedElem: l, selectionRange: e }, ca = !1, u = (u & 335544064) === u, Ll = t, t = u ? 9270 : 1024; Ll !== null; ) {
      if (l = Ll, u && (e = l.deletions, e !== null))
        for (n = 0; n < e.length; n++)
          u && Oc(e[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        u && Tm(l), di(u);
      else {
        if (l.tag === 22) {
          if (e = l.alternate, l.memoizedState !== null) {
            e !== null && e.memoizedState === null && u && Oc(e), di(u);
            continue;
          } else if (e !== null && e.memoizedState !== null) {
            u && Tm(l), di(u);
            continue;
          }
        }
        e = l.child, (l.subtreeFlags & t) !== 0 && e !== null ? (e.return = l, Ll = e) : (u && Nm(l), di(u));
      }
    }
    Tt = null;
  }
  function di(l) {
    for (; Ll !== null; ) {
      var t = Ll, u = l, e = t.alternate, a = t.flags;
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
          ), a = t.memoizedProps, a = su(a.default, a.update), a !== "none" && Le(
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
        e.return = t.return, Ll = e;
        break;
      }
      Ll = t.return;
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
        if (e = u.memoizedState !== null || Vl, !e) {
          var n = t !== null && t.memoizedState !== null || fl;
          t = Vl, a = fl, Vl = e, (fl = n) && !a ? (e = 2, (u.subtreeFlags & 8772) !== 0 && (e |= 1), Xt(
            l,
            u,
            e
          )) : tu(l, u), Vl = t, fl = a;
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
  var Tl = null, mt = !1;
  function Gt(l, t, u) {
    for (u = u.child; u !== null; )
      Cm(l, t, u), u = u.sibling;
  }
  function Cm(l, t, u) {
    if (ht && typeof ht.onCommitFiberUnmount == "function")
      try {
        ht.onCommitFiberUnmount(ra, u);
      } catch {
      }
    switch (u.tag) {
      case 26:
        fl || Il(u, t), Gt(
          l,
          t,
          u
        ), u.memoizedState ? u.memoizedState.count-- : u.stateNode && !fl && (u = u.stateNode, u.parentNode.removeChild(u));
        break;
      case 27:
        fl || Il(u, t), Xa(u);
        var e = Tl, a = mt;
        Vu(u.type) && (Tl = u.stateNode, mt = !1), Gt(
          l,
          t,
          u
        ), j0(
          u.stateNode,
          u.type,
          u.memoizedProps
        ), Tl = e, mt = a;
        break;
      case 5:
        fl || Il(u, t), Xa(u);
      case 6:
        if (u.tag === 6 && Xa(u), e = Tl, a = mt, Tl = null, Gt(
          l,
          t,
          u
        ), Tl = e, mt = a, Tl !== null)
          if (mt)
            try {
              (Tl.nodeType === 9 ? Tl.body : Tl.nodeName === "HTML" ? Tl.ownerDocument.body : Tl).removeChild(u.stateNode), al = !0;
            } catch (n) {
              rl(
                u,
                t,
                n
              );
            }
          else
            try {
              Tl.removeChild(u.stateNode), al = !0;
            } catch (n) {
              rl(
                u,
                t,
                n
              );
            }
        break;
      case 18:
        Tl !== null && (mt ? (l = Tl, b0(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          u.stateNode
        ), sa(l)) : b0(Tl, u.stateNode));
        break;
      case 4:
        e = Tl, a = mt, Tl = u.stateNode.containerInfo, mt = !0, Gt(
          l,
          t,
          u
        ), Tl = e, mt = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Bu(2, u, t), fl || Bu(4, u, t), Gt(
          l,
          t,
          u
        );
        break;
      case 1:
        fl || (Il(u, t), e = u.stateNode, typeof e.componentWillUnmount == "function" && gm(
          u,
          t,
          e
        )), Gt(
          l,
          t,
          u
        );
        break;
      case 21:
        Gt(
          l,
          t,
          u
        );
        break;
      case 22:
        fl = (e = fl) || u.memoizedState !== null, Gt(
          l,
          t,
          u
        ), fl = e;
        break;
      case 30:
        Il(u, t), Gt(
          l,
          t,
          u
        );
        break;
      case 7:
        fl || Il(u, t), Gt(
          l,
          t,
          u
        );
        break;
      default:
        Gt(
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
        sa(l);
      } catch (u) {
        rl(t, t.return, u);
      }
    }
  }
  function Hm(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        sa(l);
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
                Tl = c.stateNode, mt = !1;
                break l;
              }
              break;
            case 5:
              Tl = c.stateNode, mt = !1;
              break l;
            case 3:
            case 4:
              Tl = c.stateNode.containerInfo, mt = !0;
              break l;
          }
          c = c.return;
        }
        if (Tl === null) throw Error(r(160));
        Cm(i, f, n), Tl = null, mt = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        qm(t, l, u), t = t.sibling;
  }
  var Qt = null;
  function qm(l, t, u) {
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
        it(t, l, u), ft(l), a & 512 && (fl || e === null || Il(e, e.return)), a & 64 && Vl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (u = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = u === null ? t : u.concat(t))));
        break;
      case 26:
        if (n = Qt, it(t, l, u), ft(l), a & 512 && (fl || e === null || Il(e, e.return)), a & 4)
          if (a = e !== null ? e.memoizedState : null, u = l.memoizedState, e === null)
            if (u === null)
              if (l.stateNode === null)
                if (Vl)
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
                        e = a.getElementsByTagName("title")[0], (!e || e[va] || e[wl] || e.namespaceURI === "http://www.w3.org/2000/svg" || e.hasAttribute("itemprop")) && (e = a.createElement(t), a.head.insertBefore(
                          e,
                          a.querySelector("head > title")
                        )), kl(e, t, u), e[wl] = l, Xl(e), t = e;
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
                        e = a.createElement(t), kl(e, t, u), a.head.appendChild(e);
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
                        e = a.createElement(t), kl(e, t, u), a.head.appendChild(e);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    e[wl] = l, Xl(e), t = e;
                  }
                  l.stateNode = t;
                }
              else
                Vl || ys(n, l.type, l.stateNode);
            else
              l.stateNode = Q0(
                n,
                u,
                l.memoizedProps
              );
          else
            a !== u ? (a === null ? (t = e.stateNode, t === null || fl || t.parentNode.removeChild(t)) : a.count--, u === null ? Vl || ys(n, l.type, l.stateNode) : Q0(n, u, l.memoizedProps)) : u === null && l.stateNode !== null && bc(
              l,
              l.memoizedProps,
              e.memoizedProps
            );
        break;
      case 27:
        it(t, l, u), ft(l), a & 512 && (fl || e === null || Il(e, e.return)), e !== null && a & 4 && bc(
          l,
          l.memoizedProps,
          e.memoizedProps
        );
        break;
      case 5:
        if (n = Pt, Pt = !1, it(t, l, u), Pt = n, ft(l), a & 512 && (fl || e === null || Il(e, e.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Ae(t, ""), al = !0;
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
        if (al = !1, Mi = null, n = Qt, Qt = Ia(t.containerInfo), it(t, l, u), Qt = n, ft(l), a & 4 && e !== null && e.memoizedState.isDehydrated)
          try {
            sa(t.containerInfo);
          } catch (S) {
            rl(l, l.return, S);
          }
        Dc && (Dc = !1, jm(l)), al = !1;
        break;
      case 4:
        a = Pt, Pt = Vl, e = lo(), n = Qt, Qt = Ia(
          l.stateNode.containerInfo
        ), it(t, l, u), ft(l), Qt = n, al && Za && (mi = !0), al = e, Pt = a;
        break;
      case 12:
        it(t, l, u), ft(l);
        break;
      case 31:
        it(t, l, u), ft(l), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 13:
        it(t, l, u), ft(l), l.child.flags & 8192 && l.memoizedState !== null != (e !== null && e.memoizedState !== null) && (gi = yt()), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = e !== null && e.memoizedState !== null;
        var f = Vl, c = fl, y = Pt;
        Vl = f || n, Pt = y || n, fl = c || i, it(t, l, u), fl = c, Pt = y, Vl = f, ft(l), a & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || e === null || i || Vl || fl || (t = i || fl, u = Vl, e = fl, Vl = n || Vl, fl = t, Yu(l, 2), Vl = u, fl = e), !n && Pt || Uc(l, n)), a & 4 && (t = l.updateQueue, t !== null && (u = t.retryQueue, u !== null && (t.retryQueue = null, vi(l, u))));
        break;
      case 19:
        it(t, l, u), ft(l), a & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vi(l, t)));
        break;
      case 30:
        a & 512 && (fl || e === null || Il(e, e.return)), a = lo(), n = Za, i = (u & 335544064) === u, f = l.memoizedProps, Za = i && su(
          f.default,
          f.update
        ) !== "none", it(t, l, u), ft(l), i && e !== null && al && (l.flags |= 4), Za = n, al = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (fl || e === null || Il(e, e.return)), e && e.stateNode !== null && (e.stateNode._fragmentFiber = l);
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
            u.flags & 32 && (Ae(y, ""), u.flags &= -33);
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
            var T = u.stateNode.containerInfo, m = Tc(l);
            Ec(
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
        rl(l, l.return, g);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function jm(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        jm(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ca = !0, t.reset(), ca = !1), l = l.sibling;
      }
  }
  function Ke(l, t) {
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
          if (Mc = lu = !1, Em(), Ke(t, l), !lu && !mi) {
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
          Ke(t, l);
          break;
        case 4:
          e = lu, lu = !1, Ke(t, l), lu && (mi = !0), lu = e;
          break;
        case 22:
          l.memoizedState === null && (u.memoizedState !== null ? zc(l, !1) : Ke(t, l));
          break;
        case 30:
          e = lu, a = Em(), lu = !1, Ke(t, l), lu && (l.flags |= 4);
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
          ), rt !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (ke(
            l,
            l.memoizedProps.onUpdate
          ), It = a) : a !== null && (a.push.apply(a, It), It = a), lu = (l.flags & 32) !== 0 ? !0 : e;
          break;
        default:
          Ke(t, l);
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
          Il(u, u.return);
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
          (e & 2) !== 0 && j0(
            u.stateNode,
            u.type,
            u.memoizedProps
          );
        case 5:
          Il(u, u.return), u.tag !== 5 && u.tag !== 27 || Xa(u), Yu(
            u,
            e
          );
          break;
        case 6:
          Xa(u);
          break;
        case 26:
          Il(u, u.return), a = u.stateNode, u.memoizedState !== null || a === null || fl || a.parentNode.removeChild(a), Yu(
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
          Il(u, u.return), Yu(
            u,
            e
          );
          break;
        case 7:
          Il(u, u.return);
        default:
          Yu(
            u,
            e
          );
      }
      l = l.sibling;
    }
  }
  function Xt(l, t, u) {
    for (u = (t.subtreeFlags & 8772) !== 0 ? u : u & -2, t = t.child; t !== null; ) {
      var e = t.alternate, a = l, n = t, i = n.flags, f = (u & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Xt(
            a,
            n,
            u
          ), Qa(4, n);
          break;
        case 1:
          if (Xt(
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
          n.tag !== 5 && n.tag !== 27 || Sm(n), Xt(
            a,
            n,
            u
          ), f && e === null && i & 4 && _c(n), Ft(n, n.return);
          break;
        case 6:
          Sm(n);
          break;
        case 26:
          c = n.stateNode, n.memoizedState !== null || c === null || Vl || ys(
            Ia(c.ownerDocument),
            n.type,
            c
          ), Xt(
            a,
            n,
            u
          ), f && e === null && i & 4 && _c(n), Ft(n, n.return);
          break;
        case 12:
          Xt(
            a,
            n,
            u
          );
          break;
        case 31:
          Xt(
            a,
            n,
            u
          ), f && i & 4 && Rm(a, n);
          break;
        case 13:
          Xt(
            a,
            n,
            u
          ), f && i & 4 && Hm(a, n);
          break;
        case 22:
          n.memoizedState === null && Xt(
            a,
            n,
            u
          ), Ft(n, n.return);
          break;
        case 30:
          Xt(
            a,
            n,
            u
          ), Ft(n, n.return);
          break;
        case 7:
          Ft(n, n.return);
        default:
          Xt(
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
    else a && Om(t);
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
        ) : (i._visibility |= 2, Je(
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
  function Je(l, t, u, e, a) {
    for (a = a && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, f = u, c = e, y = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Je(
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
          i.memoizedState !== null ? S._visibility & 2 ? Je(
            n,
            i,
            f,
            c,
            a
          ) : Va(
            n,
            i
          ) : (S._visibility |= 2, Je(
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
          Je(
            n,
            i,
            f,
            c,
            a
          ), a && y & 2048 && Hc(i.alternate, i);
          break;
        default:
          Je(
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
          Qt,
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
        var e = Qt;
        Qt = Ia(l.stateNode.containerInfo), ve(
          l,
          t,
          u
        ), Qt = e;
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
          a.paired = null, Tt === null && (Tt = /* @__PURE__ */ new Map()), Tt.set(e, a);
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
          Ll = e, Xm(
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
          Ll = e, Xm(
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
    for (; Ll !== null; ) {
      var u = Ll;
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
      if (e = u.child, e !== null) e.return = u, Ll = e;
      else
        l: for (u = l; Ll !== null; ) {
          e = Ll;
          var a = e.sibling, n = e.return;
          if (Um(e), e === u) {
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
  var my = {
    getCacheForType: function(l) {
      var t = $l(Rl), u = t.data.get(l);
      return u === void 0 && (u = l(), t.data.set(l, u)), u;
    },
    cacheSignal: function() {
      return $l(Rl).controller.signal;
    }
  }, dy = typeof WeakMap == "function" ? WeakMap : Map, nl = 0, gl = null, $ = null, F = 0, ol = 0, Et = null, xu = !1, we = !1, qc = !1, Su = 0, Ol = 0, Gu = 0, ye = 0, hi = 0, zt = 0, $e = 0, Ka = null, dt = null, jc = !1, gi = 0, Zm = 0, Si = 1 / 0, _i = null, Qu = null, zl = 0, Zt = null, he = null, uu = 0, Bc = 0, Yc = null, Vm = null, We = null, Fe = null, Ie = null, Ja = 0, bi = null;
  function Nt() {
    return (nl & 2) !== 0 && F !== 0 ? F & -F : C.T !== null ? wc() : Ks();
  }
  function Lm() {
    if (zt === 0)
      if ((F & 536870912) === 0 || J) {
        var l = vn;
        vn <<= 1, (vn & 3932160) === 0 && (vn = 262144), zt = l;
      } else zt = 536870912;
    return l = Wl.current, l !== null && (l.flags |= 32), zt;
  }
  function ke(l, t) {
    if (t != null) {
      var u = l.stateNode, e = u.ref;
      e === null && (e = u.ref = N0(
        cu(l.memoizedProps, u)
      )), Fe === null && (Fe = []), Fe.push(t.bind(null, e));
    }
  }
  function vt(l, t, u) {
    (l === gl && (ol === 2 || ol === 9) || l.cancelPendingCommit !== null) && (Pe(l, 0), Xu(
      l,
      F,
      zt,
      !1
    )), da(l, u), ((nl & 2) === 0 || l !== gl) && (l === gl && ((nl & 2) === 0 && (ye |= u), Ol === 4 && Xu(
      l,
      F,
      zt,
      !1
    )), eu(l));
  }
  function Km(l, t, u) {
    if ((nl & 6) !== 0) throw Error(r(327));
    var e = !u && (t & 127) === 0 && (t & l.expiredLanes) === 0 || ma(l, t), a = e ? hy(l, t) : Gc(l, t, !0), n = e;
    do {
      if (a === 0) {
        we && !e && Xu(l, t, 0, !1);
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
              if (c && (Pe(f, i).flags |= 256), i = Gc(
                f,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (qc && !c) {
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
          Pe(l, 0), Xu(l, t, 0, !0);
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
                zt,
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
          if ((t & 62914560) === t && (a = gi + 300 - yt(), 10 < a)) {
            if (Xu(
              e,
              t,
              zt,
              !xu
            ), hn(e, 0, !0) !== 0) break l;
            uu = t, e.timeoutHandle = as(
              Jm.bind(
                null,
                e,
                u,
                dt,
                _i,
                jc,
                t,
                zt,
                ye,
                $e,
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
            jc,
            t,
            zt,
            ye,
            $e,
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
  function Jm(l, t, u, e, a, n, i, f, c, y, S, T, m, g) {
    l.timeoutHandle = -1;
    var N = t.subtreeFlags, U = (n & 335544064) === n;
    if (T = null, (U || N & 8192 || (N & 16785408) === 16785408) && (T = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: wt
    }, Tt = null, xm(
      t,
      n,
      T
    ), U && (N = T, U = l.containerInfo, U = (U.nodeType === 9 ? U : U.ownerDocument).__reactViewTransition, U != null && (N.count++, N.waitingForViewTransition = !0, N = ln.bind(N), U.finished.then(N, N))), N = (n & 62914560) === n ? gi - yt() : (n & 4194048) === n ? Zm - yt() : 0, N = Sh(
      T,
      N
    ), N !== null)) {
      uu = n, l.cancelPendingCommit = N(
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
          m,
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
            if (!_t(n(), a)) return !1;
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
      var n = 31 - gt(a), i = 1 << n;
      e[n] = -1, a &= ~i;
    }
    u !== 0 && Zs(l, u, t);
  }
  function Ti() {
    return (nl & 6) === 0 ? (wa(0), !1) : !0;
  }
  function xc() {
    if ($ !== null) {
      if (ol === 0)
        var l = $.return;
      else
        l = $, mu = ee = null, Jf(l), Ge = null, Ua = 0, l = $;
      for (; l !== null; )
        ym(l.alternate, l), l = l.return;
      $ = null;
    }
  }
  function Pe(l, t) {
    var u = l.timeoutHandle;
    return u !== -1 && (l.timeoutHandle = -1, xy(u)), u = l.cancelPendingCommit, u !== null && (l.cancelPendingCommit = null, u()), uu = 0, xc(), gl = l, $ = u = ou(l.current, null), F = t, ol = 0, Et = null, xu = !1, we = ma(l, t), qc = !1, $e = zt = hi = ye = Gu = Ol = 0, dt = Ka = null, jc = !1, Su = Qs(l, t), Mn(), u;
  }
  function wm(l, t) {
    V = null, C.H = li, t === xe || t === Qn ? (t = lr(), ol = 3) : t === Hf ? (t = lr(), ol = 4) : ol = t === fc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Et = t, $ === null && (Ol = 1, ti(
      l,
      Ut(t, l.current)
    ));
  }
  function $m() {
    var l = Wl.current;
    return l === null ? !0 : (F & 4194048) === F ? ut === null : (F & 62914560) === F || (F & 536870912) !== 0 ? l === ut : !1;
  }
  function Wm() {
    var l = C.H;
    return C.H = li, l === null ? li : l;
  }
  function Fm() {
    var l = C.A;
    return C.A = my, l;
  }
  function Ei() {
    Ol = 4, xu || (F & 4194048) !== F && Wl.current !== null || (we = !0), (Gu & 134217727) === 0 && (ye & 134217727) === 0 || gl === null || Xu(
      gl,
      F,
      zt,
      !1
    );
  }
  function Gc(l, t, u) {
    var e = nl;
    nl |= 2;
    var a = Wm(), n = Fm();
    (gl !== l || F !== t) && (_i = null, Pe(l, t)), t = !1;
    var i = Ol;
    l: do
      try {
        if (ol !== 0 && $ !== null) {
          var f = $, c = Et;
          switch (ol) {
            case 8:
              xc(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Wl.current === null && (t = !0);
              var y = ol;
              if (ol = 0, Et = null, la(l, f, c, y), u && we) {
                i = 0;
                break l;
              }
              break;
            default:
              y = ol, ol = 0, Et = null, la(l, f, c, y);
          }
        }
        yy(), i = Ol;
        break;
      } catch (S) {
        wm(l, S);
      }
    while (!0);
    return t && l.shellSuspendCounter++, mu = ee = null, nl = e, C.H = a, C.A = n, $ === null && (gl = null, F = 0, Mn()), i;
  }
  function yy() {
    for (; $ !== null; ) Im($);
  }
  function hy(l, t) {
    var u = nl;
    nl |= 2;
    var e = Wm(), a = Fm();
    gl !== l || F !== t ? (_i = null, Si = yt() + 500, Pe(l, t)) : we = ma(
      l,
      t
    );
    l: do
      try {
        if (ol !== 0 && $ !== null) {
          t = $;
          var n = Et;
          t: switch (ol) {
            case 1:
              ol = 0, Et = null, la(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (ko(n)) {
                ol = 0, Et = null, km(t);
                break;
              }
              t = function() {
                ol !== 2 && ol !== 9 || gl !== l || (ol = 7), eu(l);
              }, n.then(t, t);
              break l;
            case 3:
              ol = 7;
              break l;
            case 4:
              ol = 5;
              break l;
            case 7:
              ko(n) ? (ol = 0, Et = null, km(t)) : (ol = 0, Et = null, la(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch ($.tag) {
                case 26:
                  i = $.memoizedState;
                case 5:
                case 27:
                  var f = $;
                  if (i ? V0(i) : f.stateNode.complete) {
                    ol = 0, Et = null;
                    var c = f.sibling;
                    if (c !== null) $ = c;
                    else {
                      var y = f.return;
                      y !== null ? ($ = y, zi(y)) : $ = null;
                    }
                    break t;
                  }
              }
              ol = 0, Et = null, la(l, t, n, 5);
              break;
            case 6:
              ol = 0, Et = null, la(l, t, n, 6);
              break;
            case 8:
              xc(), Ol = 6;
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
    return mu = ee = null, C.H = e, C.A = a, nl = u, $ !== null ? 0 : (gl = null, F = 0, Mn(), Ol);
  }
  function gy() {
    for (; $ !== null && !qd(); )
      Im($);
  }
  function Im(l) {
    var t = dm(l.alternate, l, Su);
    l.memoizedProps = l.pendingProps, t === null ? zi(l) : $ = t;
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
          F
        );
        break;
      case 11:
        t = im(
          u,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          F
        );
        break;
      case 5:
        Jf(t);
        var e = t;
        e === Zl && (J ? (jn(e), e.tag === 5 && e.stateNode != null && (_l = e.stateNode)) : (jn(e), J = !0));
      default:
        ym(u, t), t = $ = Xo(t, Su), t = dm(u, t, Su);
    }
    l.memoizedProps = l.pendingProps, t === null ? zi(l) : $ = t;
  }
  function la(l, t, u, e) {
    mu = ee = null, Jf(t), Ge = null, Ua = 0;
    var a = t.return;
    try {
      if (ay(
        l,
        a,
        t,
        u,
        F
      )) {
        Ol = 1, ti(
          l,
          Ut(u, l.current)
        ), $ = null;
        return;
      }
    } catch (n) {
      if (a !== null) throw $ = a, n;
      Ol = 1, ti(
        l,
        Ut(u, l.current)
      ), $ = null;
      return;
    }
    t.flags & 32768 ? (J || e === 1 ? l = !0 : we || (F & 536870912) !== 0 ? l = !1 : (xu = l = !0, (e === 2 || e === 9 || e === 3 || e === 6) && (e = Wl.current, e !== null && e.tag === 13 && (e.flags |= 16384))), Pm(t, l)) : zi(t);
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
        $ = u;
        return;
      }
      if (t = t.sibling, t !== null) {
        $ = t;
        return;
      }
      $ = t = l;
    } while (t !== null);
    Ol === 0 && (Ol = 5);
  }
  function Pm(l, t) {
    do {
      var u = sy(l.alternate, l);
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
    Ol = 6, $ = null;
  }
  function l0(l, t, u, e, a, n, i, f, c, y, S, T) {
    l.cancelPendingCommit = null;
    do
      Ni();
    while (zl !== 0);
    if ((nl & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === l.current) throw Error(r(177));
      l === gl && ($ = gl = null, F = 0), he = t, Zt = l, uu = u, Yc = a, Vm = e, Sy(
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
    ), Fe = null, (u & 335544064) === u ? (Ie = Jv(l), e = 10262) : (Ie = null, e = 10256), (t.subtreeFlags & e) !== 0 || (t.flags & e) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, Ny(mn, function() {
      return Vc(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), si = !1, e = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || e) {
      e = C.T, C.T = null, a = X.p, X.p = 2, n = nl, nl |= 4;
      try {
        oy(l, t, u);
      } finally {
        nl = n, X.p = a, C.T = e;
      }
    }
    zl = 1, si ? We = Ly(
      i,
      l.containerInfo,
      Ie,
      Qc,
      Xc,
      by,
      Zc,
      Vc,
      _y
    ) : (Qc(), Xc(), Zc());
  }
  function _y(l) {
    if (zl !== 0) {
      var t = Zt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function by() {
    zl === 3 && (zl = 0, Bm(he, Zt), zl = 4);
  }
  function Qc() {
    if (zl === 1) {
      zl = 0;
      var l = Zt, t = he, u = uu, e = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || e) {
        e = C.T, C.T = null;
        var a = X.p;
        X.p = 2;
        var n = nl;
        nl |= 4;
        try {
          Za = mi = !1, qm(t, l, u), u = ts;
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
                var T = f.ownerDocument || document, m = T && T.defaultView || window;
                if (m.getSelection) {
                  var g = m.getSelection(), N = f.textContent.length, U = Math.min(c.start, N), L = c.end === void 0 ? U : Math.min(c.end, N);
                  !g.extend && U > L && (i = L, L = U, U = i);
                  var v = Mo(
                    f,
                    U
                  ), s = Mo(
                    f,
                    L
                  );
                  if (v && s && (g.rangeCount !== 1 || g.anchorNode !== v.node || g.anchorOffset !== v.offset || g.focusNode !== s.node || g.focusOffset !== s.offset)) {
                    var h = T.createRange();
                    h.setStart(v.node, v.offset), g.removeAllRanges(), U > L ? (g.addRange(h), g.extend(s.node, s.offset)) : (h.setEnd(s.node, s.offset), g.addRange(h));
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
          ca = !!ls, ts = ls = null;
        } finally {
          nl = n, X.p = a, C.T = e;
        }
      }
      l.current = t, zl = 2;
    }
  }
  function Xc() {
    if (zl === 2) {
      zl = 0;
      var l = Zt, t = he, u = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || u) {
        u = C.T, C.T = null;
        var e = X.p;
        X.p = 2;
        var a = nl;
        nl |= 4;
        try {
          Dm(l, t.alternate, t);
        } finally {
          nl = a, X.p = e, C.T = u;
        }
      }
      zl = 3;
    }
  }
  function Zc() {
    if (zl === 4 || zl === 3) {
      zl = 0;
      var l = We;
      We = null, jd();
      var t = Zt, u = he, e = uu, a = Vm, n = (e & 335544064) === e ? 10262 : 10256;
      if ((u.subtreeFlags & n) !== 0 || (u.flags & n) !== 0 ? zl = 5 : (zl = 0, he = Zt = null, t0(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Qu = null), Fi(e), u = u.stateNode, ht && typeof ht.onCommitFiberRoot == "function")
        try {
          ht.onCommitFiberRoot(
            ra,
            u,
            void 0,
            (u.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        u = C.T, n = X.p, X.p = 2, C.T = null;
        try {
          for (var i = t.onRecoverableError, f = 0; f < a.length; f++) {
            var c = a[f];
            i(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          C.T = u, X.p = n;
        }
      }
      if (a = Fe, i = Ie, Ie = null, a !== null && (Fe = null, i === null && (i = []), l !== null))
        for (c = 0; c < a.length; c++)
          u = (0, a[c])(
            i
          ), u !== void 0 && l.finished.finally(u);
      (uu & 3) !== 0 && Ni(), eu(t), n = t.pendingLanes, (e & 261930) !== 0 && (n & 42) !== 0 ? t === bi ? Ja++ : (Ja = 0, bi = t) : (Ja = 0, bi = null), wa(0);
    }
  }
  function t0(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, pa(t)));
  }
  function Ni() {
    return We !== null && (We.skipTransition(), We = null), Qc(), Xc(), Zc(), Vc();
  }
  function Vc() {
    if (zl !== 5) return !1;
    var l = Zt, t = Bc;
    Bc = 0;
    var u = Fi(uu), e = C.T, a = X.p;
    try {
      X.p = 32 > u ? 32 : u, C.T = null, u = Yc, Yc = null;
      var n = Zt, i = uu;
      if (zl = 0, he = Zt = null, uu = 0, (nl & 6) !== 0) throw Error(r(331));
      var f = nl;
      if (nl |= 4, Qm(n.current), Ym(
        n,
        n.current,
        i,
        u
      ), nl = f, wa(0, !1), ht && typeof ht.onPostCommitFiberRoot == "function")
        try {
          ht.onPostCommitFiberRoot(ra, n);
        } catch {
        }
      return !0;
    } finally {
      X.p = a, C.T = e, t0(l, t);
    }
  }
  function u0(l, t, u) {
    t = Ut(u, t), t = ic(l.stateNode, t, 2), l = Ru(l, t, 2), l !== null && (da(l, 2), eu(l));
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
            l = Ut(u, l), u = kr(2), e = Ru(t, u, 2), e !== null && (Pr(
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
    a.has(u) || (qc = !0, a.add(u), l = Ty.bind(null, l, t, u), t.then(l, l));
  }
  function Ty(l, t, u) {
    var e = l.pingCache;
    e !== null && e.delete(t), l.pingedLanes |= l.suspendedLanes & u, l.warmLanes &= ~u, gl === l && (F & u) === u && ((Ol === 4 || Ol === 3 && (F & 62914560) === F && 300 > yt() - gi) && (nl & 2) === 0 ? Pe(l, 0) : hi |= u, $e === F && ($e = 0)), eu(l);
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
  function Ny(l, t) {
    return Ji(l, t);
  }
  var ta = null, ua = null, Kc = !1, Oi = !1, Jc = !1, Zu = 0;
  function eu(l) {
    l !== ua && l.next === null && (ua === null ? ta = ua = l : ua = ua.next = l), Oi = !0, Kc || (Kc = !0, Ay());
  }
  function wa(l, t) {
    if (!Jc && Oi) {
      Jc = !0;
      do
        for (var u = !1, e = ta; e !== null; ) {
          if (l !== 0) {
            var a = e.pendingLanes;
            if (a === 0) var n = 0;
            else {
              var i = e.suspendedLanes, f = e.pingedLanes;
              n = (1 << 31 - gt(42 | l) + 1) - 1, n &= a & ~(i & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (u = !0, f0(e, n));
          } else
            n = F, n = hn(
              e,
              e === gl ? n : 0,
              e.cancelPendingCommit !== null || e.timeoutHandle !== -1
            ), (n & 3) === 0 || ma(e, n) || (u = !0, f0(e, n));
          e = e.next;
        }
      while (u);
      Jc = !1;
    }
  }
  function Oy() {
    a0();
  }
  function a0() {
    Oi = Kc = !1;
    var l = 0;
    Zu !== 0 && Yy() && (l = Zu);
    for (var t = yt(), u = null, e = ta; e !== null; ) {
      var a = e.next, n = n0(e, t);
      n === 0 ? (e.next = null, u === null ? ta = a : u.next = a, a === null && (ua = u)) : (u = e, (l !== 0 || (n & 3) !== 0) && (Oi = !0)), e = a;
    }
    zl !== 0 && zl !== 5 || wa(l), Zu !== 0 && (Zu = 0);
  }
  function n0(l, t) {
    for (var u = l.suspendedLanes, e = l.pingedLanes, a = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - gt(n), f = 1 << i, c = a[i];
      c === -1 ? ((f & u) === 0 || (f & e) !== 0) && (a[i] = Vd(f, t)) : c <= t && (l.expiredLanes |= f), n &= ~f;
    }
    if (t = gl, u = F, u = hn(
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
    if (zl !== 0 && zl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var u = l.callbackNode;
    if (Ni() && l.callbackNode !== u)
      return null;
    var e = F;
    return e = hn(
      l,
      l === gl ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), e === 0 ? null : (Km(l, e, t), n0(l, yt()), l.callbackNode != null && l.callbackNode === u ? i0.bind(null, l) : null);
  }
  function f0(l, t) {
    if (Ni()) return null;
    Km(l, t, !0);
  }
  function Ay() {
    Gy(function() {
      (nl & 6) !== 0 ? Ji(
        Ys,
        Oy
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
      var f = new On(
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
    xt(
      Dy,
      "on" + My
    );
  }
  xt(qo, "onAnimationEnd"), xt(jo, "onAnimationIteration"), xt(Bo, "onAnimationStart"), xt("dblclick", "onDoubleClick"), xt("focusin", "onFocus"), xt("focusout", "onBlur"), xt(xv, "onTransitionRun"), xt(Gv, "onTransitionStart"), xt(Qv, "onTransitionCancel"), xt(Yo, "onTransitionEnd"), Ne("onMouseEnter", ["mouseout", "mouseover"]), Ne("onMouseLeave", ["mouseout", "mouseover"]), Ne("onPointerEnter", ["pointerout", "pointerover"]), Ne("onPointerLeave", ["pointerout", "pointerover"]), Iu(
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
  function W(l, t) {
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
        var m = xo.get(l);
        if (m !== void 0) {
          var g = On, N = l;
          switch (l) {
            case "keypress":
              if (zn(u) === 0) break l;
            case "keydown":
            case "keyup":
              g = vv;
              break;
            case "focusin":
              N = "focus", g = sf;
              break;
            case "focusout":
              N = "blur", g = sf;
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
            case qo:
            case jo:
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
              g = Ov;
          }
          var U = (t & 4) !== 0, L = !U && (l === "scroll" || l === "scrollend"), v = U ? m !== null ? m + "Capture" : null : m;
          U = [];
          for (var s = y, h; s !== null; ) {
            var b = s;
            if (h = b.stateNode, b = b.tag, b !== 5 && b !== 26 && b !== 27 || h === null || v === null || (b = ha(s, v), b != null && U.push(
              Wa(s, b, h)
            )), L) break;
            s = s.return;
          }
          0 < U.length && (m = new g(
            m,
            N,
            null,
            u,
            S
          ), T.push({ event: m, listeners: U }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (g = l === "mouseover" || l === "pointerover", m = l === "mouseout" || l === "pointerout", g && u !== tf && (N = u.relatedTarget || u.fromElement) && (Fu(N) || N[Te]))
            break l;
          (m || g) && (N = S.window === S ? S : (g = S.ownerDocument) ? g.defaultView || g.parentWindow : window, m ? (g = u.relatedTarget || u.toElement, m = y, g = g ? Fu(g) : null, g !== null && (L = w(g), U = g.tag, g !== L || U !== 5 && U !== 27 && U !== 6) && (g = null)) : (m = null, g = y), m !== g && (U = mo, b = "onMouseLeave", v = "onMouseEnter", s = "mouse", (l === "pointerout" || l === "pointerover") && (U = yo, b = "onPointerLeave", v = "onPointerEnter", s = "pointer"), L = m == null ? N : ya(m), h = g == null ? N : ya(g), N = new U(
            b,
            s + "leave",
            m,
            u,
            S
          ), N.target = L, N.relatedTarget = h, b = null, Fu(S) === y && (U = new U(
            v,
            s + "enter",
            g,
            u,
            S
          ), U.target = h, U.relatedTarget = L, b = U), L = b, U = m && g ? tt(
            m,
            g,
            Cy
          ) : null, m !== null && r0(
            T,
            N,
            m,
            U,
            !1
          ), g !== null && L !== null && r0(
            T,
            L,
            g,
            U,
            !0
          )));
        }
        l: {
          if (m = y ? ya(y) : window, g = m.nodeName && m.nodeName.toLowerCase(), g === "select" || g === "input" && m.type === "file")
            var p = zo;
          else if (To(m))
            if (No)
              p = jv;
            else {
              p = Hv;
              var I = Rv;
            }
          else
            g = m.nodeName, !g || g.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? y && lf(y.elementType) && (p = zo) : p = qv;
          if (p && (p = p(l, y))) {
            Eo(
              T,
              p,
              u,
              S
            );
            break l;
          }
          I && I(l, m, y);
        }
        switch (I = y ? ya(y) : window, l) {
          case "focusin":
            (To(I) || I.contentEditable === "true") && (Ue = I, hf = y, Na = null);
            break;
          case "focusout":
            Na = hf = Ue = null;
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
          Me ? _o(l, u) && (G = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (G = "onCompositionStart");
        G && (ho && u.locale !== "ko" && (Me || G !== "onCompositionStart" ? G === "onCompositionEnd" && Me && (H = oo()) : (zu = S, nf = "value" in zu ? zu.value : zu.textContent, Me = !0)), I = pi(y, G), 0 < I.length && (G = new vo(
          G,
          l,
          null,
          u,
          S
        ), T.push({ event: G, listeners: I }), H ? G.data = H : (H = bo(u), H !== null && (G.data = H)))), (H = pv ? Dv(l, u) : Mv(l, u)) && (G = pi(y, "onBeforeInput"), 0 < G.length && (I = new vo(
          "onBeforeInput",
          "beforeinput",
          null,
          u,
          S
        ), T.push({
          event: I,
          listeners: G
        }), I.data = H)), py(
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
          t === "body" || t === "textarea" && e === "" || Ae(l, e);
        else if (typeof e == "number" || typeof e == "bigint")
          t !== "body" && Ae(l, "" + e);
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
        W("beforetoggle", l), W("toggle", l), _n(l, "popover", e);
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
        if (typeof e == "string") Ae(l, e);
        else if (typeof e == "number" || typeof e == "bigint")
          Ae(l, "" + e);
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
  function kl(l, t, u) {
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
                  ml(l, t, n, i, u, null);
              }
          }
        a && ml(l, t, "srcSet", u.srcSet, u, null), e && ml(l, t, "src", u.src, u, null);
        return;
      case "input":
        W("invalid", l);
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
                ml(l, t, a, f, u, null);
            }
        t = n, u = i, l.multiple = !!e, t != null ? Oe(l, !!e, t, !1) : u != null && Oe(l, !!e, u, !0);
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
                ml(l, t, i, f, u, null);
            }
        no(l, e, a, n);
        return;
      case "option":
        for (c in u)
          u.hasOwnProperty(c) && (e = u[c], e != null) && (c === "selected" ? l.selected = e && typeof e != "function" && typeof e != "symbol" : ml(l, t, c, e, u, null));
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
        for (e = 0; e < $a.length; e++)
          W($a[e], l);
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
  var qy = {};
  function jy(l, t, u, e) {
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
        for (var m in e) {
          var g = e[m];
          if (T = u[m], e.hasOwnProperty(m) && (g != null || T != null))
            switch (m) {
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
                  m,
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
        g = i = f = m = null;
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
                n !== c && (al = !0), m = n;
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
        t = f, u = i, e = g, m != null ? Oe(l, !!u, m, !1) : !!e != !!u && (t != null ? Oe(l, !!u, t, !0) : Oe(l, !!u, u ? [] : "", !1));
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
                ml(l, t, f, null, e, a);
            }
        for (i in e)
          if (a = e[i], n = u[i], e.hasOwnProperty(i) && (a != null || n != null))
            switch (i) {
              case "value":
                a !== n && (al = !0), m = a;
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
        ao(l, m, g);
        return;
      case "option":
        for (var N in u)
          m = u[N], u.hasOwnProperty(N) && m != null && !e.hasOwnProperty(N) && (N === "selected" ? l.selected = !1 : ml(
            l,
            t,
            N,
            null,
            e,
            m
          ));
        for (c in e)
          m = e[c], g = u[c], e.hasOwnProperty(c) && m !== g && (m != null || g != null) && (c === "selected" ? (m !== g && (al = !0), l.selected = m && typeof m != "function" && typeof m != "symbol") : ml(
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
        for (var U in u)
          m = u[U], u.hasOwnProperty(U) && m != null && !e.hasOwnProperty(U) && ml(l, t, U, null, e, m);
        for (y in e)
          if (m = e[y], g = u[y], e.hasOwnProperty(y) && m !== g && (m != null || g != null))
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
                  e,
                  g
                );
            }
        return;
      default:
        if (lf(t)) {
          for (var L in u)
            m = u[L], u.hasOwnProperty(L) && m !== void 0 && !e.hasOwnProperty(L) && Pc(
              l,
              t,
              L,
              void 0,
              e,
              m
            );
          for (S in e)
            m = e[S], g = u[S], !e.hasOwnProperty(S) || m === g || m === void 0 && g === void 0 || Pc(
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
    for (var v in u)
      m = u[v], u.hasOwnProperty(v) && m != null && !e.hasOwnProperty(v) && ml(l, t, v, null, e, m);
    for (T in e)
      m = e[T], g = u[T], !e.hasOwnProperty(T) || m === g || m == null && g == null || ml(l, t, T, m, e, g);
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
    ).createElement(l), u[wl] = e, u[st] = t, kl(u, l, t), Xl(u), u;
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
            l.removeChild(a), sa(t);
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
    sa(t);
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
          var m = y.defaultView, g = m.navigation && m.navigation.transition, N = y.fonts.status;
          e();
          var U = [];
          if (N === "loaded" && (Zy(y), y.fonts.status === "loading" && U.push(y.fonts.ready)), N = U.length, l !== null)
            for (var L = l.suspenseyImages, v = 0, s = 0; s < L.length; s++) {
              var h = L[s];
              if (!h.complete) {
                var b = h.getBoundingClientRect();
                if (0 < b.bottom && 0 < b.right && b.top < m.innerHeight && b.left < m.innerWidth) {
                  if (v += L0(h), v > Ui) {
                    U.length = N;
                    break;
                  }
                  h = new Promise(
                    Vy.bind(h)
                  ), U.push(h);
                }
              }
            }
          if (0 < U.length)
            return m = Promise.race([
              Promise.all(U),
              new Promise(function(p) {
                return setTimeout(p, 500);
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
      y.__reactViewTransition = S;
      var T = [];
      return S.ready.then(
        function() {
          for (var m = y.documentElement.getAnimations({
            subtree: !0
          }), g = 0; g < m.length; g++) {
            var N = m[g], U = N.effect, L = U.pseudoElement;
            if (L != null && L.startsWith("::view-transition")) {
              T.push(N), N = U.getKeyframes();
              for (var v = L = void 0, s = !0, h = 0; h < N.length; h++) {
                var b = N[h], p = b.width;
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
              s && L !== void 0 && v !== void 0 && (U.setKeyframes(N), s = getComputedStyle(
                U.target,
                U.pseudoElement
              ), s.width !== L || s.height !== v) && (s = N[0], s.width = L, s.height = v, s = N[N.length - 1], s.width = L, s.height = v, U.setKeyframes(N));
            }
          }
          i();
        },
        function(m) {
          y.__reactViewTransition === S && (y.__reactViewTransition = null);
          try {
            typeof m == "object" && m !== null && m.name === "InvalidStateError" && (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null), m !== null && c(m);
          } finally {
            e(), a(), i();
          }
        }
      ), S.finished.finally(function() {
        for (var m = 0; m < T.length; m++)
          T[m].cancel();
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
    return t = typeof t == "number" ? { duration: t } : K({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, ge.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, u = l.getAnimations({ subtree: !0 }), e = [], a = 0; a < u.length; a++) {
      var n = u[a].effect;
      n !== null && n.target === l && n.pseudoElement === t && e.push(u[a]);
    }
    return e;
  }, ge.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function N0(l) {
    return {
      name: l,
      group: new ge("group", l),
      imagePair: new ge("image-pair", l),
      old: new ge("old", l),
      new: new ge("new", l)
    };
  }
  function Ot(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  Ot.prototype.addEventListener = function(l, t, u) {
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
        ), e.addEventListener("abort", a, { once: !0 }), a = e.removeEventListener.bind(e, "abort", a)), e = ea(u), n.push({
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
    return cl(l).addEventListener(
      t,
      u,
      e
    ), !1;
  }
  Ot.prototype.removeEventListener = function(l, t, u) {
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
      a = ea(a.optionsOrUseCapture), _(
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
    return cl(l).removeEventListener(
      t,
      u,
      e
    ), !1;
  }
  function ea(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function O0(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function A0(l, t, u, e) {
    if (l.length === 0) return -1;
    e = O0(e);
    for (var a = 0; a < l.length; a++) {
      var n = l[a];
      if (n.type === t && n.listener === u && O0(n.optionsOrUseCapture) === e)
        return a;
    }
    return -1;
  }
  Ot.prototype.dispatchEvent = function(l) {
    var t = j(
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
            ea(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(e), l = e.dispatchEvent(l), u)
        for (a = 0; a < u.length; a++)
          n = u[a], e.removeEventListener(
            n.type,
            n.attachedListener,
            ea(n.optionsOrUseCapture)
          );
      return t.removeChild(e), l;
    }
    return t.dispatchEvent(l);
  }, Ot.prototype.focus = function(l) {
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
    return l.tag === 6 ? !1 : (l = cl(l), ah(l, t));
  }
  Ot.prototype.focusLast = function(l) {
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
  Ot.prototype.blur = function() {
    var l = j(
      this._fragmentFiber
    );
    l !== null && (l = cl(l), l = Fa(l).activeElement, l !== null && _(
      this._fragmentFiber.child,
      !1,
      wy,
      l,
      void 0,
      void 0
    ));
  };
  function wy(l, t) {
    return l.tag === 6 ? !1 : (l = cl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  Ot.prototype.observeUsing = function(l) {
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
    return l.tag === 6 || (l = cl(l), t.observe(l)), !1;
  }
  Ot.prototype.unobserveUsing = function(l) {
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
      for (var u = t = 0; u < Vt.length; u++) {
        var e = Vt[u];
        e.fragmentInstance === this && e.observer === l ? l.unobserve(e.instance) : Vt[t++] = e;
      }
      Vt.length = t;
    }
  };
  function Wy(l, t) {
    return l.tag === 6 || (l = cl(l), t.unobserve(l)), !1;
  }
  var Vt = [], fs = !1;
  function Fy(l, t, u) {
    Vt.push({
      fragmentInstance: l,
      observer: t,
      instance: u
    }), fs || (fs = !0, nh(function() {
      fs = !1;
      var e = Vt;
      Vt = [];
      for (var a = 0; a < e.length; a++) {
        var n = e[a];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Ot.prototype.getClientRects = function() {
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
      l = cl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  Ot.prototype.getRootNode = function(l) {
    var t = j(
      this._fragmentFiber
    );
    return t === null ? this : cl(t).getRootNode(l);
  }, Ot.prototype.compareDocumentPosition = function(l) {
    var t = j(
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
    var e = cl(t);
    if (u.length === 0) {
      if (u = e, vl(this._fragmentFiber)) {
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
      return u === l ? a = Node.DOCUMENT_POSITION_CONTAINS : e & Node.DOCUMENT_POSITION_CONTAINED_BY && (u = lt(t)[1], u === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (l = cl(u).compareDocumentPosition(
        l
      ), a = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = cl(u[0]), a = cl(u[u.length - 1]);
    var n = vl(this._fragmentFiber) ? t.parentElement : e;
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === u) && (t = tt(
      u,
      n,
      At
    ), t === null ? t = !1 : (_(
      t,
      !0,
      Lt,
      n,
      u
    ), n = Kl, Kl = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === e) && (t = tt(
      e,
      n,
      At
    ), t === null ? t = !1 : (_(
      t,
      !0,
      ct,
      n,
      e
    ), n = Kl, Ul = Kl = null, t = n !== null)), t) : !1;
  }
  function D0(l, t) {
    var u = l.ownerDocument.createRange();
    u.selectNodeContents(l), l = u.getBoundingClientRect(), window.scrollTo(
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
      is,
      t,
      void 0,
      void 0
    );
    var u = l !== !1;
    if (t.length === 0) {
      var e = lt(
        this._fragmentFiber
      );
      if (e = u ? e[1] || e[0] || j(this._fragmentFiber) : e[0] || e[1], e === null) return;
      if (e.tag === 6) {
        l = cl(e), D0(l, u);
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
      a.tag === 6 ? (a = cl(a), D0(a, u)) : cl(a).scrollIntoView(l), e += u ? -1 : 1;
    }
  };
  function Py(l, t) {
    return l = cl(l), M0(l, t), !1;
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
          ea(a.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function(n) {
      for (var i = 0, f = 0; f < Vt.length; f++) {
        var c = Vt[f];
        (c.fragmentInstance !== t || c.observer !== n || c.instance !== l) && (Vt[i++] = c);
      }
      Vt.length = i, n.observe(l);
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
          ea(a.optionsOrUseCapture)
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
      if (l = jt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function uh(l, t, u) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = jt(l.nextSibling), l === null)) return null;
    return l;
  }
  function C0(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = jt(l.nextSibling), l === null)) return null;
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
  var rs = null;
  function R0(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "/$" || u === "/&") {
          if (t === 0)
            return jt(l.nextSibling);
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
  function q0(l, t, u) {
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
  function j0(l, t, u) {
    for (var e in u) {
      var a = u[e];
      u.hasOwnProperty(e) && a != null && ml(l, t, e, null, qy, a);
    }
    u.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === wt && (l.onclick = null), Sn(l);
  }
  function ms(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    Sn(l);
  }
  var Bt = /* @__PURE__ */ new Map(), B0 = /* @__PURE__ */ new Set();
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
    var t = Ee(l);
    t !== null && t.tag === 5 && t.type === "form" ? xr(t) : _u.r(l);
  }
  var aa = typeof document > "u" ? null : document;
  function Y0(l, t, u) {
    var e = aa;
    if (e && typeof t == "string" && t) {
      var a = Dt(t);
      a = 'link[rel="' + l + '"][href="' + a + '"]', typeof u == "string" && (a += '[crossorigin="' + u + '"]'), B0.has(a) || (B0.add(a), l = { rel: l, crossOrigin: u, href: t }, e.querySelector(a) === null && (t = e.createElement("link"), kl(t, "link", l), Xl(t), e.head.appendChild(t)));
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
    var e = aa;
    if (e && l && t) {
      var a = 'link[rel="preload"][as="' + Dt(t) + '"]';
      t === "image" && u && u.imageSrcSet ? (a += '[imagesrcset="' + Dt(
        u.imageSrcSet
      ) + '"]', typeof u.imageSizes == "string" && (a += '[imagesizes="' + Dt(
        u.imageSizes
      ) + '"]')) : a += '[href="' + Dt(l) + '"]';
      var n = a;
      switch (t) {
        case "style":
          n = na(l);
          break;
        case "script":
          n = ia(l);
      }
      if (!(Bt.has(n) || (l = K(
        {
          rel: "preload",
          href: t === "image" && u && u.imageSrcSet ? void 0 : l,
          as: t
        },
        u
      ), Bt.set(n, l), e.querySelector(a) !== null || t === "style" && e.querySelector(ka(n)) || t === "script" && e.querySelector(Pa(n))))) {
        var i = e.createElement("link");
        kl(i, "link", l), t === "style" && (i[gn] = !0, i.onload = i.onerror = function() {
          Ws(i);
        }), Xl(i), e.head.appendChild(i);
      }
    }
  }
  function rh(l, t) {
    _u.m(l, t);
    var u = aa;
    if (u && l) {
      var e = t && typeof t.as == "string" ? t.as : "script", a = 'link[rel="modulepreload"][as="' + Dt(e) + '"][href="' + Dt(l) + '"]', n = a;
      switch (e) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = ia(l);
      }
      if (!Bt.has(n) && (l = K({ rel: "modulepreload", href: l }, t), Bt.set(n, l), u.querySelector(a) === null)) {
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
        e = u.createElement("link"), kl(e, "link", l), Xl(e), u.head.appendChild(e);
      }
    }
  }
  function mh(l, t, u) {
    _u.S(l, t, u);
    var e = aa;
    if (e && l) {
      var a = ze(e).hoistableStyles, n = na(l);
      t = t || "default";
      var i = a.get(n);
      if (!i) {
        var f = { loading: 0, preload: null };
        if (i = e.querySelector(
          ka(n)
        ))
          f.loading = 5;
        else {
          l = K(
            { rel: "stylesheet", href: l, "data-precedence": t },
            u
          ), (u = Bt.get(n)) && ds(l, u);
          var c = i = e.createElement("link");
          Xl(c), kl(c, "link", l), c._p = new Promise(function(y, S) {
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
    var u = aa;
    if (u && l) {
      var e = ze(u).hoistableScripts, a = ia(l), n = e.get(a);
      n || (n = u.querySelector(Pa(a)), n || (l = K({ src: l, async: !0 }, t), (t = Bt.get(a)) && vs(l, t), n = u.createElement("script"), Xl(n), kl(n, "link", l), u.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(a, n));
    }
  }
  function vh(l, t) {
    _u.M(l, t);
    var u = aa;
    if (u && l) {
      var e = ze(u).hoistableScripts, a = ia(l), n = e.get(a);
      n || (n = u.querySelector(Pa(a)), n || (l = K({ src: l, async: !0, type: "module" }, t), (t = Bt.get(a)) && vs(l, t), n = u.createElement("script"), Xl(n), kl(n, "link", l), u.head.appendChild(n)), n = {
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
        return typeof u.precedence == "string" && typeof u.href == "string" ? (u = na(u.href), t = ze(
          a
        ).hoistableStyles, e = t.get(u), e || (e = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(u, e)), e) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (u.rel === "stylesheet" && typeof u.href == "string" && typeof u.precedence == "string") {
          l = na(u.href);
          var n = ze(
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
            href: u.href,
            crossOrigin: u.crossOrigin,
            integrity: u.integrity,
            media: u.media,
            hrefLang: u.hrefLang,
            referrerPolicy: u.referrerPolicy
          }, Bt.set(l, n)), yh(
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
        return t = u.async, u = u.src, typeof u == "string" && t && typeof t != "function" && typeof t != "symbol" ? (u = ia(u), t = ze(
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
  function na(l) {
    return 'href="' + Dt(l) + '"';
  }
  function ka(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function G0(l) {
    return K({}, l, {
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
      t = l.createElement("link"), t[gn] = !0, t.onload = t.onerror = Ws.bind(null, t), kl(t, "link", u), Xl(t), l.head.appendChild(t);
    e.preload = t, t.addEventListener("load", function() {
      return e.loading |= 1;
    }), t.addEventListener("error", function() {
      return e.loading |= 2;
    });
  }
  function ia(l) {
    return '[src="' + Dt(l) + '"]';
  }
  function Pa(l) {
    return "script[async]" + l;
  }
  function Q0(l, t, u) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var e = l.querySelector(
            'style[data-href~="' + Dt(u.href) + '"]'
          );
          if (e)
            return t.instance = e, Xl(e), e;
          var a = K({}, u, {
            "data-href": u.href,
            "data-precedence": u.precedence,
            href: null,
            precedence: null
          });
          return e = (l.ownerDocument || l).createElement(
            "style"
          ), Xl(e), kl(e, "style", a), Di(e, u.precedence, l), t.instance = e;
        case "stylesheet":
          a = na(u.href);
          var n = l.querySelector(
            ka(a)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Xl(n), n;
          e = G0(u), (a = Bt.get(a)) && ds(e, a), n = (l.ownerDocument || l).createElement("link"), Xl(n);
          var i = n;
          return i._p = new Promise(function(f, c) {
            i.onload = f, i.onerror = c;
          }), kl(n, "link", e), t.state.loading |= 4, Di(n, u.precedence, l), t.instance = n;
        case "script":
          return n = ia(u.src), (a = l.querySelector(
            Pa(n)
          )) ? (t.instance = a, Xl(a), a) : (e = u, (a = Bt.get(n)) && (e = K({}, u), vs(e, a)), l = l.ownerDocument || l, a = l.createElement("script"), Xl(a), kl(a, "link", e), l.head.appendChild(a), t.instance = a);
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
      if (!(n[va] || n[wl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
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
        var a = na(e.href), n = t.querySelector(
          ka(a)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ln.bind(l), t.then(l, l)), u.state.loading |= 4, u.instance = n, Xl(n);
          return;
        }
        n = t.ownerDocument || t, e = G0(e), (a = Bt.get(a)) && ds(e, a), n = n.createElement("link"), Xl(n);
        var i = n;
        i._p = new Promise(function(f, c) {
          i.onload = f, i.onerror = c;
        }), kl(n, "link", e), u.instance = n;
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
  var fa = {
    $$typeof: Cl,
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
    }, qf(n), l;
  }
  function $0(l) {
    return l ? (l = He, l) : He;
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
  var ca = !0;
  function Eh(l, t, u, e) {
    var a = C.T;
    C.T = null;
    var n = X.p;
    try {
      X.p = 2, gs(l, t, u, e);
    } finally {
      X.p = n, C.T = a;
    }
  }
  function zh(l, t, u, e) {
    var a = C.T;
    C.T = null;
    var n = X.p;
    try {
      X.p = 8, gs(l, t, u, e);
    } finally {
      X.p = n, C.T = a;
    }
  }
  function gs(l, t, u, e) {
    if (ca) {
      var a = Ss(e);
      if (a === null)
        kc(
          l,
          t,
          e,
          Hi,
          u
        ), ld(l, e);
      else if (Oh(
        a,
        l,
        t,
        u,
        e
      ))
        e.stopPropagation();
      else if (ld(l, e), t & 4 && -1 < Nh.indexOf(l)) {
        for (; a !== null; ) {
          var n = Ee(a);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = Wu(n.pendingLanes);
                  if (i !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                      var c = 1 << 31 - gt(i);
                      f.entanglements[1] |= c, i &= ~c;
                    }
                    eu(n), (nl & 6) === 0 && (Si = yt() + 500, wa(0));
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
      var t = w(l);
      if (t === null) l = null;
      else {
        var u = t.tag;
        if (u === 13) {
          if (l = dl(t), l !== null) return l;
          l = null;
        } else if (u === 31) {
          if (l = El(t), l !== null) return l;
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
  var bs = !1, Lu = null, Ku = null, Ju = null, tn = /* @__PURE__ */ new Map(), un = /* @__PURE__ */ new Map(), wu = [], Nh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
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
    }, t !== null && (t = Ee(t), t !== null && I0(t)), l) : (l.eventSystemFlags |= e, t = l.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), l);
  }
  function Oh(l, t, u, e, a) {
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
      var u = w(t);
      if (u !== null) {
        if (t = u.tag, t === 13) {
          if (t = dl(u), t !== null) {
            l.blockedOn = t, Js(l.priority, function() {
              k0(u);
            });
            return;
          }
        } else if (t === 31) {
          if (t = El(u), t !== null) {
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
  function qi(l) {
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
        return t = Ee(u), t !== null && I0(t), l.blockedOn = u, !1;
      t.shift();
    }
    return !0;
  }
  function ud(l, t, u) {
    qi(l) && u.delete(t);
  }
  function Ah() {
    bs = !1, Lu !== null && qi(Lu) && (Lu = null), Ku !== null && qi(Ku) && (Ku = null), Ju !== null && qi(Ju) && (Ju = null), tn.forEach(ud), un.forEach(ud);
  }
  function ji(l, t) {
    l.blockedOn === t && (l.blockedOn = null, bs || (bs = !0, d.unstable_scheduleCallback(
      d.unstable_NormalPriority,
      Ah
    )));
  }
  var Bi = null;
  function ed(l) {
    Bi !== l && (Bi = l, d.unstable_scheduleCallback(
      d.unstable_NormalPriority,
      function() {
        Bi === l && (Bi = null);
        for (var t = 0; t < l.length; t += 3) {
          var u = l[t], e = l[t + 1], a = l[t + 2];
          if (typeof e != "function") {
            if (_s(e || u) === null)
              continue;
            break;
          }
          var n = Ee(u);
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
  function sa(l) {
    function t(c) {
      return ji(c, l);
    }
    Lu !== null && ji(Lu, l), Ku !== null && ji(Ku, l), Ju !== null && ji(Ju, l), tn.forEach(t), un.forEach(t);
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
      W0(l.current, 2, null, l, null, null), Ti(), t[Te] = null;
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
    return l = il(t), l = l !== null ? Y(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var ph = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: C,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var xi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!xi.isDisabled && xi.supportsFiber)
      try {
        ra = xi.inject(
          ph
        ), ht = xi;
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
    ), l[Te] = t.current, Ic(l), new Ts(t);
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
    ), t.context = $0(null), u = t.current, e = Nt(), e = Wi(e), a = Cu(e), a.callback = null, Ru(u, a, e), u = e, t.current.lanes = u, da(t, u), eu(t), l[Te] = t.current, Ic(l), new Yi(t);
  }, nn.version = "19.3.1", nn;
}
var yd;
function Yh() {
  if (yd) return zs.exports;
  yd = 1;
  function d() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(d);
      } catch (E) {
        console.error(E);
      }
  }
  return d(), zs.exports = Bh(), zs.exports;
}
var xh = Yh(), xl = Rs();
const Od = {
  healthcare: "Clinic / Doctor / Healthcare",
  real_estate: "Real Estate / Construction",
  ecommerce: "E-commerce / D2C Brand",
  coaching: "Coaching / EdTech / Agency",
  local_service: "Local Service / Retail / Other"
}, Gh = Object.values(Od), Ad = {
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
function Zh(d) {
  let E = d.replace(/\D/g, "");
  return E.length > 10 && E.startsWith("91") && (E = E.slice(2)), E.slice(0, 10);
}
function Dd(d) {
  const { fullName: E, phone: D, qualification: r } = d;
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
  const w = q >= 80 ? "Tier A - Hot SQL" : q >= 50 ? "Tier B - Warm MQL" : "Tier C - Low Intent";
  return { lead_score: q, lead_tier: w, is_qualified: q >= 80 };
}
const Vh = /* @__PURE__ */ new Set(["metaads", "meta_ads", "meta", "facebook", "fb", "instagram", "ig", "messenger", "msg", "an", "audience_network"]), Lh = /* @__PURE__ */ new Set(["metaads", "meta_ads", "paid", "paid_social", "paidsocial", "cpc", "ppc", "social_paid", "social_ads", "paid_ads", "ads"]);
function hd(d) {
  return typeof d == "string" ? d.trim().toLowerCase().replace(/[\s-]+/g, "_") : "";
}
function cn(d) {
  return Vh.has(hd(d?.utm_source)) && Lh.has(hd(d?.utm_medium));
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
function gd(d) {
  const E = document.cookie.match(new RegExp(`(?:^|; )${d}=([^;]*)`));
  try {
    return E ? decodeURIComponent(E[1]) : null;
  } catch {
    return null;
  }
}
function Jh() {
  const d = window;
  if (d.aarambhMetaExternalId) return d.aarambhMetaExternalId;
  let E = crypto.randomUUID();
  try {
    E = localStorage.getItem("aarambh_xid") || E, localStorage.setItem("aarambh_xid", E);
  } catch {
  }
  return d.aarambhMetaExternalId = E, E;
}
function Se(d) {
  let E = {};
  try {
    const il = JSON.parse(sessionStorage.getItem(Cs) || "{}");
    il && typeof il == "object" && !Array.isArray(il) && (E = il);
  } catch {
  }
  const D = new URLSearchParams(window.location.search), r = d || Object.fromEntries(
    Kh.map((il) => [il, D.get(il) || null])
  ), q = cn(r), w = q && (D.get("fbclid") || (d ? E.fbclid : null)) || null, dl = gd("_fbc"), El = w ? dl?.endsWith(`.${w}`) ? dl : E.fbclid === w && E.fbc ? E.fbc : `fb.1.${Date.now()}.${w}` : null, hl = {
    external_id: q ? Jh() : null,
    fbclid: w,
    fbc: El,
    fbp: q ? gd("_fbp") : null,
    client_ip_address: E.client_ip_address || null,
    client_user_agent: navigator.userAgent,
    event_source_url: window.location.href,
    utms: r
  };
  try {
    sessionStorage.setItem(Cs, JSON.stringify(hl));
  } catch {
  }
  return hl;
}
function wh() {
  return Ds || (Ds = (async () => {
    try {
      const d = await fetch("https://api.ipify.org?format=json", {
        cache: "no-store",
        signal: AbortSignal.timeout(4e3)
      });
      if (!d.ok) return null;
      const E = await d.json();
      if (typeof E.ip != "string" || !E.ip.trim()) return null;
      const D = Se();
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
function $h(d, E) {
  return cn(E.utms) && typeof window.fbq == "function" ? (window.fbq("track", "Lead", {}, { eventID: d }), !0) : !1;
}
const Md = "aarambh_pending_crm_webhooks", Wh = "/api/lead";
let Gi = null;
function Fh() {
  return Wh;
}
function Hs() {
  try {
    const d = JSON.parse(localStorage.getItem(Md) || "[]");
    return Array.isArray(d) ? d.filter((E) => E?.schema_version === 2 && typeof E.form_id == "string" && typeof E.lead_session_id == "string" && Number.isInteger(E.revision)) : [];
  } catch {
    return [];
  }
}
function Ud(d) {
  try {
    return localStorage.setItem(Md, JSON.stringify(d)), !0;
  } catch {
    return !1;
  }
}
function Ih(d) {
  const E = Hs().filter((D) => !(D.form_id === d.form_id && D.lead_session_id === d.lead_session_id && D.revision === d.revision));
  return E.push(d), Ud(E);
}
function Cd(d) {
  const E = Hs().filter((D) => D.form_id !== d.form_id || D.lead_session_id !== d.lead_session_id || D.revision > d.revision);
  Ud(E);
}
async function Rd(d) {
  const E = await fetch(Fh(), {
    method: "POST",
    mode: "same-origin",
    keepalive: !0,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(d),
    signal: AbortSignal.timeout(25e3)
  });
  if (!E.ok) throw new Error("CRM webhook rejected the lead");
  const D = await E.json();
  if (typeof D != "object" || D === null) throw new Error("Invalid CRM receipt");
  if ("legacy" in D && D.legacy === !0) return;
  const r = D;
  if (typeof r.lead_id != "string" || !r.lead_id || r.lead_session_id !== d.lead_session_id || typeof r.saved_revision != "number" || r.saved_revision < d.revision || !["partial", "complete"].includes(r.status || "") || d.status === "complete" && r.status !== "complete")
    throw new Error("Invalid CRM receipt");
  return r;
}
async function Sd(d) {
  const E = Ih(d);
  for (let D = 0; D < 2; D++)
    try {
      const r = await Rd(d);
      return Cd(d), r ? { delivered: !0, queued: !1, receipt: r } : { delivered: !0, queued: !1 };
    } catch {
    }
  return { delivered: !1, queued: E };
}
function _d() {
  return Gi || (Gi = (async () => {
    const d = Hs();
    for (const E of d)
      try {
        await Rd(E), Cd(E);
      } catch {
        break;
      }
  })().finally(() => {
    Gi = null;
  })), Gi;
}
function qs(d) {
  return Object.fromEntries(Object.entries(d).map(([E, D]) => [D, E]));
}
const kh = qs(Od), Ph = qs(Ad), l1 = qs(pd);
function fn(d, E, D, r, q = r) {
  return { question_id: d, label: E, type: D, value: r, display_value: q };
}
function t1(d) {
  const E = [];
  return d.business_category && E.push(fn(
    "business_category",
    "Business category",
    "single_select",
    kh[d.business_category],
    d.business_category
  )), d.pain_point && E.push(fn(
    "pain_point",
    "What is your biggest challenge?",
    "single_select",
    Ph[d.pain_point],
    d.pain_point
  )), d.start_timeline && E.push(fn(
    "start_timeline",
    "How soon do you want to start?",
    "single_select",
    l1[d.start_timeline],
    d.start_timeline
  )), d.website && E.push(fn(
    "website",
    "Business Website",
    "url",
    d.website
  )), d.instagram && E.push(fn(
    "instagram",
    "Business Instagram @handle",
    "text",
    d.instagram
  )), E;
}
function u1(d, E, D, r, q) {
  const w = r === "complete", dl = cn(d.meta.utms);
  return {
    schema_version: 2,
    is_meta_ad_lead: dl,
    send_meta_events: dl,
    form_id: "meta_ads_landing",
    form_version: E,
    lead_session_id: d.sessionId,
    revision: D,
    status: r,
    step_id: q,
    submitted_at: (/* @__PURE__ */ new Date()).toISOString(),
    contact: {
      full_name: d.fullName.trim(),
      phone_e164: `+91${d.phone}`
    },
    answers: D === 1 ? [] : t1(d.qualification),
    scoring: Dd({
      fullName: d.fullName,
      phone: d.phone,
      qualification: D > 1 ? d.qualification : {
        business_category: null,
        pain_point: null,
        start_timeline: null,
        website: null,
        instagram: null
      }
    }),
    meta_capi_data: {
      external_id: dl ? d.meta.external_id : null,
      step1_lead_event_id: dl ? d.step1EventId : null,
      step2_qualified_event_id: dl && w ? d.qualifiedEventId : null,
      fbclid: dl ? d.meta.fbclid : null,
      fbc: dl ? d.meta.fbc : null,
      fbp: dl ? d.meta.fbp : null,
      client_ip_address: d.clientIp,
      client_user_agent: d.meta.client_user_agent,
      event_source_url: d.meta.event_source_url
    },
    utms: d.meta.utms
  };
}
function e1(d) {
  const E = d.stage === "step_2_completed";
  return u1(
    d,
    "1",
    E ? 2 : 1,
    E ? "complete" : "partial",
    E ? "qualification" : "contact"
  );
}
function a1(d, E) {
  return E.delivered ? "received" : d.delivered ? "partial_only" : d.queued || E.queued ? "queued" : "failed";
}
function bd(d) {
  try {
    sessionStorage.setItem("aarambh_form_confirmation", JSON.stringify(d));
    const E = d.full_name.trim().toLowerCase().split(/\s+/);
    sessionStorage.setItem("aarambh_am", JSON.stringify({
      ph: d.phone_e164,
      fn: E[0] || "",
      ln: E.length > 1 ? E[E.length - 1] : ""
    }));
  } catch {
  }
  window.location.assign(`thank-you.html?delivery=${d.status}${d.is_meta_ad_lead ? "&meta_ad=1" : ""}`);
}
function n1(d) {
  const { fullName: E, phone: D, qualification: r } = d, q = [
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
}, i1 = ["Leads don’t respond or convert", "Low return on ad spend", "Not enough enquiries or sales", "Exploring my options"], f1 = ["Within 7 days", "This month", "In 1–3 months", "Just exploring"];
function Us() {
  if (typeof crypto.randomUUID == "function") return crypto.randomUUID();
  const d = crypto.getRandomValues(new Uint8Array(16));
  d[6] = d[6] & 15 | 64, d[8] = d[8] & 63 | 128;
  const E = Array.from(d, (D) => D.toString(16).padStart(2, "0")).join("");
  return `${E.slice(0, 8)}-${E.slice(8, 12)}-${E.slice(12, 16)}-${E.slice(16, 20)}-${E.slice(20)}`;
}
function Td(d) {
  const E = d.trim();
  if (!E) return null;
  const D = /^https?:\/\//i.test(E) ? E : `https://${E}`;
  try {
    const r = new URL(D);
    return ["http:", "https:"].includes(r.protocol) && r.hostname.includes(".") ? r.href : null;
  } catch {
    return null;
  }
}
function Ed(d) {
  const E = d.trim().replace(/^@/, "");
  return E ? `@${E}` : null;
}
function zd() {
  return /* @__PURE__ */ A.jsx("span", { "aria-hidden": "true", className: "inline-block h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-white border-t-transparent" });
}
function Nd() {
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
function c1({ location: d }) {
  const [E, D] = xl.useState(1), [r, q] = xl.useState(""), [w, dl] = xl.useState(""), [El, hl] = xl.useState(Ms), [il, Y] = xl.useState(""), [_, j] = xl.useState(""), [vl, lt] = xl.useState(!1), [Ml, cl] = xl.useState(!1), [Kl, Ul] = xl.useState(""), [Lt, ct] = xl.useState(""), [At, tt] = xl.useState(!1), [K, k] = xl.useState(null), Gl = xl.useRef(null), Ql = xl.useRef(null), et = xl.useRef(!1), Bl = xl.useRef(null), pt = xl.useRef(null);
  xl.useEffect(() => {
    E === 2 && (pt.current?.focus({ preventScroll: !0 }), pt.current?.scrollIntoView({ block: "start", behavior: "instant" }));
  }, [E]), xl.useEffect(() => {
    Gl.current = Se(), k(Gl.current.client_ip_address), wh().then(k), _d();
    const Q = () => {
      _d();
    };
    return window.addEventListener("online", Q), () => window.removeEventListener("online", Q);
  }, []);
  function Yt(Q, pl, o) {
    const z = Se();
    Gl.current = z;
    const M = Ql.current;
    if (!M) throw new Error("Lead session has not started");
    return { ...e1({
      stage: Q,
      sessionId: M.session,
      step1EventId: M.step1Event,
      qualifiedEventId: o,
      fullName: r,
      phone: w,
      qualification: pl,
      meta: z,
      clientIp: K
    }), form_location: d };
  }
  function Cl(Q) {
    if (Q.preventDefault(), vl || Bl.current) return;
    if (r.trim().length < 2) {
      Ul("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(w)) {
      Ul("Enter a valid 10-digit Indian WhatsApp number.");
      return;
    }
    Ul(""), Ql.current || (Ql.current = { session: Us(), step1Event: Us() }, Gl.current = Se());
    const pl = Yt("step_1_partial", Ms, null);
    D(2), O(pl);
  }
  function O(Q) {
    cl(!0), tt(!1), ct("Saving your contact details…"), Bl.current = Sd(Q), Bl.current.then((pl) => {
      cl(!1), ct(""), tt(!pl.delivered), pl.delivered && B();
    });
  }
  function B() {
    !et.current && Ql.current && (et.current = $h(Ql.current.step1Event, Gl.current || Se()));
  }
  async function x(Q) {
    if (vl) return;
    Ul("");
    const pl = Td(il), o = Ed(_), z = !o || /^@[a-zA-Z0-9._]{1,30}$/.test(o);
    if (!Q) {
      if (il.trim() && !pl) {
        Ul("Enter a valid business website, or leave it empty.");
        return;
      }
      if (!z) {
        Ul("Enter an Instagram @handle, or leave it empty.");
        return;
      }
    }
    const M = { ...El, website: pl, instagram: z ? o : null };
    lt(!0), ct("Saving your details…");
    try {
      const R = Bl.current ? await Bl.current : { delivered: !1, queued: !1 }, tl = Dd({ fullName: r, phone: w, qualification: M }).lead_score >= 80 ? Us() : null, el = Yt("step_2_completed", M, tl), C = await Sd(el);
      C.delivered && B(), bd({
        status: a1(R, C),
        is_meta_ad_lead: cn((Gl.current || Se()).utms),
        full_name: r.trim(),
        phone_e164: `91${w}`,
        qualification: M
      });
    } catch {
      bd({
        status: "failed",
        is_meta_ad_lead: cn((Gl.current || Se()).utms),
        full_name: r.trim(),
        phone_e164: `91${w}`,
        qualification: M
      });
    } finally {
      lt(!1);
    }
  }
  const sl = `https://wa.me/917016160667?text=${encodeURIComponent(
    `Hi Aarambh Agency, I filled out your form. My name is ${r.trim()} and my number is +91${w}.`
  )}`, P = Ed(_), Al = n1({ fullName: r, phone: w, qualification: {
    ...El,
    website: Td(il),
    instagram: P && /^@[a-zA-Z0-9._]{1,30}$/.test(P) ? P : null
  } });
  return /* @__PURE__ */ A.jsxs("div", { className: "lead-capture-root", "data-form-location": d, children: [
    /* @__PURE__ */ A.jsxs("div", { className: "form-header", children: [
      /* @__PURE__ */ A.jsx("h2", { ref: pt, tabIndex: -1, id: `${d}-form-heading`, className: "form-title", children: E === 1 ? /* @__PURE__ */ A.jsxs(A.Fragment, { children: [
        "Book your ",
        /* @__PURE__ */ A.jsx("mark", { className: "marketing-highlight", children: "free ads review" })
      ] }) : "Help us prepare your call" }),
      /* @__PURE__ */ A.jsx("p", { className: "form-subtitle", children: E === 1 ? "A free 30-minute call. We’ll contact you within 1 working day." : "These details help us understand your business and prepare your call. All fields are optional." })
    ] }),
    /* @__PURE__ */ A.jsxs("div", { className: "form-progress-wrap", children: [
      /* @__PURE__ */ A.jsxs("div", { className: "progress-info", children: [
        /* @__PURE__ */ A.jsxs("span", { children: [
          "Step ",
          E,
          " of 2"
        ] }),
        /* @__PURE__ */ A.jsxs("span", { className: "form-progress-percent", children: [
          Al.percent,
          "% added"
        ] })
      ] }),
      /* @__PURE__ */ A.jsx(
        "div",
        {
          className: "progress-track",
          role: "progressbar",
          "aria-label": "Form details answered",
          "aria-valuenow": Al.percent,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuetext": `${Al.completed} of ${Al.total} details answered; ${Al.remaining} remaining. Optional details may be skipped.`,
          children: /* @__PURE__ */ A.jsx("div", { className: "progress-bar", style: { width: `${Al.percent}%` } })
        }
      ),
      E === 2 && /* @__PURE__ */ A.jsx("p", { className: "form-progress-summary", "aria-live": "polite", "aria-atomic": "true", children: Al.remaining ? `${Al.completed} of ${Al.total} details added · optional` : "Ready to send" })
    ] }),
    E === 1 ? /* @__PURE__ */ A.jsx("form", { className: "multi-step-form", onSubmit: Cl, noValidate: !0, children: /* @__PURE__ */ A.jsxs("div", { className: "form-step active", children: [
      /* @__PURE__ */ A.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ A.jsxs("label", { className: "step-field-label", htmlFor: `${d}-full-name`, children: [
          "Full name ",
          /* @__PURE__ */ A.jsx("span", { className: "required", children: "*" })
        ] }),
        /* @__PURE__ */ A.jsx(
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
            onChange: (Q) => q(Q.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ A.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ A.jsxs("label", { className: "step-field-label", htmlFor: `${d}-phone`, children: [
          "WhatsApp number ",
          /* @__PURE__ */ A.jsx("span", { className: "required", children: "*" })
        ] }),
        /* @__PURE__ */ A.jsxs("div", { className: "phone-input-wrap", children: [
          /* @__PURE__ */ A.jsx("span", { className: "phone-prefix", "aria-label": "Country code India", children: "+91" }),
          /* @__PURE__ */ A.jsx(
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
              value: w,
              onChange: (Q) => dl(Zh(Q.target.value))
            }
          )
        ] })
      ] }),
      Kl && /* @__PURE__ */ A.jsx("p", { className: "mb-3 text-sm form-error", role: "alert", children: Kl }),
      /* @__PURE__ */ A.jsxs("button", { className: "btn btn-cta btn-submit flex w-full items-center justify-center gap-2", type: "submit", disabled: vl, children: [
        vl && /* @__PURE__ */ A.jsx(zd, {}),
        " ",
        /* @__PURE__ */ A.jsx("span", { className: "btn-label", children: "Continue" }),
        /* @__PURE__ */ A.jsx(Nd, {})
      ] }),
      /* @__PURE__ */ A.jsxs("p", { className: "field-note form-consent", children: [
        "By continuing, you agree we may save your details and contact you about this enquiry. ",
        /* @__PURE__ */ A.jsx("a", { className: "underline", href: "privacy.html", target: "_blank", rel: "noopener noreferrer", children: "Privacy Policy" })
      ] })
    ] }) }) : /* @__PURE__ */ A.jsx("form", { className: "multi-step-form", onSubmit: (Q) => {
      Q.preventDefault(), x(!1);
    }, noValidate: !0, children: /* @__PURE__ */ A.jsxs("div", { className: "form-step active", children: [
      /* @__PURE__ */ A.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ A.jsx("label", { className: "step-field-label", htmlFor: `${d}-category`, children: "Business category" }),
        /* @__PURE__ */ A.jsxs(
          "select",
          {
            id: `${d}-category`,
            className: "form-input",
            value: El.business_category || "",
            onChange: (Q) => hl({ ...El, business_category: Q.target.value || null }),
            children: [
              /* @__PURE__ */ A.jsx("option", { value: "", children: "Select your business category" }),
              Gh.map((Q) => /* @__PURE__ */ A.jsx("option", { value: Q, children: Q }, Q))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ A.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ A.jsx("label", { className: "step-field-label", htmlFor: `${d}-challenge`, children: "What is your biggest challenge?" }),
        /* @__PURE__ */ A.jsxs(
          "select",
          {
            id: `${d}-challenge`,
            className: "form-input",
            value: El.pain_point || "",
            onChange: (Q) => hl({ ...El, pain_point: Q.target.value || null }),
            children: [
              /* @__PURE__ */ A.jsx("option", { value: "", children: "Select your main challenge" }),
              Qh.map((Q, pl) => /* @__PURE__ */ A.jsx("option", { value: Q, children: i1[pl] }, Q))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ A.jsxs("div", { className: "input-group", children: [
        /* @__PURE__ */ A.jsx("label", { className: "step-field-label", htmlFor: `${d}-timeline`, children: "How soon do you want to start?" }),
        /* @__PURE__ */ A.jsxs(
          "select",
          {
            id: `${d}-timeline`,
            className: "form-input",
            value: El.start_timeline || "",
            onChange: (Q) => hl({ ...El, start_timeline: Q.target.value || null }),
            children: [
              /* @__PURE__ */ A.jsx("option", { value: "", children: "Select a start time" }),
              Xh.map((Q, pl) => /* @__PURE__ */ A.jsx("option", { value: Q, children: f1[pl] }, Q))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ A.jsxs("div", { className: "form-online-fields grid grid-cols-1 gap-x-5 sm:grid-cols-2", children: [
        /* @__PURE__ */ A.jsxs("div", { className: "input-group", children: [
          /* @__PURE__ */ A.jsx("label", { className: "step-field-label", htmlFor: `${d}-website`, children: "Business website" }),
          /* @__PURE__ */ A.jsx(
            "input",
            {
              id: `${d}-website`,
              className: "form-input",
              type: "text",
              inputMode: "url",
              placeholder: "yourbusiness.com",
              value: il,
              onChange: (Q) => Y(Q.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ A.jsxs("div", { className: "input-group", children: [
          /* @__PURE__ */ A.jsx("label", { className: "step-field-label", htmlFor: `${d}-instagram`, children: "Instagram handle" }),
          /* @__PURE__ */ A.jsxs("div", { className: "phone-input-wrap", children: [
            /* @__PURE__ */ A.jsx("span", { className: "phone-prefix", "aria-hidden": "true", children: "@" }),
            /* @__PURE__ */ A.jsx(
              "input",
              {
                id: `${d}-instagram`,
                className: "form-input phone-field",
                type: "text",
                placeholder: "yourbusiness",
                value: _.replace(/^@/, ""),
                onChange: (Q) => j(Q.target.value.replace(/^@/, ""))
              }
            )
          ] })
        ] })
      ] }),
      Kl && /* @__PURE__ */ A.jsx("p", { className: "mb-3 text-sm form-error", role: "alert", children: Kl }),
      /* @__PURE__ */ A.jsxs("button", { className: "btn btn-cta btn-submit flex w-full items-center justify-center gap-2", type: "submit", disabled: vl || Ml, children: [
        (vl || Ml) && /* @__PURE__ */ A.jsx(zd, {}),
        " ",
        /* @__PURE__ */ A.jsx("span", { className: "btn-label", children: "Book My Free Call" }),
        /* @__PURE__ */ A.jsx(Nd, {})
      ] }),
      /* @__PURE__ */ A.jsx(
        "button",
        {
          className: "form-skip-action text-sm font-semibold form-muted underline disabled:opacity-50",
          type: "button",
          onClick: () => {
            x(!0);
          },
          disabled: vl || Ml,
          children: "Skip & Finish"
        }
      )
    ] }) }),
    Lt && /* @__PURE__ */ A.jsx("p", { className: "mt-4 text-center text-sm form-muted", role: "status", "aria-live": "polite", children: Lt }),
    At && /* @__PURE__ */ A.jsxs("div", { className: "form-delivery-actions", children: [
      /* @__PURE__ */ A.jsx(
        "button",
        {
          className: "btn btn-retry",
          type: "button",
          disabled: vl || Ml,
          onClick: () => {
            !vl && !Ml && O(Yt("step_1_partial", Ms, null));
          },
          children: "Retry saving contact details"
        }
      ),
      /* @__PURE__ */ A.jsx("a", { className: "btn btn-wa", href: sl, target: "_blank", rel: "noopener noreferrer", children: "Send on WhatsApp" })
    ] })
  ] });
}
document.querySelectorAll("[data-lead-capture-root]").forEach((d) => {
  const E = d.dataset.leadCaptureRoot === "top" ? "top" : "main";
  xh.createRoot(d).render(/* @__PURE__ */ A.jsx(c1, { location: E }));
});
