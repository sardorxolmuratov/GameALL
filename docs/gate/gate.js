function P0(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var ur = { exports: {} }, F = {};
var uy;
function tS() {
  if (uy) return F;
  uy = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), h = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.consumer"), y = /* @__PURE__ */ Symbol.for("react.context"), C = /* @__PURE__ */ Symbol.for("react.forward_ref"), _ = /* @__PURE__ */ Symbol.for("react.suspense"), N = /* @__PURE__ */ Symbol.for("react.memo"), M = /* @__PURE__ */ Symbol.for("react.lazy"), A = /* @__PURE__ */ Symbol.for("react.activity"), x = /* @__PURE__ */ Symbol.for("react.view_transition"), H = Symbol.iterator;
  function k(v) {
    return v === null || typeof v != "object" ? null : (v = H && v[H] || v["@@iterator"], typeof v == "function" ? v : null);
  }
  var mt = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, lt = Object.assign, Gt = {};
  function ee(v, q, X) {
    this.props = v, this.context = q, this.refs = Gt, this.updater = X || mt;
  }
  ee.prototype.isReactComponent = {}, ee.prototype.setState = function(v, q) {
    if (typeof v != "object" && typeof v != "function" && v != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, v, q, "setState");
  }, ee.prototype.forceUpdate = function(v) {
    this.updater.enqueueForceUpdate(this, v, "forceUpdate");
  };
  function gn() {
  }
  gn.prototype = ee.prototype;
  function oe(v, q, X) {
    this.props = v, this.context = q, this.refs = Gt, this.updater = X || mt;
  }
  var Mt = oe.prototype = new gn();
  Mt.constructor = oe, lt(Mt, ee.prototype), Mt.isPureReactComponent = !0;
  var ne = Array.isArray;
  function et() {
  }
  var ct = { H: null, A: null, T: null, S: null }, re = Object.prototype.hasOwnProperty;
  function le(v, q, X) {
    var Z = X.ref;
    return {
      $$typeof: r,
      type: v,
      key: q,
      ref: Z !== void 0 ? Z : null,
      props: X
    };
  }
  function Wt(v, q) {
    return le(v.type, q, v.props);
  }
  function ae(v) {
    return typeof v == "object" && v !== null && v.$$typeof === r;
  }
  function Ge(v) {
    var q = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(X) {
      return q[X];
    });
  }
  var yn = /\/+/g;
  function J(v, q) {
    return typeof v == "object" && v !== null && v.key != null ? Ge("" + v.key) : q.toString(36);
  }
  function z(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (typeof v.status == "string" ? v.then(et, et) : (v.status = "pending", v.then(
          function(q) {
            v.status === "pending" && (v.status = "fulfilled", v.value = q);
          },
          function(q) {
            v.status === "pending" && (v.status = "rejected", v.reason = q);
          }
        )), v.status) {
          case "fulfilled":
            return v.value;
          case "rejected":
            throw v.reason;
        }
    }
    throw v;
  }
  function D(v, q, X, Z, rt) {
    var ft = typeof v;
    (ft === "undefined" || ft === "boolean") && (v = null);
    var dt = !1;
    if (v === null) dt = !0;
    else
      switch (ft) {
        case "bigint":
        case "string":
        case "number":
          dt = !0;
          break;
        case "object":
          switch (v.$$typeof) {
            case r:
            case i:
              dt = !0;
              break;
            case M:
              return dt = v._init, D(
                dt(v._payload),
                q,
                X,
                Z,
                rt
              );
          }
      }
    if (dt)
      return rt = rt(v), dt = Z === "" ? "." + J(v, 0) : Z, ne(rt) ? (X = "", dt != null && (X = dt.replace(yn, "$&/") + "/"), D(rt, q, X, "", function(mn) {
        return mn;
      })) : rt != null && (ae(rt) && (rt = Wt(
        rt,
        X + (rt.key == null || v && v.key === rt.key ? "" : ("" + rt.key).replace(
          yn,
          "$&/"
        ) + "/") + dt
      )), q.push(rt)), 1;
    dt = 0;
    var V = Z === "" ? "." : Z + ":";
    if (ne(v))
      for (var $ = 0; $ < v.length; $++)
        Z = v[$], ft = V + J(Z, $), dt += D(
          Z,
          q,
          X,
          ft,
          rt
        );
    else if ($ = k(v), typeof $ == "function")
      for (v = $.call(v), $ = 0; !(Z = v.next()).done; )
        Z = Z.value, ft = V + J(Z, $++), dt += D(
          Z,
          q,
          X,
          ft,
          rt
        );
    else if (ft === "object") {
      if (typeof v.then == "function")
        return D(
          z(v),
          q,
          X,
          Z,
          rt
        );
      throw q = String(v), Error(
        "Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return dt;
  }
  function L(v, q, X) {
    if (v == null) return v;
    var Z = [], rt = 0;
    return D(v, Z, "", "", function(ft) {
      return q.call(X, ft, rt++);
    }), Z;
  }
  function W(v) {
    if (v._status === -1) {
      var q = v._result, X = q();
      X.then(
        function(Z) {
          (v._status === 0 || v._status === -1) && (v._status = 1, v._result = Z, X.status === void 0 && (X.status = "fulfilled", X.value = Z));
        },
        function(Z) {
          (v._status === 0 || v._status === -1) && (v._status = 2, v._result = Z, X.status === void 0 && (X.status = "rejected", X.reason = Z));
        }
      ), v._status === -1 && (v._status = 0, v._result = X);
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var I = typeof reportError == "function" ? reportError : function(v) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof v == "object" && v !== null && typeof v.message == "string" ? String(v.message) : String(v),
        error: v
      });
      if (!window.dispatchEvent(q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", v);
      return;
    }
    console.error(v);
  };
  function Pt(v) {
    var q = ct.T, X = {};
    X.types = q !== null ? q.types : null, ct.T = X;
    try {
      var Z = v(), rt = ct.S;
      rt !== null && rt(X, Z), typeof Z == "object" && Z !== null && typeof Z.then == "function" && Z.then(et, I);
    } catch (ft) {
      I(ft);
    } finally {
      q !== null && X.types !== null && (q.types = X.types), ct.T = q;
    }
  }
  function Te(v) {
    var q = ct.T;
    if (q !== null) {
      var X = q.types;
      X === null ? q.types = [v] : X.indexOf(v) === -1 && X.push(v);
    } else Pt(Te.bind(null, v));
  }
  var ol = {
    map: L,
    forEach: function(v, q, X) {
      L(
        v,
        function() {
          q.apply(this, arguments);
        },
        X
      );
    },
    count: function(v) {
      var q = 0;
      return L(v, function() {
        q++;
      }), q;
    },
    toArray: function(v) {
      return L(v, function(q) {
        return q;
      }) || [];
    },
    only: function(v) {
      if (!ae(v))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return v;
    }
  };
  return F.Activity = A, F.Children = ol, F.Component = ee, F.Fragment = s, F.Profiler = h, F.PureComponent = oe, F.StrictMode = o, F.Suspense = _, F.ViewTransition = x, F.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ct, F.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return ct.H.useMemoCache(v);
    }
  }, F.addTransitionType = Te, F.cache = function(v) {
    return function() {
      return v.apply(null, arguments);
    };
  }, F.cacheSignal = function() {
    return null;
  }, F.cloneElement = function(v, q, X) {
    if (v == null)
      throw Error(
        "The argument must be a React element, but you passed " + v + "."
      );
    var Z = lt({}, v.props), rt = v.key;
    if (q != null)
      for (ft in q.key !== void 0 && (rt = "" + q.key), q)
        !re.call(q, ft) || ft === "key" || ft === "__self" || ft === "__source" || ft === "ref" && q.ref === void 0 || (Z[ft] = q[ft]);
    var ft = arguments.length - 2;
    if (ft === 1) Z.children = X;
    else if (1 < ft) {
      for (var dt = Array(ft), V = 0; V < ft; V++)
        dt[V] = arguments[V + 2];
      Z.children = dt;
    }
    return le(v.type, rt, Z);
  }, F.createContext = function(v) {
    return v = {
      $$typeof: y,
      _currentValue: v,
      _currentValue2: v,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, v.Provider = v, v.Consumer = {
      $$typeof: d,
      _context: v
    }, v;
  }, F.createElement = function(v, q, X) {
    var Z, rt = {}, ft = null;
    if (q != null)
      for (Z in q.key !== void 0 && (ft = "" + q.key), q)
        re.call(q, Z) && Z !== "key" && Z !== "__self" && Z !== "__source" && (rt[Z] = q[Z]);
    var dt = arguments.length - 2;
    if (dt === 1) rt.children = X;
    else if (1 < dt) {
      for (var V = Array(dt), $ = 0; $ < dt; $++)
        V[$] = arguments[$ + 2];
      rt.children = V;
    }
    if (v && v.defaultProps)
      for (Z in dt = v.defaultProps, dt)
        rt[Z] === void 0 && (rt[Z] = dt[Z]);
    return le(v, ft, rt);
  }, F.createRef = function() {
    return { current: null };
  }, F.forwardRef = function(v) {
    return { $$typeof: C, render: v };
  }, F.isValidElement = ae, F.lazy = function(v) {
    return {
      $$typeof: M,
      _payload: { _status: -1, _result: v },
      _init: W
    };
  }, F.memo = function(v, q) {
    return {
      $$typeof: N,
      type: v,
      compare: q === void 0 ? null : q
    };
  }, F.startTransition = Pt, F.unstable_useCacheRefresh = function() {
    return ct.H.useCacheRefresh();
  }, F.use = function(v) {
    return ct.H.use(v);
  }, F.useActionState = function(v, q, X) {
    return ct.H.useActionState(v, q, X);
  }, F.useCallback = function(v, q) {
    return ct.H.useCallback(v, q);
  }, F.useContext = function(v) {
    return ct.H.useContext(v);
  }, F.useDebugValue = function() {
  }, F.useDeferredValue = function(v, q) {
    return ct.H.useDeferredValue(v, q);
  }, F.useEffect = function(v, q) {
    return ct.H.useEffect(v, q);
  }, F.useEffectEvent = function(v) {
    return ct.H.useEffectEvent(v);
  }, F.useId = function() {
    return ct.H.useId();
  }, F.useImperativeHandle = function(v, q, X) {
    return ct.H.useImperativeHandle(v, q, X);
  }, F.useInsertionEffect = function(v, q) {
    return ct.H.useInsertionEffect(v, q);
  }, F.useLayoutEffect = function(v, q) {
    return ct.H.useLayoutEffect(v, q);
  }, F.useMemo = function(v, q) {
    return ct.H.useMemo(v, q);
  }, F.useOptimistic = function(v, q) {
    return ct.H.useOptimistic(v, q);
  }, F.useReducer = function(v, q, X) {
    return ct.H.useReducer(v, q, X);
  }, F.useRef = function(v) {
    return ct.H.useRef(v);
  }, F.useState = function(v) {
    return ct.H.useState(v);
  }, F.useSyncExternalStore = function(v, q, X) {
    return ct.H.useSyncExternalStore(
      v,
      q,
      X
    );
  }, F.useTransition = function() {
    return ct.H.useTransition();
  }, F.version = "19.3.1", F;
}
var iy;
function Cr() {
  return iy || (iy = 1, ur.exports = tS()), ur.exports;
}
var G = Cr();
const j = /* @__PURE__ */ P0(G);
var ir = { exports: {} }, Cu = {}, sr = { exports: {} }, cr = {};
var sy;
function eS() {
  return sy || (sy = 1, (function(r) {
    function i(z, D) {
      var L = z.length;
      z.push(D);
      t: for (; 0 < L; ) {
        var W = L - 1 >>> 1, I = z[W];
        if (0 < h(I, D))
          z[W] = D, z[L] = I, L = W;
        else break t;
      }
    }
    function s(z) {
      return z.length === 0 ? null : z[0];
    }
    function o(z) {
      if (z.length === 0) return null;
      var D = z[0], L = z.pop();
      if (L !== D) {
        z[0] = L;
        t: for (var W = 0, I = z.length, Pt = I >>> 1; W < Pt; ) {
          var Te = 2 * (W + 1) - 1, ol = z[Te], v = Te + 1, q = z[v];
          if (0 > h(ol, L))
            v < I && 0 > h(q, ol) ? (z[W] = q, z[v] = L, W = v) : (z[W] = ol, z[Te] = L, W = Te);
          else if (v < I && 0 > h(q, L))
            z[W] = q, z[v] = L, W = v;
          else break t;
        }
      }
      return D;
    }
    function h(z, D) {
      var L = z.sortIndex - D.sortIndex;
      return L !== 0 ? L : z.id - D.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      r.unstable_now = function() {
        return d.now();
      };
    } else {
      var y = Date, C = y.now();
      r.unstable_now = function() {
        return y.now() - C;
      };
    }
    var _ = [], N = [], M = 1, A = null, x = 3, H = !1, k = !1, mt = !1, lt = !1, Gt = typeof setTimeout == "function" ? setTimeout : null, ee = typeof clearTimeout == "function" ? clearTimeout : null, gn = typeof setImmediate < "u" ? setImmediate : null;
    function oe(z) {
      for (var D = s(N); D !== null; ) {
        if (D.callback === null) o(N);
        else if (D.startTime <= z)
          o(N), D.sortIndex = D.expirationTime, i(_, D);
        else break;
        D = s(N);
      }
    }
    function Mt(z) {
      if (mt = !1, oe(z), !k)
        if (s(_) !== null)
          k = !0, ne || (ne = !0, ae());
        else {
          var D = s(N);
          D !== null && J(Mt, D.startTime - z);
        }
    }
    var ne = !1, et = -1, ct = 5, re = -1;
    function le() {
      return lt ? !0 : !(r.unstable_now() - re < ct);
    }
    function Wt() {
      if (lt = !1, ne) {
        var z = r.unstable_now();
        re = z;
        var D = !0;
        try {
          t: {
            k = !1, mt && (mt = !1, ee(et), et = -1), H = !0;
            var L = x;
            try {
              e: {
                for (oe(z), A = s(_); A !== null && !(A.expirationTime > z && le()); ) {
                  var W = A.callback;
                  if (typeof W == "function") {
                    A.callback = null, x = A.priorityLevel;
                    var I = W(
                      A.expirationTime <= z
                    );
                    if (z = r.unstable_now(), typeof I == "function") {
                      A.callback = I, oe(z), D = !0;
                      break e;
                    }
                    A === s(_) && o(_), oe(z);
                  } else o(_);
                  A = s(_);
                }
                if (A !== null) D = !0;
                else {
                  var Pt = s(N);
                  Pt !== null && J(
                    Mt,
                    Pt.startTime - z
                  ), D = !1;
                }
              }
              break t;
            } finally {
              A = null, x = L, H = !1;
            }
            D = void 0;
          }
        } finally {
          D ? ae() : ne = !1;
        }
      }
    }
    var ae;
    if (typeof gn == "function")
      ae = function() {
        gn(Wt);
      };
    else if (typeof MessageChannel < "u") {
      var Ge = new MessageChannel(), yn = Ge.port2;
      Ge.port1.onmessage = Wt, ae = function() {
        yn.postMessage(null);
      };
    } else
      ae = function() {
        Gt(Wt, 0);
      };
    function J(z, D) {
      et = Gt(function() {
        z(r.unstable_now());
      }, D);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, r.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ct = 0 < z ? Math.floor(1e3 / z) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, r.unstable_next = function(z) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var D = 3;
          break;
        default:
          D = x;
      }
      var L = x;
      x = D;
      try {
        return z();
      } finally {
        x = L;
      }
    }, r.unstable_requestPaint = function() {
      lt = !0;
    }, r.unstable_runWithPriority = function(z, D) {
      switch (z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          z = 3;
      }
      var L = x;
      x = z;
      try {
        return D();
      } finally {
        x = L;
      }
    }, r.unstable_scheduleCallback = function(z, D, L) {
      var W = r.unstable_now();
      switch (typeof L == "object" && L !== null ? (L = L.delay, L = typeof L == "number" && 0 < L ? W + L : W) : L = W, z) {
        case 1:
          var I = -1;
          break;
        case 2:
          I = 250;
          break;
        case 5:
          I = 1073741823;
          break;
        case 4:
          I = 1e4;
          break;
        default:
          I = 5e3;
      }
      return I = L + I, z = {
        id: M++,
        callback: D,
        priorityLevel: z,
        startTime: L,
        expirationTime: I,
        sortIndex: -1
      }, L > W ? (z.sortIndex = L, i(N, z), s(_) === null && z === s(N) && (mt ? (ee(et), et = -1) : mt = !0, J(Mt, L - W))) : (z.sortIndex = I, i(_, z), k || H || (k = !0, ne || (ne = !0, ae()))), z;
    }, r.unstable_shouldYield = le, r.unstable_wrapCallback = function(z) {
      var D = x;
      return function() {
        var L = x;
        x = D;
        try {
          return z.apply(this, arguments);
        } finally {
          x = L;
        }
      };
    };
  })(cr)), cr;
}
var cy;
function nS() {
  return cy || (cy = 1, sr.exports = eS()), sr.exports;
}
var or = { exports: {} }, It = {};
var oy;
function lS() {
  if (oy) return It;
  oy = 1;
  var r = Cr();
  function i(M) {
    var A = "https://react.dev/errors/" + M;
    if (1 < arguments.length) {
      A += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var x = 2; x < arguments.length; x++)
        A += "&args[]=" + encodeURIComponent(arguments[x]);
    }
    return "Minified React error #" + M + "; visit " + A + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var o = {
    d: {
      f: s,
      r: function() {
        throw Error(i(522));
      },
      D: s,
      C: s,
      L: s,
      m: s,
      X: s,
      S: s,
      M: s
    },
    p: 0,
    findDOMNode: null
  }, h = /* @__PURE__ */ Symbol.for("react.portal"), d = /* @__PURE__ */ Symbol.for("react.recoverable"), y = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function C(M, A, x) {
    var H = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: h,
      key: H == null ? null : H === y ? y : "" + H,
      children: M,
      containerInfo: A,
      implementation: x
    };
  }
  var _ = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function N(M, A) {
    if (M === "font") return "";
    if (typeof A == "string")
      return A === "use-credentials" ? A : "";
  }
  return It.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, It.browser = function(M) {
    return { $$typeof: d, _reason: M };
  }, It.createPortal = function(M, A) {
    var x = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!A || A.nodeType !== 1 && A.nodeType !== 9 && A.nodeType !== 11)
      throw Error(i(299));
    return C(M, A, null, x);
  }, It.flushSync = function(M) {
    var A = _.T, x = o.p;
    try {
      if (_.T = null, o.p = 2, M) return M();
    } finally {
      _.T = A, o.p = x, o.d.f();
    }
  }, It.preconnect = function(M, A) {
    typeof M == "string" && (A ? (A = A.crossOrigin, A = typeof A == "string" ? A === "use-credentials" ? A : "" : void 0) : A = null, o.d.C(M, A));
  }, It.prefetchDNS = function(M) {
    typeof M == "string" && o.d.D(M);
  }, It.preinit = function(M, A) {
    if (typeof M == "string" && A && typeof A.as == "string") {
      var x = A.as, H = N(x, A.crossOrigin), k = typeof A.integrity == "string" ? A.integrity : void 0, mt = typeof A.fetchPriority == "string" ? A.fetchPriority : void 0;
      x === "style" ? o.d.S(
        M,
        typeof A.precedence == "string" ? A.precedence : void 0,
        {
          crossOrigin: H,
          integrity: k,
          fetchPriority: mt
        }
      ) : x === "script" && o.d.X(M, {
        crossOrigin: H,
        integrity: k,
        fetchPriority: mt,
        nonce: typeof A.nonce == "string" ? A.nonce : void 0
      });
    }
  }, It.preinitModule = function(M, A) {
    if (typeof M == "string")
      if (typeof A == "object" && A !== null) {
        if (A.as == null || A.as === "script") {
          var x = N(
            A.as,
            A.crossOrigin
          );
          o.d.M(M, {
            crossOrigin: x,
            integrity: typeof A.integrity == "string" ? A.integrity : void 0,
            nonce: typeof A.nonce == "string" ? A.nonce : void 0,
            fetchPriority: typeof A.fetchPriority == "string" ? A.fetchPriority : void 0
          });
        }
      } else A == null && o.d.M(M);
  }, It.preload = function(M, A) {
    if (typeof M == "string" && typeof A == "object" && A !== null && typeof A.as == "string") {
      var x = A.as, H = N(x, A.crossOrigin);
      o.d.L(M, x, {
        crossOrigin: H,
        integrity: typeof A.integrity == "string" ? A.integrity : void 0,
        nonce: typeof A.nonce == "string" ? A.nonce : void 0,
        type: typeof A.type == "string" ? A.type : void 0,
        fetchPriority: typeof A.fetchPriority == "string" ? A.fetchPriority : void 0,
        referrerPolicy: typeof A.referrerPolicy == "string" ? A.referrerPolicy : void 0,
        imageSrcSet: typeof A.imageSrcSet == "string" ? A.imageSrcSet : void 0,
        imageSizes: typeof A.imageSizes == "string" ? A.imageSizes : void 0,
        media: typeof A.media == "string" ? A.media : void 0
      });
    }
  }, It.preloadModule = function(M, A) {
    if (typeof M == "string")
      if (A) {
        var x = N(A.as, A.crossOrigin);
        o.d.m(M, {
          as: typeof A.as == "string" && A.as !== "script" ? A.as : void 0,
          crossOrigin: x,
          integrity: typeof A.integrity == "string" ? A.integrity : void 0,
          nonce: typeof A.nonce == "string" ? A.nonce : void 0,
          fetchPriority: typeof A.fetchPriority == "string" ? A.fetchPriority : void 0
        });
      } else o.d.m(M);
  }, It.requestFormReset = function(M) {
    o.d.r(M);
  }, It.unstable_batchedUpdates = function(M, A) {
    return M(A);
  }, It.useFormState = function(M, A, x) {
    return _.H.useFormState(M, A, x);
  }, It.useFormStatus = function() {
    return _.H.useHostTransitionStatus();
  }, It.version = "19.3.1", It;
}
var ry;
function aS() {
  if (ry) return or.exports;
  ry = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (i) {
        console.error(i);
      }
  }
  return r(), or.exports = lS(), or.exports;
}
var fy;
function uS() {
  if (fy) return Cu;
  fy = 1;
  var r = nS(), i = Cr(), s = aS();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        e += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function h(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function d(t) {
    for (var e = t, n = e; n && !n.alternate; )
      e = n, (e.flags & 4098) !== 0 && (t = e.return), n = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function y(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function C(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function _(t) {
    if (d(t) !== t)
      throw Error(o(188));
  }
  function N(t) {
    var e = t.alternate;
    if (!e) {
      if (e = d(t), e === null) throw Error(o(188));
      return e !== t ? null : t;
    }
    for (var n = t, l = e; ; ) {
      var a = n.return;
      if (a === null) break;
      var u = a.alternate;
      if (u === null) {
        if (l = a.return, l !== null) {
          n = l;
          continue;
        }
        break;
      }
      if (a.child === u.child) {
        for (u = a.child; u; ) {
          if (u === n) return _(a), t;
          if (u === l) return _(a), e;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== l.return) n = a, l = u;
      else {
        for (var c = !1, f = a.child; f; ) {
          if (f === n) {
            c = !0, n = a, l = u;
            break;
          }
          if (f === l) {
            c = !0, l = a, n = u;
            break;
          }
          f = f.sibling;
        }
        if (!c) {
          for (f = u.child; f; ) {
            if (f === n) {
              c = !0, n = u, l = a;
              break;
            }
            if (f === l) {
              c = !0, l = u, n = a;
              break;
            }
            f = f.sibling;
          }
          if (!c) throw Error(o(189));
        }
      }
      if (n.alternate !== l) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? t : e;
  }
  function M(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = M(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function A(t, e, n, l, a, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && n(t, l, a, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && A(
        t.child,
        e,
        n,
        l,
        a,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function x(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function H(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function k(t) {
    var e = [null, null], n = x(t);
    return n === null || mt(
      e,
      t,
      n.child,
      { foundSelf: !1 }
    ), e;
  }
  function mt(t, e, n, l) {
    for (; n !== null; ) {
      if (n === e) l.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (l.foundSelf) return t[1] = n, !0;
        t[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && mt(
        t,
        e,
        n.child,
        l
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function lt(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var Gt = null, ee = null;
  function gn(t, e, n) {
    return t === n ? !0 : t === e ? (Gt = t, !0) : !1;
  }
  function oe(t, e, n) {
    return t === n ? (ee = t, !1) : t === e ? (ee !== null && (Gt = t), !0) : !1;
  }
  function Mt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function ne(t, e, n) {
    for (var l = 0, a = t; a; a = n(a)) l++;
    a = 0;
    for (var u = e; u; u = n(u)) a++;
    for (; 0 < l - a; ) t = n(t), l--;
    for (; 0 < a - l; ) e = n(e), a--;
    for (; l--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = n(t), e = n(e);
    }
    return null;
  }
  var et = Object.assign, ct = /* @__PURE__ */ Symbol.for("react.element"), re = /* @__PURE__ */ Symbol.for("react.transitional.element"), le = /* @__PURE__ */ Symbol.for("react.portal"), Wt = /* @__PURE__ */ Symbol.for("react.fragment"), ae = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ge = /* @__PURE__ */ Symbol.for("react.profiler"), yn = /* @__PURE__ */ Symbol.for("react.consumer"), J = /* @__PURE__ */ Symbol.for("react.context"), z = /* @__PURE__ */ Symbol.for("react.forward_ref"), D = /* @__PURE__ */ Symbol.for("react.suspense"), L = /* @__PURE__ */ Symbol.for("react.suspense_list"), W = /* @__PURE__ */ Symbol.for("react.memo"), I = /* @__PURE__ */ Symbol.for("react.lazy"), Pt = /* @__PURE__ */ Symbol.for("react.activity"), Te = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), ol = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), v = /* @__PURE__ */ Symbol.for("react.view_transition"), q = /* @__PURE__ */ Symbol.for("react.recoverable"), X = Symbol.iterator;
  function Z(t) {
    return t === null || typeof t != "object" ? null : (t = X && t[X] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var rt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function ft(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === rt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Wt:
        return "Fragment";
      case Ge:
        return "Profiler";
      case ae:
        return "StrictMode";
      case D:
        return "Suspense";
      case L:
        return "SuspenseList";
      case Pt:
        return "Activity";
      case v:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case le:
          return "Portal";
        case J:
          return t.displayName || "Context";
        case yn:
          return (t._context.displayName || "Context") + ".Consumer";
        case z:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case W:
          return e = t.displayName || null, e !== null ? e : ft(t.type) || "Memo";
        case I:
          e = t._payload, t = t._init;
          try {
            return ft(t(e));
          } catch {
          }
      }
    return null;
  }
  var dt = Array.isArray, V = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, $ = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, mn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, As = [], Bl = -1;
  function Ie(t) {
    return { current: t };
  }
  function Xt(t) {
    0 > Bl || (t.current = As[Bl], As[Bl] = null, Bl--);
  }
  function Et(t, e) {
    Bl++, As[Bl] = t.current, t.current = e;
  }
  var We = Ie(null), qa = Ie(null), Dn = Ie(null), Bu = Ie(null);
  function Hu(t, e) {
    switch (Et(Dn, e), Et(qa, t), Et(We, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? gg(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = gg(e), t = yg(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    Xt(We), Et(We, t);
  }
  function Hl() {
    Xt(We), Xt(qa), Xt(Dn);
  }
  function _s(t) {
    var e = t.memoizedState;
    e !== null && (Oa._currentValue = e.memoizedState, Et(Bu, t)), e = We.current;
    var n = yg(e, t.type);
    e !== n && (Et(qa, t), Et(We, n));
  }
  function Lu(t) {
    qa.current === t && (Xt(We), Xt(qa)), Bu.current === t && (Xt(Bu), Oa._currentValue = mn);
  }
  var Os, Ur;
  function Un(t) {
    if (Os === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        Os = e && e[1] || "", Ur = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Os + t + Ur;
  }
  var Cs = !1;
  function Rs(t, e) {
    if (!t || Cs) return "";
    Cs = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var w = function() {
                throw Error();
              };
              if (Object.defineProperty(w.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(w, []);
                } catch (U) {
                  var S = U;
                }
                Reflect.construct(t, [], w);
              } else {
                try {
                  w.call();
                } catch (U) {
                  S = U;
                }
                w = !1;
                try {
                  var E = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), w = !0, new t();
                } finally {
                  w && (E !== void 0 ? Object.defineProperty(t.prototype, "props", E) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (U) {
                S = U;
              }
              (w = t()) && typeof w.catch == "function" && w.catch(function() {
              });
            }
          } catch (U) {
            if (U && S && typeof U.stack == "string")
              return [U.stack, S.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      a && a.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = l.DetermineComponentFrameRoot(), c = u[0], f = u[1];
      if (c && f) {
        var g = c.split(`
`), p = f.split(`
`);
        for (a = l = 0; l < g.length && !g[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; a < p.length && !p[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (l === g.length || a === p.length)
          for (l = g.length - 1, a = p.length - 1; 1 <= l && 0 <= a && g[l] !== p[a]; )
            a--;
        for (; 1 <= l && 0 <= a; l--, a--)
          if (g[l] !== p[a]) {
            if (l !== 1 || a !== 1)
              do
                if (l--, a--, 0 > a || g[l] !== p[a]) {
                  var O = `
` + g[l].replace(" at new ", " at ");
                  return t.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", t.displayName)), O;
                }
              while (1 <= l && 0 <= a);
            break;
          }
      }
    } finally {
      Cs = !1, Error.prepareStackTrace = n;
    }
    return (n = t ? t.displayName || t.name : "") ? Un(n) : "";
  }
  function lm(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Un(t.type);
      case 16:
        return Un("Lazy");
      case 13:
        return t.child !== e && e !== null ? Un("Suspense Fallback") : Un("Suspense");
      case 19:
        return Un("SuspenseList");
      case 0:
      case 15:
        return Rs(t.type, !1);
      case 11:
        return Rs(t.type.render, !1);
      case 1:
        return Rs(t.type, !0);
      case 31:
        return Un("Activity");
      case 30:
        return Un("ViewTransition");
      default:
        return "";
    }
  }
  function xr(t) {
    try {
      var e = "", n = null;
      do
        e += lm(t, n), n = t, t = t.return;
      while (t);
      return e;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var ws = Object.prototype.hasOwnProperty, Ms = r.unstable_scheduleCallback, Ns = r.unstable_cancelCallback, am = r.unstable_shouldYield, um = r.unstable_requestPaint, Ee = r.unstable_now, im = r.unstable_getCurrentPriorityLevel, Qr = r.unstable_ImmediatePriority, Br = r.unstable_UserBlockingPriority, Vu = r.unstable_NormalPriority, sm = r.unstable_LowPriority, Hr = r.unstable_IdlePriority, cm = r.log, om = r.unstable_setDisableYieldValue, Da = null, Ae = null;
  function xn(t) {
    if (typeof cm == "function" && om(t), Ae && typeof Ae.setStrictMode == "function")
      try {
        Ae.setStrictMode(Da, t);
      } catch {
      }
  }
  var _e = Math.clz32 ? Math.clz32 : hm, rm = Math.log, fm = Math.LN2;
  function hm(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (rm(t) / fm | 0) | 0;
  }
  var Yu = 256, ju = 262144, Gu = 4194304;
  function rl(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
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
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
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
        return t;
    }
  }
  function Xu(t, e, n) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var a = 0, u = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var f = l & 134217727;
    return f !== 0 ? (l = f & ~u, l !== 0 ? a = rl(l) : (c &= f, c !== 0 ? a = rl(c) : n || (n = f & ~t, n !== 0 && (a = rl(n))))) : (f = l & ~u, f !== 0 ? a = rl(f) : c !== 0 ? a = rl(c) : n || (n = l & ~t, n !== 0 && (a = rl(n)))), a === 0 ? 0 : e !== 0 && e !== a && (e & u) === 0 && (u = a & -a, n = e & -e, u >= n || u === 32 && (n & 4194048) !== 0) ? e : a;
  }
  function Ua(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Lr(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var n = t.entangledLanes;
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n; ) {
        var l = 31 - _e(n), a = 1 << l;
        e |= t[l], n &= ~a;
      }
    return e;
  }
  function dm(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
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
        return e + 5e3;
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
  function Vr() {
    var t = Gu;
    return Gu <<= 1, (Gu & 62914560) === 0 && (Gu = 4194304), t;
  }
  function zs(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function xa(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function gm(t, e, n, l, a, u) {
    var c = t.pendingLanes;
    t.pendingLanes = n, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= n, t.entangledLanes &= n, t.errorRecoveryDisabledLanes &= n, t.shellSuspendCounter = 0;
    var f = t.entanglements, g = t.expirationTimes, p = t.hiddenUpdates;
    for (n = c & ~n; 0 < n; ) {
      var O = 31 - _e(n), w = 1 << O;
      f[O] = 0, g[O] = -1;
      var S = p[O];
      if (S !== null)
        for (p[O] = null, O = 0; O < S.length; O++) {
          var E = S[O];
          E !== null && (E.lane &= -536870913);
        }
      n &= ~w;
    }
    l !== 0 && Yr(t, l, 0), u !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(c & ~e));
  }
  function Yr(t, e, n) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var l = 31 - _e(e);
    t.entangledLanes |= e, t.entanglements[l] = t.entanglements[l] | 1073741824 | n & 261930;
  }
  function jr(t, e) {
    var n = t.entangledLanes |= e;
    for (t = t.entanglements; n; ) {
      var l = 31 - _e(n), a = 1 << l;
      a & e | t[l] & e && (t[l] |= e), n &= ~a;
    }
  }
  function Gr(t, e) {
    var n = e & -e;
    return n = (n & 42) !== 0 ? 1 : qs(n), (n & (t.suspendedLanes | e)) !== 0 ? 0 : n;
  }
  function qs(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Ds(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Xr() {
    var t = $.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Wg(t.type));
  }
  function Zr(t, e) {
    var n = $.p;
    try {
      return $.p = t, e();
    } finally {
      $.p = n;
    }
  }
  var vn = Math.random().toString(36).slice(2), Zt = "__reactFiber$" + vn, fe = "__reactProps$" + vn, Ll = "__reactContainer$" + vn, kr = "__reactEvents$" + vn, ym = "__reactListeners$" + vn, mm = "__reactHandles$" + vn, Kr = "__reactResources$" + vn, Qa = "__reactMarker$" + vn, Zu = "__reactLoad$" + vn;
  function ku(t) {
    delete t[Zt], delete t[fe], delete t[ym], delete t[mm];
  }
  function fl(t) {
    var e;
    if (e = t[Zt]) return e;
    for (var n = t.parentNode; n; ) {
      if (e = n[Ll] || n[Zt]) {
        if (n = e.alternate, e.child !== null || n !== null && n.child !== null)
          for (t = qg(t); t !== null; ) {
            if (n = t[Zt]) return n;
            t = qg(t);
          }
        return e;
      }
      t = n, n = t.parentNode;
    }
    return null;
  }
  function Vl(t) {
    if (t = t[Zt] || t[Ll]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Ba(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Yl(t) {
    var e = t[Kr];
    return e || (e = t[Kr] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Ht(t) {
    t[Qa] = !0;
  }
  function Jr(t) {
    t[Zu] = void 0;
  }
  var $r = /* @__PURE__ */ new Set(), Fr = {};
  function hl(t, e) {
    jl(t, e), jl(t + "Capture", e);
  }
  function jl(t, e) {
    for (Fr[t] = e, t = 0; t < e.length; t++)
      $r.add(e[t]);
  }
  var vm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Ir = {}, Wr = {};
  function Sm(t) {
    return ws.call(Wr, t) ? !0 : ws.call(Ir, t) ? !1 : vm.test(t) ? Wr[t] = !0 : (Ir[t] = !0, !1);
  }
  var ht = !1;
  function Pr() {
    var t = ht;
    return ht = !1, t;
  }
  function Ku(t, e, n) {
    if (Sm(e))
      if (n === null) t.removeAttribute(e);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var l = e.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, n);
      }
  }
  function Ju(t, e, n) {
    if (n === null) t.removeAttribute(e);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, n);
    }
  }
  function Sn(t, e, n, l) {
    if (l === null) t.removeAttribute(n);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(n);
          return;
      }
      t.setAttributeNS(e, n, l);
    }
  }
  function Oe(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function tf(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function bm(t, e, n) {
    var l = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var a = l.get, u = l.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return a.call(this);
        },
        set: function(c) {
          n = "" + c, u.call(this, c);
        }
      }), Object.defineProperty(t, e, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(c) {
          n = "" + c;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function Us(t) {
    if (!t._valueTracker) {
      var e = tf(t) ? "checked" : "value";
      t._valueTracker = bm(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function ef(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(), l = "";
    return t && (l = tf(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== n ? (e.setValue(t), !0) : !1;
  }
  var pm = /[\n"\\]/g;
  function De(t) {
    return t.replace(
      pm,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function xs(t, e, n, l, a, u, c, f) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), e != null ? c === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Oe(e)) : t.value !== "" + Oe(e) && (t.value = "" + Oe(e)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), e != null ? c === "number" && t.value == e ? Qs(t, Oe(t.value)) : Qs(t, Oe(e)) : n != null ? Qs(t, Oe(n)) : l != null && t.removeAttribute("value"), a == null && u != null && (t.defaultChecked = !!u), a != null && (t.checked = a && typeof a != "function" && typeof a != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.name = "" + Oe(f) : t.removeAttribute("name");
  }
  function nf(t, e, n, l, a, u, c, f) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        Us(t);
        return;
      }
      n = n != null ? "" + Oe(n) : "", e = e != null ? "" + Oe(e) : n, f || e === t.value || (t.value = e), t.defaultValue = e;
    }
    l = l ?? a, l = typeof l != "function" && typeof l != "symbol" && !!l, t.checked = f ? t.checked : !!l, t.defaultChecked = !!l, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), Us(t);
  }
  function Qs(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Gl(t, e, n, l) {
    if (t = t.options, e) {
      e = {};
      for (var a = 0; a < n.length; a++)
        e["$" + n[a]] = !0;
      for (n = 0; n < t.length; n++)
        a = e.hasOwnProperty("$" + t[n].value), t[n].selected !== a && (t[n].selected = a), a && l && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + Oe(n), e = null, a = 0; a < t.length; a++) {
        if (t[a].value === n) {
          t[a].selected = !0, l && (t[a].defaultSelected = !0);
          return;
        }
        e !== null || t[a].disabled || (e = t[a]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function lf(t, e, n) {
    if (e != null && (e = "" + Oe(e), e !== t.value && (t.value = e), n == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = n != null ? "" + Oe(n) : "";
  }
  function af(t, e, n, l) {
    if (e == null) {
      if (l != null) {
        if (n != null) throw Error(o(92));
        if (dt(l)) {
          if (1 < l.length) throw Error(o(93));
          l = l[0];
        }
        n = l;
      }
      n == null && (n = ""), e = n;
    }
    n = Oe(e), t.defaultValue = n, l = t.textContent, l === n && l !== "" && l !== null && (t.value = l), Us(t);
  }
  function Xl(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Tm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function uf(t, e, n) {
    var l = e.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? l ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : l ? t.setProperty(e, n) : typeof n != "number" || n === 0 || Tm.has(e) ? e === "float" ? t.cssFloat = n : t[e] = ("" + n).trim() : t[e] = n + "px";
  }
  function sf(t, e, n) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, n != null) {
      for (var l in n)
        !n.hasOwnProperty(l) || e != null && e.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "", ht = !0);
      for (var a in e)
        l = e[a], e.hasOwnProperty(a) && n[a] !== l && (uf(t, a, l), ht = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && uf(t, u, e[u]);
  }
  function Bs(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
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
  var Em = /* @__PURE__ */ new Map([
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
  ]), Am = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function $u(t) {
    return Am.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Pe() {
  }
  var Hs = null;
  function Ls(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Zl = null, kl = null;
  function cf(t) {
    var e = Vl(t);
    if (e && (t = e.stateNode)) {
      var n = t[fe] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (xs(
            t,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), e = n.name, n.type === "radio" && e != null) {
            for (n = t; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + De(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < n.length; e++) {
              var l = n[e];
              if (l !== t && l.form === t.form) {
                var a = l[fe] || null;
                if (!a) throw Error(o(90));
                xs(
                  l,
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
            for (e = 0; e < n.length; e++)
              l = n[e], l.form === t.form && ef(l);
          }
          break t;
        case "textarea":
          lf(t, n.value, n.defaultValue);
          break t;
        case "select":
          e = n.value, e != null && Gl(t, !!n.multiple, e, !1);
      }
    }
  }
  var Vs = !1;
  function of(t, e, n) {
    if (Vs) return t(e, n);
    Vs = !0;
    try {
      var l = t(e);
      return l;
    } finally {
      if (Vs = !1, (Zl !== null || kl !== null) && ($i(), Zl && (e = Zl, t = kl, kl = Zl = null, cf(e), t)))
        for (e = 0; e < t.length; e++) cf(t[e]);
    }
  }
  function Ha(t, e) {
    var n = t.stateNode;
    if (n === null) return null;
    var l = n[fe] || null;
    if (l === null) return null;
    n = l[e];
    t: switch (e) {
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
        (l = !l.disabled) || (t = t.type, l = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !l;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (n && typeof n != "function")
      throw Error(
        o(231, e, typeof n)
      );
    return n;
  }
  var bn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ys = !1;
  if (bn)
    try {
      var La = {};
      Object.defineProperty(La, "passive", {
        get: function() {
          Ys = !0;
        }
      }), window.addEventListener("test", La, La), window.removeEventListener("test", La, La);
    } catch {
      Ys = !1;
    }
  var Qn = null, js = null, Fu = null;
  function rf() {
    if (Fu) return Fu;
    var t, e = js, n = e.length, l, a = "value" in Qn ? Qn.value : Qn.textContent, u = a.length;
    for (t = 0; t < n && e[t] === a[t]; t++) ;
    var c = n - t;
    for (l = 1; l <= c && e[n - l] === a[u - l]; l++) ;
    return Fu = a.slice(t, 1 < l ? 1 - l : void 0);
  }
  function Iu(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Wu() {
    return !0;
  }
  function ff() {
    return !1;
  }
  function ue(t) {
    function e(n, l, a, u, c) {
      this._reactName = n, this._targetInst = a, this.type = l, this.nativeEvent = u, this.target = c, this.currentTarget = null;
      for (var f in t)
        t.hasOwnProperty(f) && (n = t[f], this[f] = n ? n(u) : u[f]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Wu : ff, this.isPropagationStopped = ff, this;
    }
    return et(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Wu);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Wu);
      },
      persist: function() {
      },
      isPersistent: Wu
    }), e;
  }
  var Bn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Pu = ue(Bn), Va = et({}, Bn, { view: 0, detail: 0 }), _m = ue(Va), Gs, Xs, Ya, ti = et({}, Va, {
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
    getModifierState: ks,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Ya && (Ya && t.type === "mousemove" ? (Gs = t.screenX - Ya.screenX, Xs = t.screenY - Ya.screenY) : Xs = Gs = 0, Ya = t), Gs);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Xs;
    }
  }), hf = ue(ti), Om = et({}, ti, { dataTransfer: 0 }), Cm = ue(Om), Rm = et({}, Va, { relatedTarget: 0 }), Zs = ue(Rm), wm = et({}, Bn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Mm = ue(wm), Nm = et({}, Bn, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), zm = ue(Nm), qm = et({}, Bn, { data: 0 }), df = ue(qm), Dm = {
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
  }, Um = {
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
  }, xm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Qm(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = xm[t]) ? !!e[t] : !1;
  }
  function ks() {
    return Qm;
  }
  var Bm = et({}, Va, {
    key: function(t) {
      if (t.key) {
        var e = Dm[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Iu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Um[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ks,
    charCode: function(t) {
      return t.type === "keypress" ? Iu(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Iu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Hm = ue(Bm), Lm = et({}, ti, {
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
  }), gf = ue(Lm), Vm = et({}, Bn, { submitter: 0 }), Ym = ue(Vm), jm = et({}, Va, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ks
  }), Gm = ue(jm), Xm = et({}, Bn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Zm = ue(Xm), km = et({}, ti, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Km = ue(km), Jm = et({}, Bn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), $m = ue(Jm), Fm = [9, 13, 27, 32], Ks = bn && "CompositionEvent" in window, ja = null;
  bn && "documentMode" in document && (ja = document.documentMode);
  var Im = bn && "TextEvent" in window && !ja, yf = bn && (!Ks || ja && 8 < ja && 11 >= ja), mf = " ", vf = !1;
  function Sf(t, e) {
    switch (t) {
      case "keyup":
        return Fm.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function bf(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Kl = !1;
  function Wm(t, e) {
    switch (t) {
      case "compositionend":
        return bf(e);
      case "keypress":
        return e.which !== 32 ? null : (vf = !0, mf);
      case "textInput":
        return t = e.data, t === mf && vf ? null : t;
      default:
        return null;
    }
  }
  function Pm(t, e) {
    if (Kl)
      return t === "compositionend" || !Ks && Sf(t, e) ? (t = rf(), Fu = js = Qn = null, Kl = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return yf && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var tv = {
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
  function pf(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!tv[t.type] : e === "textarea";
  }
  function Tf(t, e, n, l) {
    Zl ? kl ? kl.push(l) : kl = [l] : Zl = l, e = es(e, "onChange"), 0 < e.length && (n = new Pu(
      "onChange",
      "change",
      null,
      n,
      l
    ), t.push({ event: n, listeners: e }));
  }
  var Ga = null, Xa = null;
  function ev(t) {
    cg(t, 0);
  }
  function ei(t) {
    var e = Ba(t);
    if (ef(e)) return t;
  }
  function Ef(t, e) {
    if (t === "change") return e;
  }
  var Af = !1;
  if (bn) {
    var Js;
    if (bn) {
      var $s = "oninput" in document;
      if (!$s) {
        var _f = document.createElement("div");
        _f.setAttribute("oninput", "return;"), $s = typeof _f.oninput == "function";
      }
      Js = $s;
    } else Js = !1;
    Af = Js && (!document.documentMode || 9 < document.documentMode);
  }
  function Of() {
    Ga && (Ga.detachEvent("onpropertychange", Cf), Xa = Ga = null);
  }
  function Cf(t) {
    if (t.propertyName === "value" && ei(Xa)) {
      var e = [];
      Tf(
        e,
        Xa,
        t,
        Ls(t)
      ), of(ev, e);
    }
  }
  function nv(t, e, n) {
    t === "focusin" ? (Of(), Ga = e, Xa = n, Ga.attachEvent("onpropertychange", Cf)) : t === "focusout" && Of();
  }
  function lv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return ei(Xa);
  }
  function av(t, e) {
    if (t === "click") return ei(e);
  }
  function uv(t, e) {
    if (t === "input" || t === "change")
      return ei(e);
  }
  function iv(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Ce = typeof Object.is == "function" ? Object.is : iv;
  function Za(t, e) {
    if (Ce(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var n = Object.keys(t), l = Object.keys(e);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var a = n[l];
      if (!ws.call(e, a) || !Ce(t[a], e[a]))
        return !1;
    }
    return !0;
  }
  function Fs(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Rf(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function wf(t, e) {
    var n = Rf(t);
    t = 0;
    for (var l; n; ) {
      if (n.nodeType === 3) {
        if (l = t + n.textContent.length, t <= e && l >= e)
          return { node: n, offset: e - t };
        t = l;
      }
      t: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break t;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Rf(n);
    }
  }
  function Mf(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Mf(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Nf(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Fs(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = Fs(t.document);
    }
    return e;
  }
  function Is(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var sv = bn && "documentMode" in document && 11 >= document.documentMode, Jl = null, Ws = null, ka = null, Ps = !1;
  function zf(t, e, n) {
    var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ps || Jl == null || Jl !== Fs(l) || (l = Jl, "selectionStart" in l && Is(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), ka && Za(ka, l) || (ka = l, l = es(Ws, "onSelect"), 0 < l.length && (e = new Pu(
      "onSelect",
      "select",
      null,
      e,
      n
    ), t.push({ event: e, listeners: l }), e.target = Jl)));
  }
  function dl(t, e) {
    var n = {};
    return n[t.toLowerCase()] = e.toLowerCase(), n["Webkit" + t] = "webkit" + e, n["Moz" + t] = "moz" + e, n;
  }
  var $l = {
    animationend: dl("Animation", "AnimationEnd"),
    animationiteration: dl("Animation", "AnimationIteration"),
    animationstart: dl("Animation", "AnimationStart"),
    transitionrun: dl("Transition", "TransitionRun"),
    transitionstart: dl("Transition", "TransitionStart"),
    transitioncancel: dl("Transition", "TransitionCancel"),
    transitionend: dl("Transition", "TransitionEnd")
  }, tc = {}, qf = {};
  bn && (qf = document.createElement("div").style, "AnimationEvent" in window || (delete $l.animationend.animation, delete $l.animationiteration.animation, delete $l.animationstart.animation), "TransitionEvent" in window || delete $l.transitionend.transition);
  function gl(t) {
    if (tc[t]) return tc[t];
    if (!$l[t]) return t;
    var e = $l[t], n;
    for (n in e)
      if (e.hasOwnProperty(n) && n in qf)
        return tc[t] = e[n];
    return t;
  }
  var Df = gl("animationend"), Uf = gl("animationiteration"), xf = gl("animationstart"), cv = gl("transitionrun"), ov = gl("transitionstart"), rv = gl("transitioncancel"), Qf = gl("transitionend"), Bf = /* @__PURE__ */ new Map(), ec = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  ec.push("scrollEnd");
  function Xe(t, e) {
    Bf.set(t, e), hl(e, [t]);
  }
  var fv = 0;
  function pn(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Je.identifierPrefix;
    var n = fv++;
    return t = "_" + t + "t_" + n.toString(32) + "_", e.autoName = t;
  }
  function Hf(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, n = ya;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var a = t[n[l]];
        if (a != null) {
          if (a === "none") return "none";
          e = e == null ? a : e + (" " + a);
        }
      }
    return e ?? t.default;
  }
  function Tn(t, e) {
    return t = Hf(t), e = Hf(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var ni = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Ue = [], Fl = 0, nc = 0;
  function li() {
    for (var t = Fl, e = nc = Fl = 0; e < t; ) {
      var n = Ue[e];
      Ue[e++] = null;
      var l = Ue[e];
      Ue[e++] = null;
      var a = Ue[e];
      Ue[e++] = null;
      var u = Ue[e];
      if (Ue[e++] = null, l !== null && a !== null) {
        var c = l.pending;
        c === null ? a.next = a : (a.next = c.next, c.next = a), l.pending = a;
      }
      u !== 0 && Lf(n, a, u);
    }
  }
  function ai(t, e, n, l) {
    Ue[Fl++] = t, Ue[Fl++] = e, Ue[Fl++] = n, Ue[Fl++] = l, nc |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l);
  }
  function lc(t, e, n, l) {
    return ai(t, e, n, l), ui(t);
  }
  function yl(t, e) {
    return ai(t, null, null, e), ui(t);
  }
  function Lf(t, e, n) {
    t.lanes |= n;
    var l = t.alternate;
    l !== null && (l.lanes |= n);
    for (var a = !1, u = t.return; u !== null; )
      u.childLanes |= n, l = u.alternate, l !== null && (l.childLanes |= n), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (a = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, a && e !== null && (a = 31 - _e(n), t = u.hiddenUpdates, l = t[a], l === null ? t[a] = [e] : l.push(e), e.lane = n | 536870912), u) : null;
  }
  function ui(t) {
    if (50 < gu)
      throw gu = 0, Ji = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Il = {};
  function hv(t, e, n, l) {
    this.tag = t, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function he(t, e, n, l) {
    return new hv(t, e, n, l);
  }
  function ac(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function En(t, e) {
    var n = t.alternate;
    return n === null ? (n = he(
      t.tag,
      e,
      t.key,
      t.mode
    ), n.elementType = t.elementType, n.type = t.type, n.stateNode = t.stateNode, n.alternate = t, t.alternate = n) : (n.pendingProps = e, n.type = t.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = t.flags & 1206910976, n.childLanes = t.childLanes, n.lanes = t.lanes, n.child = t.child, n.memoizedProps = t.memoizedProps, n.memoizedState = t.memoizedState, n.updateQueue = t.updateQueue, e = t.dependencies, n.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, n.sibling = t.sibling, n.index = t.index, n.ref = t.ref, n.refCleanup = t.refCleanup, n;
  }
  function Vf(t, e) {
    t.flags &= 1206910978;
    var n = t.alternate;
    return n === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = n.childLanes, t.lanes = n.lanes, t.child = n.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = n.memoizedProps, t.memoizedState = n.memoizedState, t.updateQueue = n.updateQueue, t.type = n.type, e = n.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function ii(t, e, n, l, a, u) {
    var c = 0;
    if (l = t, typeof l == "function") ac(l) && (c = 1);
    else if (typeof l == "string")
      c = V0(
        t,
        n,
        We.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (l) {
        case Pt:
          return t = he(31, n, e, a), t.elementType = Pt, t.lanes = u, t;
        case Wt:
          return ml(n.children, a, u, e);
        case ae:
          c = 8, a |= 24;
          break;
        case Ge:
          return t = he(12, n, e, a | 2), t.elementType = Ge, t.lanes = u, t;
        case D:
          return t = he(13, n, e, a), t.elementType = D, t.lanes = u, t;
        case L:
          return t = he(19, n, e, a), t.elementType = L, t.lanes = u, t;
        case Te:
        case v:
          return t = a | 32, t = he(30, n, e, t), t.elementType = v, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case J:
                c = 10;
                break t;
              case yn:
                c = 9;
                break t;
              case z:
                c = 11;
                break t;
              case W:
                c = 14;
                break t;
              case I:
                c = 16, l = null;
                break t;
            }
          c = 29, n = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), l = null;
      }
    return e = he(c, n, e, a), e.elementType = t, e.type = l, e.lanes = u, e;
  }
  function ml(t, e, n, l) {
    return t = he(7, t, l, e), t.lanes = n, t;
  }
  function uc(t, e, n) {
    return t = he(6, t, null, e), t.lanes = n, t;
  }
  function Yf(t) {
    var e = he(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function ic(t, e, n) {
    return e = he(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = n, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var jf = /* @__PURE__ */ new WeakMap();
  function xe(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = jf.get(t);
      return n !== void 0 ? n : (e = {
        value: t,
        source: e,
        stack: xr(e)
      }, jf.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: xr(e)
    };
  }
  var Wl = [], Pl = 0, si = null, Ka = 0, Qe = [], Be = 0, Hn = null, tn = 1, en = "";
  function An(t, e) {
    Wl[Pl++] = Ka, Wl[Pl++] = si, si = t, Ka = e;
  }
  function Gf(t, e, n) {
    Qe[Be++] = tn, Qe[Be++] = en, Qe[Be++] = Hn, Hn = t;
    var l = tn;
    t = en;
    var a = 32 - _e(l) - 1;
    l &= ~(1 << a), n += 1;
    var u = 32 - _e(e) + a;
    if (30 < u) {
      var c = a - a % 5;
      u = (l & (1 << c) - 1).toString(32), l >>= c, a -= c, tn = 1 << 32 - _e(e) + a | n << a | l, en = u + t;
    } else
      tn = 1 << u | n << a | l, en = t;
  }
  function ci(t) {
    t.return !== null && (An(t, 1), Gf(t, 1, 0));
  }
  function sc(t) {
    for (; t === si; )
      si = Wl[--Pl], Wl[Pl] = null, Ka = Wl[--Pl], Wl[Pl] = null;
    for (; t === Hn; )
      Hn = Qe[--Be], Qe[Be] = null, en = Qe[--Be], Qe[Be] = null, tn = Qe[--Be], Qe[Be] = null;
  }
  function Xf(t, e) {
    Qe[Be++] = tn, Qe[Be++] = en, Qe[Be++] = Hn, tn = e.id, en = e.overflow, Hn = t;
  }
  var Lt = null, At = null, nt = !1, Ln = null, He = !1, cc = Error(o(519));
  function Vn(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ja(xe(e, t)), cc;
  }
  function Zf(t) {
    var e = t.stateNode, n = t.type, l = t.memoizedProps;
    switch (e[Zt] = t, e[fe] = l, n) {
      case "dialog":
        ut("cancel", e), ut("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        ut("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < mu.length; n++)
          ut(mu[n], e);
        break;
      case "source":
        ut("error", e);
        break;
      case "img":
      case "image":
      case "link":
        ut("error", e), ut("load", e);
        break;
      case "details":
        ut("toggle", e);
        break;
      case "input":
        ut("invalid", e), nf(
          e,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        ut("invalid", e);
        break;
      case "textarea":
        ut("invalid", e), af(e, l.value, l.defaultValue, l.children);
    }
    n = l.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || e.textContent === "" + n || l.suppressHydrationWarning === !0 || hg(e.textContent, n) ? (l.popover != null && (ut("beforetoggle", e), ut("toggle", e)), l.onScroll != null && ut("scroll", e), l.onScrollEnd != null && ut("scrollend", e), l.onClick != null && (e.onclick = Pe), e = !0) : e = !1, e || Vn(t, !0);
  }
  function oi(t) {
    for (Lt = t.return; Lt; )
      switch (Lt.tag) {
        case 5:
        case 31:
        case 13:
          He = !1;
          return;
        case 27:
        case 3:
          He = !0;
          return;
        default:
          Lt = Lt.return;
      }
  }
  function ta(t) {
    if (t !== Lt) return !1;
    if (!nt) return oi(t), nt = !0, !1;
    var e = t.tag, n;
    if ((n = e !== 3 && e !== 27) && ((n = e === 5) && (n = t.type, n = !(n !== "form" && n !== "button") || Lo(t.type, t.memoizedProps)), n = !n), n && At && Vn(t), oi(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      At = zg(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      At = zg(t);
    } else
      e === 27 ? (e = At, nl(t.type) ? (t = Jo, Jo = null, At = t) : At = e) : At = Lt ? Ve(t.stateNode.nextSibling) : null;
    return !0;
  }
  function vl() {
    At = Lt = null, nt = !1;
  }
  function oc() {
    var t = Ln;
    return t !== null && (ye === null ? ye = t : ye.push.apply(
      ye,
      t
    ), Ln = null), t;
  }
  function Ja(t) {
    Ln === null ? Ln = [t] : Ln.push(t);
  }
  var rc = Ie(null), Sl = null, _n = null;
  function Yn(t, e, n) {
    Et(rc, e._currentValue), e._currentValue = n;
  }
  function On(t) {
    t._currentValue = rc.current, Xt(rc);
  }
  function ri(t, e, n) {
    for (; t !== null; ) {
      var l = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, l !== null && (l.childLanes |= e)) : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e), t === n) break;
      t = t.return;
    }
  }
  function fc(t, e, n, l) {
    var a = t.child;
    for (a !== null && (a.return = t); a !== null; ) {
      var u = a.dependencies;
      if (u !== null) {
        var c = a.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var f = u;
          u = a;
          for (var g = 0; g < e.length; g++)
            if (f.context === e[g]) {
              u.lanes |= n, f = u.alternate, f !== null && (f.lanes |= n), ri(
                u.return,
                n,
                t
              ), l || (c = null);
              break t;
            }
          u = f.next;
        }
      } else if (a.tag === 18) {
        if (c = a.return, c === null) throw Error(o(341));
        c.lanes |= n, u = c.alternate, u !== null && (u.lanes |= n), ri(c, n, t), c = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, c = a.alternate, c !== null && (c.lanes |= n), ri(
          a.return,
          n,
          t
        ), c = a.child, c = c !== null ? c.sibling : null) : c = a.child;
      if (c !== null) c.return = a;
      else
        for (c = a; c !== null; ) {
          if (c === t) {
            c = null;
            break;
          }
          if (a = c.sibling, a !== null) {
            a.return = c.return, c = a;
            break;
          }
          c = c.return;
        }
      a = c;
    }
  }
  function bl(t, e, n, l) {
    t = null;
    for (var a = e, u = !1; a !== null; ) {
      if (!u) {
        if ((a.flags & 524288) !== 0) u = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var c = a.alternate;
        if (c === null) throw Error(o(387));
        if (c = c.memoizedProps, c !== null) {
          var f = a.type;
          Ce(a.pendingProps.value, c.value) || (t !== null ? t.push(f) : t = [f]);
        }
      } else if (a === Bu.current) {
        if (c = a.alternate, c === null) throw Error(o(387));
        c.memoizedState.memoizedState !== a.memoizedState.memoizedState && (t !== null ? t.push(Oa) : t = [Oa]);
      }
      a = a.return;
    }
    return t !== null && fc(
      e,
      t,
      n,
      l
    ), e.flags |= 262144, t !== null;
  }
  function fi(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ce(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function pl(t) {
    Sl = t, _n = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function kt(t) {
    return kf(Sl, t);
  }
  function hi(t, e) {
    return Sl === null && pl(t), kf(t, e);
  }
  function kf(t, e) {
    var n = e._currentValue;
    if (e = { context: e, memoizedValue: n, next: null }, _n === null) {
      if (t === null) throw Error(o(308));
      _n = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else _n = _n.next = e;
    return n;
  }
  var dv = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(n, l) {
        t.push(l);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(n) {
        return n();
      });
    };
  }, gv = r.unstable_scheduleCallback, yv = r.unstable_NormalPriority, zt = {
    $$typeof: J,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function hc() {
    return {
      controller: new dv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function $a(t) {
    t.refCount--, t.refCount === 0 && gv(yv, function() {
      t.controller.abort();
    });
  }
  function Kf(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var n = t.transitionTypes;
      for (n === null && (n = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var l = e[t];
        n.indexOf(l) === -1 && n.push(l);
      }
    }
  }
  var Fa = null;
  function mv(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Ia = null, dc = 0, Tl = 0, ea = null;
  function vv(t, e) {
    if (Ia === null) {
      var n = Ia = [];
      dc = 0, Tl = No(), ea = {
        status: "pending",
        value: void 0,
        then: function(l) {
          n.push(l);
        }
      };
    }
    return dc++, e.then(Jf, Jf), e;
  }
  function Jf() {
    if (--dc === 0 && (Fa = null, Ia !== null)) {
      ea !== null && (ea.status = "fulfilled");
      var t = Ia;
      Ia = null, Tl = 0, ea = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Sv(t, e) {
    var n = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(a) {
        n.push(a);
      }
    };
    return t.then(
      function() {
        l.status = "fulfilled", l.value = e;
        for (var a = 0; a < n.length; a++) (0, n[a])(e);
      },
      function(a) {
        for (l.status = "rejected", l.reason = a, a = 0; a < n.length; a++)
          (0, n[a])(void 0);
      }
    ), l;
  }
  var $f = V.S;
  V.S = function(t, e) {
    if (Yd = Ee(), typeof e == "object" && e !== null && typeof e.then == "function" && vv(t, e), Fa !== null)
      for (var n = ba; n !== null; )
        Kf(n, Fa), n = n.next;
    if (n = t.types, n !== null) {
      for (var l = ba; l !== null; )
        Kf(l, n), l = l.next;
      if (Tl !== 0) {
        l = Fa, l === null && (l = Fa = []);
        for (var a = 0; a < n.length; a++) {
          var u = n[a];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    $f !== null && $f(t, e);
  };
  var El = Ie(null);
  function gc() {
    var t = El.current;
    return t !== null ? t : Tt.pooledCache;
  }
  function di(t, e) {
    e === null ? Et(El, El.current) : Et(El, e.pool);
  }
  function Ff() {
    var t = gc();
    return t === null ? null : { parent: zt._currentValue, pool: t };
  }
  var na = Error(o(460)), yc = Error(o(474)), gi = Error(o(542)), yi = { then: function() {
  } };
  function If(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Wf(t, e, n) {
    switch (n = t[n], n === void 0 ? t.push(e) : n !== e && (e.then(Pe, Pe), e = n), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, th(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
      default:
        if (typeof e.status == "string") e.then(Pe, Pe);
        else {
          if (t = Tt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(o(482));
          t = e, t.status = "pending", t.then(
            function(l) {
              if (e.status === "pending") {
                var a = e;
                a.status = "fulfilled", a.value = l;
              }
            },
            function(l) {
              if (e.status === "pending") {
                var a = e;
                a.status = "rejected", a.reason = l;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, th(t), t;
        }
        throw _l = e, na;
    }
  }
  function Al(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (_l = n, na) : n;
    }
  }
  var _l = null;
  function Pf() {
    if (_l === null) throw Error(o(459));
    var t = _l;
    return _l = null, t;
  }
  function th(t) {
    if (t === na || t === gi)
      throw Error(o(483));
  }
  var la = null, Wa = 0;
  function mi(t) {
    var e = Wa;
    return Wa += 1, la === null && (la = []), Wf(la, t, e);
  }
  function jn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function vi(t, e) {
    throw e.$$typeof === ct ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function eh(t) {
    function e(b, m) {
      if (t) {
        var T = b.deletions;
        T === null ? (b.deletions = [m], b.flags |= 16) : T.push(m);
      }
    }
    function n(b, m) {
      if (!t) return null;
      for (; m !== null; )
        e(b, m), m = m.sibling;
      return null;
    }
    function l(b) {
      for (var m = /* @__PURE__ */ new Map(); b !== null; )
        b.key === null ? m.set(b.index, b) : m.set(b.key, b), b = b.sibling;
      return m;
    }
    function a(b, m) {
      return b = En(b, m), b.index = 0, b.sibling = null, b;
    }
    function u(b, m, T) {
      return b.index = T, t ? (T = b.alternate, T !== null ? (T = T.index, T < m ? (b.flags |= 2, m) : T) : (b.flags |= 134217730, m)) : (b.flags |= 1048576, m);
    }
    function c(b) {
      return t && b.alternate === null && (b.flags |= 134217730), b;
    }
    function f(b, m, T, R) {
      return m === null || m.tag !== 6 ? (m = uc(T, b.mode, R), m.return = b, m) : (m = a(m, T), m.return = b, m);
    }
    function g(b, m, T, R) {
      var Q = T.type;
      return Q === Wt ? (b = O(
        b,
        m,
        T.props.children,
        R,
        T.key
      ), jn(b, T), b) : m !== null && (m.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === I && Al(Q) === m.type) ? (m = a(m, T.props), jn(m, T), m.return = b, m) : (m = ii(
        T.type,
        T.key,
        T.props,
        null,
        b.mode,
        R
      ), jn(m, T), m.return = b, m);
    }
    function p(b, m, T, R) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== T.containerInfo || m.stateNode.implementation !== T.implementation ? (m = ic(T, b.mode, R), m.return = b, m) : (m = a(m, T.children || []), m.return = b, m);
    }
    function O(b, m, T, R, Q) {
      return m === null || m.tag !== 7 ? (m = ml(
        T,
        b.mode,
        R,
        Q
      ), m.return = b, m) : (m = a(m, T), m.return = b, m);
    }
    function w(b, m, T) {
      if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
        return m = uc(
          "" + m,
          b.mode,
          T
        ), m.return = b, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case re:
            return T = ii(
              m.type,
              m.key,
              m.props,
              null,
              b.mode,
              T
            ), jn(T, m), T.return = b, T;
          case le:
            return m = ic(
              m,
              b.mode,
              T
            ), m.return = b, m;
          case I:
            return m = Al(m), w(b, m, T);
        }
        if (dt(m) || Z(m))
          return m = ml(
            m,
            b.mode,
            T,
            null
          ), m.return = b, m;
        if (typeof m.then == "function")
          return w(b, mi(m), T);
        if (m.$$typeof === J)
          return w(
            b,
            hi(b, m),
            T
          );
        vi(b, m);
      }
      return null;
    }
    function S(b, m, T, R) {
      var Q = m !== null ? m.key : null;
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return Q !== null ? null : f(b, m, "" + T, R);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case re:
            return T.key === Q ? g(b, m, T, R) : null;
          case le:
            return T.key === Q ? p(b, m, T, R) : null;
          case I:
            return T = Al(T), S(b, m, T, R);
        }
        if (dt(T) || Z(T))
          return Q !== null ? null : O(b, m, T, R, null);
        if (typeof T.then == "function")
          return S(
            b,
            m,
            mi(T),
            R
          );
        if (T.$$typeof === J)
          return S(
            b,
            m,
            hi(b, T),
            R
          );
        vi(b, T);
      }
      return null;
    }
    function E(b, m, T, R, Q) {
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return b = b.get(T) || null, f(m, b, "" + R, Q);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case re:
            return b = b.get(
              R.key === null ? T : R.key
            ) || null, g(m, b, R, Q);
          case le:
            return b = b.get(
              R.key === null ? T : R.key
            ) || null, p(m, b, R, Q);
          case I:
            return R = Al(R), E(
              b,
              m,
              T,
              R,
              Q
            );
        }
        if (dt(R) || Z(R))
          return b = b.get(T) || null, O(m, b, R, Q, null);
        if (typeof R.then == "function")
          return E(
            b,
            m,
            T,
            mi(R),
            Q
          );
        if (R.$$typeof === J)
          return E(
            b,
            m,
            T,
            hi(m, R),
            Q
          );
        vi(m, R);
      }
      return null;
    }
    function U(b, m, T, R) {
      for (var Q = null, st = null, Y = m, K = m = 0, Ut = null; Y !== null && K < T.length; K++) {
        Y.index > K ? (Ut = Y, Y = null) : Ut = Y.sibling;
        var ot = S(
          b,
          Y,
          T[K],
          R
        );
        if (ot === null) {
          Y === null && (Y = Ut);
          break;
        }
        t && Y && ot.alternate === null && e(b, Y), m = u(ot, m, K), st === null ? Q = ot : st.sibling = ot, st = ot, Y = Ut;
      }
      if (K === T.length)
        return n(b, Y), nt && An(b, K), Q;
      if (Y === null) {
        for (; K < T.length; K++)
          Y = w(b, T[K], R), Y !== null && (m = u(
            Y,
            m,
            K
          ), st === null ? Q = Y : st.sibling = Y, st = Y);
        return nt && An(b, K), Q;
      }
      for (Y = l(Y); K < T.length; K++)
        Ut = E(
          Y,
          b,
          K,
          T[K],
          R
        ), Ut !== null && (t && (ot = Ut.alternate, ot !== null && Y.delete(ot.key === null ? K : ot.key)), m = u(
          Ut,
          m,
          K
        ), st === null ? Q = Ut : st.sibling = Ut, st = Ut);
      return t && Y.forEach(function(sl) {
        return e(b, sl);
      }), nt && An(b, K), Q;
    }
    function B(b, m, T, R) {
      if (T == null) throw Error(o(151));
      for (var Q = null, st = null, Y = m, K = m = 0, Ut = null, ot = T.next(); Y !== null && !ot.done; K++, ot = T.next()) {
        Y.index > K ? (Ut = Y, Y = null) : Ut = Y.sibling;
        var sl = S(b, Y, ot.value, R);
        if (sl === null) {
          Y === null && (Y = Ut);
          break;
        }
        t && Y && sl.alternate === null && e(b, Y), m = u(sl, m, K), st === null ? Q = sl : st.sibling = sl, st = sl, Y = Ut;
      }
      if (ot.done)
        return n(b, Y), nt && An(b, K), Q;
      if (Y === null) {
        for (; !ot.done; K++, ot = T.next())
          ot = w(b, ot.value, R), ot !== null && (m = u(ot, m, K), st === null ? Q = ot : st.sibling = ot, st = ot);
        return nt && An(b, K), Q;
      }
      for (Y = l(Y); !ot.done; K++, ot = T.next())
        ot = E(Y, b, K, ot.value, R), ot !== null && (t && (Ut = ot.alternate, Ut !== null && Y.delete(
          Ut.key === null ? K : Ut.key
        )), m = u(ot, m, K), st === null ? Q = ot : st.sibling = ot, st = ot);
      return t && Y.forEach(function(W0) {
        return e(b, W0);
      }), nt && An(b, K), Q;
    }
    function tt(b, m, T, R) {
      if (typeof T == "object" && T !== null && T.type === Wt && T.key === null && T.props.ref === void 0 && (T = T.props.children), typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case re:
            t: {
              for (var Q = T.key; m !== null; ) {
                if (m.key === Q) {
                  if (Q = T.type, Q === Wt) {
                    if (m.tag === 7) {
                      n(
                        b,
                        m.sibling
                      ), R = a(
                        m,
                        T.props.children
                      ), jn(R, T), R.return = b, b = R;
                      break t;
                    }
                  } else if (m.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === I && Al(Q) === m.type) {
                    n(
                      b,
                      m.sibling
                    ), R = a(m, T.props), jn(R, T), R.return = b, b = R;
                    break t;
                  }
                  n(b, m);
                  break;
                } else e(b, m);
                m = m.sibling;
              }
              T.type === Wt ? (R = ml(
                T.props.children,
                b.mode,
                R,
                T.key
              ), jn(R, T), R.return = b, b = R) : (R = ii(
                T.type,
                T.key,
                T.props,
                null,
                b.mode,
                R
              ), jn(R, T), R.return = b, b = R);
            }
            return c(b);
          case le:
            t: {
              for (Q = T.key; m !== null; ) {
                if (m.key === Q)
                  if (m.tag === 4 && m.stateNode.containerInfo === T.containerInfo && m.stateNode.implementation === T.implementation) {
                    n(
                      b,
                      m.sibling
                    ), R = a(m, T.children || []), R.return = b, b = R;
                    break t;
                  } else {
                    n(b, m);
                    break;
                  }
                else e(b, m);
                m = m.sibling;
              }
              R = ic(T, b.mode, R), R.return = b, b = R;
            }
            return c(b);
          case I:
            return T = Al(T), tt(
              b,
              m,
              T,
              R
            );
        }
        if (dt(T))
          return U(
            b,
            m,
            T,
            R
          );
        if (Z(T)) {
          if (Q = Z(T), typeof Q != "function") throw Error(o(150));
          return T = Q.call(T), B(
            b,
            m,
            T,
            R
          );
        }
        if (typeof T.then == "function")
          return tt(
            b,
            m,
            mi(T),
            R
          );
        if (T.$$typeof === J)
          return tt(
            b,
            m,
            hi(b, T),
            R
          );
        vi(b, T);
      }
      return typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint" ? (T = "" + T, m !== null && m.tag === 6 ? (n(b, m.sibling), R = a(m, T), R.return = b, b = R) : (n(b, m), R = uc(T, b.mode, R), R.return = b, b = R), c(b)) : n(b, m);
    }
    return function(b, m, T, R) {
      try {
        Wa = 0;
        var Q = tt(
          b,
          m,
          T,
          R
        );
        return la = null, Q;
      } catch (Y) {
        if (Y === na || Y === gi) throw Y;
        var st = he(29, Y, null, b.mode);
        return st.lanes = R, st.return = b, st;
      }
    };
  }
  var Ol = eh(!0), nh = eh(!1), Gn = !1;
  function mc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function vc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Xn(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Zn(t, e, n) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (gt & 2) !== 0) {
      var a = l.pending;
      return a === null ? e.next = e : (e.next = a.next, a.next = e), l.pending = e, e = ui(t), Lf(t, null, n), e;
    }
    return ai(t, l, e, n), ui(t);
  }
  function Pa(t, e, n) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (n & 4194048) !== 0)) {
      var l = e.lanes;
      l &= t.pendingLanes, n |= l, e.lanes = n, jr(t, n);
    }
  }
  function Sc(t, e) {
    var n = t.updateQueue, l = t.alternate;
    if (l !== null && (l = l.updateQueue, n === l)) {
      var a = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var c = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          u === null ? a = u = c : u = u.next = c, n = n.next;
        } while (n !== null);
        u === null ? a = u = e : u = u.next = e;
      } else a = u = e;
      n = {
        baseState: l.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: u,
        shared: l.shared,
        callbacks: l.callbacks
      }, t.updateQueue = n;
      return;
    }
    t = n.lastBaseUpdate, t === null ? n.firstBaseUpdate = e : t.next = e, n.lastBaseUpdate = e;
  }
  var bc = !1;
  function tu() {
    if (bc) {
      var t = ea;
      if (t !== null) throw t;
    }
  }
  function eu(t, e, n, l) {
    bc = !1;
    var a = t.updateQueue;
    Gn = !1;
    var u = a.firstBaseUpdate, c = a.lastBaseUpdate, f = a.shared.pending;
    if (f !== null) {
      a.shared.pending = null;
      var g = f, p = g.next;
      g.next = null, c === null ? u = p : c.next = p, c = g;
      var O = t.alternate;
      O !== null && (O = O.updateQueue, f = O.lastBaseUpdate, f !== c && (f === null ? O.firstBaseUpdate = p : f.next = p, O.lastBaseUpdate = g));
    }
    if (u !== null) {
      var w = a.baseState;
      c = 0, O = p = g = null, f = u;
      do {
        var S = f.lane & -536870913, E = S !== f.lane;
        if (E ? (it & S) === S : (l & S) === S) {
          S !== 0 && S === Tl && (bc = !0), O !== null && (O = O.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          t: {
            var U = t, B = f;
            S = e;
            var tt = n;
            switch (B.tag) {
              case 1:
                if (U = B.payload, typeof U == "function") {
                  w = U.call(tt, w, S);
                  break t;
                }
                w = U;
                break t;
              case 3:
                U.flags = U.flags & -65537 | 128;
              case 0:
                if (U = B.payload, S = typeof U == "function" ? U.call(tt, w, S) : U, S == null) break t;
                w = et({}, w, S);
                break t;
              case 2:
                Gn = !0;
            }
          }
          S = f.callback, S !== null && (t.flags |= 64, E && (t.flags |= 8192), E = a.callbacks, E === null ? a.callbacks = [S] : E.push(S));
        } else
          E = {
            lane: S,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, O === null ? (p = O = E, g = w) : O = O.next = E, c |= S;
        if (f = f.next, f === null) {
          if (f = a.shared.pending, f === null)
            break;
          E = f, f = E.next, E.next = null, a.lastBaseUpdate = E, a.shared.pending = null;
        }
      } while (!0);
      O === null && (g = w), a.baseState = g, a.firstBaseUpdate = p, a.lastBaseUpdate = O, u === null && (a.shared.lanes = 0), Wn |= c, t.lanes = c, t.memoizedState = w;
    }
  }
  function lh(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function ah(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++)
        lh(n[t], e);
  }
  var kn = Ie(null), Si = Ie(0);
  function uh(t, e) {
    t = Nn, Et(Si, t), Et(kn, e), Nn = t | e.baseLanes;
  }
  function pc() {
    Et(Si, Nn), Et(kn, kn.current);
  }
  function Tc() {
    Nn = Si.current, Xt(kn), Xt(Si);
  }
  var Kt = Ie(null), te = null;
  function Kn(t) {
    var e = t.alternate;
    Et(Jt, Jt.current & 1), Et(Kt, t), te === null && (e === null || kn.current !== null || e.memoizedState !== null) && (te = t);
  }
  function Ec(t) {
    Et(Jt, Jt.current), Et(Kt, t), te === null && (te = t);
  }
  function ih(t) {
    t.tag === 22 ? (Et(Jt, Jt.current), Et(Kt, t), te === null && (te = t)) : Jn();
  }
  function Jn() {
    Et(Jt, Jt.current), Et(Kt, Kt.current);
  }
  function Re(t) {
    Xt(Kt), te === t && (te = null), Xt(Jt);
  }
  var Jt = Ie(0);
  function nu(t, e) {
    Et(Kt, Kt.current), Et(Jt, e);
  }
  function Ac(t) {
    Xt(Jt), Xt(Kt), te === t && (te = null);
  }
  function bi(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || ko(n) || Ko(n)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Cn = 0, P = null, pt = null, qt = null, pi = !1, aa = !1, Cl = !1, Ti = 0, lu = 0, ua = null, bv = 0;
  function Rt() {
    throw Error(o(321));
  }
  function _c(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!Ce(t[n], e[n])) return !1;
    return !0;
  }
  function Oc(t, e, n, l, a, u) {
    return Cn = u, P = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, V.H = t === null || t.memoizedState === null ? Gh : Xh, Cl = !1, u = n(l, a), Cl = !1, aa && (u = ch(
      e,
      n,
      l,
      a
    )), sh(t), u;
  }
  function sh(t) {
    V.H = wi;
    var e = pt !== null && pt.next !== null;
    if (Cn = 0, qt = pt = P = null, pi = !1, lu = 0, ua = null, e) throw Error(o(300));
    t === null || Dt || (t = t.dependencies, t !== null && fi(t) && (Dt = !0));
  }
  function ch(t, e, n, l) {
    P = t;
    var a = 0;
    do {
      if (aa && (ua = null), lu = 0, aa = !1, 25 <= a) throw Error(o(301));
      if (a += 1, qt = pt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      V.H = Rv, u = e(n, l);
    } while (aa);
    return u;
  }
  function pv() {
    var t = V.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? au(e) : e, t = t.useState()[0], (pt !== null ? pt.memoizedState : null) !== t && (P.flags |= 1024), e;
  }
  function Cc() {
    var t = Ti !== 0;
    return Ti = 0, t;
  }
  function Rc(t, e, n) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~n;
  }
  function wc(t) {
    if (pi) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      pi = !1;
    }
    Cn = 0, qt = pt = P = null, aa = !1, lu = Ti = 0, ua = null;
  }
  function ie() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return qt === null ? P.memoizedState = qt = t : qt = qt.next = t, qt;
  }
  function Nt() {
    if (pt === null) {
      var t = P.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = pt.next;
    var e = qt === null ? P.memoizedState : qt.next;
    if (e !== null)
      qt = e, pt = t;
    else {
      if (t === null)
        throw P.alternate === null ? Error(o(467)) : Error(o(310));
      pt = t, t = {
        memoizedState: pt.memoizedState,
        baseState: pt.baseState,
        baseQueue: pt.baseQueue,
        queue: pt.queue,
        next: null
      }, qt === null ? P.memoizedState = qt = t : qt = qt.next = t;
    }
    return qt;
  }
  function Ei() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function au(t) {
    var e = lu;
    return lu += 1, ua === null && (ua = []), t = Wf(ua, t, e), e = P, (qt === null ? e.memoizedState : qt.next) === null && (e = e.alternate, V.H = e === null || e.memoizedState === null ? Gh : Xh), t;
  }
  function Ai(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return au(t);
      if (t.$$typeof === q) return;
      if (t.$$typeof === J) return kt(t);
    }
    throw Error(o(438, String(t)));
  }
  function Mc(t) {
    var e = null, n = P.updateQueue;
    if (n !== null && (e = n.memoCache), e == null) {
      var l = P.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (e = {
        data: l.data.map(function(a) {
          return a.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), n === null && (n = Ei(), P.updateQueue = n), n.memoCache = e, n = e.data[e.index], n === void 0)
      for (n = e.data[e.index] = Array(t), l = 0; l < t; l++)
        n[l] = ol;
    return e.index++, n;
  }
  function Rn(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function _i(t) {
    var e = Nt();
    return Nc(e, pt, t);
  }
  function Nc(t, e, n) {
    var l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = n;
    var a = t.baseQueue, u = l.pending;
    if (u !== null) {
      if (a !== null) {
        var c = a.next;
        a.next = u.next, u.next = c;
      }
      e.baseQueue = a = u, l.pending = null;
    }
    if (u = t.baseState, a === null) t.memoizedState = u;
    else {
      e = a.next;
      var f = c = null, g = null, p = e, O = !1;
      do {
        var w = p.lane & -536870913;
        if (w !== p.lane ? (it & w) === w : (Cn & w) === w) {
          var S = p.revertLane;
          if (S === 0)
            g !== null && (g = g.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null
            }), w === Tl && (O = !0);
          else if ((Cn & S) === S) {
            p = p.next, S === Tl && (O = !0);
            continue;
          } else
            w = {
              lane: 0,
              revertLane: p.revertLane,
              gesture: null,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null
            }, g === null ? (f = g = w, c = u) : g = g.next = w, P.lanes |= S, Wn |= S;
          w = p.action, Cl && n(u, w), u = p.hasEagerState ? p.eagerState : n(u, w);
        } else
          S = {
            lane: w,
            revertLane: p.revertLane,
            gesture: p.gesture,
            action: p.action,
            hasEagerState: p.hasEagerState,
            eagerState: p.eagerState,
            next: null
          }, g === null ? (f = g = S, c = u) : g = g.next = S, P.lanes |= w, Wn |= w;
        p = p.next;
      } while (p !== null && p !== e);
      if (g === null ? c = u : g.next = f, !Ce(u, t.memoizedState) && (Dt = !0, O && (n = ea, n !== null)))
        throw n;
      t.memoizedState = u, t.baseState = c, t.baseQueue = g, l.lastRenderedState = u;
    }
    return a === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
  }
  function zc(t) {
    var e = Nt(), n = e.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = t;
    var l = n.dispatch, a = n.pending, u = e.memoizedState;
    if (a !== null) {
      n.pending = null;
      var c = a = a.next;
      do
        u = t(u, c.action), c = c.next;
      while (c !== a);
      Ce(u, e.memoizedState) || (Dt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), n.lastRenderedState = u;
    }
    return [u, l];
  }
  function oh(t, e, n) {
    var l = P, a = Nt(), u = nt;
    if (u) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = e();
    var c = !Ce(
      (pt || a).memoizedState,
      n
    );
    if (c && (a.memoizedState = n, Dt = !0), a = a.queue, Uc(hh.bind(null, l, a, t), [
      t
    ]), t = a.getSnapshot !== e || c || qt !== null && (qt.memoizedState.tag & 1) !== 0, ia(
      t ? 9 : 8,
      { destroy: void 0 },
      fh.bind(null, l, a, n, e),
      null
    ), t) {
      if (l.flags |= 2048, Tt === null) throw Error(o(349));
      u || (Cn & 127) !== 0 || rh(l, e, n);
    }
    return n;
  }
  function rh(t, e, n) {
    t.flags |= 16384, t = { getSnapshot: e, value: n }, e = P.updateQueue, e === null ? (e = Ei(), P.updateQueue = e, e.stores = [t]) : (n = e.stores, n === null ? e.stores = [t] : n.push(t));
  }
  function fh(t, e, n, l) {
    e.value = n, e.getSnapshot = l, dh(e) && gh(t);
  }
  function hh(t, e, n) {
    return n(function() {
      dh(e) && gh(t);
    });
  }
  function dh(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !Ce(t, n);
    } catch {
      return !0;
    }
  }
  function gh(t) {
    var e = yl(t, 2);
    e !== null && me(e, t, 2);
  }
  function qc(t) {
    var e = ie();
    if (typeof t == "function") {
      var n = t;
      if (t = n(), Cl) {
        xn(!0);
        try {
          n();
        } finally {
          xn(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Rn,
      lastRenderedState: t
    }, e;
  }
  function yh(t, e, n, l) {
    return t.baseState = n, Nc(
      t,
      pt,
      typeof l == "function" ? l : Rn
    );
  }
  function Tv(t, e, n, l, a) {
    if (Ri(t)) throw Error(o(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: a,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          u.listeners.push(c);
        }
      };
      V.T !== null ? n(!0) : u.isTransition = !1, l(u), n = e.pending, n === null ? (u.next = e.pending = u, mh(e, u)) : (u.next = n.next, e.pending = n.next = u);
    }
  }
  function mh(t, e) {
    var n = e.action, l = e.payload, a = t.state;
    if (e.isTransition) {
      var u = V.T, c = {};
      c.types = u !== null ? u.types : null, V.T = c;
      try {
        var f = n(a, l), g = V.S;
        g !== null && g(c, f), vh(t, e, f);
      } catch (p) {
        Dc(t, e, p);
      } finally {
        u !== null && c.types !== null && (u.types = c.types), V.T = u;
      }
    } else
      try {
        u = n(a, l), vh(t, e, u);
      } catch (p) {
        Dc(t, e, p);
      }
  }
  function vh(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(l) {
        Sh(t, e, l);
      },
      function(l) {
        return Dc(t, e, l);
      }
    ) : Sh(t, e, n);
  }
  function Sh(t, e, n) {
    e.status = "fulfilled", e.value = n, bh(e), t.state = n, e = t.pending, e !== null && (n = e.next, n === e ? t.pending = null : (n = n.next, e.next = n, mh(t, n)));
  }
  function Dc(t, e, n) {
    var l = t.pending;
    if (t.pending = null, l !== null) {
      l = l.next;
      do
        e.status = "rejected", e.reason = n, bh(e), e = e.next;
      while (e !== l);
    }
    t.action = null;
  }
  function bh(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function ph(t, e) {
    return e;
  }
  function Th(t, e) {
    if (nt) {
      var n = Tt.formState;
      if (n !== null) {
        t: {
          var l = P;
          if (nt) {
            if (At) {
              e: {
                for (var a = At, u = He; a.nodeType !== 8; ) {
                  if (!u) {
                    a = null;
                    break e;
                  }
                  if (a = Ve(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break e;
                  }
                }
                u = a.data, a = u === "F!" || u === "F" ? a : null;
              }
              if (a) {
                At = Ve(
                  a.nextSibling
                ), l = a.data === "F!";
                break t;
              }
            }
            Vn(l);
          }
          l = !1;
        }
        l && (e = n[0]);
      }
    }
    return n = ie(), n.memoizedState = n.baseState = e, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ph,
      lastRenderedState: e
    }, n.queue = l, n = Vh.bind(
      null,
      P,
      l
    ), l.dispatch = n, l = qc(!1), u = Lc.bind(
      null,
      P,
      !1,
      l.queue
    ), l = ie(), a = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, l.queue = a, n = Tv.bind(
      null,
      P,
      a,
      u,
      n
    ), a.dispatch = n, l.memoizedState = t, [e, n, !1];
  }
  function Eh(t) {
    var e = Nt();
    return Ah(e, pt, t);
  }
  function Ah(t, e, n) {
    if (e = Nc(
      t,
      e,
      ph
    )[0], t = _i(Rn)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var l = au(e);
      } catch (c) {
        throw c === na ? gi : c;
      }
    else l = e;
    e = Nt();
    var a = e.queue, u = a.dispatch;
    return n !== e.memoizedState && (P.flags |= 2048, ia(
      9,
      { destroy: void 0 },
      Ev.bind(null, a, n),
      null
    )), [l, u, t];
  }
  function Ev(t, e) {
    t.action = e;
  }
  function _h(t) {
    var e = Nt(), n = pt;
    if (n !== null)
      return Ah(e, n, t);
    Nt(), e = e.memoizedState, n = Nt();
    var l = n.queue.dispatch;
    return n.memoizedState = t, [e, l, !1];
  }
  function ia(t, e, n, l) {
    return t = { tag: t, create: n, deps: l, inst: e, next: null }, e = P.updateQueue, e === null && (e = Ei(), P.updateQueue = e), n = e.lastEffect, n === null ? e.lastEffect = t.next = t : (l = n.next, n.next = t, t.next = l, e.lastEffect = t), t;
  }
  function Oh() {
    return Nt().memoizedState;
  }
  function Oi(t, e, n, l) {
    var a = ie();
    P.flags |= t, a.memoizedState = ia(
      1 | e,
      { destroy: void 0 },
      n,
      l === void 0 ? null : l
    );
  }
  function Ci(t, e, n, l) {
    var a = Nt();
    l = l === void 0 ? null : l;
    var u = a.memoizedState.inst;
    pt !== null && l !== null && _c(l, pt.memoizedState.deps) ? a.memoizedState = ia(e, u, n, l) : (P.flags |= t, a.memoizedState = ia(
      1 | e,
      u,
      n,
      l
    ));
  }
  function Ch(t, e) {
    Oi(8390656, 8, t, e);
  }
  function Uc(t, e) {
    Ci(2048, 8, t, e);
  }
  function Av(t) {
    P.flags |= 4;
    var e = P.updateQueue;
    if (e === null)
      e = Ei(), P.updateQueue = e, e.events = [t];
    else {
      var n = e.events;
      n === null ? e.events = [t] : n.push(t);
    }
  }
  function Rh(t) {
    var e = Nt().memoizedState;
    return Av({ ref: e, nextImpl: t }), function() {
      if ((gt & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function wh(t, e) {
    return Ci(4, 2, t, e);
  }
  function Mh(t, e) {
    return Ci(4, 4, t, e);
  }
  function Nh(t, e) {
    if (typeof e == "function") {
      t = t();
      var n = e(t);
      return function() {
        typeof n == "function" ? n() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function zh(t, e, n) {
    n = n != null ? n.concat([t]) : null, Ci(4, 4, Nh.bind(null, e, t), n);
  }
  function xc() {
  }
  function qh(t, e) {
    var n = Nt();
    e = e === void 0 ? null : e;
    var l = n.memoizedState;
    return e !== null && _c(e, l[1]) ? l[0] : (n.memoizedState = [t, e], t);
  }
  function Dh(t, e) {
    var n = Nt();
    e = e === void 0 ? null : e;
    var l = n.memoizedState;
    if (e !== null && _c(e, l[1]))
      return l[0];
    if (l = t(), Cl) {
      xn(!0);
      try {
        t();
      } finally {
        xn(!1);
      }
    }
    return n.memoizedState = [l, e], l;
  }
  function Qc(t, e, n) {
    return n === void 0 || (Cn & 1073741824) !== 0 && (it & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = n, t = Gd(), P.lanes |= t, Wn |= t, n);
  }
  function Uh(t, e, n, l) {
    return Ce(n, e) ? n : kn.current !== null ? (t = Qc(t, n, l), Ce(t, e) || (Dt = !0), t) : (Cn & 106) === 0 || (Cn & 1073741824) !== 0 && (it & 261930) === 0 ? (Dt = !0, t.memoizedState = n) : (t = Gd(), P.lanes |= t, Wn |= t, e);
  }
  function xh(t, e, n, l, a) {
    var u = $.p;
    $.p = u !== 0 && 8 > u ? u : 8;
    var c = V.T, f = {};
    f.types = c !== null ? c.types : null, V.T = f, Lc(t, !1, e, n);
    try {
      var g = a(), p = V.S;
      if (p !== null && p(f, g), g !== null && typeof g == "object" && typeof g.then == "function") {
        var O = Sv(
          g,
          l
        );
        uu(
          t,
          e,
          O,
          ze(t)
        );
      } else
        uu(
          t,
          e,
          l,
          ze(t)
        );
    } catch (w) {
      uu(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: w },
        ze()
      );
    } finally {
      $.p = u, c !== null && f.types !== null && (c.types = f.types), V.T = c;
    }
  }
  function _v() {
  }
  function Bc(t, e, n, l) {
    if (t.tag !== 5) throw Error(o(476));
    var a = Qh(t).queue;
    xh(
      t,
      a,
      e,
      mn,
      n === null ? _v : function() {
        return Bh(t), n(l);
      }
    );
  }
  function Qh(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: mn,
      baseState: mn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Rn,
        lastRenderedState: mn
      },
      next: null
    };
    var n = {};
    return e.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Rn,
        lastRenderedState: n
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Bh(t) {
    var e = Qh(t);
    e.next === null && (e = t.alternate.memoizedState), uu(
      t,
      e.next.queue,
      {},
      ze()
    );
  }
  function Hc() {
    return kt(Oa);
  }
  function Hh() {
    return Nt().memoizedState;
  }
  function Lh() {
    return Nt().memoizedState;
  }
  function Ov(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = ze();
          t = Xn(n);
          var l = Zn(e, t, n);
          l !== null && (me(l, e, n), Pa(l, e, n)), e = { cache: hc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Cv(t, e, n) {
    var l = ze();
    n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ri(t) ? Yh(e, n) : (n = lc(t, e, n, l), n !== null && (me(n, t, l), jh(n, e, l)));
  }
  function Vh(t, e, n) {
    var l = ze();
    uu(t, e, n, l);
  }
  function uu(t, e, n, l) {
    var a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Ri(t)) Yh(e, a);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var c = e.lastRenderedState, f = u(c, n);
          if (a.hasEagerState = !0, a.eagerState = f, Ce(f, c))
            return ai(t, e, a, 0), Tt === null && li(), !1;
        } catch {
        }
      if (n = lc(t, e, a, l), n !== null)
        return me(n, t, l), jh(n, e, l), !0;
    }
    return !1;
  }
  function Lc(t, e, n, l) {
    if (l = {
      lane: 2,
      revertLane: No(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ri(t)) {
      if (e) throw Error(o(479));
    } else
      e = lc(
        t,
        n,
        l,
        2
      ), e !== null && me(e, t, 2);
  }
  function Ri(t) {
    var e = t.alternate;
    return t === P || e !== null && e === P;
  }
  function Yh(t, e) {
    aa = pi = !0;
    var n = t.pending;
    n === null ? e.next = e : (e.next = n.next, n.next = e), t.pending = e;
  }
  function jh(t, e, n) {
    if ((n & 4194048) !== 0) {
      var l = e.lanes;
      l &= t.pendingLanes, n |= l, e.lanes = n, jr(t, n);
    }
  }
  var wi = {
    readContext: kt,
    use: Ai,
    useCallback: Rt,
    useContext: Rt,
    useEffect: Rt,
    useImperativeHandle: Rt,
    useLayoutEffect: Rt,
    useInsertionEffect: Rt,
    useMemo: Rt,
    useReducer: Rt,
    useRef: Rt,
    useState: Rt,
    useDebugValue: Rt,
    useDeferredValue: Rt,
    useTransition: Rt,
    useSyncExternalStore: Rt,
    useId: Rt,
    useHostTransitionStatus: Rt,
    useFormState: Rt,
    useActionState: Rt,
    useOptimistic: Rt,
    useMemoCache: Rt,
    useCacheRefresh: Rt,
    useEffectEvent: Rt
  }, Gh = {
    readContext: kt,
    use: Ai,
    useCallback: function(t, e) {
      return ie().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: kt,
    useEffect: Ch,
    useImperativeHandle: function(t, e, n) {
      n = n != null ? n.concat([t]) : null, Oi(
        4194308,
        4,
        Nh.bind(null, e, t),
        n
      );
    },
    useLayoutEffect: function(t, e) {
      return Oi(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Oi(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var n = ie();
      e = e === void 0 ? null : e;
      var l = t();
      if (Cl) {
        xn(!0);
        try {
          t();
        } finally {
          xn(!1);
        }
      }
      return n.memoizedState = [l, e], l;
    },
    useReducer: function(t, e, n) {
      var l = ie();
      if (n !== void 0) {
        var a = n(e);
        if (Cl) {
          xn(!0);
          try {
            n(e);
          } finally {
            xn(!1);
          }
        }
      } else a = e;
      return l.memoizedState = l.baseState = a, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: a
      }, l.queue = t, t = t.dispatch = Cv.bind(
        null,
        P,
        t
      ), [l.memoizedState, t];
    },
    useRef: function(t) {
      var e = ie();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = qc(t);
      var e = t.queue, n = Vh.bind(null, P, e);
      return e.dispatch = n, [t.memoizedState, n];
    },
    useDebugValue: xc,
    useDeferredValue: function(t, e) {
      var n = ie();
      return Qc(n, t, e);
    },
    useTransition: function() {
      var t = qc(!1);
      return t = xh.bind(
        null,
        P,
        t.queue,
        !0,
        !1
      ), ie().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, n) {
      var l = P, a = ie();
      if (nt) {
        if (n === void 0)
          throw Error(o(407));
        n = n();
      } else {
        if (n = e(), Tt === null)
          throw Error(o(349));
        (it & 127) !== 0 || rh(l, e, n);
      }
      a.memoizedState = n;
      var u = { value: n, getSnapshot: e };
      return a.queue = u, Ch(hh.bind(null, l, u, t), [
        t
      ]), l.flags |= 2048, ia(
        9,
        { destroy: void 0 },
        fh.bind(
          null,
          l,
          u,
          n,
          e
        ),
        null
      ), n;
    },
    useId: function() {
      var t = ie(), e = Tt.identifierPrefix;
      if (nt) {
        var n = en, l = tn;
        n = (l & ~(1 << 32 - _e(l) - 1)).toString(32) + n, e = "_" + e + "R_" + n, n = Ti++, 0 < n && (e += "H" + n.toString(32)), e += "_";
      } else
        n = bv++, e = "_" + e + "r_" + n.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Hc,
    useFormState: Th,
    useActionState: Th,
    useOptimistic: function(t) {
      var e = ie();
      e.memoizedState = e.baseState = t;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = n, e = Lc.bind(
        null,
        P,
        !0,
        n
      ), n.dispatch = e, [t, e];
    },
    useMemoCache: Mc,
    useCacheRefresh: function() {
      return ie().memoizedState = Ov.bind(
        null,
        P
      );
    },
    useEffectEvent: function(t) {
      var e = ie(), n = { impl: t };
      return e.memoizedState = n, function() {
        if ((gt & 2) !== 0)
          throw Error(o(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Xh = {
    readContext: kt,
    use: Ai,
    useCallback: qh,
    useContext: kt,
    useEffect: Uc,
    useImperativeHandle: zh,
    useInsertionEffect: wh,
    useLayoutEffect: Mh,
    useMemo: Dh,
    useReducer: _i,
    useRef: Oh,
    useState: function() {
      return _i(Rn);
    },
    useDebugValue: xc,
    useDeferredValue: function(t, e) {
      var n = Nt();
      return Uh(
        n,
        pt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = _i(Rn)[0], e = Nt().memoizedState;
      return [
        typeof t == "boolean" ? t : au(t),
        e
      ];
    },
    useSyncExternalStore: oh,
    useId: Hh,
    useHostTransitionStatus: Hc,
    useFormState: Eh,
    useActionState: Eh,
    useOptimistic: function(t, e) {
      var n = Nt();
      return yh(n, pt, t, e);
    },
    useMemoCache: Mc,
    useCacheRefresh: Lh,
    useEffectEvent: Rh
  }, Rv = {
    readContext: kt,
    use: Ai,
    useCallback: qh,
    useContext: kt,
    useEffect: Uc,
    useImperativeHandle: zh,
    useInsertionEffect: wh,
    useLayoutEffect: Mh,
    useMemo: Dh,
    useReducer: zc,
    useRef: Oh,
    useState: function() {
      return zc(Rn);
    },
    useDebugValue: xc,
    useDeferredValue: function(t, e) {
      var n = Nt();
      return pt === null ? Qc(n, t, e) : Uh(
        n,
        pt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = zc(Rn)[0], e = Nt().memoizedState;
      return [
        typeof t == "boolean" ? t : au(t),
        e
      ];
    },
    useSyncExternalStore: oh,
    useId: Hh,
    useHostTransitionStatus: Hc,
    useFormState: _h,
    useActionState: _h,
    useOptimistic: function(t, e) {
      var n = Nt();
      return pt !== null ? yh(n, pt, t, e) : (n.baseState = t, [t, n.queue.dispatch]);
    },
    useMemoCache: Mc,
    useCacheRefresh: Lh,
    useEffectEvent: Rh
  };
  function Vc(t, e, n, l) {
    e = t.memoizedState, n = n(l, e), n = n == null ? e : et({}, e, n), t.memoizedState = n, t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var Yc = {
    enqueueSetState: function(t, e, n) {
      t = t._reactInternals;
      var l = ze(), a = Xn(l);
      a.payload = e, n != null && (a.callback = n), e = Zn(t, a, l), e !== null && (me(e, t, l), Pa(e, t, l));
    },
    enqueueReplaceState: function(t, e, n) {
      t = t._reactInternals;
      var l = ze(), a = Xn(l);
      a.tag = 1, a.payload = e, n != null && (a.callback = n), e = Zn(t, a, l), e !== null && (me(e, t, l), Pa(e, t, l));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var n = ze(), l = Xn(n);
      l.tag = 2, e != null && (l.callback = e), e = Zn(t, l, n), e !== null && (me(e, t, n), Pa(e, t, n));
    }
  };
  function Zh(t, e, n, l, a, u, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, u, c) : e.prototype && e.prototype.isPureReactComponent ? !Za(n, l) || !Za(a, u) : !0;
  }
  function kh(t, e, n, l) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(n, l), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(n, l), e.state !== t && Yc.enqueueReplaceState(e, e.state, null);
  }
  function Rl(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var l in e)
        l !== "ref" && (n[l] = e[l]);
    }
    if (t = t.defaultProps) {
      n === e && (n = et({}, n));
      for (var a in t)
        n[a] === void 0 && (n[a] = t[a]);
    }
    return n;
  }
  function Kh(t) {
    ni(t);
  }
  function Jh(t) {
    console.error(t);
  }
  function $h(t) {
    ni(t);
  }
  function Mi(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Fh(t, e, n) {
    try {
      var l = t.onCaughtError;
      l(n.value, {
        componentStack: n.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function jc(t, e, n) {
    return n = Xn(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Mi(t, e);
    }, n;
  }
  function Ih(t) {
    return t = Xn(t), t.tag = 3, t;
  }
  function Wh(t, e, n, l) {
    var a = n.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var u = l.value;
      t.payload = function() {
        return a(u);
      }, t.callback = function() {
        Fh(e, n, l);
      };
    }
    var c = n.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      Fh(e, n, l), typeof a != "function" && (Pn === null ? Pn = /* @__PURE__ */ new Set([this]) : Pn.add(this));
      var f = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function wv(t, e, n, l, a) {
    if (n.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (e = n.alternate, e !== null && bl(
        e,
        n,
        a,
        !0
      ), n = Kt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return te === null ? Fi() : n.alternate === null && wt === 0 && (wt = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, l === yi ? n.flags |= 16384 : (e = n.updateQueue, e === null ? n.updateQueue = /* @__PURE__ */ new Set([l]) : e.add(l), Ro(t, l, a)), !1;
          case 22:
            return n.flags |= 65536, l === yi ? n.flags |= 16384 : (e = n.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, n.updateQueue = e) : (n = e.retryQueue, n === null ? e.retryQueue = /* @__PURE__ */ new Set([l]) : n.add(l)), Ro(t, l, a)), !1;
        }
        throw Error(o(435, n.tag));
      }
      return Ro(t, l, a), Fi(), !1;
    }
    if (nt)
      return e = Kt.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = a, l !== cc && (t = Error(o(422), { cause: l }), Ja(xe(t, n)))) : (l !== cc && (e = Error(o(423), {
        cause: l
      }), Ja(
        xe(e, n)
      )), t = t.current.alternate, t.flags |= 65536, a &= -a, t.lanes |= a, l = xe(l, n), a = jc(
        t.stateNode,
        l,
        a
      ), Sc(t, a), wt !== 4 && (wt = 2)), !1;
    var u = Error(o(520), { cause: l });
    if (u = xe(u, n), du === null ? du = [u] : du.push(u), wt !== 4 && (wt = 2), e === null) return !0;
    l = xe(l, n), n = e;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, t = a & -a, n.lanes |= t, t = jc(n.stateNode, l, t), Sc(n, t), !1;
        case 1:
          if (e = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Pn === null || !Pn.has(u))))
            return n.flags |= 65536, a &= -a, n.lanes |= a, a = Ih(a), Wh(
              a,
              t,
              n,
              l
            ), Sc(n, a), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Gc = Error(o(461)), Dt = !1;
  function Bt(t, e, n, l) {
    e.child = t === null ? nh(e, null, n, l) : Ol(
      e,
      t.child,
      n,
      l
    );
  }
  function Ph(t, e, n, l, a) {
    n = n.render;
    var u = e.ref;
    if ("ref" in l) {
      var c = {};
      for (var f in l)
        f !== "ref" && (c[f] = l[f]);
    } else c = l;
    return pl(e), l = Oc(
      t,
      e,
      n,
      c,
      u,
      a
    ), f = Cc(), t !== null && !Dt ? (Rc(t, e, a), wn(t, e, a)) : (nt && f && ci(e), e.flags |= 1, Bt(t, e, l, a), e.child);
  }
  function td(t, e, n, l, a) {
    if (t === null) {
      var u = n.type;
      return typeof u == "function" && !ac(u) && u.defaultProps === void 0 && n.compare === null ? (e.tag = 15, e.type = u, ed(
        t,
        e,
        u,
        l,
        a
      )) : (t = ii(
        n.type,
        null,
        l,
        e,
        e.mode,
        a
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Ic(t, a)) {
      var c = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Za, n(c, l) && t.ref === e.ref)
        return wn(t, e, a);
    }
    return e.flags |= 1, t = En(u, l), t.ref = e.ref, t.return = e, e.child = t;
  }
  function ed(t, e, n, l, a) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Za(u, l) && t.ref === e.ref)
        if (Dt = !1, e.pendingProps = l = u, Ic(t, a))
          (t.flags & 131072) !== 0 && (Dt = !0);
        else
          return e.lanes = t.lanes, wn(t, e, a);
    }
    return Xc(
      t,
      e,
      n,
      l,
      a
    );
  }
  function nd(t, e, n, l) {
    var a = l.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | n : n, t !== null) {
          for (l = e.child = t.child, a = 0; l !== null; )
            a = a | l.lanes | l.childLanes, l = l.sibling;
          l = a & ~u;
        } else l = 0, e.child = null;
        return ld(
          t,
          e,
          u,
          n,
          l
        );
      }
      if ((n & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && di(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? uh(e, u) : pc(), ih(e);
      else
        return l = e.lanes = 536870912, ld(
          t,
          e,
          u !== null ? u.baseLanes | n : n,
          n,
          l
        );
    } else
      u !== null ? (di(e, u.cachePool), uh(e, u), Jn(), e.memoizedState = null) : (t !== null && di(e, null), pc(), Jn());
    return Bt(t, e, a, n), e.child;
  }
  function iu(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function ld(t, e, n, l, a) {
    var u = gc();
    return u = u === null ? null : { parent: zt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, t !== null && di(e, null), pc(), ih(e), t !== null && bl(t, e, l, !0), e.childLanes = a, null;
  }
  function Ni(t, e) {
    return e = zi(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function ad(t, e, n) {
    return Ol(e, t.child, null, n), t = Ni(e, e.pendingProps), t.flags |= 2, Re(e), e.memoizedState = null, t;
  }
  function Mv(t, e, n) {
    var l = e.pendingProps, a = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (nt) {
        if (l.mode === "hidden")
          return t = Ni(e, l), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, iu(null, t);
        if (Ec(e), (t = At) ? (t = Ng(
          t,
          He
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Hn !== null ? { id: tn, overflow: en } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Yf(t), n.return = e, e.child = n, Lt = e, At = null)) : t = null, t === null) throw Vn(e);
        return e.lanes = 536870912, null;
      }
      return Ni(e, l);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var c = u.dehydrated;
      if (Ec(e), a)
        if (e.flags & 256)
          e.flags &= -257, e = ad(
            t,
            e,
            n
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Dt || bl(t, e, n, !1), a = (n & t.childLanes) !== 0, Dt || a) {
        if (kn.current === null) {
          if (l = Tt, l !== null && (c = Gr(l, n), c !== 0 && c !== u.retryLane))
            throw u.retryLane = c, yl(t, c), me(l, t, c), Gc;
          Fi();
        }
        e = ad(
          t,
          e,
          n
        );
      } else
        t = u.treeContext, At = Ve(c.nextSibling), Lt = e, nt = !0, Ln = null, He = !1, t !== null && Xf(e, t), e = Ni(e, l), e.flags |= 134221824;
      return e;
    }
    return t = En(t.child, {
      mode: l.mode,
      children: l.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function sa(t, e) {
    var n = e.ref;
    if (n === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(o(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function Xc(t, e, n, l, a) {
    return pl(e), n = Oc(
      t,
      e,
      n,
      l,
      void 0,
      a
    ), l = Cc(), t !== null && !Dt ? (Rc(t, e, a), wn(t, e, a)) : (nt && l && ci(e), e.flags |= 1, Bt(t, e, n, a), e.child);
  }
  function ud(t, e, n, l, a, u) {
    return pl(e), e.updateQueue = null, n = ch(
      e,
      l,
      n,
      a
    ), sh(t), l = Cc(), t !== null && !Dt ? (Rc(t, e, u), wn(t, e, u)) : (nt && l && ci(e), e.flags |= 1, Bt(t, e, n, u), e.child);
  }
  function id(t, e, n, l, a) {
    if (pl(e), e.stateNode === null) {
      var u = Il, c = n.contextType;
      typeof c == "object" && c !== null && (u = kt(c)), u = new n(l, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Yc, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = l, u.state = e.memoizedState, u.refs = {}, mc(e), c = n.contextType, u.context = typeof c == "object" && c !== null ? kt(c) : Il, u.state = e.memoizedState, c = n.getDerivedStateFromProps, typeof c == "function" && (Vc(
        e,
        n,
        c,
        l
      ), u.state = e.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (c = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), c !== u.state && Yc.enqueueReplaceState(u, u.state, null), eu(e, l, u, a), tu(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), l = !0;
    } else if (t === null) {
      u = e.stateNode;
      var f = e.memoizedProps, g = Rl(n, f);
      u.props = g;
      var p = u.context, O = n.contextType;
      c = Il, typeof O == "object" && O !== null && (c = kt(O));
      var w = n.getDerivedStateFromProps;
      O = typeof w == "function" || typeof u.getSnapshotBeforeUpdate == "function", f = e.pendingProps !== f, O || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f || p !== c) && kh(
        e,
        u,
        l,
        c
      ), Gn = !1;
      var S = e.memoizedState;
      u.state = S, eu(e, l, u, a), tu(), p = e.memoizedState, f || S !== p || Gn ? (typeof w == "function" && (Vc(
        e,
        n,
        w,
        l
      ), p = e.memoizedState), (g = Gn || Zh(
        e,
        n,
        g,
        l,
        S,
        p,
        c
      )) ? (O || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = l, e.memoizedState = p), u.props = l, u.state = p, u.context = c, l = g) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), l = !1);
    } else {
      u = e.stateNode, vc(t, e), c = e.memoizedProps, O = Rl(n, c), u.props = O, w = e.pendingProps, S = u.context, p = n.contextType, g = Il, typeof p == "object" && p !== null && (g = kt(p)), f = n.getDerivedStateFromProps, (p = typeof f == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c !== w || S !== g) && kh(
        e,
        u,
        l,
        g
      ), Gn = !1, S = e.memoizedState, u.state = S, eu(e, l, u, a), tu();
      var E = e.memoizedState;
      c !== w || S !== E || Gn || t !== null && t.dependencies !== null && fi(t.dependencies) ? (typeof f == "function" && (Vc(
        e,
        n,
        f,
        l
      ), E = e.memoizedState), (O = Gn || Zh(
        e,
        n,
        O,
        l,
        S,
        E,
        g
      ) || t !== null && t.dependencies !== null && fi(t.dependencies)) ? (p || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, E, g), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        E,
        g
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && S === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && S === t.memoizedState || (e.flags |= 1024), e.memoizedProps = l, e.memoizedState = E), u.props = l, u.state = E, u.context = g, l = O) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && S === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && S === t.memoizedState || (e.flags |= 1024), l = !1);
    }
    return u = l, sa(t, e), l = (e.flags & 128) !== 0, u || l ? (u = e.stateNode, n = l && typeof n.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && l ? (e.child = Ol(
      e,
      t.child,
      null,
      a
    ), e.child = Ol(
      e,
      null,
      n,
      a
    )) : Bt(t, e, n, a), e.memoizedState = u.state, t = e.child) : t = wn(
      t,
      e,
      a
    ), t;
  }
  function sd(t, e, n, l) {
    return vl(), e.flags |= 256, Bt(t, e, n, l), e.child;
  }
  var Zc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function kc(t) {
    return { baseLanes: t, cachePool: Ff() };
  }
  function Kc(t, e, n) {
    return t = t !== null ? t.childLanes & ~n : 0, e && (t |= Ne), t;
  }
  function cd(t, e, n) {
    var l = e.pendingProps, a = !1, u = (e.flags & 128) !== 0, c;
    if ((c = u) || (c = t !== null && t.memoizedState === null ? !1 : (Jt.current & 2) !== 0), c && (a = !0, e.flags &= -129), c = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (nt) {
        if (a ? Kn(e) : Jn(), (t = At) ? (t = Ng(
          t,
          He
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Hn !== null ? { id: tn, overflow: en } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Yf(t), n.return = e, e.child = n, Lt = e, At = null)) : t = null, t === null) throw Vn(e);
        return Ko(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, a ? (Jn(), a = e.mode, u = zi(
        { mode: "hidden", children: u },
        a
      ), l = ml(
        l,
        a,
        n,
        null
      ), u.return = e, l.return = e, u.sibling = l, e.child = u, l = e.child, l.memoizedState = kc(n), l.childLanes = Kc(
        t,
        c,
        n
      ), e.memoizedState = Zc, iu(null, l)) : (Kn(e), Jc(e, u));
    }
    var f = t.memoizedState;
    if (f !== null) {
      var g = f.dehydrated;
      if (g !== null)
        return Nv(
          t,
          e,
          u,
          c,
          l,
          g,
          f,
          n
        );
    }
    return a ? (Jn(), a = l.fallback, u = e.mode, f = t.child, g = f.sibling, l = En(f, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = f.subtreeFlags & 1206910976, g !== null ? a = En(g, a) : (a = ml(
      a,
      u,
      n,
      null
    ), a.flags |= 2), a.return = e, l.return = e, l.sibling = a, e.child = l, iu(null, l), l = e.child, a = t.child.memoizedState, a === null ? a = kc(n) : (u = a.cachePool, u !== null ? (f = zt._currentValue, u = u.parent !== f ? { parent: f, pool: f } : u) : u = Ff(), a = {
      baseLanes: a.baseLanes | n,
      cachePool: u
    }), l.memoizedState = a, l.childLanes = Kc(
      t,
      c,
      n
    ), e.memoizedState = Zc, iu(t.child, l)) : (Kn(e), n = t.child, t = n.sibling, n = En(n, {
      mode: "visible",
      children: l.children
    }), n.return = e, n.sibling = null, t !== null && (c = e.deletions, c === null ? (e.deletions = [t], e.flags |= 16) : c.push(t)), e.child = n, e.memoizedState = null, n);
  }
  function Jc(t, e) {
    return e = zi(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function zi(t, e) {
    return t = he(22, t, null, e), t.lanes = 0, t;
  }
  function qi(t, e, n) {
    return Ol(e, t.child, null, n), t = Jc(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Nv(t, e, n, l, a, u, c, f) {
    if (n)
      return e.flags & 256 ? (Kn(e), e.flags &= -257, qi(
        t,
        e,
        f
      )) : e.memoizedState !== null ? (Jn(), e.child = t.child, e.flags |= 128, null) : (Jn(), u = a.fallback, c = e.mode, a = zi(
        { mode: "visible", children: a.children },
        c
      ), u = ml(
        u,
        c,
        f,
        null
      ), u.flags |= 2, a.return = e, u.return = e, a.sibling = u, e.child = a, Ol(e, t.child, null, f), a = e.child, a.memoizedState = kc(f), a.childLanes = Kc(
        t,
        l,
        f
      ), e.memoizedState = Zc, iu(null, a));
    if (Kn(e), Ko(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var g = l.dgst;
      return l = g, l !== "" && (a = Error(o(419)), a.stack = "", a.digest = l, Ja({ value: a, source: null, stack: null })), qi(
        t,
        e,
        f
      );
    }
    if (Dt || bl(t, e, f, !1), l = (f & t.childLanes) !== 0, Dt || l) {
      if (kn.current !== null)
        return qi(
          t,
          e,
          f
        );
      if (l = Tt, l !== null && (a = Gr(
        l,
        f
      ), a !== 0 && a !== c.retryLane))
        throw c.retryLane = a, yl(t, a), me(l, t, a), Gc;
      return ko(u) || Fi(), qi(
        t,
        e,
        f
      );
    }
    return ko(u) ? (e.flags |= 192, e.child = t.child, null) : (t = c.treeContext, At = Ve(u.nextSibling), Lt = e, nt = !0, Ln = null, He = !1, t !== null && Xf(e, t), e = Jc(
      e,
      a.children
    ), e.flags |= 134221824, e);
  }
  function od(t, e, n) {
    t.lanes |= e;
    var l = t.alternate;
    l !== null && (l.lanes |= e), ri(t.return, e, n);
  }
  function rd(t) {
    for (var e = null; t !== null; ) {
      var n = t.alternate;
      n !== null && bi(n) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function Di(t, e, n, l, a, u) {
    var c = t.memoizedState;
    c === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: n,
      tailMode: a,
      treeForkCount: u
    } : (c.isBackwards = e, c.rendering = null, c.renderingStartTime = 0, c.last = l, c.tail = n, c.tailMode = a, c.treeForkCount = u);
  }
  function $c(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var n = e.sibling;
      e.sibling = t.child, t.child = e, e = n;
    }
  }
  function Fc(t, e, n) {
    var l = e.pendingProps, a = l.revealOrder, u = l.tail;
    l = l.children;
    var c = Jt.current;
    if (e.flags & 128)
      return nu(e, c), null;
    var f = (c & 2) !== 0;
    if (f ? (c = c & 1 | 2, e.flags |= 128) : c &= 1, nu(e, c), a === "backwards" && t !== null ? ($c(t), Bt(t, e, l, n), $c(t)) : Bt(t, e, l, n), l = nt ? Ka : 0, !f && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && od(t, n, e);
        else if (t.tag === 19)
          od(t, n, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (a) {
      case "backwards":
        n = rd(e.child), n === null ? (a = e.child, e.child = null) : (a = n.sibling, n.sibling = null, $c(e)), Di(
          e,
          !0,
          a,
          null,
          u,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, a = e.child, e.child = null; a !== null; ) {
          if (t = a.alternate, t !== null && bi(t) === null) {
            e.child = a;
            break;
          }
          t = a.sibling, a.sibling = n, n = a, a = t;
        }
        Di(
          e,
          !0,
          n,
          null,
          u,
          l
        );
        break;
      case "together":
        Di(
          e,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        n = rd(e.child), n === null ? (a = e.child, e.child = null) : (a = n.sibling, n.sibling = null), Di(
          e,
          !1,
          a,
          n,
          u,
          l
        );
    }
    return e.child;
  }
  function fd(t, e, n) {
    var l = e.pendingProps;
    return Yn(e, e.type, l.value), Bt(t, e, l.children, n), e.child;
  }
  function wn(t, e, n) {
    if (t !== null && (e.dependencies = t.dependencies), Wn |= e.lanes, (n & e.childLanes) === 0)
      if (t !== null) {
        if (bl(
          t,
          e,
          n,
          !1
        ), (n & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(o(153));
    if (e.child !== null) {
      for (t = e.child, n = En(t, t.pendingProps), e.child = n, n.return = e; t.sibling !== null; )
        t = t.sibling, n = n.sibling = En(t, t.pendingProps), n.return = e;
      n.sibling = null;
    }
    return e.child;
  }
  function Ic(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && fi(t)));
  }
  function zv(t, e, n) {
    switch (e.tag) {
      case 3:
        Hu(e, e.stateNode.containerInfo), Yn(e, zt, t.memoizedState.cache), vl();
        break;
      case 27:
      case 5:
        _s(e);
        break;
      case 4:
        Hu(e, e.stateNode.containerInfo);
        break;
      case 10:
        Yn(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Ec(e), null;
        break;
      case 13:
        var l = e.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return Kn(e), e.flags |= 128, null;
          l = bl(
            t,
            e,
            n,
            !1
          );
          var a = e.child.childLanes;
          return l || (n & a) !== 0 ? cd(t, e, n) : (Kn(e), t = wn(
            t,
            e,
            n
          ), t !== null ? t.sibling : null);
        }
        Kn(e);
        break;
      case 19:
        if (e.flags & 128)
          return Fc(
            t,
            e,
            n
          );
        if (a = (t.flags & 128) !== 0, l = (n & e.childLanes) !== 0, l || (bl(
          t,
          e,
          n,
          !1
        ), l = (n & e.childLanes) !== 0), a) {
          if (l)
            return Fc(
              t,
              e,
              n
            );
          e.flags |= 128;
        }
        if (a = e.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), nu(e, Jt.current), l) break;
        return null;
      case 22:
        return e.lanes = 0, nd(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        Yn(e, zt, t.memoizedState.cache);
    }
    return wn(t, e, n);
  }
  function hd(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Dt = !0;
      else {
        if (!Ic(t, n) && (e.flags & 128) === 0)
          return Dt = !1, zv(
            t,
            e,
            n
          );
        Dt = (t.flags & 131072) !== 0;
      }
    else
      Dt = !1, nt && (e.flags & 1048576) !== 0 && Gf(e, Ka, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var l = e.pendingProps;
          if (t = Al(e.elementType), e.type = t, typeof t == "function")
            ac(t) ? (l = Rl(t, l), e.tag = 1, e = id(
              null,
              e,
              t,
              l,
              n
            )) : (e.tag = 0, e = Xc(
              null,
              e,
              t,
              l,
              n
            ));
          else {
            if (t != null) {
              var a = t.$$typeof;
              if (a === z) {
                e.tag = 11, e = Ph(
                  null,
                  e,
                  t,
                  l,
                  n
                );
                break t;
              } else if (a === W) {
                e.tag = 14, e = td(
                  null,
                  e,
                  t,
                  l,
                  n
                );
                break t;
              } else if (a === J) {
                e.tag = 10, e.type = t, e = fd(
                  null,
                  e,
                  n
                );
                break t;
              }
            }
            throw e = ft(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return Xc(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 1:
        return l = e.type, a = Rl(
          l,
          e.pendingProps
        ), id(
          t,
          e,
          l,
          a,
          n
        );
      case 3:
        t: {
          if (Hu(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          l = e.pendingProps;
          var u = e.memoizedState;
          a = u.element, vc(t, e), eu(e, l, null, n);
          var c = e.memoizedState;
          if (l = c.cache, Yn(e, zt, l), l !== u.cache && fc(
            e,
            [zt],
            n,
            !0
          ), tu(), l = c.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: c.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = sd(
                t,
                e,
                l,
                n
              );
              break t;
            } else if (l !== a) {
              a = xe(
                Error(o(424)),
                e
              ), Ja(a), e = sd(
                t,
                e,
                l,
                n
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, At = Ve(t.firstChild), Lt = e, nt = !0, Ln = null, He = !0, n = nh(
                e,
                null,
                l,
                n
              ), e.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (vl(), l === a) {
              e = wn(
                t,
                e,
                n
              );
              break t;
            }
            Bt(t, e, l, n);
          }
          e = e.child;
        }
        return e;
      case 26:
        return sa(t, e), t === null ? (n = Bg(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = n : nt || (e.stateNode = mg(
          e.type,
          e.pendingProps,
          Dn.current,
          e
        )) : e.memoizedState = Bg(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return _s(e), t === null && nt && (l = e.stateNode = Dg(
          e.type,
          e.pendingProps,
          Dn.current
        ), Lt = e, He = !0, a = At, nl(e.type) ? (Jo = a, At = Ve(l.firstChild)) : At = a), Bt(
          t,
          e,
          e.pendingProps.children,
          n
        ), sa(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && nt && ((a = l = At) && (l = O0(
          l,
          e.type,
          e.pendingProps,
          He
        ), l !== null ? (e.stateNode = l, Lt = e, At = Ve(l.firstChild), He = !1, a = !0) : a = !1), a || Vn(e)), _s(e), a = e.type, u = e.pendingProps, c = t !== null ? t.memoizedProps : null, l = u.children, Lo(a, u) ? l = null : c !== null && Lo(a, c) && (e.flags |= 32), e.memoizedState !== null && (a = Oc(
          t,
          e,
          pv,
          null,
          null,
          n
        ), Oa._currentValue = a), sa(t, e), Bt(t, e, l, n), e.child;
      case 6:
        return t === null && nt && ((t = n = At) && (n = C0(
          n,
          e.pendingProps,
          He
        ), n !== null ? (e.stateNode = n, Lt = e, At = null, t = !0) : t = !1), t || Vn(e)), null;
      case 13:
        return cd(t, e, n);
      case 4:
        return Hu(
          e,
          e.stateNode.containerInfo
        ), l = e.pendingProps, t === null ? e.child = Ol(
          e,
          null,
          l,
          n
        ) : Bt(t, e, l, n), e.child;
      case 11:
        return Ph(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 7:
        return l = e.pendingProps, sa(t, e), Bt(t, e, l, n), e.child;
      case 8:
        return Bt(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 12:
        return Bt(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 10:
        return fd(t, e, n);
      case 9:
        return a = e.type._context, l = e.pendingProps.children, pl(e), a = kt(a), l = l(a), e.flags |= 1, Bt(t, e, l, n), e.child;
      case 14:
        return td(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 15:
        return ed(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 19:
        return Fc(t, e, n);
      case 31:
        return Mv(t, e, n);
      case 22:
        return nd(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        return pl(e), l = kt(zt), t === null ? (a = gc(), a === null && (a = Tt, u = hc(), a.pooledCache = u, u.refCount++, u !== null && (a.pooledCacheLanes |= n), a = u), e.memoizedState = { parent: l, cache: a }, mc(e), Yn(e, zt, a)) : ((t.lanes & n) !== 0 && (vc(t, e), eu(e, null, null, n), tu()), a = t.memoizedState, u = e.memoizedState, a.parent !== l ? (a = { parent: l, cache: l }, e.memoizedState = a, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = a), Yn(e, zt, l)) : (l = u.cache, Yn(e, zt, l), l !== a.cache && fc(
          e,
          [zt],
          n,
          !0
        ))), Bt(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), l = e.pendingProps, l.name != null && l.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : nt && ci(e), t !== null && t.memoizedProps.name !== l.name ? e.flags |= 4194816 : sa(t, e), Bt(t, e, l.children, n), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function Mn(t) {
    t.flags |= 4;
  }
  function Wc(t, e, n, l, a) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = n === null ? Yg(e, l) : Yg(e, l) && (l.src !== n.src || l.srcSet !== n.srcSet)), u) {
      if (t.flags |= 16777216, (a & 335544128) === a)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Kd()) t.flags |= 8192;
        else
          throw _l = yi, yc;
    } else t.flags &= -16777217;
  }
  function dd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !jg(e))
      if (Kd()) t.flags |= 8192;
      else
        throw _l = yi, yc;
  }
  function Ui(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Vr() : 536870912, t.lanes |= e, ha |= e);
  }
  function su(t, e) {
    if (!nt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = t.tail, l = null; n !== null; )
            n.alternate !== null && (l = n), n = n.sibling;
          l === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (e = t.tail, n = null; e !== null; )
            e.alternate !== null && (n = e), e = e.sibling;
          n === null ? t.tail = null : n.sibling = null;
      }
  }
  function _t(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, n = 0, l = 0;
    if (e)
      for (var a = t.child; a !== null; )
        n |= a.lanes | a.childLanes, l |= a.subtreeFlags & 1206910976, l |= a.flags & 1206910976, a.return = t, a = a.sibling;
    else
      for (a = t.child; a !== null; )
        n |= a.lanes | a.childLanes, l |= a.subtreeFlags, l |= a.flags, a.return = t, a = a.sibling;
    return t.subtreeFlags |= l, t.childLanes = n, e;
  }
  function qv(t, e, n) {
    var l = e.pendingProps;
    switch (sc(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return _t(e), null;
      case 1:
        return _t(e), null;
      case 3:
        return n = e.stateNode, l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), On(zt), Hl(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (t === null || t.child === null) && (ta(e) ? Mn(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, oc())), _t(e), null;
      case 26:
        var a = e.type, u = e.memoizedState;
        return t === null ? (Mn(e), u !== null ? (_t(e), dd(e, u)) : (_t(e), Wc(
          e,
          a,
          null,
          l,
          n
        ))) : u ? u !== t.memoizedState ? (Mn(e), _t(e), dd(e, u)) : (_t(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== l && Mn(e), _t(e), Wc(
          e,
          a,
          t,
          l,
          n
        )), null;
      case 27:
        if (Lu(e), n = Dn.current, a = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && Mn(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(o(166));
            return _t(e), e.subtreeFlags &= -33554433, null;
          }
          t = We.current, ta(e) ? Zf(e) : (t = Dg(a, l, n), e.stateNode = t, Mn(e));
        }
        return _t(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Lu(e), a = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && Mn(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(o(166));
            return _t(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = We.current, ta(e))
            Zf(e);
          else {
            var c = Su(
              Dn.current
            );
            switch (u) {
              case 1:
                u = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  a
                );
                break;
              case 2:
                u = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  a
                );
                break;
              default:
                switch (a) {
                  case "svg":
                    u = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      a
                    );
                    break;
                  case "math":
                    u = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
                    );
                    break;
                  case "script":
                    u = c.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof l.is == "string" ? c.createElement("select", {
                      is: l.is
                    }) : c.createElement("select"), l.multiple ? u.multiple = !0 : l.size && (u.size = l.size);
                    break;
                  default:
                    u = typeof l.is == "string" ? c.createElement(a, { is: l.is }) : c.createElement(a);
                }
            }
            u[Zt] = e, u[fe] = l;
            t: for (c = e.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                u.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === e) break t;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === e)
                  break t;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            e.stateNode = u;
            t: switch (Ft(u, a, l), a) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break t;
              case "img":
                l = !0;
                break t;
              default:
                l = !1;
            }
            l && Mn(e);
          }
        }
        return _t(e), e.subtreeFlags &= -33554433, Wc(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          n
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== l && Mn(e);
        else {
          if (typeof l != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = Dn.current, ta(e)) {
            if (t = e.stateNode, n = e.memoizedProps, l = null, a = Lt, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  l = a.memoizedProps;
              }
            t[Zt] = e, t = !!(t.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || hg(t.nodeValue, n)), t || Vn(e, !0);
          } else
            t = Su(t).createTextNode(
              l
            ), t[Zt] = e, e.stateNode = t;
        }
        return _t(e), null;
      case 31:
        if (n = e.memoizedState, t === null || t.memoizedState !== null) {
          if (l = ta(e), n !== null) {
            if (t === null) {
              if (!l) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[Zt] = e;
            } else
              vl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            _t(e), t = !1;
          } else
            n = oc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), t = !0;
          if (!t)
            return e.flags & 256 ? (Re(e), e) : (Re(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return _t(e), null;
      case 13:
        if (l = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (a = ta(e), l !== null && l.dehydrated !== null) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (a = e.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(o(317));
              a[Zt] = e;
            } else
              vl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            _t(e), a = !1;
          } else
            a = oc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return e.flags & 256 ? (Re(e), e) : (Re(e), null);
        }
        return Re(e), (e.flags & 128) !== 0 ? (e.lanes = n, e) : (n = l !== null, t = t !== null && t.memoizedState !== null, n && (l = e.child, a = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (a = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== a && (l.flags |= 2048)), n !== t && n && (e.child.flags |= 8192), Ui(e, e.updateQueue), _t(e), null);
      case 4:
        return Hl(), t === null && Uo(e.stateNode.containerInfo), e.flags |= 67108864, _t(e), null;
      case 10:
        return On(e.type), _t(e), null;
      case 19:
        if (Ac(e), l = e.memoizedState, l === null) return _t(e), null;
        if (a = (e.flags & 128) !== 0, u = l.rendering, u === null)
          if (a) su(l, !1);
          else {
            if (wt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = bi(t), u !== null) {
                  for (e.flags |= 128, su(l, !1), t = u.updateQueue, e.updateQueue = t, Ui(e, t), e.subtreeFlags = 0, t = n, n = e.child; n !== null; )
                    Vf(n, t), n = n.sibling;
                  return nu(
                    e,
                    Jt.current & 1 | 2
                  ), nt && An(e, l.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            l.tail !== null && Ee() > ki && (e.flags |= 128, a = !0, su(l, !1), e.lanes = 4194304);
          }
        else {
          if (!a)
            if (t = bi(u), t !== null) {
              if (e.flags |= 128, a = !0, t = t.updateQueue, e.updateQueue = t, Ui(e, t), su(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !nt)
                return _t(e), null;
            } else
              2 * Ee() - l.renderingStartTime > ki && n !== 536870912 && (e.flags |= 128, a = !0, su(l, !1), e.lanes = 4194304);
          l.isBackwards ? (u.sibling = e.child, e.child = u) : (t = l.last, t !== null ? t.sibling = u : e.child = u, l.last = u);
        }
        if (l.tail !== null) {
          t = l.tail;
          t: {
            for (n = t; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break t;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return l.rendering = t, l.tail = t.sibling, l.renderingStartTime = Ee(), t.sibling = null, u = Jt.current, u = a ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !n || nt ? nu(e, u) : (n = u, Et(Kt, e), Et(Jt, n), te === null && (te = e)), nt && An(e, l.treeForkCount), t;
        }
        return _t(e), null;
      case 22:
      case 23:
        return Re(e), Tc(), l = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (e.flags |= 8192) : l && (e.flags |= 8192), l ? (n & 536870912) !== 0 && (e.flags & 128) === 0 && (_t(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : _t(e), n = e.updateQueue, n !== null && Ui(e, n.retryQueue), n = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), l = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), l !== n && (e.flags |= 2048), t !== null && Xt(El), null;
      case 24:
        return n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), On(zt), _t(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, _t(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function Dv(t, e) {
    switch (sc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return On(zt), Hl(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Lu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Re(e), e.alternate === null)
            throw Error(o(340));
          vl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Re(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          vl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Ac(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Hl(), null;
      case 10:
        return On(e.type), null;
      case 22:
      case 23:
        return Re(e), Tc(), t !== null && Xt(El), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return On(zt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function gd(t, e) {
    switch (sc(e), e.tag) {
      case 3:
        On(zt), Hl();
        break;
      case 26:
      case 27:
      case 5:
        Lu(e);
        break;
      case 4:
        Hl();
        break;
      case 31:
        e.memoizedState !== null && Re(e);
        break;
      case 13:
        Re(e);
        break;
      case 19:
        Ac(e);
        break;
      case 10:
        On(e.type);
        break;
      case 22:
      case 23:
        Re(e), Tc(), t !== null && Xt(El);
        break;
      case 24:
        On(zt);
    }
  }
  function cu(t, e) {
    try {
      var n = e.updateQueue, l = n !== null ? n.lastEffect : null;
      if (l !== null) {
        var a = l.next;
        n = a;
        do {
          if ((n.tag & t) === t) {
            l = void 0;
            var u = n.create, c = n.inst;
            l = u(), c.destroy = l;
          }
          n = n.next;
        } while (n !== a);
      }
    } catch (f) {
      St(e, e.return, f);
    }
  }
  function $n(t, e, n) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        l = u;
        do {
          if ((l.tag & t) === t) {
            var c = l.inst, f = c.destroy;
            if (f !== void 0) {
              c.destroy = void 0, a = e;
              var g = n, p = f;
              try {
                p();
              } catch (O) {
                St(
                  a,
                  g,
                  O
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (O) {
      St(e, e.return, O);
    }
  }
  function yd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        ah(e, n);
      } catch (l) {
        St(t, t.return, l);
      }
    }
  }
  function md(t, e, n) {
    n.props = Rl(
      t.type,
      t.memoizedProps
    ), n.state = t.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (l) {
      St(t, e, l);
    }
  }
  function nn(t, e) {
    try {
      var n = t.ref;
      if (n !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var l = t.stateNode;
            break;
          case 30:
            var a = t.stateNode, u = pn(t.memoizedProps, a);
            (a.ref === null || a.ref.name !== u) && (a.ref = Ag(u)), l = a.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var c = new qe(t);
              A(
                t.child,
                !1,
                A0,
                c,
                void 0,
                void 0
              ), t.stateNode = c;
            }
            l = t.stateNode;
            break;
          default:
            l = t.stateNode;
        }
        typeof n == "function" ? t.refCleanup = n(l) : n.current = l;
      }
    } catch (f) {
      St(t, e, f);
    }
  }
  function $t(t, e) {
    var n = t.ref, l = t.refCleanup;
    if (n !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (a) {
          St(t, e, a);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (a) {
          St(t, e, a);
        }
      else n.current = null;
  }
  function xi(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var n = 0; n < e.length; n++)
        Mg(
          t.stateNode,
          e[n]
        );
  }
  function vd(t) {
    for (var e = t.return; e !== null && (to(e) && Mg(t.stateNode, e.stateNode), !Pc(e)); )
      e = e.return;
  }
  function ou(t) {
    for (var e = t.return; e !== null && (to(e) && _0(t.stateNode, e.stateNode), !Pc(e)); )
      e = e.return;
  }
  function Pc(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function to(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function eo(t) {
    var e = t.type, n = t.memoizedProps, l = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && l.focus();
          break t;
        case "img":
          n.src ? l.src = n.src : n.srcSet && (l.srcset = n.srcSet);
      }
    } catch (a) {
      St(t, t.return, a);
    }
  }
  function no(t, e, n) {
    try {
      var l = t.stateNode;
      u0(l, t.type, n, e), l[fe] = e;
    } catch (a) {
      St(t, t.return, a);
    }
  }
  function Sd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && nl(t.type) || t.tag === 4;
  }
  function lo(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Sd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && nl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function ao(t, e, n, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, e ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(a, e) : (e = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, e.appendChild(a), n = n._reactRootContainer, n != null || e.onclick !== null || (e.onclick = Pe)), xi(t, l), ht = !0;
    else if (a !== 4 && (a === 27 && (xi(t, l), l = null, nl(t.type) && (n = t.stateNode, e = null)), t = t.child, t !== null))
      for (ao(
        t,
        e,
        n,
        l
      ), t = t.sibling; t !== null; )
        ao(
          t,
          e,
          n,
          l
        ), t = t.sibling;
  }
  function Qi(t, e, n, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, e ? n.insertBefore(a, e) : n.appendChild(a), xi(t, l), ht = !0;
    else if (a !== 4 && (a === 27 && (xi(t, l), l = null, nl(t.type) && (n = t.stateNode)), t = t.child, t !== null))
      for (Qi(
        t,
        e,
        n,
        l
      ), t = t.sibling; t !== null; )
        Qi(
          t,
          e,
          n,
          l
        ), t = t.sibling;
  }
  function bd(t) {
    var e = t.stateNode, n = t.memoizedProps;
    try {
      for (var l = t.type, a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      Ft(e, l, n), e[Zt] = t, e[fe] = n;
    } catch (u) {
      St(t, t.return, u);
    }
  }
  var Bi = !1, we = null;
  function pd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Bi = !0);
  }
  var ln = null;
  function Td() {
    var t = ln;
    return ln = null, t;
  }
  var de = 0;
  function ca(t, e, n, l, a) {
    return de = 0, Ed(
      t.child,
      e,
      n,
      l,
      a
    );
  }
  function Ed(t, e, n, l, a) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (l !== null) {
          var f = jo(c);
          l.push(f), f.view && (u = !0);
        } else
          u || jo(c).view && (u = !0);
        Bi = !0, Tg(
          c,
          de === 0 ? e : e + "_" + de,
          n
        ), de++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && a || Ed(
        t.child,
        e,
        n,
        l,
        a
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function an(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Eg(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || an(
        t.child,
        e
      )), t = t.sibling;
  }
  function Hi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Hi(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(o(544));
          var n = e.name;
          e = Tn(e.default, e.share), e !== "none" && (ca(
            t,
            n,
            e,
            null,
            !1
          ) || an(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function uo(t, e) {
    if (t.tag === 30) {
      var n = t.stateNode, l = t.memoizedProps, a = pn(l, n), u = Tn(
        l.default,
        n.paired ? l.share : l.enter
      );
      u !== "none" ? ca(t, a, u, null, !1) ? (Hi(t), n.paired || e || ma(t, l.onEnter)) : an(t.child, !1) : Hi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        uo(t, e), t = t.sibling;
    else Hi(t);
  }
  function io(t) {
    if (we !== null && we.size !== 0) {
      var e = we;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var n = t.memoizedProps, l = n.name;
              if (l != null && l !== "auto") {
                var a = e.get(l);
                if (a !== void 0) {
                  var u = Tn(
                    n.default,
                    n.share
                  );
                  if (u !== "none" && (ca(
                    t,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, a.paired = u, u.paired = a, ma(t, n.onShare)) : an(t.child, !1)), e.delete(l), e.size === 0) break;
                }
              }
            }
            io(t);
          }
          t = t.sibling;
        }
    }
  }
  function so(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, n = pn(e, t.stateNode), l = we !== null ? we.get(n) : void 0, a = Tn(
        e.default,
        l !== void 0 ? e.share : e.exit
      );
      a !== "none" && (ca(t, n, a, null, !1) ? l !== void 0 ? (a = t.stateNode, l.paired = a, a.paired = l, we.delete(n), ma(t, e.onShare)) : ma(t, e.onExit) : an(t.child, !1)), we !== null && io(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        so(t), t = t.sibling;
    else
      we !== null && io(t);
  }
  function Ad(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, n = pn(e, t.stateNode);
        e = Tn(e.default, e.update), t.flags &= -5, e !== "none" && ca(
          t,
          n,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Ad(t);
      t = t.sibling;
    }
  }
  function co(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, an(t.child, !1));
          }
          co(t);
        }
        t = t.sibling;
      }
  }
  function Li(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, an(t.child, !1), co(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Li(t), t = t.sibling;
    else co(t);
  }
  function _d(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? an(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && _d(t), t = t.sibling;
  }
  function oo(t, e, n, l, a, u, c) {
    for (var f = !1; e !== null; ) {
      if (e.tag === 5) {
        var g = e.stateNode;
        if (u !== null && de < u.length) {
          var p = u[de], O = jo(g);
          (p.view || O.view) && (f = !0);
          var w;
          if (w = (t.flags & 4) === 0)
            if (O.clip) w = !0;
            else {
              w = p.rect;
              var S = O.rect;
              w = w.y !== S.y || w.x !== S.x || w.height !== S.height || w.width !== S.width;
            }
          w && (t.flags |= 4), O.abs ? O = !p.abs : (p = p.rect, O = O.rect, O = p.height !== O.height || p.width !== O.width), O && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Tg(
          g,
          de === 0 ? n : n + "_" + de,
          a
        ), f && (t.flags & 4) !== 0 || (ln === null && (ln = []), ln.push(
          g,
          de === 0 ? l : l + "_" + de,
          e.memoizedProps
        )), de++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c ? t.flags |= e.flags & 32 : oo(
        t,
        e.child,
        n,
        l,
        a,
        u,
        c
      ) && (f = !0));
      e = e.sibling;
    }
    return f;
  }
  function Od(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var n = t.memoizedProps, l = t.stateNode, a = pn(n, l), u = Tn(n.default, n.update), c;
        c = t.memoizedState, t.memoizedState = null, l = t;
        var f = t.child;
        de = 0, a = oo(
          l,
          f,
          a,
          a,
          u,
          c,
          !1
        ), (t.flags & 4) !== 0 && a && ma(t, n.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Od(t);
      t = t.sibling;
    }
  }
  var Vt = !1, yt = !1, un = !1, ro = !1, Cd = typeof WeakSet == "function" ? WeakSet : Set, Yt = null, sn = !1, ru = !1, Vi = !1, fo = !1;
  function Uv(t, e, n) {
    if (t = t.containerInfo, Bo = Ca, t = Nf(t), Is(t)) {
      if ("selectionStart" in t)
        var l = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          l = (l = t.ownerDocument) && l.defaultView || window;
          var a = l.getSelection && l.getSelection();
          if (a && a.rangeCount !== 0) {
            l = a.anchorNode;
            var u = a.anchorOffset, c = a.focusNode;
            a = a.focusOffset;
            try {
              l.nodeType, c.nodeType;
            } catch {
              l = null;
              break t;
            }
            var f = 0, g = -1, p = -1, O = 0, w = 0, S = t, E = null;
            e: for (; ; ) {
              for (var U; S !== l || u !== 0 && S.nodeType !== 3 || (g = f + u), S !== c || a !== 0 && S.nodeType !== 3 || (p = f + a), S.nodeType === 3 && (f += S.nodeValue.length), (U = S.firstChild) !== null; )
                E = S, S = U;
              for (; ; ) {
                if (S === t) break e;
                if (E === l && ++O === u && (g = f), E === c && ++w === a && (p = f), (U = S.nextSibling) !== null) break;
                S = E, E = S.parentNode;
              }
              S = U;
            }
            l = g === -1 || p === -1 ? null : { start: g, end: p };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Ho = { focusedElem: t, selectionRange: l }, Ca = !1, n = (n & 335544064) === n, Yt = e, e = n ? 9270 : 1024; Yt !== null; ) {
      if (t = Yt, n && (l = t.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          n && so(l[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        n && pd(t), Yi(n);
      else {
        if (t.tag === 22) {
          if (l = t.alternate, t.memoizedState !== null) {
            l !== null && l.memoizedState === null && n && so(l), Yi(n);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            n && pd(t), Yi(n);
            continue;
          }
        }
        l = t.child, (t.subtreeFlags & e) !== 0 && l !== null ? (l.return = t, Yt = l) : (n && Ad(t), Yi(n));
      }
    }
    we = null;
  }
  function Yi(t) {
    for (; Yt !== null; ) {
      var e = Yt, n = t, l = e.alternate, a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && l !== null) {
            n = void 0, a = l.memoizedProps, l = l.memoizedState;
            var u = e.stateNode;
            try {
              var c = Rl(
                e.type,
                a
              );
              n = u.getSnapshotBeforeUpdate(
                c,
                l
              ), u.__reactInternalSnapshotBeforeUpdate = n;
            } catch (f) {
              St(e, e.return, f);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (l = e.stateNode.containerInfo, n = l.nodeType, n === 9)
              Zo(l);
            else if (n === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Zo(l);
                  break;
                default:
                  l.textContent = "";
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
          n && l !== null && (n = pn(
            l.memoizedProps,
            l.stateNode
          ), a = e.memoizedProps, a = Tn(a.default, a.update), a !== "none" && ca(
            l,
            n,
            a,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(o(163));
      }
      if (l = e.sibling, l !== null) {
        l.return = e.return, Yt = l;
        break;
      }
      Yt = e.return;
    }
  }
  function Rd(t, e, n) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        cn(t, n), l & 4 && cu(5, n);
        break;
      case 1:
        if (cn(t, n), l & 4)
          if (t = n.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (c) {
              St(n, n.return, c);
            }
          else {
            var a = Rl(
              n.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                a,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              St(
                n,
                n.return,
                c
              );
            }
          }
        l & 64 && yd(n), l & 512 && nn(n, n.return);
        break;
      case 3:
        if (cn(t, n), l & 64 && (t = n.updateQueue, t !== null)) {
          if (e = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                e = n.child.stateNode;
                break;
              case 1:
                e = n.child.stateNode;
            }
          try {
            ah(t, e);
          } catch (c) {
            St(n, n.return, c);
          }
        }
        break;
      case 27:
        e === null && l & 4 && bd(n);
      case 26:
      case 5:
        cn(t, n), e === null && l & 4 && eo(n), l & 512 && nn(n, n.return);
        break;
      case 12:
        cn(t, n);
        break;
      case 31:
        cn(t, n), l & 4 && zd(t, n);
        break;
      case 13:
        cn(t, n), l & 4 && qd(t, n), l & 64 && (t = n.memoizedState, t !== null && (t = t.dehydrated, t !== null && (n = kv.bind(
          null,
          n
        ), R0(t, n))));
        break;
      case 22:
        if (l = n.memoizedState !== null || Vt, !l) {
          var u = e !== null && e.memoizedState !== null || yt;
          e = Vt, a = yt, Vt = l, (yt = u) && !a ? (l = 2, (n.subtreeFlags & 8772) !== 0 && (l |= 1), Ke(
            t,
            n,
            l
          )) : cn(t, n), Vt = e, yt = a;
        }
        break;
      case 30:
        cn(t, n), l & 512 && nn(n, n.return);
        break;
      case 7:
        l & 512 && nn(n, n.return);
      default:
        cn(t, n);
    }
  }
  function ho(t, e) {
    for (t = t.child; t !== null; )
      wd(t, e), t = t.sibling;
  }
  function wd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var n = t.stateNode;
          if (e) {
            var l = n.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var a = t.stateNode, u = t.memoizedProps.style, c = u != null && u.hasOwnProperty("display") ? u.display : null;
            a.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (g) {
          St(t, t.return, g);
        }
        go(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, ht = !0;
        } catch (g) {
          St(t, t.return, g);
        }
        break;
      case 18:
        try {
          var f = t.stateNode;
          e ? pg(f, !0) : pg(t.stateNode, !1);
        } catch (g) {
          St(t, t.return, g);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && ho(t, e);
        break;
      default:
        ho(t, e);
    }
  }
  function go(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var n = t, l = e;
          switch (n.tag) {
            case 4:
              wd(n, l);
              break t;
            case 22:
              n.memoizedState === null && go(n, l);
              break t;
            default:
              go(n, l);
          }
        }
        t = t.sibling;
      }
  }
  function Md(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Md(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && ku(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ot = null, ge = !1;
  function Ze(t, e, n) {
    for (n = n.child; n !== null; )
      Nd(t, e, n), n = n.sibling;
  }
  function Nd(t, e, n) {
    if (Ae && typeof Ae.onCommitFiberUnmount == "function")
      try {
        Ae.onCommitFiberUnmount(Da, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        yt || $t(n, e), Ze(
          t,
          e,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !yt && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        yt || $t(n, e), ou(n);
        var l = Ot, a = ge;
        nl(n.type) && (Ot = n.stateNode, ge = !1), Ze(
          t,
          e,
          n
        ), Ug(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Ot = l, ge = a;
        break;
      case 5:
        yt || $t(n, e), ou(n);
      case 6:
        if (n.tag === 6 && ou(n), l = Ot, a = ge, Ot = null, Ze(
          t,
          e,
          n
        ), Ot = l, ge = a, Ot !== null)
          if (ge)
            try {
              (Ot.nodeType === 9 ? Ot.body : Ot.nodeName === "HTML" ? Ot.ownerDocument.body : Ot).removeChild(n.stateNode), ht = !0;
            } catch (u) {
              St(
                n,
                e,
                u
              );
            }
          else
            try {
              Ot.removeChild(n.stateNode), ht = !0;
            } catch (u) {
              St(
                n,
                e,
                u
              );
            }
        break;
      case 18:
        Ot !== null && (ge ? (t = Ot, bg(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          n.stateNode
        ), Ra(t)) : bg(Ot, n.stateNode));
        break;
      case 4:
        l = Ot, a = ge, Ot = n.stateNode.containerInfo, ge = !0, Ze(
          t,
          e,
          n
        ), Ot = l, ge = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        $n(2, n, e), yt || $n(4, n, e), Ze(
          t,
          e,
          n
        );
        break;
      case 1:
        yt || ($t(n, e), l = n.stateNode, typeof l.componentWillUnmount == "function" && md(
          n,
          e,
          l
        )), Ze(
          t,
          e,
          n
        );
        break;
      case 21:
        Ze(
          t,
          e,
          n
        );
        break;
      case 22:
        yt = (l = yt) || n.memoizedState !== null, Ze(
          t,
          e,
          n
        ), yt = l;
        break;
      case 30:
        $t(n, e), Ze(
          t,
          e,
          n
        );
        break;
      case 7:
        yt || $t(n, e), Ze(
          t,
          e,
          n
        );
        break;
      default:
        Ze(
          t,
          e,
          n
        );
    }
  }
  function zd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Ra(t);
      } catch (n) {
        St(e, e.return, n);
      }
    }
  }
  function qd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Ra(t);
      } catch (n) {
        St(e, e.return, n);
      }
  }
  function xv(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Cd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Cd()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function ji(t, e) {
    var n = xv(t);
    e.forEach(function(l) {
      if (!n.has(l)) {
        n.add(l);
        var a = Kv.bind(null, t, l);
        l.then(a, a);
      }
    });
  }
  function se(t, e, n) {
    var l = e.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var u = l[a], c = t, f = e, g = f;
        t: for (; g !== null; ) {
          switch (g.tag) {
            case 27:
              if (nl(g.type)) {
                Ot = g.stateNode, ge = !1;
                break t;
              }
              break;
            case 5:
              Ot = g.stateNode, ge = !1;
              break t;
            case 3:
            case 4:
              Ot = g.stateNode.containerInfo, ge = !0;
              break t;
          }
          g = g.return;
        }
        if (Ot === null) throw Error(o(160));
        Nd(c, f, u), Ot = null, ge = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Dd(e, t, n), e = e.sibling;
  }
  var ke = null;
  function Dd(t, e, n) {
    var l = t.alternate, a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a & 4 && (l = t.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var u = 0; u < l.length; u++) {
            var c = l[u];
            c.ref.impl = c.nextImpl;
          }
        se(e, t, n), ce(t), a & 4 && ($n(3, t, t.return), cu(3, t), $n(5, t, t.return));
        break;
      case 1:
        se(e, t, n), ce(t), a & 512 && (yt || l === null || $t(l, l.return)), a & 64 && Vt && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (n = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = n === null ? e : n.concat(e))));
        break;
      case 26:
        if (u = ke, se(e, t, n), ce(t), a & 512 && (yt || l === null || $t(l, l.return)), a & 4)
          if (a = l !== null ? l.memoizedState : null, n = t.memoizedState, l === null)
            if (n === null)
              if (t.stateNode === null)
                if (Vt)
                  t.stateNode = mg(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, n = t.memoizedProps, a = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        l = a.getElementsByTagName("title")[0], (!l || l[Qa] || l[Zt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = a.createElement(e), a.head.insertBefore(
                          l,
                          a.querySelector("head > title")
                        )), Ft(l, e, n), l[Zt] = t, Ht(l), e = l;
                        break t;
                      case "link":
                        if (u = Vg(
                          "link",
                          "href",
                          a
                        ).get(e + (n.href || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (l = u[c], l.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && l.getAttribute("rel") === (n.rel == null ? null : n.rel) && l.getAttribute("title") === (n.title == null ? null : n.title) && l.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              u.splice(c, 1);
                              break e;
                            }
                        }
                        l = a.createElement(e), Ft(l, e, n), a.head.appendChild(l);
                        break;
                      case "meta":
                        if (u = Vg(
                          "meta",
                          "content",
                          a
                        ).get(e + (n.content || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (l = u[c], l.getAttribute("content") === (n.content == null ? null : "" + n.content) && l.getAttribute("name") === (n.name == null ? null : n.name) && l.getAttribute("property") === (n.property == null ? null : n.property) && l.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && l.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              u.splice(c, 1);
                              break e;
                            }
                        }
                        l = a.createElement(e), Ft(l, e, n), a.head.appendChild(l);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    l[Zt] = t, Ht(l), e = l;
                  }
                  t.stateNode = e;
                }
              else
                Vt || Wo(u, t.type, t.stateNode);
            else
              t.stateNode = Lg(
                u,
                n,
                t.memoizedProps
              );
          else
            a !== n ? (a === null ? (e = l.stateNode, e === null || yt || e.parentNode.removeChild(e)) : a.count--, n === null ? Vt || Wo(u, t.type, t.stateNode) : Lg(u, n, t.memoizedProps)) : n === null && t.stateNode !== null && no(
              t,
              t.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        se(e, t, n), ce(t), a & 512 && (yt || l === null || $t(l, l.return)), l !== null && a & 4 && no(
          t,
          t.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = un, un = !1, se(e, t, n), un = u, ce(t), a & 512 && (yt || l === null || $t(l, l.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Xl(e, ""), ht = !0;
          } catch (O) {
            St(t, t.return, O);
          }
        }
        a & 4 && t.stateNode != null && (e = t.memoizedProps, no(
          t,
          e,
          l !== null ? l.memoizedProps : e
        )), a & 1024 && (ro = !0);
        break;
      case 6:
        if (se(e, t, n), ce(t), a & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, n = t.stateNode;
          try {
            n.nodeValue = e, ht = !0;
          } catch (O) {
            St(t, t.return, O);
          }
        }
        break;
      case 3:
        if (ht = !1, ls = null, u = ke, ke = bu(e.containerInfo), se(e, t, n), ke = u, ce(t), a & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Ra(e.containerInfo);
          } catch (O) {
            St(t, t.return, O);
          }
        ro && (ro = !1, Ud(t)), ht = !1;
        break;
      case 4:
        a = un, un = Vt, l = Pr(), u = ke, ke = bu(
          t.stateNode.containerInfo
        ), se(e, t, n), ce(t), ke = u, ht && ru && (Vi = !0), ht = l, un = a;
        break;
      case 12:
        se(e, t, n), ce(t);
        break;
      case 31:
        se(e, t, n), ce(t), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ji(t, e)));
        break;
      case 13:
        se(e, t, n), ce(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Zi = Ee()), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ji(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, c = l !== null && l.memoizedState !== null;
        var f = Vt, g = yt, p = un;
        Vt = f || u, un = p || u, yt = g || c, se(e, t, n), yt = g, un = p, Vt = f, ce(t), a & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || l === null || c || Vt || yt || (e = c || yt, n = Vt, l = yt, Vt = u || Vt, yt = e, Fn(t, 2), Vt = n, yt = l), !u && un || ho(t, u)), a & 4 && (e = t.updateQueue, e !== null && (n = e.retryQueue, n !== null && (e.retryQueue = null, ji(t, n))));
        break;
      case 19:
        se(e, t, n), ce(t), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, ji(t, e)));
        break;
      case 30:
        a & 512 && (yt || l === null || $t(l, l.return)), a = Pr(), u = ru, c = (n & 335544064) === n, f = t.memoizedProps, ru = c && Tn(
          f.default,
          f.update
        ) !== "none", se(e, t, n), ce(t), c && l !== null && ht && (t.flags |= 4), ru = u, ht = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (yt || l === null || $t(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = t);
      default:
        se(e, t, n), ce(t);
    }
  }
  function ce(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, l = t.return; l !== null; ) {
          if (Sd(l)) {
            n = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var a = t.return; a !== null; ) {
          if (to(a)) {
            var u = a.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (Pc(a)) break;
          a = a.return;
        }
        var c = l;
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var f = n.stateNode, g = lo(t);
            Qi(
              t,
              g,
              f,
              c
            );
            break;
          case 5:
            var p = n.stateNode;
            n.flags & 32 && (Xl(p, ""), n.flags &= -33);
            var O = lo(t);
            Qi(
              t,
              O,
              p,
              c
            );
            break;
          case 3:
          case 4:
            var w = n.stateNode.containerInfo, S = lo(t);
            ao(
              t,
              S,
              w,
              c
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (E) {
        St(t, t.return, E);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Ud(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Ud(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Ca = !0, e.reset(), Ca = !1), t = t.sibling;
      }
  }
  function oa(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        xd(e, t), e = e.sibling;
    else Od(e);
  }
  function xd(t, e) {
    var n = t.alternate;
    if (n === null) uo(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (fo = sn = !1, Td(), oa(e, t), !sn && !Vi) {
            if (t = ln, t !== null)
              for (var l = 0; l < t.length; l += 3) {
                n = t[l];
                var a = t[l + 1];
                Eg(n, t[l + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + a + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), fo = !0;
          }
          ln = null;
          break;
        case 5:
          oa(e, t);
          break;
        case 4:
          l = sn, sn = !1, oa(e, t), sn && (Vi = !0), sn = l;
          break;
        case 22:
          t.memoizedState === null && (n.memoizedState !== null ? uo(t, !1) : oa(e, t));
          break;
        case 30:
          l = sn, a = Td(), sn = !1, oa(e, t), sn && (t.flags |= 4);
          var u = t.memoizedProps, c = t.stateNode;
          e = pn(u, c), c = pn(n.memoizedProps, c);
          var f = Tn(u.default, u.update);
          f === "none" ? e = !1 : (u = n.memoizedState, n.memoizedState = null, n = t.child, de = 0, e = oo(
            t,
            n,
            e,
            c,
            f,
            u,
            !0
          ), de !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (ma(
            t,
            t.memoizedProps.onUpdate
          ), ln = a) : a !== null && (a.push.apply(a, ln), ln = a), sn = (t.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          oa(e, t);
      }
  }
  function cn(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Rd(t, e.alternate, e), e = e.sibling;
  }
  function Fn(t, e) {
    for (t = t.child; t !== null; ) {
      var n = t, l = e;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          $n(4, n, n.return), Fn(
            n,
            l
          );
          break;
        case 1:
          $t(n, n.return);
          var a = n.stateNode;
          typeof a.componentWillUnmount == "function" && md(
            n,
            n.return,
            a
          ), Fn(
            n,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && Ug(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          $t(n, n.return), n.tag !== 5 && n.tag !== 27 || ou(n), Fn(
            n,
            l
          );
          break;
        case 6:
          ou(n);
          break;
        case 26:
          $t(n, n.return), a = n.stateNode, n.memoizedState !== null || a === null || yt || a.parentNode.removeChild(a), Fn(
            n,
            l
          );
          break;
        case 22:
          n.memoizedState === null && Fn(
            n,
            l
          );
          break;
        case 30:
          $t(n, n.return), Fn(
            n,
            l
          );
          break;
        case 7:
          $t(n, n.return);
        default:
          Fn(
            n,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Ke(t, e, n) {
    for (n = (e.subtreeFlags & 8772) !== 0 ? n : n & -2, e = e.child; e !== null; ) {
      var l = e.alternate, a = t, u = e, c = u.flags, f = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Ke(
            a,
            u,
            n
          ), cu(4, u);
          break;
        case 1:
          if (Ke(
            a,
            u,
            n
          ), l = u, a = l.stateNode, typeof a.componentDidMount == "function")
            try {
              a.componentDidMount();
            } catch (O) {
              St(l, l.return, O);
            }
          if (l = u, a = l.updateQueue, a !== null) {
            var g = l.stateNode;
            try {
              var p = a.shared.hiddenCallbacks;
              if (p !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < p.length; a++)
                  lh(p[a], g);
            } catch (O) {
              St(l, l.return, O);
            }
          }
          f && c & 64 && yd(u), nn(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && bd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || vd(u), Ke(
            a,
            u,
            n
          ), f && l === null && c & 4 && eo(u), nn(u, u.return);
          break;
        case 6:
          vd(u);
          break;
        case 26:
          g = u.stateNode, u.memoizedState !== null || g === null || Vt || Wo(
            bu(g.ownerDocument),
            u.type,
            g
          ), Ke(
            a,
            u,
            n
          ), f && l === null && c & 4 && eo(u), nn(u, u.return);
          break;
        case 12:
          Ke(
            a,
            u,
            n
          );
          break;
        case 31:
          Ke(
            a,
            u,
            n
          ), f && c & 4 && zd(a, u);
          break;
        case 13:
          Ke(
            a,
            u,
            n
          ), f && c & 4 && qd(a, u);
          break;
        case 22:
          u.memoizedState === null && Ke(
            a,
            u,
            n
          ), nn(u, u.return);
          break;
        case 30:
          Ke(
            a,
            u,
            n
          ), nn(u, u.return);
          break;
        case 7:
          nn(u, u.return);
        default:
          Ke(
            a,
            u,
            n
          );
      }
      e = e.sibling;
    }
  }
  function yo(t, e) {
    var n = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== n && (t != null && t.refCount++, n != null && $a(n));
  }
  function mo(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && $a(t));
  }
  function Le(t, e, n, l) {
    var a = (n & 335544064) === n;
    if (e.subtreeFlags & (a ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Qd(
          t,
          e,
          n,
          l
        ), e = e.sibling;
    else a && _d(e);
  }
  function Qd(t, e, n, l) {
    var a = (n & 335544064) === n;
    a && e.alternate === null && e.return !== null && e.return.alternate !== null && Li(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Le(
          t,
          e,
          n,
          l
        ), u & 2048 && cu(9, e);
        break;
      case 1:
        Le(
          t,
          e,
          n,
          l
        );
        break;
      case 3:
        Le(
          t,
          e,
          n,
          l
        ), a && fo && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && $a(u)));
        break;
      case 12:
        if (u & 2048) {
          Le(
            t,
            e,
            n,
            l
          ), u = e.stateNode;
          try {
            var c = e.memoizedProps, f = c.id, g = c.onPostCommit;
            typeof g == "function" && g(
              f,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (p) {
            St(e, e.return, p);
          }
        } else
          Le(
            t,
            e,
            n,
            l
          );
        break;
      case 31:
        Le(
          t,
          e,
          n,
          l
        );
        break;
      case 13:
        Le(
          t,
          e,
          n,
          l
        );
        break;
      case 23:
        break;
      case 22:
        c = e.stateNode, f = e.alternate, e.memoizedState !== null ? (a && f !== null && f.memoizedState === null && Li(f), c._visibility & 2 ? Le(
          t,
          e,
          n,
          l
        ) : fu(
          t,
          e
        )) : (a && f !== null && f.memoizedState !== null && Li(e), c._visibility & 2 ? Le(
          t,
          e,
          n,
          l
        ) : (c._visibility |= 2, ra(
          t,
          e,
          n,
          l,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && yo(f, e);
        break;
      case 24:
        Le(
          t,
          e,
          n,
          l
        ), u & 2048 && mo(e.alternate, e);
        break;
      case 30:
        a && (u = e.alternate, u !== null && (an(u.child, !0), an(e.child, !0))), Le(
          t,
          e,
          n,
          l
        );
        break;
      default:
        Le(
          t,
          e,
          n,
          l
        );
    }
  }
  function ra(t, e, n, l, a) {
    for (a = a && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, c = e, f = n, g = l, p = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          ra(
            u,
            c,
            f,
            g,
            a
          ), cu(8, c);
          break;
        case 23:
          break;
        case 22:
          var O = c.stateNode;
          c.memoizedState !== null ? O._visibility & 2 ? ra(
            u,
            c,
            f,
            g,
            a
          ) : fu(
            u,
            c
          ) : (O._visibility |= 2, ra(
            u,
            c,
            f,
            g,
            a
          )), a && p & 2048 && yo(
            c.alternate,
            c
          );
          break;
        case 24:
          ra(
            u,
            c,
            f,
            g,
            a
          ), a && p & 2048 && mo(c.alternate, c);
          break;
        default:
          ra(
            u,
            c,
            f,
            g,
            a
          );
      }
      e = e.sibling;
    }
  }
  function fu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var n = t, l = e, a = l.flags;
        switch (l.tag) {
          case 22:
            fu(n, l), a & 2048 && yo(
              l.alternate,
              l
            );
            break;
          case 24:
            fu(n, l), a & 2048 && mo(l.alternate, l);
            break;
          default:
            fu(n, l);
        }
        e = e.sibling;
      }
  }
  var wl = 8192;
  function Ml(t, e, n) {
    if (t.subtreeFlags & wl)
      for (t = t.child; t !== null; )
        Bd(
          t,
          e,
          n
        ), t = t.sibling;
  }
  function Bd(t, e, n) {
    switch (t.tag) {
      case 26:
        Ml(
          t,
          e,
          n
        ), t.flags & wl && (t.memoizedState !== null ? Y0(
          n,
          ke,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Xg(n, t)));
        break;
      case 5:
        Ml(
          t,
          e,
          n
        ), t.flags & wl && (t = t.stateNode, (e & 335544128) === e && Xg(n, t));
        break;
      case 3:
      case 4:
        var l = ke;
        ke = bu(t.stateNode.containerInfo), Ml(
          t,
          e,
          n
        ), ke = l;
        break;
      case 22:
        t.memoizedState === null && (l = t.alternate, l !== null && l.memoizedState !== null ? (l = wl, wl = 16777216, Ml(
          t,
          e,
          n
        ), wl = l) : Ml(
          t,
          e,
          n
        ));
        break;
      case 30:
        if ((t.flags & wl) !== 0 && (l = t.memoizedProps.name, l != null && l !== "auto")) {
          var a = t.stateNode;
          a.paired = null, we === null && (we = /* @__PURE__ */ new Map()), we.set(l, a);
        }
        Ml(
          t,
          e,
          n
        );
        break;
      default:
        Ml(
          t,
          e,
          n
        );
    }
  }
  function Hd(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function hu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var l = e[n];
          Yt = l, Vd(
            l,
            t
          );
        }
      Hd(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Ld(t), t = t.sibling;
  }
  function Ld(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        hu(t), t.flags & 2048 && $n(9, t, t.return);
        break;
      case 3:
        hu(t);
        break;
      case 12:
        hu(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Gi(t)) : hu(t);
        break;
      default:
        hu(t);
    }
  }
  function Gi(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var l = e[n];
          Yt = l, Vd(
            l,
            t
          );
        }
      Hd(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          $n(8, e, e.return), Gi(e);
          break;
        case 22:
          n = e.stateNode, n._visibility & 2 && (n._visibility &= -3, Gi(e));
          break;
        default:
          Gi(e);
      }
      t = t.sibling;
    }
  }
  function Vd(t, e) {
    for (; Yt !== null; ) {
      var n = Yt;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          $n(8, n, e);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var l = n.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          $a(n.memoizedState.cache);
      }
      if (l = n.child, l !== null) l.return = n, Yt = l;
      else
        t: for (n = t; Yt !== null; ) {
          l = Yt;
          var a = l.sibling, u = l.return;
          if (Md(l), l === n) {
            Yt = null;
            break t;
          }
          if (a !== null) {
            a.return = u, Yt = a;
            break t;
          }
          Yt = u;
        }
    }
  }
  var Qv = {
    getCacheForType: function(t) {
      var e = kt(zt), n = e.data.get(t);
      return n === void 0 && (n = t(), e.data.set(t, n)), n;
    },
    cacheSignal: function() {
      return kt(zt).controller.signal;
    }
  }, Bv = typeof WeakMap == "function" ? WeakMap : Map, gt = 0, Tt = null, at = null, it = 0, vt = 0, Me = null, In = !1, fa = !1, vo = !1, Nn = 0, wt = 0, Wn = 0, Nl = 0, Xi = 0, Ne = 0, ha = 0, du = null, ye = null, So = !1, Zi = 0, Yd = 0, ki = 1 / 0, Ki = null, Pn = null, Ct = 0, Je = null, zl = null, on = 0, bo = 0, po = null, jd = null, da = null, ga = null, ya = null, gu = 0, Ji = null;
  function ze() {
    return (gt & 2) !== 0 && it !== 0 ? it & -it : V.T !== null ? No() : Xr();
  }
  function Gd() {
    if (Ne === 0)
      if ((it & 536870912) === 0 || nt) {
        var t = ju;
        ju <<= 1, (ju & 3932160) === 0 && (ju = 262144), Ne = t;
      } else Ne = 536870912;
    return t = Kt.current, t !== null && (t.flags |= 32), Ne;
  }
  function ma(t, e) {
    if (e != null) {
      var n = t.stateNode, l = n.ref;
      l === null && (l = n.ref = Ag(
        pn(t.memoizedProps, n)
      )), ga === null && (ga = []), ga.push(e.bind(null, l));
    }
  }
  function me(t, e, n) {
    (t === Tt && (vt === 2 || vt === 9) || t.cancelPendingCommit !== null) && (va(t, 0), tl(
      t,
      it,
      Ne,
      !1
    )), xa(t, n), ((gt & 2) === 0 || t !== Tt) && (t === Tt && ((gt & 2) === 0 && (Nl |= n), wt === 4 && tl(
      t,
      it,
      Ne,
      !1
    )), rn(t));
  }
  function Xd(t, e, n) {
    if ((gt & 6) !== 0) throw Error(o(327));
    var l = !n && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Ua(t, e), a = l ? Vv(t, e) : Eo(t, e, !0), u = l;
    do {
      if (a === 0) {
        fa && !l && tl(t, e, 0, !1);
        break;
      } else {
        if (n = t.current.alternate, u && !Hv(n)) {
          a = Eo(t, e, !1), u = !1;
          continue;
        }
        if (a === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var c = 0;
          else
            c = t.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            e = c;
            t: {
              var f = t;
              a = du;
              var g = f.current.memoizedState.isDehydrated;
              if (g && (va(f, c).flags |= 256), c = Eo(
                f,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (vo && !g) {
                  f.errorRecoveryDisabledLanes |= u, Nl |= u, a = 4;
                  break t;
                }
                u = ye, ye = a, u !== null && (ye === null ? ye = u : ye.push.apply(
                  ye,
                  u
                ));
              }
              a = c;
            }
            if (u = !1, a !== 2) continue;
          }
        }
        if (a === 1) {
          va(t, 0), tl(t, e, 0, !0);
          break;
        }
        t: {
          switch (l = t, u = a, u) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              tl(
                l,
                e,
                Ne,
                !In
              );
              break t;
            case 2:
              ye = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (a = Zi + 300 - Ee(), 10 < a)) {
            if (tl(
              l,
              e,
              Ne,
              !In
            ), Xu(l, 0, !0) !== 0) break t;
            on = e, l.timeoutHandle = Yo(
              Zd.bind(
                null,
                l,
                n,
                ye,
                Ki,
                So,
                e,
                Ne,
                Nl,
                ha,
                In,
                u,
                "Throttled",
                -0,
                0
              ),
              a
            );
            break t;
          }
          Zd(
            l,
            n,
            ye,
            Ki,
            So,
            e,
            Ne,
            Nl,
            ha,
            In,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    rn(t);
  }
  function Zd(t, e, n, l, a, u, c, f, g, p, O, w, S, E) {
    t.timeoutHandle = -1;
    var U = e.subtreeFlags, B = (u & 335544064) === u;
    if (w = null, (B || U & 8192 || (U & 16785408) === 16785408) && (w = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Pe
    }, we = null, Bd(
      e,
      u,
      w
    ), B && (U = w, B = t.containerInfo, B = (B.nodeType === 9 ? B : B.ownerDocument).__reactViewTransition, B != null && (U.count++, U.waitingForViewTransition = !0, U = Eu.bind(U), B.finished.then(U, U))), U = (u & 62914560) === u ? Zi - Ee() : (u & 4194048) === u ? Yd - Ee() : 0, U = j0(
      w,
      U
    ), U !== null)) {
      on = u, t.cancelPendingCommit = U(
        Pd.bind(
          null,
          t,
          e,
          u,
          n,
          l,
          a,
          c,
          f,
          g,
          p,
          O,
          w,
          null,
          S,
          E
        )
      ), tl(t, u, c, !p);
      return;
    }
    Pd(
      t,
      e,
      u,
      n,
      l,
      a,
      c,
      f,
      g,
      p,
      O,
      w
    );
  }
  function Hv(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var l = 0; l < n.length; l++) {
          var a = n[l], u = a.getSnapshot;
          a = a.value;
          try {
            if (!Ce(u(), a)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = e.child, e.subtreeFlags & 16384 && n !== null)
        n.return = e, e = n;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function tl(t, e, n, l) {
    e = Lr(t, e), e &= ~Xi, e &= ~Nl, t.suspendedLanes |= e, t.pingedLanes &= ~e, l && (t.warmLanes |= e), l = t.expirationTimes;
    for (var a = e; 0 < a; ) {
      var u = 31 - _e(a), c = 1 << u;
      l[u] = -1, a &= ~c;
    }
    n !== 0 && Yr(t, n, e);
  }
  function $i() {
    return (gt & 6) === 0 ? (yu(0), !1) : !0;
  }
  function To() {
    if (at !== null) {
      if (vt === 0)
        var t = at.return;
      else
        t = at, _n = Sl = null, wc(t), la = null, Wa = 0, t = at;
      for (; t !== null; )
        gd(t.alternate, t), t = t.return;
      at = null;
    }
  }
  function va(t, e) {
    var n = t.timeoutHandle;
    return n !== -1 && (t.timeoutHandle = -1, c0(n)), n = t.cancelPendingCommit, n !== null && (t.cancelPendingCommit = null, n()), on = 0, To(), Tt = t, at = n = En(t.current, null), it = e, vt = 0, Me = null, In = !1, fa = Ua(t, e), vo = !1, ha = Ne = Xi = Nl = Wn = wt = 0, ye = du = null, So = !1, Nn = Lr(t, e), li(), n;
  }
  function kd(t, e) {
    P = null, V.H = wi, e === na || e === gi ? (e = Pf(), vt = 3) : e === yc ? (e = Pf(), vt = 4) : vt = e === Gc ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Me = e, at === null && (wt = 1, Mi(
      t,
      xe(e, t.current)
    ));
  }
  function Kd() {
    var t = Kt.current;
    return t === null ? !0 : (it & 4194048) === it ? te === null : (it & 62914560) === it || (it & 536870912) !== 0 ? t === te : !1;
  }
  function Jd() {
    var t = V.H;
    return V.H = wi, t === null ? wi : t;
  }
  function $d() {
    var t = V.A;
    return V.A = Qv, t;
  }
  function Fi() {
    wt = 4, In || (it & 4194048) !== it && Kt.current !== null || (fa = !0), (Wn & 134217727) === 0 && (Nl & 134217727) === 0 || Tt === null || tl(
      Tt,
      it,
      Ne,
      !1
    );
  }
  function Eo(t, e, n) {
    var l = gt;
    gt |= 2;
    var a = Jd(), u = $d();
    (Tt !== t || it !== e) && (Ki = null, va(t, e)), e = !1;
    var c = wt;
    t: do
      try {
        if (vt !== 0 && at !== null) {
          var f = at, g = Me;
          switch (vt) {
            case 8:
              To(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Kt.current === null && (e = !0);
              var p = vt;
              if (vt = 0, Me = null, Sa(t, f, g, p), n && fa) {
                c = 0;
                break t;
              }
              break;
            default:
              p = vt, vt = 0, Me = null, Sa(t, f, g, p);
          }
        }
        Lv(), c = wt;
        break;
      } catch (O) {
        kd(t, O);
      }
    while (!0);
    return e && t.shellSuspendCounter++, _n = Sl = null, gt = l, V.H = a, V.A = u, at === null && (Tt = null, it = 0, li()), c;
  }
  function Lv() {
    for (; at !== null; ) Fd(at);
  }
  function Vv(t, e) {
    var n = gt;
    gt |= 2;
    var l = Jd(), a = $d();
    Tt !== t || it !== e ? (Ki = null, ki = Ee() + 500, va(t, e)) : fa = Ua(
      t,
      e
    );
    t: do
      try {
        if (vt !== 0 && at !== null) {
          e = at;
          var u = Me;
          e: switch (vt) {
            case 1:
              vt = 0, Me = null, Sa(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (If(u)) {
                vt = 0, Me = null, Id(e);
                break;
              }
              e = function() {
                vt !== 2 && vt !== 9 || Tt !== t || (vt = 7), rn(t);
              }, u.then(e, e);
              break t;
            case 3:
              vt = 7;
              break t;
            case 4:
              vt = 5;
              break t;
            case 7:
              If(u) ? (vt = 0, Me = null, Id(e)) : (vt = 0, Me = null, Sa(t, e, u, 7));
              break;
            case 5:
              var c = null;
              switch (at.tag) {
                case 26:
                  c = at.memoizedState;
                case 5:
                case 27:
                  var f = at;
                  if (c ? jg(c) : f.stateNode.complete) {
                    vt = 0, Me = null;
                    var g = f.sibling;
                    if (g !== null) at = g;
                    else {
                      var p = f.return;
                      p !== null ? (at = p, Ii(p)) : at = null;
                    }
                    break e;
                  }
              }
              vt = 0, Me = null, Sa(t, e, u, 5);
              break;
            case 6:
              vt = 0, Me = null, Sa(t, e, u, 6);
              break;
            case 8:
              To(), wt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        Yv();
        break;
      } catch (O) {
        kd(t, O);
      }
    while (!0);
    return _n = Sl = null, V.H = l, V.A = a, gt = n, at !== null ? 0 : (Tt = null, it = 0, li(), wt);
  }
  function Yv() {
    for (; at !== null && !am(); )
      Fd(at);
  }
  function Fd(t) {
    var e = hd(t.alternate, t, Nn);
    t.memoizedProps = t.pendingProps, e === null ? Ii(t) : at = e;
  }
  function Id(t) {
    var e = t, n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = ud(
          n,
          e,
          e.pendingProps,
          e.type,
          void 0,
          it
        );
        break;
      case 11:
        e = ud(
          n,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          it
        );
        break;
      case 5:
        wc(e);
        var l = e;
        l === Lt && (nt ? (oi(l), l.tag === 5 && l.stateNode != null && (At = l.stateNode)) : (oi(l), nt = !0));
      default:
        gd(n, e), e = at = Vf(e, Nn), e = hd(n, e, Nn);
    }
    t.memoizedProps = t.pendingProps, e === null ? Ii(t) : at = e;
  }
  function Sa(t, e, n, l) {
    _n = Sl = null, wc(e), la = null, Wa = 0;
    var a = e.return;
    try {
      if (wv(
        t,
        a,
        e,
        n,
        it
      )) {
        wt = 1, Mi(
          t,
          xe(n, t.current)
        ), at = null;
        return;
      }
    } catch (u) {
      if (a !== null) throw at = a, u;
      wt = 1, Mi(
        t,
        xe(n, t.current)
      ), at = null;
      return;
    }
    e.flags & 32768 ? (nt || l === 1 ? t = !0 : fa || (it & 536870912) !== 0 ? t = !1 : (In = t = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Kt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Wd(e, t)) : Ii(e);
  }
  function Ii(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Wd(
          e,
          In
        );
        return;
      }
      t = e.return;
      var n = qv(
        e.alternate,
        e,
        Nn
      );
      if (n !== null) {
        at = n;
        return;
      }
      if (e = e.sibling, e !== null) {
        at = e;
        return;
      }
      at = e = t;
    } while (e !== null);
    wt === 0 && (wt = 5);
  }
  function Wd(t, e) {
    do {
      var n = Dv(t.alternate, t);
      if (n !== null) {
        n.flags &= 32767, at = n;
        return;
      }
      if (n = t.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !e && (t = t.sibling, t !== null)) {
        at = t;
        return;
      }
      at = t = n;
    } while (t !== null);
    wt = 6, at = null;
  }
  function Pd(t, e, n, l, a, u, c, f, g, p, O, w) {
    t.cancelPendingCommit = null;
    do
      Wi();
    while (Ct !== 0);
    if ((gt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === Tt && (at = Tt = null, it = 0), zl = e, Je = t, on = n, po = a, jd = l, jv(
        t,
        e,
        n,
        c,
        f,
        g,
        w
      );
    }
  }
  function jv(t, e, n, l, a, u, c) {
    var f = e.lanes | e.childLanes;
    if (bo = f, f |= nc, gm(
      t,
      n,
      f,
      l,
      a,
      u
    ), ga = null, (n & 335544064) === n ? (ya = mv(t), l = 10262) : (ya = null, l = 10256), (e.subtreeFlags & l) !== 0 || (e.flags & l) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Jv(Vu, function() {
      return Co(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Bi = !1, l = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || l) {
      l = V.T, V.T = null, a = $.p, $.p = 2, u = gt, gt |= 4;
      try {
        Uv(t, e, n);
      } finally {
        gt = u, $.p = a, V.T = l;
      }
    }
    Ct = 1, Bi ? da = g0(
      c,
      t.containerInfo,
      ya,
      Ao,
      _o,
      Xv,
      Oo,
      Co,
      Gv
    ) : (Ao(), _o(), Oo());
  }
  function Gv(t) {
    if (Ct !== 0) {
      var e = Je.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Xv() {
    Ct === 3 && (Ct = 0, xd(zl, Je), Ct = 4);
  }
  function Ao() {
    if (Ct === 1) {
      Ct = 0;
      var t = Je, e = zl, n = on, l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        l = V.T, V.T = null;
        var a = $.p;
        $.p = 2;
        var u = gt;
        gt |= 4;
        try {
          ru = Vi = !1, Dd(e, t, n), n = Ho;
          var c = Nf(t.containerInfo), f = n.focusedElem, g = n.selectionRange;
          if (c !== f && f && f.ownerDocument && Mf(
            f.ownerDocument.documentElement,
            f
          )) {
            if (g !== null && Is(f)) {
              var p = g.start, O = g.end;
              if (O === void 0 && (O = p), "selectionStart" in f)
                f.selectionStart = p, f.selectionEnd = Math.min(
                  O,
                  f.value.length
                );
              else {
                var w = f.ownerDocument || document, S = w && w.defaultView || window;
                if (S.getSelection) {
                  var E = S.getSelection(), U = f.textContent.length, B = Math.min(g.start, U), tt = g.end === void 0 ? B : Math.min(g.end, U);
                  !E.extend && B > tt && (c = tt, tt = B, B = c);
                  var b = wf(
                    f,
                    B
                  ), m = wf(
                    f,
                    tt
                  );
                  if (b && m && (E.rangeCount !== 1 || E.anchorNode !== b.node || E.anchorOffset !== b.offset || E.focusNode !== m.node || E.focusOffset !== m.offset)) {
                    var T = w.createRange();
                    T.setStart(b.node, b.offset), E.removeAllRanges(), B > tt ? (E.addRange(T), E.extend(m.node, m.offset)) : (T.setEnd(m.node, m.offset), E.addRange(T));
                  }
                }
              }
            }
            for (w = [], E = f; E = E.parentNode; )
              E.nodeType === 1 && w.push({
                element: E,
                left: E.scrollLeft,
                top: E.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < w.length; f++) {
              var R = w[f];
              R.element.scrollLeft = R.left, R.element.scrollTop = R.top;
            }
          }
          Ca = !!Bo, Ho = Bo = null;
        } finally {
          gt = u, $.p = a, V.T = l;
        }
      }
      t.current = e, Ct = 2;
    }
  }
  function _o() {
    if (Ct === 2) {
      Ct = 0;
      var t = Je, e = zl, n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        n = V.T, V.T = null;
        var l = $.p;
        $.p = 2;
        var a = gt;
        gt |= 4;
        try {
          Rd(t, e.alternate, e);
        } finally {
          gt = a, $.p = l, V.T = n;
        }
      }
      Ct = 3;
    }
  }
  function Oo() {
    if (Ct === 4 || Ct === 3) {
      Ct = 0;
      var t = da;
      da = null, um();
      var e = Je, n = zl, l = on, a = jd, u = (l & 335544064) === l ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? Ct = 5 : (Ct = 0, zl = Je = null, tg(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Pn = null), Ds(l), n = n.stateNode, Ae && typeof Ae.onCommitFiberRoot == "function")
        try {
          Ae.onCommitFiberRoot(
            Da,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        n = V.T, u = $.p, $.p = 2, V.T = null;
        try {
          for (var c = e.onRecoverableError, f = 0; f < a.length; f++) {
            var g = a[f];
            c(g.value, {
              componentStack: g.stack
            });
          }
        } finally {
          V.T = n, $.p = u;
        }
      }
      if (a = ga, c = ya, ya = null, a !== null && (ga = null, c === null && (c = []), t !== null))
        for (g = 0; g < a.length; g++)
          n = (0, a[g])(
            c
          ), n !== void 0 && t.finished.finally(n);
      (on & 3) !== 0 && Wi(), rn(e), u = e.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? e === Ji ? gu++ : (gu = 0, Ji = e) : (gu = 0, Ji = null), yu(0);
    }
  }
  function tg(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, $a(e)));
  }
  function Wi() {
    return da !== null && (da.skipTransition(), da = null), Ao(), _o(), Oo(), Co();
  }
  function Co() {
    if (Ct !== 5) return !1;
    var t = Je, e = bo;
    bo = 0;
    var n = Ds(on), l = V.T, a = $.p;
    try {
      $.p = 32 > n ? 32 : n, V.T = null, n = po, po = null;
      var u = Je, c = on;
      if (Ct = 0, zl = Je = null, on = 0, (gt & 6) !== 0) throw Error(o(331));
      var f = gt;
      if (gt |= 4, Ld(u.current), Qd(
        u,
        u.current,
        c,
        n
      ), gt = f, yu(0, !1), Ae && typeof Ae.onPostCommitFiberRoot == "function")
        try {
          Ae.onPostCommitFiberRoot(Da, u);
        } catch {
        }
      return !0;
    } finally {
      $.p = a, V.T = l, tg(t, e);
    }
  }
  function eg(t, e, n) {
    e = xe(n, e), e = jc(t.stateNode, e, 2), t = Zn(t, e, 2), t !== null && (xa(t, 2), rn(t));
  }
  function St(t, e, n) {
    if (t.tag === 3)
      eg(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          eg(
            e,
            t,
            n
          );
          break;
        } else if (e.tag === 1) {
          var l = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Pn === null || !Pn.has(l))) {
            t = xe(n, t), n = Ih(2), l = Zn(e, n, 2), l !== null && (Wh(
              n,
              l,
              e,
              t
            ), xa(l, 2), rn(l));
            break;
          }
        }
        e = e.return;
      }
  }
  function Ro(t, e, n) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new Bv();
      var a = /* @__PURE__ */ new Set();
      l.set(e, a);
    } else
      a = l.get(e), a === void 0 && (a = /* @__PURE__ */ new Set(), l.set(e, a));
    a.has(n) || (vo = !0, a.add(n), t = Zv.bind(null, t, e, n), e.then(t, t));
  }
  function Zv(t, e, n) {
    var l = t.pingCache;
    l !== null && l.delete(e), t.pingedLanes |= t.suspendedLanes & n, t.warmLanes &= ~n, Tt === t && (it & n) === n && ((wt === 4 || wt === 3 && (it & 62914560) === it && 300 > Ee() - Zi) && (gt & 2) === 0 ? va(t, 0) : Xi |= n, ha === it && (ha = 0)), rn(t);
  }
  function ng(t, e) {
    e === 0 && (e = Vr()), t = yl(t, e), t !== null && (xa(t, e), rn(t));
  }
  function kv(t) {
    var e = t.memoizedState, n = 0;
    e !== null && (n = e.retryLane), ng(t, n);
  }
  function Kv(t, e) {
    var n = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var l = t.stateNode, a = t.memoizedState;
        a !== null && (n = a.retryLane);
        break;
      case 19:
        l = t.stateNode;
        break;
      case 22:
        l = t.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    l !== null && l.delete(e), ng(t, n);
  }
  function Jv(t, e) {
    return Ms(t, e);
  }
  var ba = null, pa = null, wo = !1, Pi = !1, Mo = !1, el = 0;
  function rn(t) {
    t !== pa && t.next === null && (pa === null ? ba = pa = t : pa = pa.next = t), Pi = !0, wo || (wo = !0, Fv());
  }
  function yu(t, e) {
    if (!Mo && Pi) {
      Mo = !0;
      do
        for (var n = !1, l = ba; l !== null; ) {
          if (t !== 0) {
            var a = l.pendingLanes;
            if (a === 0) var u = 0;
            else {
              var c = l.suspendedLanes, f = l.pingedLanes;
              u = (1 << 31 - _e(42 | t) + 1) - 1, u &= a & ~(c & ~f), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, ig(l, u));
          } else
            u = it, u = Xu(
              l,
              l === Tt ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || Ua(l, u) || (n = !0, ig(l, u));
          l = l.next;
        }
      while (n);
      Mo = !1;
    }
  }
  function $v() {
    lg();
  }
  function lg() {
    Pi = wo = !1;
    var t = 0;
    el !== 0 && s0() && (t = el);
    for (var e = Ee(), n = null, l = ba; l !== null; ) {
      var a = l.next, u = ag(l, e);
      u === 0 ? (l.next = null, n === null ? ba = a : n.next = a, a === null && (pa = n)) : (n = l, (t !== 0 || (u & 3) !== 0) && (Pi = !0)), l = a;
    }
    Ct !== 0 && Ct !== 5 || yu(t), el !== 0 && (el = 0);
  }
  function ag(t, e) {
    for (var n = t.suspendedLanes, l = t.pingedLanes, a = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var c = 31 - _e(u), f = 1 << c, g = a[c];
      g === -1 ? ((f & n) === 0 || (f & l) !== 0) && (a[c] = dm(f, e)) : g <= e && (t.expiredLanes |= f), u &= ~f;
    }
    if (e = Tt, n = it, n = Xu(
      t,
      t === e ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l = t.callbackNode, n === 0 || t === e && (vt === 2 || vt === 9) || t.cancelPendingCommit !== null)
      return l !== null && l !== null && Ns(l), t.callbackNode = null, t.callbackPriority = 0;
    if ((n & 3) === 0 || Ua(t, n)) {
      if (e = n & -n, e === t.callbackPriority) return e;
      switch (l !== null && Ns(l), Ds(n)) {
        case 2:
        case 8:
          n = Br;
          break;
        case 32:
          n = Vu;
          break;
        case 268435456:
          n = Hr;
          break;
        default:
          n = Vu;
      }
      return l = ug.bind(null, t), n = Ms(n, l), t.callbackPriority = e, t.callbackNode = n, e;
    }
    return l !== null && l !== null && Ns(l), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function ug(t, e) {
    if (Ct !== 0 && Ct !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var n = t.callbackNode;
    if (Wi() && t.callbackNode !== n)
      return null;
    var l = it;
    return l = Xu(
      t,
      t === Tt ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l === 0 ? null : (Xd(t, l, e), ag(t, Ee()), t.callbackNode != null && t.callbackNode === n ? ug.bind(null, t) : null);
  }
  function ig(t, e) {
    if (Wi()) return null;
    Xd(t, e, !0);
  }
  function Fv() {
    o0(function() {
      (gt & 6) !== 0 ? Ms(
        Qr,
        $v
      ) : lg();
    });
  }
  function No() {
    if (el === 0) {
      var t = Tl;
      t === 0 && (t = Yu, Yu <<= 1, (Yu & 261888) === 0 && (Yu = 256)), el = t;
    }
    return el;
  }
  function sg(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : $u(t);
  }
  function Iv(t, e, n, l, a) {
    if (e === "submit" && n && n.stateNode === a) {
      var u = sg(
        (a[fe] || null).action
      ), c = l.submitter;
      c && (e = (e = c[fe] || null) ? sg(e.formAction) : c.getAttribute("formAction"), e !== null && (u = e, c = null));
      var f = new Pu(
        "action",
        "action",
        null,
        l,
        a
      );
      t.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (el !== 0) {
                  var g = new FormData(a, c);
                  Bc(
                    n,
                    {
                      pending: !0,
                      data: g,
                      method: a.method,
                      action: u
                    },
                    null,
                    g
                  );
                }
              } else
                typeof u == "function" && (f.preventDefault(), g = new FormData(a, c), Bc(
                  n,
                  {
                    pending: !0,
                    data: g,
                    method: a.method,
                    action: u
                  },
                  u,
                  g
                ));
            },
            currentTarget: a
          }
        ]
      });
    }
  }
  for (var zo = 0; zo < ec.length; zo++) {
    var qo = ec[zo], Wv = qo.toLowerCase(), Pv = qo[0].toUpperCase() + qo.slice(1);
    Xe(
      Wv,
      "on" + Pv
    );
  }
  Xe(Df, "onAnimationEnd"), Xe(Uf, "onAnimationIteration"), Xe(xf, "onAnimationStart"), Xe("dblclick", "onDoubleClick"), Xe("focusin", "onFocus"), Xe("focusout", "onBlur"), Xe(cv, "onTransitionRun"), Xe(ov, "onTransitionStart"), Xe(rv, "onTransitionCancel"), Xe(Qf, "onTransitionEnd"), jl("onMouseEnter", ["mouseout", "mouseover"]), jl("onMouseLeave", ["mouseout", "mouseover"]), jl("onPointerEnter", ["pointerout", "pointerover"]), jl("onPointerLeave", ["pointerout", "pointerover"]), hl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), hl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), hl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), hl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), hl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), hl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var mu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), t0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mu)
  );
  function cg(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var l = t[n], a = l.event;
      l = l.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var c = l.length - 1; 0 <= c; c--) {
            var f = l[c], g = f.instance, p = f.currentTarget;
            if (f = f.listener, g !== u && a.isPropagationStopped())
              break t;
            u = f, a.currentTarget = p;
            try {
              u(a);
            } catch (O) {
              ni(O);
            }
            a.currentTarget = null, u = g;
          }
        else
          for (c = 0; c < l.length; c++) {
            if (f = l[c], g = f.instance, p = f.currentTarget, f = f.listener, g !== u && a.isPropagationStopped())
              break t;
            u = f, a.currentTarget = p;
            try {
              u(a);
            } catch (O) {
              ni(O);
            }
            a.currentTarget = null, u = g;
          }
      }
    }
  }
  function ut(t, e) {
    var n = e[kr];
    n === void 0 && (n = e[kr] = /* @__PURE__ */ new Set());
    var l = t + "__bubble";
    n.has(l) || (og(e, t, 2, !1), n.add(l));
  }
  function Do(t, e, n) {
    var l = 0;
    e && (l |= 4), og(
      n,
      t,
      l,
      e
    );
  }
  var ts = "_reactListening" + Math.random().toString(36).slice(2);
  function Uo(t) {
    if (!t[ts]) {
      t[ts] = !0, $r.forEach(function(n) {
        n !== "selectionchange" && (t0.has(n) || Do(n, !1, t), Do(n, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[ts] || (e[ts] = !0, Do("selectionchange", !1, e));
    }
  }
  function og(t, e, n, l) {
    switch (Wg(e)) {
      case 2:
        var a = k0;
        break;
      case 8:
        a = K0;
        break;
      default:
        a = tr;
    }
    n = a.bind(
      null,
      e,
      n,
      t
    ), a = void 0, !Ys || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (a = !0), l ? a !== void 0 ? t.addEventListener(e, n, {
      capture: !0,
      passive: a
    }) : t.addEventListener(e, n, !0) : a !== void 0 ? t.addEventListener(e, n, {
      passive: a
    }) : t.addEventListener(e, n, !1);
  }
  function xo(t, e, n, l, a) {
    var u = l;
    if ((e & 1) === 0 && (e & 2) === 0 && l !== null)
      t: for (; ; ) {
        if (l === null) return;
        var c = l.tag;
        if (c === 3 || c === 4) {
          var f = l.stateNode.containerInfo;
          if (f === a) break;
          if (c === 4)
            for (c = l.return; c !== null; ) {
              var g = c.tag;
              if ((g === 3 || g === 4) && c.stateNode.containerInfo === a)
                return;
              c = c.return;
            }
          for (; f !== null; ) {
            if (c = fl(f), c === null) return;
            if (g = c.tag, g === 5 || g === 6 || g === 26 || g === 27) {
              l = u = c;
              continue t;
            }
            f = f.parentNode;
          }
        }
        l = l.return;
      }
    of(function() {
      var p = u, O = Ls(n), w = [];
      t: {
        var S = Bf.get(t);
        if (S !== void 0) {
          var E = Pu, U = t;
          switch (t) {
            case "keypress":
              if (Iu(n) === 0) break t;
            case "keydown":
            case "keyup":
              E = Hm;
              break;
            case "focusin":
              U = "focus", E = Zs;
              break;
            case "focusout":
              U = "blur", E = Zs;
              break;
            case "beforeblur":
            case "afterblur":
              E = Zs;
              break;
            case "click":
              if (n.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              E = hf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              E = Cm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              E = Gm;
              break;
            case Df:
            case Uf:
            case xf:
              E = Mm;
              break;
            case Qf:
              E = Zm;
              break;
            case "scroll":
            case "scrollend":
              E = _m;
              break;
            case "wheel":
              E = Km;
              break;
            case "copy":
            case "cut":
            case "paste":
              E = zm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              E = gf;
              break;
            case "submit":
              E = Ym;
              break;
            case "toggle":
            case "beforetoggle":
              E = $m;
          }
          var B = (e & 4) !== 0, tt = !B && (t === "scroll" || t === "scrollend"), b = B ? S !== null ? S + "Capture" : null : S;
          B = [];
          for (var m = p, T; m !== null; ) {
            var R = m;
            if (T = R.stateNode, R = R.tag, R !== 5 && R !== 26 && R !== 27 || T === null || b === null || (R = Ha(m, b), R != null && B.push(
              vu(m, R, T)
            )), tt) break;
            m = m.return;
          }
          0 < B.length && (S = new E(
            S,
            U,
            null,
            n,
            O
          ), w.push({ event: S, listeners: B }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (E = t === "mouseover" || t === "pointerover", S = t === "mouseout" || t === "pointerout", E && n !== Hs && (U = n.relatedTarget || n.fromElement) && (fl(U) || U[Ll]))
            break t;
          (S || E) && (U = O.window === O ? O : (E = O.ownerDocument) ? E.defaultView || E.parentWindow : window, S ? (E = n.relatedTarget || n.toElement, S = p, E = E ? fl(E) : null, E !== null && (tt = d(E), B = E.tag, E !== tt || B !== 5 && B !== 27 && B !== 6) && (E = null)) : (S = null, E = p), S !== E && (B = hf, R = "onMouseLeave", b = "onMouseEnter", m = "mouse", (t === "pointerout" || t === "pointerover") && (B = gf, R = "onPointerLeave", b = "onPointerEnter", m = "pointer"), tt = S == null ? U : Ba(S), T = E == null ? U : Ba(E), U = new B(
            R,
            m + "leave",
            S,
            n,
            O
          ), U.target = tt, U.relatedTarget = T, R = null, fl(O) === p && (B = new B(
            b,
            m + "enter",
            E,
            n,
            O
          ), B.target = T, B.relatedTarget = tt, R = B), tt = R, B = S && E ? ne(
            S,
            E,
            e0
          ) : null, S !== null && rg(
            w,
            U,
            S,
            B,
            !1
          ), E !== null && tt !== null && rg(
            w,
            tt,
            E,
            B,
            !0
          )));
        }
        t: {
          if (S = p ? Ba(p) : window, E = S.nodeName && S.nodeName.toLowerCase(), E === "select" || E === "input" && S.type === "file")
            var Q = Ef;
          else if (pf(S))
            if (Af)
              Q = uv;
            else {
              Q = lv;
              var st = nv;
            }
          else
            E = S.nodeName, !E || E.toLowerCase() !== "input" || S.type !== "checkbox" && S.type !== "radio" ? p && Bs(p.elementType) && (Q = Ef) : Q = av;
          if (Q && (Q = Q(t, p))) {
            Tf(
              w,
              Q,
              n,
              O
            );
            break t;
          }
          st && st(t, S, p);
        }
        switch (st = p ? Ba(p) : window, t) {
          case "focusin":
            (pf(st) || st.contentEditable === "true") && (Jl = st, Ws = p, ka = null);
            break;
          case "focusout":
            ka = Ws = Jl = null;
            break;
          case "mousedown":
            Ps = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ps = !1, zf(w, n, O);
            break;
          case "selectionchange":
            if (sv) break;
          case "keydown":
          case "keyup":
            zf(w, n, O);
        }
        var Y;
        if (Ks)
          t: {
            switch (t) {
              case "compositionstart":
                var K = "onCompositionStart";
                break t;
              case "compositionend":
                K = "onCompositionEnd";
                break t;
              case "compositionupdate":
                K = "onCompositionUpdate";
                break t;
            }
            K = void 0;
          }
        else
          Kl ? Sf(t, n) && (K = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (K = "onCompositionStart");
        K && (yf && n.locale !== "ko" && (Kl || K !== "onCompositionStart" ? K === "onCompositionEnd" && Kl && (Y = rf()) : (Qn = O, js = "value" in Qn ? Qn.value : Qn.textContent, Kl = !0)), st = es(p, K), 0 < st.length && (K = new df(
          K,
          t,
          null,
          n,
          O
        ), w.push({ event: K, listeners: st }), Y ? K.data = Y : (Y = bf(n), Y !== null && (K.data = Y)))), (Y = Im ? Wm(t, n) : Pm(t, n)) && (K = es(p, "onBeforeInput"), 0 < K.length && (st = new df(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          O
        ), w.push({
          event: st,
          listeners: K
        }), st.data = Y)), Iv(
          w,
          t,
          p,
          n,
          O
        );
      }
      cg(w, e);
    });
  }
  function vu(t, e, n) {
    return {
      instance: t,
      listener: e,
      currentTarget: n
    };
  }
  function es(t, e) {
    for (var n = e + "Capture", l = []; t !== null; ) {
      var a = t, u = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || u === null || (a = Ha(t, n), a != null && l.unshift(
        vu(t, a, u)
      ), a = Ha(t, e), a != null && l.push(
        vu(t, a, u)
      )), t.tag === 3) return l;
      t = t.return;
    }
    return [];
  }
  function e0(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function rg(t, e, n, l, a) {
    for (var u = e._reactName, c = []; n !== null && n !== l; ) {
      var f = n, g = f.alternate, p = f.stateNode;
      if (f = f.tag, g !== null && g === l) break;
      f !== 5 && f !== 26 && f !== 27 || p === null || (g = p, a ? (p = Ha(n, u), p != null && c.unshift(
        vu(n, p, g)
      )) : a || (p = Ha(n, u), p != null && c.push(
        vu(n, p, g)
      ))), n = n.return;
    }
    c.length !== 0 && t.push({ event: e, listeners: c });
  }
  var n0 = /\r\n?/g, l0 = /\u0000|\uFFFD/g;
  function fg(t) {
    return (typeof t == "string" ? t : "" + t).replace(n0, `
`).replace(l0, "");
  }
  function hg(t, e) {
    return e = fg(e), fg(t) === e;
  }
  function bt(t, e, n, l, a, u) {
    switch (n) {
      case "children":
        if (typeof l == "string")
          e === "body" || e === "textarea" && l === "" || Xl(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          e !== "body" && Xl(t, "" + l);
        else return;
        break;
      case "className":
        Ju(t, "class", l);
        break;
      case "tabIndex":
        Ju(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ju(t, n, l);
        break;
      case "style":
        sf(t, l, u);
        return;
      case "data":
        if (e !== "object") {
          Ju(t, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (e !== "a" || n !== "href")) {
          t.removeAttribute(n);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(n);
          break;
        }
        l = $u(l), t.setAttribute(n, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          t.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (n === "formAction" ? (e !== "input" && bt(t, e, "name", a.name, a, null), bt(
            t,
            e,
            "formEncType",
            a.formEncType,
            a,
            null
          ), bt(
            t,
            e,
            "formMethod",
            a.formMethod,
            a,
            null
          ), bt(
            t,
            e,
            "formTarget",
            a.formTarget,
            a,
            null
          )) : (bt(t, e, "encType", a.encType, a, null), bt(t, e, "method", a.method, a, null), bt(t, e, "target", a.target, a, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(n);
          break;
        }
        l = $u(l), t.setAttribute(n, l);
        break;
      case "onClick":
        l != null && (t.onclick = Pe);
        return;
      case "onScroll":
        l != null && ut("scroll", t);
        return;
      case "onScrollEnd":
        l != null && ut("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (n = l.__html, n != null) {
            if (a.children != null) throw Error(o(60));
            u?.__html !== n && (t.innerHTML = n);
          }
        }
        break;
      case "multiple":
        t.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        t.muted = l && typeof l != "function" && typeof l != "symbol";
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
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        n = $u(l), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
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
        l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(n, l) : t.removeAttribute(n);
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
        l && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(n, "") : t.removeAttribute(n);
        break;
      case "capture":
      case "download":
        l === !0 ? t.setAttribute(n, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(n, l) : t.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? t.setAttribute(n, l) : t.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? t.removeAttribute(n) : t.setAttribute(n, l);
        break;
      case "popover":
        ut("beforetoggle", t), ut("toggle", t), Ku(t, "popover", l);
        break;
      case "xlinkActuate":
        Sn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        Sn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        Sn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        Sn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        Sn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        Sn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        Sn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        Sn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        Sn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        Ku(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = Em.get(n) || n, Ku(t, n, l);
        else return;
    }
    ht = !0;
  }
  function Qo(t, e, n, l, a, u) {
    switch (n) {
      case "style":
        sf(t, l, u);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (n = l.__html, n != null) {
            if (a.children != null) throw Error(o(60));
            u?.__html !== n && (t.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof l == "string") Xl(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Xl(t, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && ut("scroll", t);
        return;
      case "onScrollEnd":
        l != null && ut("scrollend", t);
        return;
      case "onClick":
        l != null && (t.onclick = Pe);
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
        if (!Fr.hasOwnProperty(n))
          t: {
            if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), u = n.slice(2, a ? n.length - 7 : void 0), e = t[fe] || null, e = e != null ? e[n] : null, typeof e == "function" && t.removeEventListener(u, e, a), typeof l == "function")) {
              typeof e != "function" && e !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)), t.addEventListener(u, l, a);
              break t;
            }
            ht = !0, n in t ? t[n] = l : l === !0 ? t.setAttribute(n, "") : Ku(t, n, l);
          }
        return;
    }
    ht = !0;
  }
  function Ft(t, e, n) {
    switch (e) {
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
        ut("error", t), ut("load", t);
        var l = !1, a = !1, u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var c = n[u];
            if (c != null)
              switch (u) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  bt(t, e, u, c, n, null);
              }
          }
        a && bt(t, e, "srcSet", n.srcSet, n, null), l && bt(t, e, "src", n.src, n, null);
        return;
      case "input":
        ut("invalid", t);
        var f = u = c = a = null, g = null, p = null;
        for (l in n)
          if (n.hasOwnProperty(l)) {
            var O = n[l];
            if (O != null)
              switch (l) {
                case "name":
                  a = O;
                  break;
                case "type":
                  c = O;
                  break;
                case "checked":
                  g = O;
                  break;
                case "defaultChecked":
                  p = O;
                  break;
                case "value":
                  u = O;
                  break;
                case "defaultValue":
                  f = O;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (O != null)
                    throw Error(o(137, e));
                  break;
                default:
                  bt(t, e, l, O, n, null);
              }
          }
        nf(
          t,
          u,
          f,
          g,
          p,
          c,
          a,
          !1
        );
        return;
      case "select":
        ut("invalid", t), l = c = u = null;
        for (a in n)
          if (n.hasOwnProperty(a) && (f = n[a], f != null))
            switch (a) {
              case "value":
                u = f;
                break;
              case "defaultValue":
                c = f;
                break;
              case "multiple":
                l = f;
              default:
                bt(t, e, a, f, n, null);
            }
        e = u, n = c, t.multiple = !!l, e != null ? Gl(t, !!l, e, !1) : n != null && Gl(t, !!l, n, !0);
        return;
      case "textarea":
        ut("invalid", t), u = a = l = null;
        for (c in n)
          if (n.hasOwnProperty(c) && (f = n[c], f != null))
            switch (c) {
              case "value":
                l = f;
                break;
              case "defaultValue":
                a = f;
                break;
              case "children":
                u = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(o(91));
                break;
              default:
                bt(t, e, c, f, n, null);
            }
        af(t, l, a, u);
        return;
      case "option":
        for (g in n)
          n.hasOwnProperty(g) && (l = n[g], l != null) && (g === "selected" ? t.selected = l && typeof l != "function" && typeof l != "symbol" : bt(t, e, g, l, n, null));
        return;
      case "dialog":
        ut("beforetoggle", t), ut("toggle", t), ut("cancel", t), ut("close", t);
        break;
      case "iframe":
      case "object":
        ut("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < mu.length; l++)
          ut(mu[l], t);
        break;
      case "image":
        ut("error", t), ut("load", t);
        break;
      case "details":
        ut("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        ut("error", t), ut("load", t);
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
        for (p in n)
          if (n.hasOwnProperty(p) && (l = n[p], l != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                bt(t, e, p, l, n, null);
            }
        return;
      default:
        if (Bs(e)) {
          for (O in n)
            n.hasOwnProperty(O) && (l = n[O], l !== void 0 && Qo(
              t,
              e,
              O,
              l,
              n,
              void 0
            ));
          return;
        }
    }
    for (f in n)
      n.hasOwnProperty(f) && (l = n[f], l != null && bt(t, e, f, l, n, null));
  }
  var a0 = {};
  function u0(t, e, n, l) {
    switch (e) {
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
        var a = null, u = null, c = null, f = null, g = null, p = null, O = null;
        for (E in n) {
          var w = n[E];
          if (n.hasOwnProperty(E) && w != null)
            switch (E) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                g = w;
              default:
                l.hasOwnProperty(E) || bt(t, e, E, null, l, w);
            }
        }
        for (var S in l) {
          var E = l[S];
          if (w = n[S], l.hasOwnProperty(S) && (E != null || w != null))
            switch (S) {
              case "type":
                E !== w && (ht = !0), u = E;
                break;
              case "name":
                E !== w && (ht = !0), a = E;
                break;
              case "checked":
                E !== w && (ht = !0), p = E;
                break;
              case "defaultChecked":
                E !== w && (ht = !0), O = E;
                break;
              case "value":
                E !== w && (ht = !0), c = E;
                break;
              case "defaultValue":
                E !== w && (ht = !0), f = E;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(o(137, e));
                break;
              default:
                E !== w && bt(
                  t,
                  e,
                  S,
                  E,
                  l,
                  w
                );
            }
        }
        xs(
          t,
          c,
          f,
          g,
          p,
          O,
          u,
          a
        );
        return;
      case "select":
        E = c = f = S = null;
        for (u in n)
          if (g = n[u], n.hasOwnProperty(u) && g != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                E = g;
              default:
                l.hasOwnProperty(u) || bt(
                  t,
                  e,
                  u,
                  null,
                  l,
                  g
                );
            }
        for (a in l)
          if (u = l[a], g = n[a], l.hasOwnProperty(a) && (u != null || g != null))
            switch (a) {
              case "value":
                u !== g && (ht = !0), S = u;
                break;
              case "defaultValue":
                u !== g && (ht = !0), f = u;
                break;
              case "multiple":
                u !== g && (ht = !0), c = u;
              default:
                u !== g && bt(
                  t,
                  e,
                  a,
                  u,
                  l,
                  g
                );
            }
        e = f, n = c, l = E, S != null ? Gl(t, !!n, S, !1) : !!l != !!n && (e != null ? Gl(t, !!n, e, !0) : Gl(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        E = S = null;
        for (f in n)
          if (a = n[f], n.hasOwnProperty(f) && a != null && !l.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                bt(t, e, f, null, l, a);
            }
        for (c in l)
          if (a = l[c], u = n[c], l.hasOwnProperty(c) && (a != null || u != null))
            switch (c) {
              case "value":
                a !== u && (ht = !0), S = a;
                break;
              case "defaultValue":
                a !== u && (ht = !0), E = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(o(91));
                break;
              default:
                a !== u && bt(t, e, c, a, l, u);
            }
        lf(t, S, E);
        return;
      case "option":
        for (var U in n)
          S = n[U], n.hasOwnProperty(U) && S != null && !l.hasOwnProperty(U) && (U === "selected" ? t.selected = !1 : bt(
            t,
            e,
            U,
            null,
            l,
            S
          ));
        for (g in l)
          S = l[g], E = n[g], l.hasOwnProperty(g) && S !== E && (S != null || E != null) && (g === "selected" ? (S !== E && (ht = !0), t.selected = S && typeof S != "function" && typeof S != "symbol") : bt(
            t,
            e,
            g,
            S,
            l,
            E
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
        for (var B in n)
          S = n[B], n.hasOwnProperty(B) && S != null && !l.hasOwnProperty(B) && bt(t, e, B, null, l, S);
        for (p in l)
          if (S = l[p], E = n[p], l.hasOwnProperty(p) && S !== E && (S != null || E != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null)
                  throw Error(o(137, e));
                break;
              default:
                bt(
                  t,
                  e,
                  p,
                  S,
                  l,
                  E
                );
            }
        return;
      default:
        if (Bs(e)) {
          for (var tt in n)
            S = n[tt], n.hasOwnProperty(tt) && S !== void 0 && !l.hasOwnProperty(tt) && Qo(
              t,
              e,
              tt,
              void 0,
              l,
              S
            );
          for (O in l)
            S = l[O], E = n[O], !l.hasOwnProperty(O) || S === E || S === void 0 && E === void 0 || Qo(
              t,
              e,
              O,
              S,
              l,
              E
            );
          return;
        }
    }
    for (var b in n)
      S = n[b], n.hasOwnProperty(b) && S != null && !l.hasOwnProperty(b) && bt(t, e, b, null, l, S);
    for (w in l)
      S = l[w], E = n[w], !l.hasOwnProperty(w) || S === E || S == null && E == null || bt(t, e, w, S, l, E);
  }
  function dg(t) {
    switch (t) {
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
  function i0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
        var a = n[l], u = a.transferSize, c = a.initiatorType, f = a.duration;
        if (u && f && dg(c)) {
          for (c = 0, f = a.responseEnd, l += 1; l < n.length; l++) {
            var g = n[l], p = g.startTime;
            if (p > f) break;
            var O = g.transferSize, w = g.initiatorType;
            O && dg(w) && (g = g.responseEnd, c += O * (g < f ? 1 : (f - p) / (g - p)));
          }
          if (--l, e += 8 * (u + c) / (a.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Bo = null, Ho = null;
  function Su(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function gg(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function yg(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function mg(t, e, n, l) {
    return n = Su(
      n
    ).createElement(t), n[Zt] = l, n[fe] = e, Ft(n, t, e), Ht(n), n;
  }
  function Lo(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Vo = null;
  function s0() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Vo ? !1 : (Vo = t, !0) : (Vo = null, !1);
  }
  var Yo = typeof setTimeout == "function" ? setTimeout : void 0, c0 = typeof clearTimeout == "function" ? clearTimeout : void 0, vg = typeof Promise == "function" ? Promise : void 0, Sg = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Yo, o0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof vg < "u" ? function(t) {
    return vg.resolve(null).then(t).catch(r0);
  } : Yo;
  function r0(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function nl(t) {
    return t === "head";
  }
  function bg(t, e) {
    var n = e, l = 0;
    do {
      var a = n.nextSibling;
      if (t.removeChild(n), a && a.nodeType === 8)
        if (n = a.data, n === "/$" || n === "/&") {
          if (l === 0) {
            t.removeChild(a), Ra(e);
            return;
          }
          l--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          l++;
        else if (n === "html")
          $o(
            t.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = t.ownerDocument.head, $o(n);
          for (var u = n.firstChild; u; ) {
            var c = u.nextSibling, f = u.nodeName;
            u[Qa] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = c;
          }
        } else
          n === "body" && $o(t.ownerDocument.body);
      n = a;
    } while (n);
    Ra(e);
  }
  function pg(t, e) {
    var n = t;
    t = 0;
    do {
      var l = n.nextSibling;
      if (n.nodeType === 1 ? e ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (e ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), l && l.nodeType === 8)
        if (n = l.data, n === "/$") {
          if (t === 0) break;
          t--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || t++;
      n = l;
    } while (n);
  }
  function Tg(t, e, n) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, n != null && (t.style.viewTransitionClass = n), n = getComputedStyle(t), n.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var l = 1;
      else
        for (var a = l = 0; a < e.length; a++) {
          var u = e[a];
          0 < u.width && 0 < u.height && l++;
        }
      l === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + n.paddingTop, t.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Eg(t, e) {
    t = t.style, e = e.style;
    var n = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (n = e.display, t.display = n == null || typeof n == "boolean" ? "" : n, n = e.margin, n != null ? t.margin = n : (n = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = n == null || typeof n == "boolean" ? "" : n, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function f0(t, e, n) {
    return n = n.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= n.innerHeight && t.left <= n.innerWidth
    };
  }
  function jo(t) {
    var e = t.getBoundingClientRect(), n = getComputedStyle(t);
    return f0(e, n, t);
  }
  function h0(t) {
    return t.documentElement.clientHeight;
  }
  function d0(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function g0(t, e, n, l, a, u, c, f, g) {
    var p = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var O = p.startViewTransition({
        update: function() {
          var S = p.defaultView, E = S.navigation && S.navigation.transition, U = p.fonts.status;
          l();
          var B = [];
          if (U === "loaded" && (h0(p), p.fonts.status === "loading" && B.push(p.fonts.ready)), U = B.length, t !== null)
            for (var tt = t.suspenseyImages, b = 0, m = 0; m < tt.length; m++) {
              var T = tt[m];
              if (!T.complete) {
                var R = T.getBoundingClientRect();
                if (0 < R.bottom && 0 < R.right && R.top < S.innerHeight && R.left < S.innerWidth) {
                  if (b += Gg(T), b > as) {
                    B.length = U;
                    break;
                  }
                  T = new Promise(
                    d0.bind(T)
                  ), B.push(T);
                }
              }
            }
          if (0 < B.length)
            return S = Promise.race([
              Promise.all(B),
              new Promise(function(Q) {
                return setTimeout(Q, 500);
              })
            ]).then(a, a), (E ? Promise.allSettled([E.finished, S]) : S).then(u, u);
          if (a(), E)
            return E.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      p.__reactViewTransition = O;
      var w = [];
      return O.ready.then(
        function() {
          for (var S = p.documentElement.getAnimations({
            subtree: !0
          }), E = 0; E < S.length; E++) {
            var U = S[E], B = U.effect, tt = B.pseudoElement;
            if (tt != null && tt.startsWith("::view-transition")) {
              w.push(U), U = B.getKeyframes();
              for (var b = tt = void 0, m = !0, T = 0; T < U.length; T++) {
                var R = U[T], Q = R.width;
                if (tt === void 0) tt = Q;
                else if (tt !== Q) {
                  m = !1;
                  break;
                }
                if (Q = R.height, b === void 0) b = Q;
                else if (b !== Q) {
                  m = !1;
                  break;
                }
                delete R.width, delete R.height, R.transform === "none" && delete R.transform;
              }
              m && tt !== void 0 && b !== void 0 && (B.setKeyframes(U), m = getComputedStyle(
                B.target,
                B.pseudoElement
              ), m.width !== tt || m.height !== b) && (m = U[0], m.width = tt, m.height = b, m = U[U.length - 1], m.width = tt, m.height = b, B.setKeyframes(U));
            }
          }
          c();
        },
        function(S) {
          p.__reactViewTransition === O && (p.__reactViewTransition = null);
          try {
            typeof S == "object" && S !== null && S.name === "InvalidStateError" && (S.message === "View transition was skipped because document visibility state is hidden." || S.message === "Skipping view transition because document visibility state has become hidden." || S.message === "Skipping view transition because viewport size changed." || S.message === "Transition was aborted because of invalid state") && (S = null), S !== null && g(S);
          } finally {
            l(), a(), c();
          }
        }
      ), O.finished.finally(function() {
        for (var S = 0; S < w.length; S++)
          w[S].cancel();
        p.__reactViewTransition === O && (p.__reactViewTransition = null), f();
      }), O;
    } catch {
      return l(), a(), c(), null;
    }
  }
  function ql(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  ql.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : et({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, ql.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, n = t.getAnimations({ subtree: !0 }), l = [], a = 0; a < n.length; a++) {
      var u = n[a].effect;
      u !== null && u.target === t && u.pseudoElement === e && l.push(n[a]);
    }
    return l;
  }, ql.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Ag(t) {
    return {
      name: t,
      group: new ql("group", t),
      imagePair: new ql("image-pair", t),
      old: new ql("old", t),
      new: new ql("new", t)
    };
  }
  function qe(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  qe.prototype.addEventListener = function(t, e, n) {
    var l = null, a = null;
    if (!(n != null && typeof n != "boolean" && (l = n.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Og(u, t, e, n) === -1) {
        var c = this, f = e;
        n != null && typeof n != "boolean" && n.once === !0 && (f = function(g) {
          c.removeEventListener(
            t,
            e,
            n
          ), typeof e == "function" ? e.call(this, g) : e.handleEvent(g);
        }), l !== null && (a = c.removeEventListener.bind(
          c,
          t,
          e,
          n
        ), l.addEventListener("abort", a, { once: !0 }), a = l.removeEventListener.bind(l, "abort", a)), l = Ta(n), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: n,
          attachedListener: f,
          cleanup: a
        }), A(
          this._fragmentFiber.child,
          !1,
          y0,
          t,
          f,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function y0(t, e, n, l) {
    return lt(t).addEventListener(
      e,
      n,
      l
    ), !1;
  }
  qe.prototype.removeEventListener = function(t, e, n) {
    var l = this._eventListeners;
    if (l !== null && (e = Og(
      l,
      t,
      e,
      n
    ), e !== -1)) {
      var a = l[e];
      n = a.attachedListener;
      var u = a.cleanup;
      a = Ta(a.optionsOrUseCapture), A(
        this._fragmentFiber.child,
        !1,
        m0,
        t,
        n,
        a
      ), l.splice(e, 1), u !== null && u();
    }
  };
  function m0(t, e, n, l) {
    return lt(t).removeEventListener(
      e,
      n,
      l
    ), !1;
  }
  function Ta(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function _g(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Og(t, e, n, l) {
    if (t.length === 0) return -1;
    l = _g(l);
    for (var a = 0; a < t.length; a++) {
      var u = t[a];
      if (u.type === e && u.listener === n && _g(u.optionsOrUseCapture) === l)
        return a;
    }
    return -1;
  }
  qe.prototype.dispatchEvent = function(t) {
    var e = x(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = lt(e);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !t.bubbles) {
      var l = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (n)
        for (var a = 0; a < n.length; a++) {
          var u = n[a];
          l.addEventListener(
            u.type,
            u.attachedListener,
            Ta(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(l), t = l.dispatchEvent(t), n)
        for (a = 0; a < n.length; a++)
          u = n[a], l.removeEventListener(
            u.type,
            u.attachedListener,
            Ta(u.optionsOrUseCapture)
          );
      return e.removeChild(l), t;
    }
    return e.dispatchEvent(t);
  }, qe.prototype.focus = function(t) {
    A(
      this._fragmentFiber.child,
      !0,
      Cg,
      t,
      void 0,
      void 0
    );
  };
  function Cg(t, e) {
    return t.tag === 6 ? !1 : (t = lt(t), w0(t, e));
  }
  qe.prototype.focusLast = function(t) {
    var e = [];
    A(
      this._fragmentFiber.child,
      !0,
      Go,
      e,
      void 0,
      void 0
    );
    for (var n = e.length - 1; 0 <= n && !Cg(e[n], t); n--) ;
  };
  function Go(t, e) {
    return e.push(t), !1;
  }
  qe.prototype.blur = function() {
    var t = x(
      this._fragmentFiber
    );
    t !== null && (t = lt(t), t = Su(t).activeElement, t !== null && A(
      this._fragmentFiber.child,
      !1,
      v0,
      t,
      void 0,
      void 0
    ));
  };
  function v0(t, e) {
    return t.tag === 6 ? !1 : (t = lt(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  qe.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), A(
      this._fragmentFiber.child,
      !1,
      S0,
      t,
      void 0,
      void 0
    );
  };
  function S0(t, e) {
    return t.tag === 6 || (t = lt(t), e.observe(t)), !1;
  }
  qe.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), A(
        this._fragmentFiber.child,
        !1,
        b0,
        t,
        void 0,
        void 0
      );
      for (var n = e = 0; n < $e.length; n++) {
        var l = $e[n];
        l.fragmentInstance === this && l.observer === t ? t.unobserve(l.instance) : $e[e++] = l;
      }
      $e.length = e;
    }
  };
  function b0(t, e) {
    return t.tag === 6 || (t = lt(t), e.unobserve(t)), !1;
  }
  var $e = [], Xo = !1;
  function p0(t, e, n) {
    $e.push({
      fragmentInstance: t,
      observer: e,
      instance: n
    }), Xo || (Xo = !0, M0(function() {
      Xo = !1;
      var l = $e;
      $e = [];
      for (var a = 0; a < l.length; a++) {
        var u = l[a];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  qe.prototype.getClientRects = function() {
    var t = [];
    return A(
      this._fragmentFiber.child,
      !1,
      T0,
      t,
      void 0,
      void 0
    ), t;
  };
  function T0(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var n = t.ownerDocument.createRange();
      n.selectNodeContents(t), e.push.apply(e, n.getClientRects());
    } else
      t = lt(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  qe.prototype.getRootNode = function(t) {
    var e = x(
      this._fragmentFiber
    );
    return e === null ? this : lt(e).getRootNode(t);
  }, qe.prototype.compareDocumentPosition = function(t) {
    var e = x(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    A(
      this._fragmentFiber.child,
      !1,
      Go,
      n,
      void 0,
      void 0
    );
    var l = lt(e);
    if (n.length === 0) {
      if (n = l, H(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (n = e);
      }
      e = this._fragmentFiber;
      var a = l = n.compareDocumentPosition(t);
      return n === t ? a = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = k(e)[1], n === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (t = lt(n).compareDocumentPosition(
        t
      ), a = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = lt(n[0]), a = lt(n[n.length - 1]);
    var u = H(this._fragmentFiber) ? e.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = e.compareDocumentPosition(t), f = a.compareDocumentPosition(t), g = c & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = l && u && c & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, e = l && e === t || u && a === t || g || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && e === t || !u && a === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || E0(
      e,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function E0(t, e, n, l, a) {
    var u = fl(a);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              n = !0;
              break t;
            }
            u = u.return;
          }
          n = !1;
        }
      return n;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = a.ownerDocument, a === u || a === u.documentElement || a === u.body;
      t: {
        for (u = e, e = x(e); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== e && u.alternate !== e)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === n) && (e = ne(
      n,
      u,
      Mt
    ), e === null ? e = !1 : (A(
      e,
      !0,
      gn,
      u,
      n
    ), u = Gt, Gt = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === l) && (e = ne(
      l,
      u,
      Mt
    ), e === null ? e = !1 : (A(
      e,
      !0,
      oe,
      u,
      l
    ), u = Gt, ee = Gt = null, e = u !== null)), e) : !1;
  }
  function Rg(t, e) {
    var n = t.ownerDocument.createRange();
    n.selectNodeContents(t), t = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  qe.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    A(
      this._fragmentFiber.child,
      !1,
      Go,
      e,
      void 0,
      void 0
    );
    var n = t !== !1;
    if (e.length === 0) {
      var l = k(
        this._fragmentFiber
      );
      if (l = n ? l[1] || l[0] || x(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        t = lt(l), Rg(t, n);
        return;
      }
      if (l = lt(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          n = "host" in l ? l.host : null, n !== null && n.scrollIntoView(t);
          return;
        }
        l.scrollIntoView(t);
      }
    }
    for (l = n ? e.length - 1 : 0; l !== (n ? -1 : e.length); ) {
      var a = e[l];
      a.tag === 6 ? (a = lt(a), Rg(a, n)) : lt(a).scrollIntoView(t), l += n ? -1 : 1;
    }
  };
  function A0(t, e) {
    return t = lt(t), wg(t, e), !1;
  }
  function wg(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Mg(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var a = n[l];
        t.addEventListener(
          a.type,
          a.attachedListener,
          Ta(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(u) {
      for (var c = 0, f = 0; f < $e.length; f++) {
        var g = $e[f];
        (g.fragmentInstance !== e || g.observer !== u || g.instance !== t) && ($e[c++] = g);
      }
      $e.length = c, u.observe(t);
    }), wg(t, e));
  }
  function _0(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var a = n[l];
        t.removeEventListener(
          a.type,
          a.attachedListener,
          Ta(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? p0(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Zo(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var n = e;
      switch (e = e.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Zo(n), ku(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(n);
    }
  }
  function O0(t, e, n, l) {
    for (; t.nodeType === 1; ) {
      var a = n;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (l) {
        if (!t[Qa])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== a.rel || t.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || t.getAttribute("title") !== (a.title == null ? null : a.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (a.src == null ? null : a.src) || t.getAttribute("type") !== (a.type == null ? null : a.type) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Ve(t.nextSibling), t === null) break;
    }
    return null;
  }
  function C0(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = Ve(t.nextSibling), t === null)) return null;
    return t;
  }
  function Ng(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ve(t.nextSibling), t === null)) return null;
    return t;
  }
  function ko(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Ko(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function R0(t, e) {
    var n = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || n.readyState !== "loading")
      e();
    else {
      var l = function() {
        e(), n.removeEventListener("DOMContentLoaded", l);
      };
      n.addEventListener("DOMContentLoaded", l), t._reactRetry = l;
    }
  }
  function Ve(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Jo = null;
  function zg(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "/$" || n === "/&") {
          if (e === 0)
            return Ve(t.nextSibling);
          e--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function qg(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (e === 0) return t;
          e--;
        } else n !== "/$" && n !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function w0(t, e) {
    function n() {
      l = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var l = !1;
    try {
      t.ownerDocument.addEventListener("focus", n, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", n, !0);
    }
    return l;
  }
  function M0(t) {
    Sg(function() {
      Sg(function(e) {
        return t(e);
      });
    });
  }
  function Dg(t, e, n) {
    switch (e = Su(n), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(o(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(o(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function Ug(t, e, n) {
    for (var l in n) {
      var a = n[l];
      n.hasOwnProperty(l) && a != null && bt(t, e, l, null, a0, a);
    }
    n.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Pe && (t.onclick = null), ku(t);
  }
  function $o(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    ku(t);
  }
  var Ye = /* @__PURE__ */ new Map(), xg = /* @__PURE__ */ new Set();
  function bu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var zn = $.d;
  $.d = {
    f: N0,
    r: z0,
    D: q0,
    C: D0,
    L: U0,
    m: x0,
    X: B0,
    S: Q0,
    M: H0
  };
  function N0() {
    var t = zn.f(), e = $i();
    return t || e;
  }
  function z0(t) {
    var e = Vl(t);
    e !== null && e.tag === 5 && e.type === "form" ? Bh(e) : zn.r(t);
  }
  var Ea = typeof document > "u" ? null : document;
  function Qg(t, e, n) {
    var l = Ea;
    if (l && typeof e == "string" && e) {
      var a = De(e);
      a = 'link[rel="' + t + '"][href="' + a + '"]', typeof n == "string" && (a += '[crossorigin="' + n + '"]'), xg.has(a) || (xg.add(a), t = { rel: t, crossOrigin: n, href: e }, l.querySelector(a) === null && (e = l.createElement("link"), Ft(e, "link", t), Ht(e), l.head.appendChild(e)));
    }
  }
  function q0(t) {
    zn.D(t), Qg("dns-prefetch", t, null);
  }
  function D0(t, e) {
    zn.C(t, e), Qg("preconnect", t, e);
  }
  function U0(t, e, n) {
    zn.L(t, e, n);
    var l = Ea;
    if (l && t && e) {
      var a = 'link[rel="preload"][as="' + De(e) + '"]';
      e === "image" && n && n.imageSrcSet ? (a += '[imagesrcset="' + De(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (a += '[imagesizes="' + De(
        n.imageSizes
      ) + '"]')) : a += '[href="' + De(t) + '"]';
      var u = a;
      switch (e) {
        case "style":
          u = Aa(t);
          break;
        case "script":
          u = _a(t);
      }
      if (!(Ye.has(u) || (t = et(
        {
          rel: "preload",
          href: e === "image" && n && n.imageSrcSet ? void 0 : t,
          as: e
        },
        n
      ), Ye.set(u, t), l.querySelector(a) !== null || e === "style" && l.querySelector(pu(u)) || e === "script" && l.querySelector(Tu(u))))) {
        var c = l.createElement("link");
        Ft(c, "link", t), e === "style" && (c[Zu] = !0, c.onload = c.onerror = function() {
          Jr(c);
        }), Ht(c), l.head.appendChild(c);
      }
    }
  }
  function x0(t, e) {
    zn.m(t, e);
    var n = Ea;
    if (n && t) {
      var l = e && typeof e.as == "string" ? e.as : "script", a = 'link[rel="modulepreload"][as="' + De(l) + '"][href="' + De(t) + '"]', u = a;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = _a(t);
      }
      if (!Ye.has(u) && (t = et({ rel: "modulepreload", href: t }, e), Ye.set(u, t), n.querySelector(a) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Tu(u)))
              return;
        }
        l = n.createElement("link"), Ft(l, "link", t), Ht(l), n.head.appendChild(l);
      }
    }
  }
  function Q0(t, e, n) {
    zn.S(t, e, n);
    var l = Ea;
    if (l && t) {
      var a = Yl(l).hoistableStyles, u = Aa(t);
      e = e || "default";
      var c = a.get(u);
      if (!c) {
        var f = { loading: 0, preload: null };
        if (c = l.querySelector(
          pu(u)
        ))
          f.loading = 5;
        else {
          t = et(
            { rel: "stylesheet", href: t, "data-precedence": e },
            n
          ), (n = Ye.get(u)) && Fo(t, n);
          var g = c = l.createElement("link");
          Ht(g), Ft(g, "link", t), g._p = new Promise(function(p, O) {
            g.onload = p, g.onerror = O;
          }), g.addEventListener("load", function() {
            f.loading |= 1;
          }), g.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, ns(c, e, l);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: f
        }, a.set(u, c);
      }
    }
  }
  function B0(t, e) {
    zn.X(t, e);
    var n = Ea;
    if (n && t) {
      var l = Yl(n).hoistableScripts, a = _a(t), u = l.get(a);
      u || (u = n.querySelector(Tu(a)), u || (t = et({ src: t, async: !0 }, e), (e = Ye.get(a)) && Io(t, e), u = n.createElement("script"), Ht(u), Ft(u, "link", t), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(a, u));
    }
  }
  function H0(t, e) {
    zn.M(t, e);
    var n = Ea;
    if (n && t) {
      var l = Yl(n).hoistableScripts, a = _a(t), u = l.get(a);
      u || (u = n.querySelector(Tu(a)), u || (t = et({ src: t, async: !0, type: "module" }, e), (e = Ye.get(a)) && Io(t, e), u = n.createElement("script"), Ht(u), Ft(u, "link", t), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(a, u));
    }
  }
  function Bg(t, e, n, l) {
    var a = (a = Dn.current) ? bu(a) : null;
    if (!a) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Aa(n.href), e = Yl(
          a
        ).hoistableStyles, l = e.get(n), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          t = Aa(n.href);
          var u = Yl(
            a
          ).hoistableStyles, c = u.get(t);
          if (c || (a = a.ownerDocument || a, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, c), (u = a.querySelector(
            pu(t)
          )) ? u._p || (c.instance = u, c.state.loading = 5) : (u = Ye.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Ye.set(t, u)), L0(
            a,
            t,
            u,
            c.state
          ))), e && l === null)
            throw Error(o(528, ""));
          return c;
        }
        if (e && l !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return e = n.async, n = n.src, typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (n = _a(n), e = Yl(
          a
        ).hoistableScripts, l = e.get(n), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, t));
    }
  }
  function Aa(t) {
    return 'href="' + De(t) + '"';
  }
  function pu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Hg(t) {
    return et({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function L0(t, e, n, l) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Zu] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Zu] = !0, e.onload = e.onerror = Jr.bind(null, e), Ft(e, "link", n), Ht(e), t.head.appendChild(e);
    l.preload = e, e.addEventListener("load", function() {
      return l.loading |= 1;
    }), e.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function _a(t) {
    return '[src="' + De(t) + '"]';
  }
  function Tu(t) {
    return "script[async]" + t;
  }
  function Lg(t, e, n) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var l = t.querySelector(
            'style[data-href~="' + De(n.href) + '"]'
          );
          if (l)
            return e.instance = l, Ht(l), l;
          var a = et({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return l = (t.ownerDocument || t).createElement(
            "style"
          ), Ht(l), Ft(l, "style", a), ns(l, n.precedence, t), e.instance = l;
        case "stylesheet":
          a = Aa(n.href);
          var u = t.querySelector(
            pu(a)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Ht(u), u;
          l = Hg(n), (a = Ye.get(a)) && Fo(l, a), u = (t.ownerDocument || t).createElement("link"), Ht(u);
          var c = u;
          return c._p = new Promise(function(f, g) {
            c.onload = f, c.onerror = g;
          }), Ft(u, "link", l), e.state.loading |= 4, ns(u, n.precedence, t), e.instance = u;
        case "script":
          return u = _a(n.src), (a = t.querySelector(
            Tu(u)
          )) ? (e.instance = a, Ht(a), a) : (l = n, (a = Ye.get(u)) && (l = et({}, n), Io(l, a)), t = t.ownerDocument || t, a = t.createElement("script"), Ht(a), Ft(a, "link", l), t.head.appendChild(a), e.instance = a);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (l = e.instance, e.state.loading |= 4, ns(l, n.precedence, t));
    return e.instance;
  }
  function ns(t, e, n) {
    for (var l = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), a = l.length ? l[l.length - 1] : null, u = a, c = 0; c < l.length; c++) {
      var f = l[c];
      if (f.dataset.precedence === e) u = f;
      else if (u !== a) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = n.nodeType === 9 ? n.head : n, e.insertBefore(t, e.firstChild));
  }
  function Fo(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Io(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var ls = null;
  function Vg(t, e, n) {
    if (ls === null) {
      var l = /* @__PURE__ */ new Map(), a = ls = /* @__PURE__ */ new Map();
      a.set(n, l);
    } else
      a = ls, l = a.get(n), l || (l = /* @__PURE__ */ new Map(), a.set(n, l));
    if (l.has(t)) return l;
    for (l.set(t, null), n = n.getElementsByTagName(t), a = 0; a < n.length; a++) {
      var u = n[a];
      if (!(u[Qa] || u[Zt] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = u.getAttribute(e) || "";
        c = t + c;
        var f = l.get(c);
        f ? f.push(u) : l.set(c, [u]);
      }
    }
    return l;
  }
  function Wo(t, e, n) {
    t = t.ownerDocument || t, t.head.insertBefore(
      n,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function V0(t, e, n) {
    if (n === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function Yg(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function jg(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Gg(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Xg(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Gg(e), t.suspenseyImages.push(e)), t = G0.bind(t), e.decode().then(t, t));
  }
  function Y0(t, e, n, l) {
    if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var a = Aa(l.href), u = e.querySelector(
          pu(a)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Eu.bind(t), e.then(t, t)), n.state.loading |= 4, n.instance = u, Ht(u);
          return;
        }
        u = e.ownerDocument || e, l = Hg(l), (a = Ye.get(a)) && Fo(l, a), u = u.createElement("link"), Ht(u);
        var c = u;
        c._p = new Promise(function(f, g) {
          c.onload = f, c.onerror = g;
        }), Ft(u, "link", l), n.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(n, e), (e = n.state.preload) && (n.state.loading & 3) === 0 && (t.count++, n = Eu.bind(t), e.addEventListener("load", n), e.addEventListener("error", n));
    }
  }
  var as = 0;
  function j0(t, e) {
    return t.stylesheets && t.count === 0 && is(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(n) {
      var l = setTimeout(function() {
        if (t.stylesheets && is(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && as === 0 && (as = 62500 * i0());
      var a = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && is(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > as ? 50 : 800) + e
      );
      return t.unsuspend = n, function() {
        t.unsuspend = null, clearTimeout(l), clearTimeout(a);
      };
    } : null;
  }
  function Zg(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) is(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function Eu() {
    this.count--, Zg(this);
  }
  function G0() {
    this.imgCount--, Zg(this);
  }
  var us = null;
  function is(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, us = /* @__PURE__ */ new Map(), e.forEach(X0, t), us = null, Eu.call(t));
  }
  function X0(t, e) {
    if (!(e.state.loading & 4)) {
      var n = us.get(t);
      if (n) var l = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), us.set(t, n);
        for (var a = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < a.length; u++) {
          var c = a[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (n.set(c.dataset.precedence, c), l = c);
        }
        l && n.set(null, l);
      }
      a = e.instance, c = a.getAttribute("data-precedence"), u = n.get(c) || l, u === l && n.set(null, a), n.set(c, a), this.count++, l = Eu.bind(this), a.addEventListener("load", l), a.addEventListener("error", l), u ? u.parentNode.insertBefore(a, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(a, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Oa = {
    $$typeof: J,
    Provider: null,
    Consumer: null,
    _currentValue: mn,
    _currentValue2: mn,
    _threadCount: 0
  };
  function Z0(t, e, n, l, a, u, c, f, g) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = zs(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = zs(0), this.hiddenUpdates = zs(null), this.identifierPrefix = l, this.onUncaughtError = a, this.onCaughtError = u, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = g, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function kg(t, e, n, l, a, u, c, f, g, p, O, w) {
    return t = new Z0(
      t,
      e,
      n,
      c,
      g,
      p,
      O,
      w,
      f
    ), e = 1, u === !0 && (e |= 24), u = he(3, null, null, e), t.current = u, u.stateNode = t, e = hc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: n,
      cache: e
    }, mc(u), t;
  }
  function Kg(t) {
    return t ? (t = Il, t) : Il;
  }
  function Jg(t, e, n, l, a, u) {
    a = Kg(a), l.context === null ? l.context = a : l.pendingContext = a, l = Xn(e), l.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (l.callback = u), n = Zn(t, l, e), n !== null && (me(n, t, e), Pa(n, t, e));
  }
  function $g(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function Po(t, e) {
    $g(t, e), (t = t.alternate) && $g(t, e);
  }
  function Fg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = yl(t, 67108864);
      e !== null && me(e, t, 67108864), Po(t, 67108864);
    }
  }
  function Ig(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ze();
      e = qs(e);
      var n = yl(t, e);
      n !== null && me(n, t, e), Po(t, e);
    }
  }
  var Ca = !0;
  function k0(t, e, n, l) {
    var a = V.T;
    V.T = null;
    var u = $.p;
    try {
      $.p = 2, tr(t, e, n, l);
    } finally {
      $.p = u, V.T = a;
    }
  }
  function K0(t, e, n, l) {
    var a = V.T;
    V.T = null;
    var u = $.p;
    try {
      $.p = 8, tr(t, e, n, l);
    } finally {
      $.p = u, V.T = a;
    }
  }
  function tr(t, e, n, l) {
    if (Ca) {
      var a = er(l);
      if (a === null)
        xo(
          t,
          e,
          l,
          ss,
          n
        ), Pg(t, l);
      else if ($0(
        a,
        t,
        e,
        n,
        l
      ))
        l.stopPropagation();
      else if (Pg(t, l), e & 4 && -1 < J0.indexOf(t)) {
        for (; a !== null; ) {
          var u = Vl(a);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var c = rl(u.pendingLanes);
                  if (c !== 0) {
                    var f = u;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; c; ) {
                      var g = 1 << 31 - _e(c);
                      f.entanglements[1] |= g, c &= ~g;
                    }
                    rn(u), (gt & 6) === 0 && (ki = Ee() + 500, yu(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = yl(u, 2), f !== null && me(f, u, 2), $i(), Po(u, 2);
            }
          if (u = er(l), u === null && xo(
            t,
            e,
            l,
            ss,
            n
          ), u === a) break;
          a = u;
        }
        a !== null && l.stopPropagation();
      } else
        xo(
          t,
          e,
          l,
          null,
          n
        );
    }
  }
  function er(t) {
    return t = Ls(t), nr(t);
  }
  var ss = null;
  function nr(t) {
    if (ss = null, t = fl(t), t !== null) {
      var e = d(t);
      if (e === null) t = null;
      else {
        var n = e.tag;
        if (n === 13) {
          if (t = y(e), t !== null) return t;
          t = null;
        } else if (n === 31) {
          if (t = C(e), t !== null) return t;
          t = null;
        } else if (n === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ss = t, null;
  }
  function Wg(t) {
    switch (t) {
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
        switch (im()) {
          case Qr:
            return 2;
          case Br:
            return 8;
          case Vu:
          case sm:
            return 32;
          case Hr:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var lr = !1, ll = null, al = null, ul = null, Au = /* @__PURE__ */ new Map(), _u = /* @__PURE__ */ new Map(), il = [], J0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Pg(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        ll = null;
        break;
      case "dragenter":
      case "dragleave":
        al = null;
        break;
      case "mouseover":
      case "mouseout":
        ul = null;
        break;
      case "pointerover":
      case "pointerout":
        Au.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        _u.delete(e.pointerId);
    }
  }
  function Ou(t, e, n, l, a, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: n,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [a]
    }, e !== null && (e = Vl(e), e !== null && Fg(e)), t) : (t.eventSystemFlags |= l, e = t.targetContainers, a !== null && e.indexOf(a) === -1 && e.push(a), t);
  }
  function $0(t, e, n, l, a) {
    switch (e) {
      case "focusin":
        return ll = Ou(
          ll,
          t,
          e,
          n,
          l,
          a
        ), !0;
      case "dragenter":
        return al = Ou(
          al,
          t,
          e,
          n,
          l,
          a
        ), !0;
      case "mouseover":
        return ul = Ou(
          ul,
          t,
          e,
          n,
          l,
          a
        ), !0;
      case "pointerover":
        var u = a.pointerId;
        return Au.set(
          u,
          Ou(
            Au.get(u) || null,
            t,
            e,
            n,
            l,
            a
          )
        ), !0;
      case "gotpointercapture":
        return u = a.pointerId, _u.set(
          u,
          Ou(
            _u.get(u) || null,
            t,
            e,
            n,
            l,
            a
          )
        ), !0;
    }
    return !1;
  }
  function ty(t) {
    var e = fl(t.target);
    if (e !== null) {
      var n = d(e);
      if (n !== null) {
        if (e = n.tag, e === 13) {
          if (e = y(n), e !== null) {
            t.blockedOn = e, Zr(t.priority, function() {
              Ig(n);
            });
            return;
          }
        } else if (e === 31) {
          if (e = C(n), e !== null) {
            t.blockedOn = e, Zr(t.priority, function() {
              Ig(n);
            });
            return;
          }
        } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function cs(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = er(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var l = new n.constructor(
          n.type,
          n
        );
        Hs = l, n.target.dispatchEvent(l), Hs = null;
      } else
        return e = Vl(n), e !== null && Fg(e), t.blockedOn = n, !1;
      e.shift();
    }
    return !0;
  }
  function ey(t, e, n) {
    cs(t) && n.delete(e);
  }
  function F0() {
    lr = !1, ll !== null && cs(ll) && (ll = null), al !== null && cs(al) && (al = null), ul !== null && cs(ul) && (ul = null), Au.forEach(ey), _u.forEach(ey);
  }
  function os(t, e) {
    t.blockedOn === e && (t.blockedOn = null, lr || (lr = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      F0
    )));
  }
  var rs = null;
  function ny(t) {
    rs !== t && (rs = t, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        rs === t && (rs = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e], l = t[e + 1], a = t[e + 2];
          if (typeof l != "function") {
            if (nr(l || n) === null)
              continue;
            break;
          }
          var u = Vl(n);
          u !== null && (t.splice(e, 3), e -= 3, Bc(
            u,
            {
              pending: !0,
              data: a,
              method: n.method,
              action: l
            },
            l,
            a
          ));
        }
      }
    ));
  }
  function Ra(t) {
    function e(g) {
      return os(g, t);
    }
    ll !== null && os(ll, t), al !== null && os(al, t), ul !== null && os(ul, t), Au.forEach(e), _u.forEach(e);
    for (var n = 0; n < il.length; n++) {
      var l = il[n];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < il.length && (n = il[0], n.blockedOn === null); )
      ty(n), n.blockedOn === null && il.shift();
    if (n = (t.ownerDocument || t).$$reactFormReplay, n != null)
      for (l = 0; l < n.length; l += 3) {
        var a = n[l], u = n[l + 1], c = a[fe] || null;
        if (typeof u == "function")
          c || ny(n);
        else if (c) {
          var f = null;
          if (u && u.hasAttribute("formAction")) {
            if (a = u, c = u[fe] || null)
              f = c.formAction;
            else if (nr(a) !== null) continue;
          } else f = c.action;
          typeof f == "function" ? n[l + 1] = f : (n.splice(l, 3), l -= 3), ny(n);
        }
      }
  }
  function ly() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(c) {
            return a = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      a !== null && (a(), a = null), l || setTimeout(n, 20);
    }
    function n() {
      if (!l && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, a = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(n, 100), function() {
        l = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), a !== null && (a(), a = null);
      };
    }
  }
  function ar(t) {
    this._internalRoot = t;
  }
  fs.prototype.render = ar.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var n = e.current, l = ze();
    Jg(n, l, t, e, null, null);
  }, fs.prototype.unmount = ar.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Jg(t.current, 2, null, t, null, null), $i(), e[Ll] = null;
    }
  };
  function fs(t) {
    this._internalRoot = t;
  }
  fs.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Xr();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < il.length && e !== 0 && e < il[n].priority; n++) ;
      il.splice(n, 0, t), n === 0 && ty(t);
    }
  };
  var ay = i.version;
  if (ay !== "19.3.1")
    throw Error(
      o(
        527,
        ay,
        "19.3.1"
      )
    );
  $.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = N(e), t = t !== null ? M(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var I0 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: V,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var hs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!hs.isDisabled && hs.supportsFiber)
      try {
        Da = hs.inject(
          I0
        ), Ae = hs;
      } catch {
      }
  }
  return Cu.createRoot = function(t, e) {
    if (!h(t)) throw Error(o(299));
    var n = !1, l = "", a = Kh, u = Jh, c = $h;
    return e != null && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (l = e.identifierPrefix), e.onUncaughtError !== void 0 && (a = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError)), e = kg(
      t,
      1,
      !1,
      null,
      null,
      n,
      l,
      null,
      a,
      u,
      c,
      ly
    ), t[Ll] = e.current, Uo(t), new ar(e);
  }, Cu.hydrateRoot = function(t, e, n) {
    if (!h(t)) throw Error(o(299));
    var l = !1, a = "", u = Kh, c = Jh, f = $h, g = null;
    return n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (a = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (c = n.onCaughtError), n.onRecoverableError !== void 0 && (f = n.onRecoverableError), n.formState !== void 0 && (g = n.formState)), e = kg(
      t,
      1,
      !0,
      e,
      n ?? null,
      l,
      a,
      g,
      u,
      c,
      f,
      ly
    ), e.context = Kg(null), n = e.current, l = ze(), l = qs(l), a = Xn(l), a.callback = null, Zn(n, a, l), n = l, e.current.lanes = n, xa(e, n), rn(e), t[Ll] = e.current, Uo(t), new fs(e);
  }, Cu.version = "19.3.1", Cu;
}
var hy;
function iS() {
  if (hy) return ir.exports;
  hy = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (i) {
        console.error(i);
      }
  }
  return r(), ir.exports = uS(), ir.exports;
}
var sS = iS(), dn = [], je = [], cS = Uint8Array, rr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var wa = 0, oS = rr.length; wa < oS; ++wa)
  dn[wa] = rr[wa], je[rr.charCodeAt(wa)] = wa;
je[45] = 62;
je[95] = 63;
function rS(r) {
  var i = r.length;
  if (i % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var s = r.indexOf("=");
  s === -1 && (s = i);
  var o = s === i ? 0 : 4 - s % 4;
  return [s, o];
}
function fS(r, i, s) {
  return (i + s) * 3 / 4 - s;
}
function Du(r) {
  var i, s = rS(r), o = s[0], h = s[1], d = new cS(fS(r, o, h)), y = 0, C = h > 0 ? o - 4 : o, _;
  for (_ = 0; _ < C; _ += 4)
    i = je[r.charCodeAt(_)] << 18 | je[r.charCodeAt(_ + 1)] << 12 | je[r.charCodeAt(_ + 2)] << 6 | je[r.charCodeAt(_ + 3)], d[y++] = i >> 16 & 255, d[y++] = i >> 8 & 255, d[y++] = i & 255;
  return h === 2 && (i = je[r.charCodeAt(_)] << 2 | je[r.charCodeAt(_ + 1)] >> 4, d[y++] = i & 255), h === 1 && (i = je[r.charCodeAt(_)] << 10 | je[r.charCodeAt(_ + 1)] << 4 | je[r.charCodeAt(_ + 2)] >> 2, d[y++] = i >> 8 & 255, d[y++] = i & 255), d;
}
function hS(r) {
  return dn[r >> 18 & 63] + dn[r >> 12 & 63] + dn[r >> 6 & 63] + dn[r & 63];
}
function dS(r, i, s) {
  for (var o, h = [], d = i; d < s; d += 3)
    o = (r[d] << 16 & 16711680) + (r[d + 1] << 8 & 65280) + (r[d + 2] & 255), h.push(hS(o));
  return h.join("");
}
function Uu(r) {
  for (var i, s = r.length, o = s % 3, h = [], d = 16383, y = 0, C = s - o; y < C; y += d)
    h.push(
      dS(
        r,
        y,
        y + d > C ? C : y + d
      )
    );
  return o === 1 ? (i = r[s - 1], h.push(dn[i >> 2] + dn[i << 4 & 63] + "==")) : o === 2 && (i = (r[s - 2] << 8) + r[s - 1], h.push(
    dn[i >> 10] + dn[i >> 4 & 63] + dn[i << 2 & 63] + "="
  )), h.join("");
}
function be(r) {
  if (r === void 0)
    return {};
  if (!Dy(r))
    throw new Error(
      `The arguments to a Convex function must be an object. Received: ${r}`
    );
  return r;
}
function qy(r) {
  if (typeof r > "u")
    throw new Error(
      "Client created with undefined deployment address. If you used an environment variable, check that it's set."
    );
  if (typeof r != "string")
    throw new Error(
      `Invalid deployment address: found ${r}".`
    );
  if (!(r.startsWith("http:") || r.startsWith("https:")))
    throw new Error(
      `Invalid deployment address: Must start with "https://" or "http://". Found "${r}".`
    );
  try {
    new URL(r);
  } catch {
    throw new Error(
      `Invalid deployment address: "${r}" is not a valid URL. If you believe this URL is correct, use the \`skipConvexDeploymentUrlCheck\` option to bypass this.`
    );
  }
  if (r.endsWith(".convex.site"))
    throw new Error(
      `Invalid deployment address: "${r}" ends with .convex.site, which is used for HTTP Actions. Convex deployment URLs typically end with .convex.cloud? If you believe this URL is correct, use the \`skipConvexDeploymentUrlCheck\` option to bypass this.`
    );
}
function Dy(r) {
  const i = typeof r == "object", s = Object.getPrototypeOf(r), o = s === null || s === Object.prototype || // Objects generated from other contexts (e.g. across Node.js `vm` modules) will not satisfy the previous
  // conditions but are still simple objects.
  s?.constructor?.name === "Object";
  return i && o;
}
const Uy = !0, za = BigInt("-9223372036854775808"), Rr = BigInt("9223372036854775807"), Ar = BigInt("0"), gS = BigInt("8"), yS = BigInt("256"), fr = "This commit timestamp is unresolved: its value is assigned when the mutation commits. Read the document after the mutation completes to get its value.";
class xy {
  [Symbol.toPrimitive](i) {
    if (i === "string")
      return this.toString();
    throw new Error(fr);
  }
  valueOf() {
    throw new Error(fr);
  }
  toJSON() {
    throw new Error(fr);
  }
  toString() {
    return "[unresolved commit timestamp]";
  }
}
const mS = new xy();
function Qy(r) {
  return Number.isNaN(r) || !Number.isFinite(r) || Object.is(r, -0);
}
function vS(r) {
  r < Ar && (r -= za + za);
  let i = r.toString(16);
  i.length % 2 === 1 && (i = "0" + i);
  const s = new Uint8Array(new ArrayBuffer(8));
  let o = 0;
  for (const h of i.match(/.{2}/g).reverse())
    s.set([parseInt(h, 16)], o++), r >>= gS;
  return Uu(s);
}
function SS(r) {
  const i = Du(r);
  if (i.byteLength !== 8)
    throw new Error(
      `Received ${i.byteLength} bytes, expected 8 for $integer`
    );
  let s = Ar, o = Ar;
  for (const h of i)
    s += BigInt(h) * yS ** o, o++;
  return s > Rr && (s += za + za), s;
}
function bS(r) {
  if (r < za || Rr < r)
    throw new Error(
      `BigInt ${r} does not fit into a 64-bit signed integer.`
    );
  const i = new ArrayBuffer(8);
  return new DataView(i).setBigInt64(0, r, !0), Uu(new Uint8Array(i));
}
function pS(r) {
  const i = Du(r);
  if (i.byteLength !== 8)
    throw new Error(
      `Received ${i.byteLength} bytes, expected 8 for $integer`
    );
  return new DataView(i.buffer).getBigInt64(0, !0);
}
const TS = DataView.prototype.setBigInt64 ? bS : vS, ES = DataView.prototype.getBigInt64 ? pS : SS, dy = 1024;
function By(r) {
  if (r.length > dy)
    throw new Error(
      `Field name ${r} exceeds maximum field name length ${dy}.`
    );
  if (r.startsWith("$"))
    throw new Error(`Field name ${r} starts with a '$', which is reserved.`);
  for (let i = 0; i < r.length; i += 1) {
    const s = r.charCodeAt(i);
    if (s < 32 || s >= 127)
      throw new Error(
        `Field name ${r} has invalid character '${r[i]}': Field names can only contain non-control ASCII characters`
      );
  }
}
function Fe(r) {
  if (r === null || typeof r == "boolean" || typeof r == "number" || typeof r == "string")
    return r;
  if (Array.isArray(r))
    return r.map((o) => Fe(o));
  if (typeof r != "object")
    throw new Error(`Unexpected type of ${r}`);
  const i = Object.entries(r);
  if (i.length === 1) {
    const o = i[0][0];
    if (o === "$bytes") {
      if (typeof r.$bytes != "string")
        throw new Error(`Malformed $bytes field on ${r}`);
      return Du(r.$bytes).buffer;
    }
    if (o === "$integer") {
      if (typeof r.$integer != "string")
        throw new Error(`Malformed $integer field on ${r}`);
      return ES(r.$integer);
    }
    if (o === "$float") {
      if (typeof r.$float != "string")
        throw new Error(`Malformed $float field on ${r}`);
      const h = Du(r.$float);
      if (h.byteLength !== 8)
        throw new Error(
          `Received ${h.byteLength} bytes, expected 8 for $float`
        );
      const y = new DataView(h.buffer).getFloat64(0, Uy);
      if (!Qy(y))
        throw new Error(`Float ${y} should be encoded as a number`);
      return y;
    }
    if (o === "$commitTs") {
      if (r.$commitTs !== null)
        throw new Error(`Malformed $commitTs field on ${r}`);
      return mS;
    }
    if (o === "$set")
      throw new Error(
        "Received a Set which is no longer supported as a Convex type."
      );
    if (o === "$map")
      throw new Error(
        "Received a Map which is no longer supported as a Convex type."
      );
  }
  const s = {};
  for (const [o, h] of Object.entries(r))
    By(o), s[o] = Fe(h);
  return s;
}
const gy = 16384;
function Nu(r) {
  const i = JSON.stringify(r, (s, o) => o === void 0 ? "undefined" : typeof o == "function" ? "[Function]" : typeof o == "symbol" ? String(o) : typeof o == "bigint" ? `${o.toString()}n` : o);
  if (i.length > gy) {
    const s = "[...truncated]";
    let o = gy - s.length;
    const h = i.codePointAt(o - 1);
    return h !== void 0 && h > 65535 && (o -= 1), i.substring(0, o) + s;
  }
  return i;
}
function _r(r, i, s, o) {
  if (r === void 0) {
    const y = s && ` (present at path ${s} in original object ${Nu(
      i
    )})`;
    throw new Error(
      `undefined is not a valid Convex value${y}. To learn about Convex's supported types, see https://docs.convex.dev/using/types.`
    );
  }
  if (r === null)
    return r;
  if (typeof r == "bigint") {
    if (r < za || Rr < r)
      throw new Error(
        `BigInt ${r} does not fit into a 64-bit signed integer.`
      );
    return { $integer: TS(r) };
  }
  if (typeof r == "number")
    if (Qy(r)) {
      const y = new ArrayBuffer(8);
      return new DataView(y).setFloat64(0, r, Uy), { $float: Uu(new Uint8Array(y)) };
    } else
      return r;
  if (typeof r == "boolean" || typeof r == "string")
    return r;
  if (r instanceof ArrayBuffer)
    return { $bytes: Uu(new Uint8Array(r)) };
  if (r instanceof xy)
    return { $commitTs: null };
  if (Array.isArray(r))
    return r.map(
      (y, C) => _r(y, i, s + `[${C}]`)
    );
  if (r instanceof Set)
    throw new Error(
      hr(s, "Set", [...r], i)
    );
  if (r instanceof Map)
    throw new Error(
      hr(s, "Map", [...r], i)
    );
  if (!Dy(r)) {
    const y = r?.constructor?.name, C = y ? `${y} ` : "";
    throw new Error(
      hr(s, C, r, i)
    );
  }
  const h = {}, d = Object.entries(r);
  d.sort(([y, C], [_, N]) => y === _ ? 0 : y < _ ? -1 : 1);
  for (const [y, C] of d)
    C !== void 0 && (By(y), h[y] = _r(C, i, s + `.${y}`));
  return h;
}
function hr(r, i, s, o) {
  return r ? `${i}${Nu(
    s
  )} is not a supported Convex type (present at path ${r} in original object ${Nu(
    o
  )}). To learn about Convex's supported types, see https://docs.convex.dev/using/types.` : `${i}${Nu(
    s
  )} is not a supported Convex type.`;
}
function pe(r) {
  return _r(r, r, "");
}
var AS = Object.defineProperty, _S = (r, i, s) => i in r ? AS(r, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[i] = s, dr = (r, i, s) => _S(r, typeof i != "symbol" ? i + "" : i, s), yy, my;
const OS = /* @__PURE__ */ Symbol.for("ConvexError");
class Ul extends (my = Error, yy = OS, my) {
  constructor(i) {
    super(typeof i == "string" ? i : Nu(i)), dr(this, "name", "ConvexError"), dr(this, "data"), dr(this, yy, !0), this.data = i;
  }
}
const Hy = () => Array.from({ length: 4 }, () => 0);
Hy();
Hy();
const Dl = "1.52.0";
var CS = Object.defineProperty, RS = (r, i, s) => i in r ? CS(r, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[i] = s, vy = (r, i, s) => RS(r, typeof i != "symbol" ? i + "" : i, s);
const wS = "color:rgb(0, 145, 255)";
function Ly(r) {
  switch (r) {
    case "query":
      return "Q";
    case "mutation":
      return "M";
    case "action":
      return "A";
    case "any":
      return "?";
  }
}
class Vy {
  constructor(i) {
    vy(this, "_onLogLineFuncs"), vy(this, "_verbose"), this._onLogLineFuncs = {}, this._verbose = i.verbose;
  }
  addLogLineListener(i) {
    let s = Math.random().toString(36).substring(2, 15);
    for (let o = 0; o < 10 && this._onLogLineFuncs[s] !== void 0; o++)
      s = Math.random().toString(36).substring(2, 15);
    return this._onLogLineFuncs[s] = i, () => {
      delete this._onLogLineFuncs[s];
    };
  }
  logVerbose(...i) {
    if (this._verbose)
      for (const s of Object.values(this._onLogLineFuncs))
        s("debug", `${(/* @__PURE__ */ new Date()).toISOString()}`, ...i);
  }
  log(...i) {
    for (const s of Object.values(this._onLogLineFuncs))
      s("info", ...i);
  }
  warn(...i) {
    for (const s of Object.values(this._onLogLineFuncs))
      s("warn", ...i);
  }
  error(...i) {
    for (const s of Object.values(this._onLogLineFuncs))
      s("error", ...i);
  }
}
function wr(r) {
  const i = new Vy(r);
  return i.addLogLineListener((s, ...o) => {
    switch (s) {
      case "debug":
        console.debug(...o);
        break;
      case "info":
        console.log(...o);
        break;
      case "warn":
        console.warn(...o);
        break;
      case "error":
        console.error(...o);
        break;
      default:
        console.log(...o);
    }
  }), i;
}
function Mr(r) {
  return new Vy(r);
}
function cl(r, i, s, o, h) {
  const d = Ly(s);
  if (typeof h == "object" && (h = `ConvexError ${JSON.stringify(h.errorData, null, 2)}`), i === "info") {
    const y = h.match(/^\[.*?\] /);
    if (y === null) {
      r.error(
        `[CONVEX ${d}(${o})] Could not parse console.log`
      );
      return;
    }
    const C = h.slice(1, y[0].length - 2), _ = h.slice(y[0].length);
    r.log(`%c[CONVEX ${d}(${o})] [${C}]`, wS, _);
  } else
    r.error(`[CONVEX ${d}(${o})] ${h}`);
}
function MS(r, i) {
  const s = `[CONVEX FATAL ERROR] ${i}`;
  return r.error(s), new Error(s);
}
function Na(r, i, s) {
  return `[CONVEX ${Ly(r)}(${i})] ${s.errorMessage}
  Called by client`;
}
function Or(r, i) {
  return i.data = r.errorData, i;
}
function Ql(r) {
  const i = r.split(":");
  let s, o;
  return i.length === 1 ? (s = i[0], o = "default") : (s = i.slice(0, i.length - 1).join(":"), o = i[i.length - 1]), s.endsWith(".js") && (s = s.slice(0, -3)), `${s}:${o}`;
}
function xl(r, i) {
  return JSON.stringify({
    udfPath: Ql(r),
    args: pe(i)
  });
}
function Sy(r, i, s) {
  const { initialNumItems: o, id: h } = s;
  return JSON.stringify({
    type: "paginated",
    udfPath: Ql(r),
    args: pe(i),
    options: pe({ initialNumItems: o, id: h })
  });
}
var NS = Object.defineProperty, zS = (r, i, s) => i in r ? NS(r, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[i] = s, fn = (r, i, s) => zS(r, typeof i != "symbol" ? i + "" : i, s);
class qS {
  constructor() {
    fn(this, "nextQueryId"), fn(this, "querySetVersion"), fn(this, "querySet"), fn(this, "queryIdToToken"), fn(this, "identityVersion"), fn(this, "auth"), fn(this, "outstandingQueriesOlderThanRestart"), fn(this, "outstandingAuthOlderThanRestart"), fn(this, "paused"), fn(this, "pendingQuerySetModifications"), this.nextQueryId = 0, this.querySetVersion = 0, this.identityVersion = 0, this.querySet = /* @__PURE__ */ new Map(), this.queryIdToToken = /* @__PURE__ */ new Map(), this.outstandingQueriesOlderThanRestart = /* @__PURE__ */ new Set(), this.outstandingAuthOlderThanRestart = !1, this.paused = !1, this.pendingQuerySetModifications = /* @__PURE__ */ new Map();
  }
  hasSyncedPastLastReconnect() {
    return this.outstandingQueriesOlderThanRestart.size === 0 && !this.outstandingAuthOlderThanRestart;
  }
  markAuthCompletion() {
    this.outstandingAuthOlderThanRestart = !1;
  }
  subscribe(i, s, o, h) {
    const d = Ql(i), y = xl(d, s), C = this.querySet.get(y);
    if (C !== void 0)
      return C.numSubscribers += 1, {
        queryToken: y,
        modification: null,
        unsubscribe: () => this.removeSubscriber(y)
      };
    {
      const _ = this.nextQueryId++, N = {
        id: _,
        canonicalizedUdfPath: d,
        args: s,
        numSubscribers: 1,
        journal: o,
        componentPath: h
      };
      this.querySet.set(y, N), this.queryIdToToken.set(_, y);
      const M = this.querySetVersion, A = this.querySetVersion + 1, x = {
        type: "Add",
        queryId: _,
        udfPath: d,
        args: [pe(s)],
        journal: o,
        componentPath: h
      };
      return this.paused ? this.pendingQuerySetModifications.set(_, x) : this.querySetVersion = A, {
        queryToken: y,
        modification: {
          type: "ModifyQuerySet",
          baseVersion: M,
          newVersion: A,
          modifications: [x]
        },
        unsubscribe: () => this.removeSubscriber(y)
      };
    }
  }
  transition(i) {
    for (const s of i.modifications)
      switch (s.type) {
        case "QueryUpdated":
        case "QueryFailed": {
          this.outstandingQueriesOlderThanRestart.delete(s.queryId);
          const o = s.journal;
          if (o !== void 0) {
            const h = this.queryIdToToken.get(s.queryId);
            h !== void 0 && (this.querySet.get(h).journal = o);
          }
          break;
        }
        case "QueryRemoved": {
          this.outstandingQueriesOlderThanRestart.delete(s.queryId);
          break;
        }
        default:
          throw new Error(`Invalid modification ${s.type}`);
      }
  }
  queryId(i, s) {
    const o = Ql(i), h = xl(o, s), d = this.querySet.get(h);
    return d !== void 0 ? d.id : null;
  }
  isCurrentOrNewerAuthVersion(i) {
    return i >= this.identityVersion;
  }
  getAuth() {
    return this.auth;
  }
  setAuth(i) {
    this.auth = {
      tokenType: "User",
      value: i
    };
    const s = this.identityVersion;
    return this.paused || (this.identityVersion = s + 1), {
      type: "Authenticate",
      baseVersion: s,
      ...this.auth
    };
  }
  setAdminAuth(i, s) {
    const o = {
      tokenType: "Admin",
      value: i,
      impersonating: s
    };
    this.auth = o;
    const h = this.identityVersion;
    return this.paused || (this.identityVersion = h + 1), {
      type: "Authenticate",
      baseVersion: h,
      ...o
    };
  }
  clearAuth() {
    this.auth = void 0, this.markAuthCompletion();
    const i = this.identityVersion;
    return this.paused || (this.identityVersion = i + 1), {
      type: "Authenticate",
      tokenType: "None",
      baseVersion: i
    };
  }
  hasAuth() {
    return !!this.auth;
  }
  isNewAuth(i) {
    return this.auth?.value !== i;
  }
  queryPath(i) {
    const s = this.queryIdToToken.get(i);
    return s ? this.querySet.get(s).canonicalizedUdfPath : null;
  }
  queryArgs(i) {
    const s = this.queryIdToToken.get(i);
    return s ? this.querySet.get(s).args : null;
  }
  queryToken(i) {
    return this.queryIdToToken.get(i) ?? null;
  }
  queryJournal(i) {
    return this.querySet.get(i)?.journal;
  }
  restart() {
    this.unpause(), this.outstandingQueriesOlderThanRestart.clear();
    const i = [];
    for (const h of this.querySet.values()) {
      const d = {
        type: "Add",
        queryId: h.id,
        udfPath: h.canonicalizedUdfPath,
        args: [pe(h.args)],
        journal: h.journal,
        componentPath: h.componentPath
      };
      i.push(d), this.outstandingQueriesOlderThanRestart.add(h.id);
    }
    this.querySetVersion = 1;
    const s = {
      type: "ModifyQuerySet",
      baseVersion: 0,
      newVersion: 1,
      modifications: i
    };
    if (!this.auth)
      return this.identityVersion = 0, [s, void 0];
    this.outstandingAuthOlderThanRestart = !0;
    const o = {
      type: "Authenticate",
      baseVersion: 0,
      ...this.auth
    };
    return this.identityVersion = 1, [s, o];
  }
  pause() {
    this.paused = !0;
  }
  resume() {
    const i = this.pendingQuerySetModifications.size > 0 ? {
      type: "ModifyQuerySet",
      baseVersion: this.querySetVersion,
      newVersion: ++this.querySetVersion,
      modifications: Array.from(
        this.pendingQuerySetModifications.values()
      )
    } : void 0, s = this.auth !== void 0 ? {
      type: "Authenticate",
      baseVersion: this.identityVersion++,
      ...this.auth
    } : void 0;
    return this.unpause(), [i, s];
  }
  unpause() {
    this.paused = !1, this.pendingQuerySetModifications.clear();
  }
  removeSubscriber(i) {
    const s = this.querySet.get(i);
    if (s.numSubscribers > 1)
      return s.numSubscribers -= 1, null;
    {
      this.querySet.delete(i), this.queryIdToToken.delete(s.id), this.outstandingQueriesOlderThanRestart.delete(s.id);
      const o = this.querySetVersion, h = this.querySetVersion + 1, d = {
        type: "Remove",
        queryId: s.id
      };
      return this.paused ? this.pendingQuerySetModifications.has(s.id) ? this.pendingQuerySetModifications.delete(s.id) : this.pendingQuerySetModifications.set(s.id, d) : this.querySetVersion = h, {
        type: "ModifyQuerySet",
        baseVersion: o,
        newVersion: h,
        modifications: [d]
      };
    }
  }
}
var DS = Object.defineProperty, US = (r, i, s) => i in r ? DS(r, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[i] = s, ds = (r, i, s) => US(r, typeof i != "symbol" ? i + "" : i, s);
class xS {
  constructor(i, s) {
    this.logger = i, this.markConnectionStateDirty = s, ds(this, "inflightRequests"), ds(this, "requestsOlderThanRestart"), ds(this, "inflightMutationsCount", 0), ds(this, "inflightActionsCount", 0), this.inflightRequests = /* @__PURE__ */ new Map(), this.requestsOlderThanRestart = /* @__PURE__ */ new Set();
  }
  request(i, s) {
    const o = new Promise((h) => {
      const d = s ? "Requested" : "NotSent";
      this.inflightRequests.set(i.requestId, {
        message: i,
        status: { status: d, requestedAt: /* @__PURE__ */ new Date(), onResult: h }
      }), i.type === "Mutation" ? this.inflightMutationsCount++ : i.type === "Action" && this.inflightActionsCount++;
    });
    return this.markConnectionStateDirty(), o;
  }
  /**
   * Update the state after receiving a response.
   *
   * @returns A RequestId if the request is complete and its optimistic update
   * can be dropped, null otherwise.
   */
  onResponse(i) {
    const s = this.inflightRequests.get(i.requestId);
    if (s === void 0 || s.status.status === "Completed")
      return null;
    const o = s.message.type === "Mutation" ? "mutation" : "action", h = s.message.udfPath;
    for (const _ of i.logLines)
      cl(this.logger, "info", o, h, _);
    const d = s.status;
    let y, C;
    if (i.success)
      y = {
        success: !0,
        logLines: i.logLines,
        value: Fe(i.result)
      }, C = () => d.onResult(y);
    else {
      const _ = i.result, { errorData: N } = i;
      cl(this.logger, "error", o, h, _), y = {
        success: !1,
        errorMessage: _,
        errorData: N !== void 0 ? Fe(N) : void 0,
        logLines: i.logLines
      }, C = () => d.onResult(y);
    }
    return i.type === "ActionResponse" || !i.success ? (C(), this.inflightRequests.delete(i.requestId), this.requestsOlderThanRestart.delete(i.requestId), s.message.type === "Action" ? this.inflightActionsCount-- : s.message.type === "Mutation" && this.inflightMutationsCount--, this.markConnectionStateDirty(), { requestId: i.requestId, result: y }) : (s.status = {
      status: "Completed",
      result: y,
      ts: i.ts,
      onResolve: C
    }, null);
  }
  // Remove and returns completed requests.
  removeCompleted(i) {
    const s = /* @__PURE__ */ new Map();
    for (const [o, h] of this.inflightRequests.entries()) {
      const d = h.status;
      d.status === "Completed" && d.ts.lessThanOrEqual(i) && (d.onResolve(), s.set(o, d.result), h.message.type === "Mutation" ? this.inflightMutationsCount-- : h.message.type === "Action" && this.inflightActionsCount--, this.inflightRequests.delete(o), this.requestsOlderThanRestart.delete(o));
    }
    return s.size > 0 && this.markConnectionStateDirty(), s;
  }
  restart() {
    this.requestsOlderThanRestart = new Set(this.inflightRequests.keys());
    const i = [];
    for (const [s, o] of this.inflightRequests) {
      if (o.status.status === "NotSent") {
        o.status.status = "Requested", i.push(o.message);
        continue;
      }
      if (o.message.type === "Mutation")
        i.push(o.message);
      else if (o.message.type === "Action") {
        if (this.inflightRequests.delete(s), this.requestsOlderThanRestart.delete(s), this.inflightActionsCount--, o.status.status === "Completed")
          throw new Error("Action should never be in 'Completed' state");
        o.status.onResult({
          success: !1,
          errorMessage: "Connection lost while action was in flight",
          logLines: []
        });
      }
    }
    return this.markConnectionStateDirty(), i;
  }
  resume() {
    const i = [];
    for (const [, s] of this.inflightRequests)
      if (s.status.status === "NotSent") {
        s.status.status = "Requested", i.push(s.message);
        continue;
      }
    return i;
  }
  /**
   * @returns true if there are any requests that have been requested but have
   * not be completed yet.
   */
  hasIncompleteRequests() {
    for (const i of this.inflightRequests.values())
      if (i.status.status === "Requested")
        return !0;
    return !1;
  }
  /**
   * @returns true if there are any inflight requests, including ones that have
   * completed on the server, but have not been applied.
   */
  hasInflightRequests() {
    return this.inflightRequests.size > 0;
  }
  /**
   * @returns true if there are any inflight requests, that have been hanging around
   * since prior to the most recent restart.
   */
  hasSyncedPastLastReconnect() {
    return this.requestsOlderThanRestart.size === 0;
  }
  timeOfOldestInflightRequest() {
    if (this.inflightRequests.size === 0)
      return null;
    let i = Date.now();
    for (const s of this.inflightRequests.values())
      s.status.status !== "Completed" && s.status.requestedAt.getTime() < i && (i = s.status.requestedAt.getTime());
    return new Date(i);
  }
  /**
   * @returns The number of mutations currently in flight.
   */
  inflightMutations() {
    return this.inflightMutationsCount;
  }
  /**
   * @returns The number of actions currently in flight.
   */
  inflightActions() {
    return this.inflightActionsCount;
  }
}
const xu = /* @__PURE__ */ Symbol.for("functionName"), Yy = /* @__PURE__ */ Symbol.for("toReferencePath");
function QS(r) {
  return r[Yy] ?? null;
}
function BS(r) {
  return r.startsWith("function://");
}
function HS(r) {
  let i;
  if (typeof r == "string")
    BS(r) ? i = { functionHandle: r } : i = { name: r };
  else if (r[xu])
    i = { name: r[xu] };
  else {
    const s = QS(r);
    if (!s)
      throw new Error(`${r} is not a functionReference`);
    i = { reference: s };
  }
  return i;
}
function jt(r) {
  const i = HS(r);
  if (i.name === void 0)
    throw i.functionHandle !== void 0 ? new Error(
      `Expected function reference like "api.file.func" or "internal.file.func", but received function handle ${i.functionHandle}`
    ) : i.reference !== void 0 ? new Error(
      `Expected function reference in the current component like "api.file.func" or "internal.file.func", but received reference ${i.reference}`
    ) : new Error(
      `Expected function reference like "api.file.func" or "internal.file.func", but received ${JSON.stringify(i)}`
    );
  if (typeof r == "string") return r;
  const s = r[xu];
  if (!s)
    throw new Error(`${r} is not a functionReference`);
  return s;
}
function jy(r) {
  return { [xu]: r };
}
function Gy(r = []) {
  const i = {
    get(s, o) {
      if (typeof o == "string") {
        const h = [...r, o];
        return Gy(h);
      } else if (o === xu) {
        if (r.length < 2) {
          const y = ["api", ...r].join(".");
          throw new Error(
            `API path is expected to be of the form \`api.moduleName.functionName\`. Found: \`${y}\``
          );
        }
        const h = r.slice(0, -1).join("/"), d = r[r.length - 1];
        return d === "default" ? h : h + ":" + d;
      } else return o === Symbol.toStringTag ? "FunctionReference" : void 0;
    }
  };
  return new Proxy({}, i);
}
const LS = Gy();
var VS = Object.defineProperty, YS = (r, i, s) => i in r ? VS(r, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[i] = s, Es = (r, i, s) => YS(r, typeof i != "symbol" ? i + "" : i, s);
class Qu {
  constructor(i) {
    Es(this, "queryResults"), Es(this, "modifiedQueries"), this.queryResults = i, this.modifiedQueries = [];
  }
  getQuery(i, ...s) {
    const o = be(s[0]), h = jt(i), d = this.queryResults.get(
      xl(h, o)
    );
    if (d !== void 0)
      return Qu.queryValue(d.result);
  }
  getAllQueries(i) {
    const s = [], o = jt(i);
    for (const h of this.queryResults.values())
      h.udfPath === Ql(o) && s.push({
        args: h.args,
        value: Qu.queryValue(h.result)
      });
    return s;
  }
  setQuery(i, s, o) {
    const h = be(s), d = jt(i), y = xl(d, h);
    let C;
    o === void 0 ? C = void 0 : C = {
      success: !0,
      value: o,
      // It's an optimistic update, so there are no function logs to show.
      logLines: []
    };
    const _ = {
      udfPath: d,
      args: h,
      result: C
    };
    this.queryResults.set(y, _), this.modifiedQueries.push(y);
  }
  static queryValue(i) {
    if (i !== void 0)
      return i.success ? i.value : void 0;
  }
}
class jS {
  constructor() {
    Es(this, "queryResults"), Es(this, "optimisticUpdates"), this.queryResults = /* @__PURE__ */ new Map(), this.optimisticUpdates = [];
  }
  /**
   * Apply all optimistic updates on top of server query results
   */
  ingestQueryResultsFromServer(i, s) {
    this.optimisticUpdates = this.optimisticUpdates.filter((y) => !s.has(y.mutationId));
    const o = this.queryResults;
    this.queryResults = new Map(i);
    const h = new Qu(this.queryResults);
    for (const y of this.optimisticUpdates)
      y.update(h);
    const d = [];
    for (const [y, C] of this.queryResults) {
      const _ = o.get(y);
      (_ === void 0 || _.result !== C.result) && d.push(y);
    }
    return d;
  }
  applyOptimisticUpdate(i, s) {
    this.optimisticUpdates.push({
      update: i,
      mutationId: s
    });
    const o = new Qu(this.queryResults);
    return i(o), o.modifiedQueries;
  }
  /**
   * "Raw" with respect to errors vs values, but query results still have
   * optimistic updates applied.
   *
   * @internal
   */
  rawQueryResult(i) {
    const s = this.queryResults.get(i);
    if (s !== void 0)
      return s.result;
  }
  queryResult(i) {
    const s = this.queryResults.get(i);
    if (s === void 0)
      return;
    const o = s.result;
    if (o !== void 0) {
      if (o.success)
        return o.value;
      throw o.errorData !== void 0 ? Or(
        o,
        new Ul(
          Na("query", s.udfPath, o)
        )
      ) : new Error(
        Na("query", s.udfPath, o)
      );
    }
  }
  hasQueryResult(i) {
    return this.queryResults.get(i) !== void 0;
  }
  /**
   * @internal
   */
  queryLogs(i) {
    return this.queryResults.get(i)?.result?.logLines;
  }
}
var GS = Object.defineProperty, XS = (r, i, s) => i in r ? GS(r, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[i] = s, gr = (r, i, s) => XS(r, typeof i != "symbol" ? i + "" : i, s);
class Se {
  constructor(i, s) {
    gr(this, "low"), gr(this, "high"), gr(this, "__isUnsignedLong__"), this.low = i | 0, this.high = s | 0, this.__isUnsignedLong__ = !0;
  }
  static isLong(i) {
    return (i && i.__isUnsignedLong__) === !0;
  }
  // prettier-ignore
  static fromBytesLE(i) {
    return new Se(
      i[0] | i[1] << 8 | i[2] << 16 | i[3] << 24,
      i[4] | i[5] << 8 | i[6] << 16 | i[7] << 24
    );
  }
  // prettier-ignore
  toBytesLE() {
    const i = this.high, s = this.low;
    return [
      s & 255,
      s >>> 8 & 255,
      s >>> 16 & 255,
      s >>> 24,
      i & 255,
      i >>> 8 & 255,
      i >>> 16 & 255,
      i >>> 24
    ];
  }
  static fromNumber(i) {
    return isNaN(i) || i < 0 ? by : i >= ZS ? kS : new Se(i % zu | 0, i / zu | 0);
  }
  toString() {
    return (BigInt(this.high) * BigInt(zu) + BigInt(this.low)).toString();
  }
  equals(i) {
    return Se.isLong(i) || (i = Se.fromValue(i)), this.high >>> 31 === 1 && i.high >>> 31 === 1 ? !1 : this.high === i.high && this.low === i.low;
  }
  notEquals(i) {
    return !this.equals(i);
  }
  comp(i) {
    return Se.isLong(i) || (i = Se.fromValue(i)), this.equals(i) ? 0 : i.high >>> 0 > this.high >>> 0 || i.high === this.high && i.low >>> 0 > this.low >>> 0 ? -1 : 1;
  }
  lessThanOrEqual(i) {
    return this.comp(
      /* validates */
      i
    ) <= 0;
  }
  static fromValue(i) {
    return typeof i == "number" ? Se.fromNumber(i) : new Se(i.low, i.high);
  }
}
const by = new Se(0, 0), py = 65536, zu = py * py, ZS = zu * zu, kS = new Se(-1, -1);
var KS = Object.defineProperty, JS = (r, i, s) => i in r ? KS(r, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[i] = s, gs = (r, i, s) => JS(r, typeof i != "symbol" ? i + "" : i, s);
class Ty {
  constructor(i, s) {
    gs(this, "version"), gs(this, "remoteQuerySet"), gs(this, "queryPath"), gs(this, "logger"), this.version = { querySet: 0, ts: Se.fromNumber(0), identity: 0 }, this.remoteQuerySet = /* @__PURE__ */ new Map(), this.queryPath = i, this.logger = s;
  }
  transition(i) {
    const s = i.startVersion;
    if (this.version.querySet !== s.querySet || this.version.ts.notEquals(s.ts) || this.version.identity !== s.identity)
      throw new Error(
        `Invalid start version: ${s.ts.toString()}:${s.querySet}:${s.identity}, transitioning from ${this.version.ts.toString()}:${this.version.querySet}:${this.version.identity}`
      );
    for (const o of i.modifications)
      switch (o.type) {
        case "QueryUpdated": {
          const h = this.queryPath(o.queryId);
          if (h)
            for (const y of o.logLines)
              cl(this.logger, "info", "query", h, y);
          const d = Fe(o.value ?? null);
          this.remoteQuerySet.set(o.queryId, {
            success: !0,
            value: d,
            logLines: o.logLines
          });
          break;
        }
        case "QueryFailed": {
          const h = this.queryPath(o.queryId);
          if (h)
            for (const y of o.logLines)
              cl(this.logger, "info", "query", h, y);
          const { errorData: d } = o;
          this.remoteQuerySet.set(o.queryId, {
            success: !1,
            errorMessage: o.errorMessage,
            errorData: d !== void 0 ? Fe(d) : void 0,
            logLines: o.logLines
          });
          break;
        }
        case "QueryRemoved": {
          this.remoteQuerySet.delete(o.queryId);
          break;
        }
        default:
          throw new Error(`Invalid modification ${o.type}`);
      }
    this.version = i.endVersion;
  }
  remoteQueryResults() {
    return this.remoteQuerySet;
  }
  timestamp() {
    return this.version.ts;
  }
}
function yr(r) {
  const i = Du(r);
  return Se.fromBytesLE(Array.from(i));
}
function $S(r) {
  const i = new Uint8Array(r.toBytesLE());
  return Uu(i);
}
function Ey(r) {
  switch (r.type) {
    case "FatalError":
    case "AuthError":
    case "ActionResponse":
    case "TransitionChunk":
    case "Ping":
      return { ...r };
    case "MutationResponse":
      return r.success ? { ...r, ts: yr(r.ts) } : { ...r };
    case "Transition":
      return {
        ...r,
        startVersion: {
          ...r.startVersion,
          ts: yr(r.startVersion.ts)
        },
        endVersion: {
          ...r.endVersion,
          ts: yr(r.endVersion.ts)
        }
      };
  }
}
function FS(r) {
  switch (r.type) {
    case "Authenticate":
    case "ModifyQuerySet":
    case "Mutation":
    case "Action":
    case "Event":
      return { ...r };
    case "Connect":
      return r.maxObservedTimestamp !== void 0 ? {
        ...r,
        maxObservedTimestamp: $S(r.maxObservedTimestamp)
      } : { ...r, maxObservedTimestamp: void 0 };
  }
}
var IS = Object.defineProperty, WS = (r, i, s) => i in r ? IS(r, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[i] = s, xt = (r, i, s) => WS(r, typeof i != "symbol" ? i + "" : i, s);
const PS = 1e3, t1 = 1001, e1 = 1005, n1 = 4040;
let Ts;
function Ma() {
  return Ts === void 0 && (Ts = Date.now()), typeof performance > "u" || !performance.now ? Date.now() : Math.round(Ts + performance.now());
}
function Ay() {
  return `t=${Math.round((Ma() - Ts) / 100) / 10}s`;
}
const Xy = {
  // A known error, e.g. during a restart or push
  InternalServerError: { timeout: 1e3 },
  // ErrorMetadata::overloaded() messages that we realy should back off
  SubscriptionsWorkerFullError: { timeout: 3e3 },
  TooManyConcurrentRequests: { timeout: 3e3 },
  CommitterFullError: { timeout: 3e3 },
  AwsTooManyRequestsException: { timeout: 3e3 },
  ExecuteFullError: { timeout: 3e3 },
  SystemTimeoutError: { timeout: 3e3 },
  ExpiredInQueue: { timeout: 3e3 },
  // ErrorMetadata::feature_temporarily_unavailable() that typically indicate a deploy just happened
  VectorIndexesUnavailable: { timeout: 1e3 },
  SearchIndexesUnavailable: { timeout: 1e3 },
  TableSummariesUnavailable: { timeout: 1e3 },
  // More ErrorMetadata::overloaded()
  VectorIndexTooLarge: { timeout: 3e3 },
  TextIndexTooLarge: { timeout: 3e3 },
  TooManyWritesInTimePeriod: { timeout: 3e3 }
};
function l1(r) {
  if (r === void 0) return "Unknown";
  for (const i of Object.keys(
    Xy
  ))
    if (r.startsWith(i))
      return i;
  return "Unknown";
}
class a1 {
  constructor(i, s, o, h, d, y) {
    this.markConnectionStateDirty = d, this.debug = y, xt(this, "socket"), xt(this, "connectionCount"), xt(this, "_hasEverConnected", !1), xt(this, "lastCloseReason"), xt(this, "transitionChunkBuffer", null), xt(this, "defaultInitialBackoff"), xt(this, "maxBackoff"), xt(this, "retries"), xt(this, "serverInactivityThreshold"), xt(this, "reconnectDueToServerInactivityTimeout"), xt(this, "scheduledReconnect", null), xt(this, "networkOnlineHandler", null), xt(this, "pendingNetworkRecoveryInfo", null), xt(this, "uri"), xt(this, "onOpen"), xt(this, "onResume"), xt(this, "onMessage"), xt(this, "webSocketConstructor"), xt(this, "logger"), xt(this, "onServerDisconnectError"), this.webSocketConstructor = o, this.socket = { state: "disconnected" }, this.connectionCount = 0, this.lastCloseReason = "InitialConnect", this.defaultInitialBackoff = 1e3, this.maxBackoff = 16e3, this.retries = 0, this.serverInactivityThreshold = 6e4, this.reconnectDueToServerInactivityTimeout = null, this.uri = i, this.onOpen = s.onOpen, this.onResume = s.onResume, this.onMessage = s.onMessage, this.onServerDisconnectError = s.onServerDisconnectError, this.logger = h, this.setupNetworkListener(), this.connect();
  }
  setSocketState(i) {
    this.socket = i, this._logVerbose(
      `socket state changed: ${this.socket.state}, paused: ${"paused" in this.socket ? this.socket.paused : void 0}`
    ), this.markConnectionStateDirty();
  }
  setupNetworkListener() {
    typeof window > "u" || typeof window.addEventListener != "function" || this.networkOnlineHandler === null && (this.networkOnlineHandler = () => {
      this._logVerbose("network online event detected"), this.tryReconnectImmediately();
    }, window.addEventListener("online", this.networkOnlineHandler), this._logVerbose("network online event listener registered"));
  }
  cleanupNetworkListener() {
    this.networkOnlineHandler && typeof window < "u" && typeof window.removeEventListener == "function" && (window.removeEventListener("online", this.networkOnlineHandler), this.networkOnlineHandler = null, this._logVerbose("network online event listener removed"));
  }
  assembleTransition(i) {
    if (i.partNumber < 0 || i.partNumber >= i.totalParts || i.totalParts === 0 || this.transitionChunkBuffer && (this.transitionChunkBuffer.totalParts !== i.totalParts || this.transitionChunkBuffer.transitionId !== i.transitionId))
      throw this.transitionChunkBuffer = null, new Error("Invalid TransitionChunk");
    if (this.transitionChunkBuffer === null && (this.transitionChunkBuffer = {
      chunks: [],
      totalParts: i.totalParts,
      transitionId: i.transitionId
    }), i.partNumber !== this.transitionChunkBuffer.chunks.length) {
      const s = this.transitionChunkBuffer.chunks.length;
      throw this.transitionChunkBuffer = null, new Error(
        `TransitionChunk received out of order: expected part ${s}, got ${i.partNumber}`
      );
    }
    if (this.transitionChunkBuffer.chunks.push(i.chunk), this.transitionChunkBuffer.chunks.length === i.totalParts) {
      const s = this.transitionChunkBuffer.chunks.join("");
      this.transitionChunkBuffer = null;
      const o = Ey(JSON.parse(s));
      if (o.type !== "Transition")
        throw new Error(
          `Expected Transition, got ${o.type} after assembling chunks`
        );
      return o;
    }
    return null;
  }
  connect() {
    if (this.socket.state === "terminated")
      return;
    if (this.socket.state !== "disconnected" && this.socket.state !== "stopped")
      throw new Error(
        "Didn't start connection from disconnected state: " + this.socket.state
      );
    const i = new this.webSocketConstructor(this.uri);
    this._logVerbose("constructed WebSocket"), this.setSocketState({
      state: "connecting",
      ws: i,
      paused: "no"
    }), this.resetServerInactivityTimeout(), i.onopen = () => {
      if (this.logger.logVerbose("begin ws.onopen"), this.socket.state !== "connecting")
        throw new Error("onopen called with socket not in connecting state");
      if (this.setSocketState({
        state: "ready",
        ws: i,
        paused: this.socket.paused === "yes" ? "uninitialized" : "no"
      }), this.resetServerInactivityTimeout(), this.socket.paused === "no" && (this._hasEverConnected = !0, this.onOpen({
        connectionCount: this.connectionCount,
        lastCloseReason: this.lastCloseReason,
        clientTs: Ma()
      })), this.lastCloseReason !== "InitialConnect" && (this.lastCloseReason ? this.logger.log(
        "WebSocket reconnected at",
        Ay(),
        "after disconnect due to",
        this.lastCloseReason
      ) : this.logger.log("WebSocket reconnected at", Ay())), this.connectionCount += 1, this.lastCloseReason = null, this.pendingNetworkRecoveryInfo !== null) {
        const { timeSavedMs: s } = this.pendingNetworkRecoveryInfo;
        this.pendingNetworkRecoveryInfo = null, this.sendMessage({
          type: "Event",
          eventType: "NetworkRecoveryReconnect",
          event: { timeSavedMs: s }
        }), this.logger.log(
          `Network recovery reconnect saved ~${Math.round(s / 1e3)}s of waiting`
        );
      }
    }, i.onerror = (s) => {
      this.transitionChunkBuffer = null;
      const o = s.message;
      o && this.logger.log(`WebSocket error message: ${o}`);
    }, i.onmessage = (s) => {
      this.resetServerInactivityTimeout();
      const o = s.data.length;
      let h = Ey(JSON.parse(s.data));
      if (this._logVerbose(`received ws message with type ${h.type}`), h.type === "Ping")
        return;
      if (h.type === "TransitionChunk") {
        const y = this.assembleTransition(h);
        if (!y)
          return;
        h = y, this._logVerbose(
          `assembled full ws message of type ${h.type}`
        );
      }
      this.transitionChunkBuffer !== null && (this.transitionChunkBuffer = null, this.logger.log(
        `Received unexpected ${h.type} while buffering TransitionChunks`
      )), h.type === "Transition" && this.reportLargeTransition({
        messageLength: o,
        transition: h
      }), this.onMessage(h).hasSyncedPastLastReconnect && (this.retries = 0, this.markConnectionStateDirty());
    }, i.onclose = (s) => {
      if (this._logVerbose("begin ws.onclose"), this.transitionChunkBuffer = null, this.lastCloseReason === null && (this.lastCloseReason = s.reason || `closed with code ${s.code}`), s.code !== PS && s.code !== t1 && // This commonly gets fired on mobile apps when the app is backgrounded
      s.code !== e1 && s.code !== n1) {
        let h = `WebSocket closed with code ${s.code}`;
        s.reason && (h += `: ${s.reason}`), this.logger.log(h), this.onServerDisconnectError && s.reason && this.onServerDisconnectError(h);
      }
      const o = l1(s.reason);
      this.scheduleReconnect(o);
    };
  }
  /**
   * @returns The state of the {@link Socket}.
   */
  socketState() {
    return this.socket.state;
  }
  /**
   * @param message - A ClientMessage to send.
   * @returns Whether the message (might have been) sent.
   */
  sendMessage(i) {
    const s = {
      type: i.type,
      ...i.type === "Authenticate" && i.tokenType === "User" ? {
        value: `...${i.value.slice(-7)}`
      } : {}
    };
    if (this.socket.state === "ready" && this.socket.paused === "no") {
      const o = FS(i), h = JSON.stringify(o);
      let d = !1;
      try {
        this.socket.ws.send(h), d = !0;
      } catch (y) {
        this.logger.log(
          `Failed to send message on WebSocket, reconnecting: ${y}`
        ), this.closeAndReconnect("FailedToSendMessage");
      }
      return this._logVerbose(
        `${d ? "sent" : "failed to send"} message with type ${i.type}: ${JSON.stringify(
          s
        )}`
      ), !0;
    }
    return this._logVerbose(
      `message not sent (socket state: ${this.socket.state}, paused: ${"paused" in this.socket ? this.socket.paused : void 0}): ${JSON.stringify(
        s
      )}`
    ), !1;
  }
  resetServerInactivityTimeout() {
    this.socket.state !== "terminated" && (this.reconnectDueToServerInactivityTimeout !== null && (clearTimeout(this.reconnectDueToServerInactivityTimeout), this.reconnectDueToServerInactivityTimeout = null), this.reconnectDueToServerInactivityTimeout = setTimeout(() => {
      this.closeAndReconnect("InactiveServer");
    }, this.serverInactivityThreshold));
  }
  scheduleReconnect(i) {
    this.scheduledReconnect && (clearTimeout(this.scheduledReconnect.timeout), this.scheduledReconnect = null), this.socket = { state: "disconnected" };
    const s = this.nextBackoff(i);
    this.markConnectionStateDirty(), this.logger.log(`Attempting reconnect in ${Math.round(s)}ms`);
    const o = Ma(), h = setTimeout(() => {
      this.scheduledReconnect?.timeout === h && (this.scheduledReconnect = null, this.connect());
    }, s);
    this.scheduledReconnect = {
      timeout: h,
      scheduledAt: o,
      backoffMs: s
    };
  }
  /**
   * Close the WebSocket and schedule a reconnect.
   *
   * This should be used when we hit an error and would like to restart the session.
   */
  closeAndReconnect(i) {
    switch (this._logVerbose(`begin closeAndReconnect with reason ${i}`), this.socket.state) {
      case "disconnected":
      case "terminated":
      case "stopped":
        return;
      case "connecting":
      case "ready": {
        this.lastCloseReason = i, this.close(), this.scheduleReconnect("client");
        return;
      }
      default:
        this.socket;
    }
  }
  /**
   * Close the WebSocket, being careful to clear the onclose handler to avoid re-entrant
   * calls. Use this instead of directly calling `ws.close()`
   *
   * It is the callers responsibility to update the state after this method is called so that the
   * closed socket is not accessible or used again after this method is called
   */
  close() {
    switch (this.transitionChunkBuffer = null, this.socket.state) {
      case "disconnected":
      case "terminated":
      case "stopped":
        return Promise.resolve();
      case "connecting": {
        const i = this.socket.ws;
        return i.onmessage = (s) => {
          this._logVerbose("Ignoring message received after close");
        }, new Promise((s) => {
          i.onclose = () => {
            this._logVerbose("Closed after connecting"), s();
          }, i.onopen = () => {
            this._logVerbose("Opened after connecting"), i.close();
          };
        });
      }
      case "ready": {
        this._logVerbose("ws.close called");
        const i = this.socket.ws;
        i.onmessage = (o) => {
          this._logVerbose("Ignoring message received after close");
        };
        const s = new Promise((o) => {
          i.onclose = () => {
            o();
          };
        });
        return i.close(), s;
      }
      default:
        return this.socket, Promise.resolve();
    }
  }
  /**
   * Close the WebSocket and do not reconnect.
   * @returns A Promise that resolves when the WebSocket `onClose` callback is called.
   */
  terminate() {
    switch (this.reconnectDueToServerInactivityTimeout && clearTimeout(this.reconnectDueToServerInactivityTimeout), this.scheduledReconnect && (clearTimeout(this.scheduledReconnect.timeout), this.scheduledReconnect = null), this.cleanupNetworkListener(), this.socket.state) {
      case "terminated":
      case "stopped":
      case "disconnected":
      case "connecting":
      case "ready": {
        const i = this.close();
        return this.setSocketState({ state: "terminated" }), i;
      }
      default:
        throw this.socket, new Error(
          `Invalid websocket state: ${this.socket.state}`
        );
    }
  }
  stop() {
    switch (this.socket.state) {
      case "terminated":
        return Promise.resolve();
      case "connecting":
      case "stopped":
      case "disconnected":
      case "ready": {
        this.cleanupNetworkListener();
        const i = this.close();
        return this.socket = { state: "stopped" }, i;
      }
      default:
        return this.socket, Promise.resolve();
    }
  }
  /**
   * Create a new WebSocket after a previous `stop()`, unless `terminate()` was
   * called before.
   */
  tryRestart() {
    switch (this.socket.state) {
      case "stopped":
        break;
      case "terminated":
      case "connecting":
      case "ready":
      case "disconnected":
        this.logger.logVerbose("Restart called without stopping first");
        return;
      default:
        this.socket;
    }
    this.setupNetworkListener(), this.connect();
  }
  pause() {
    switch (this.socket.state) {
      case "disconnected":
      case "stopped":
      case "terminated":
        return;
      case "connecting":
      case "ready": {
        this.socket = { ...this.socket, paused: "yes" };
        return;
      }
      default: {
        this.socket;
        return;
      }
    }
  }
  /**
   * Try to reconnect immediately, canceling any scheduled reconnect.
   * This is useful when detecting network recovery.
   * Only takes action if we're in disconnected state (waiting to reconnect).
   */
  tryReconnectImmediately() {
    if (this._logVerbose("tryReconnectImmediately called"), this.socket.state !== "disconnected") {
      this._logVerbose(
        `tryReconnectImmediately called but socket state is ${this.socket.state}, no action taken`
      );
      return;
    }
    let i = null;
    if (this.scheduledReconnect) {
      const s = Ma() - this.scheduledReconnect.scheduledAt;
      i = Math.max(0, this.scheduledReconnect.backoffMs - s), this._logVerbose(
        `would have waited ${Math.round(i)}ms more (backoff was ${Math.round(this.scheduledReconnect.backoffMs)}ms, elapsed ${Math.round(s)}ms)`
      ), clearTimeout(this.scheduledReconnect.timeout), this.scheduledReconnect = null, this._logVerbose("canceled scheduled reconnect");
    }
    this.logger.log("Network recovery detected, reconnecting immediately"), this.pendingNetworkRecoveryInfo = i !== null ? { timeSavedMs: i } : null, this.connect();
  }
  /**
   * Resume the state machine if previously paused.
   */
  resume() {
    switch (this.socket.state) {
      case "connecting":
        this.socket = { ...this.socket, paused: "no" };
        return;
      case "ready":
        this.socket.paused === "uninitialized" ? (this.socket = { ...this.socket, paused: "no" }, this._hasEverConnected = !0, this.onOpen({
          connectionCount: this.connectionCount,
          lastCloseReason: this.lastCloseReason,
          clientTs: Ma()
        })) : this.socket.paused === "yes" && (this.socket = { ...this.socket, paused: "no" }, this.onResume());
        return;
      case "terminated":
      case "stopped":
      case "disconnected":
        return;
      default:
        this.socket;
    }
    this.connect();
  }
  connectionState() {
    return {
      isConnected: this.socket.state === "ready",
      hasEverConnected: this._hasEverConnected,
      connectionCount: this.connectionCount,
      connectionRetries: this.retries
    };
  }
  _logVerbose(i) {
    this.logger.logVerbose(i);
  }
  nextBackoff(i) {
    const o = (i === "client" ? 100 : i === "Unknown" ? this.defaultInitialBackoff : Xy[i].timeout) * Math.pow(2, this.retries);
    this.retries += 1;
    const h = Math.min(o, this.maxBackoff), d = h * (Math.random() - 0.5);
    return h + d;
  }
  reportLargeTransition({
    transition: i,
    messageLength: s
  }) {
    if (i.clientClockSkew === void 0 || i.serverTs === void 0)
      return;
    const o = Ma() - // client time now
    // clientClockSkew = (server time + upstream latency) - client time
    // clientClockSkew is "how many milliseconds behind (slow) is the client clock"
    // but the latency of the Connect message inflates this, making it appear further behind
    i.clientClockSkew - i.serverTs / 1e6, h = `${Math.round(o)}ms`, d = `${Math.round(s / 1e4) / 100}MB`, y = s / (o / 1e3), C = `${Math.round(y / 1e4) / 100}MB per second`;
    this._logVerbose(
      `received ${d} transition in ${h} at ${C}`
    ), s > 2e7 ? this.logger.log(
      `received query results totaling more that 20MB (${d}) which will take a long time to download on slower connections`
    ) : o > 2e4 && this.logger.log(
      `received query results totaling ${d} which took more than 20s to arrive (${h})`
    ), this.debug && this.sendMessage({
      type: "Event",
      eventType: "ClientReceivedTransition",
      event: { transitionTransitTime: o, messageLength: s }
    });
  }
}
let _y = !1;
function u1(r) {
  const i = i1(16, r);
  i[6] = i[6] & 15 | 64, i[8] = i[8] & 63 | 128;
  const s = Array.from(i, (o) => o.toString(16).padStart(2, "0")).join(
    ""
  );
  return `${s.slice(0, 8)}-${s.slice(8, 12)}-${s.slice(12, 16)}-${s.slice(16, 20)}-${s.slice(20)}`;
}
function i1(r, i) {
  const s = new Uint8Array(r), o = globalThis.crypto;
  if (typeof o?.getRandomValues == "function")
    o.getRandomValues(s);
  else {
    _y || (_y = !0, i.warn(
      '`crypto.getRandomValues` is not available, so Convex session IDs are generated with `Math.random()`. To improve security in React Native, run `npm install react-native-get-random-values` and add `import "react-native-get-random-values";` at the top of your entry file, before creating the Convex client.'
    ));
    for (let h = 0; h < r; h++)
      s[h] = Math.floor(Math.random() * 256);
  }
  return s;
}
class Mu extends Error {
}
Mu.prototype.name = "InvalidTokenError";
function s1(r) {
  return decodeURIComponent(
    atob(r).replace(/(.)/g, (i, s) => {
      let o = s.charCodeAt(0).toString(16).toUpperCase();
      return o.length < 2 && (o = "0" + o), "%" + o;
    })
  );
}
function c1(r) {
  let i = r.replace(/-/g, "+").replace(/_/g, "/");
  switch (i.length % 4) {
    case 0:
      break;
    case 2:
      i += "==";
      break;
    case 3:
      i += "=";
      break;
    default:
      throw new Error("base64 string is not of the correct length");
  }
  try {
    return s1(i);
  } catch {
    return atob(i);
  }
}
function Zy(r, i) {
  if (typeof r != "string")
    throw new Mu("Invalid token specified: must be a string");
  i || (i = {});
  const s = i.header === !0 ? 0 : 1, o = r.split(".")[s];
  if (typeof o != "string")
    throw new Mu(
      `Invalid token specified: missing part #${s + 1}`
    );
  let h;
  try {
    h = c1(o);
  } catch (d) {
    throw new Mu(
      `Invalid token specified: invalid base64 for part #${s + 1} (${d.message})`
    );
  }
  try {
    return JSON.parse(h);
  } catch (d) {
    throw new Mu(
      `Invalid token specified: invalid json for part #${s + 1} (${d.message})`
    );
  }
}
var o1 = Object.defineProperty, r1 = (r, i, s) => i in r ? o1(r, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[i] = s, ve = (r, i, s) => r1(r, typeof i != "symbol" ? i + "" : i, s);
const f1 = 480 * 60 * 60 * 1e3, Oy = 2;
class h1 {
  constructor(i, s, o) {
    ve(this, "authState", { state: "noAuth" }), ve(this, "configVersion", 0), ve(this, "syncState"), ve(this, "authenticate"), ve(this, "stopSocket"), ve(this, "tryRestartSocket"), ve(this, "pauseSocket"), ve(this, "resumeSocket"), ve(this, "clearAuth"), ve(this, "logger"), ve(this, "refreshTokenLeewaySeconds"), ve(this, "initialAuthTokenReuse"), ve(this, "lastRefreshChange"), ve(this, "tokenConfirmationAttempts", 0), this.syncState = i, this.authenticate = s.authenticate, this.stopSocket = s.stopSocket, this.tryRestartSocket = s.tryRestartSocket, this.pauseSocket = s.pauseSocket, this.resumeSocket = s.resumeSocket, this.clearAuth = s.clearAuth, this.logger = o.logger, this.refreshTokenLeewaySeconds = o.refreshTokenLeewaySeconds, this.initialAuthTokenReuse = o.initialAuthTokenReuse, this.lastRefreshChange = !1;
  }
  notifyRefreshChange(i) {
    this.authState.state !== "noAuth" && this.authState.state !== "initialRefetch" && this.authState.config.onRefreshChange && this.lastRefreshChange !== i && (this.lastRefreshChange = i, this.authState.config.onRefreshChange(i));
  }
  async setConfig(i, s, o) {
    this.resetAuthState(), this._logVerbose("pausing WS for auth token fetch"), this.pauseSocket();
    const h = await this.fetchTokenAndGuardAgainstRace(i, {
      forceRefreshToken: !1
    });
    if (h.isFromOutdatedConfig)
      return;
    const d = {
      fetchToken: i,
      onAuthChange: s,
      onRefreshChange: o
    };
    h.value ? (this.setAuthState({
      state: "waitingForServerConfirmationOfCachedToken",
      config: d,
      hasRetried: !1
    }), this.authenticate(h.value)) : (this.setAuthState({
      state: "initialRefetch",
      config: d
    }), await this.refetchToken()), this._logVerbose("resuming WS after auth token fetch"), this.resumeSocket();
  }
  onTransition(i) {
    if (this.syncState.isCurrentOrNewerAuthVersion(
      i.endVersion.identity
    ) && !(i.endVersion.identity <= i.startVersion.identity)) {
      if (this._logVerbose(
        `auth state is ${this.authState.state} when handling transition`
      ), this.syncState.markAuthCompletion(), this.authState.state === "waitingForServerConfirmationOfCachedToken") {
        this._logVerbose("server confirmed auth token is valid");
        const s = this.syncState.getAuth()?.value;
        this.initialAuthTokenReuse && s ? this.scheduleTokenRefetch(s, i.clientClockSkew) : this.refetchToken(), this.authState.config.onAuthChange(!0);
        return;
      }
      this.authState.state === "waitingForServerConfirmationOfFreshToken" && (this._logVerbose("server confirmed new auth token is valid"), this.notifyRefreshChange(!1), this.scheduleTokenRefetch(this.authState.token), this.tokenConfirmationAttempts = 0, this.authState.hadAuth || this.authState.config.onAuthChange(!0));
    }
  }
  onAuthError(i) {
    if (i.authUpdateAttempted === !1 && (this.authState.state === "waitingForServerConfirmationOfFreshToken" || this.authState.state === "waitingForServerConfirmationOfCachedToken")) {
      this._logVerbose("ignoring non-auth token expired error");
      return;
    }
    const { baseVersion: s } = i;
    if (!this.syncState.isCurrentOrNewerAuthVersion(s + 1)) {
      this._logVerbose("ignoring auth error for previous auth attempt");
      return;
    }
    this.tryToReauthenticate(i);
  }
  // This is similar to `refetchToken` defined below, in fact we
  // don't represent them as different states, but it is different
  // in that we pause the WebSocket so that mutations
  // don't retry with bad auth.
  async tryToReauthenticate(i) {
    if (this._logVerbose(`attempting to reauthenticate: ${i.error}`), // No way to fetch another token, kaboom
    this.authState.state === "noAuth" || // We failed on a fresh token. After a small number of retries, we give up
    // and clear the auth state to avoid infinite retries.
    this.authState.state === "waitingForServerConfirmationOfFreshToken" && this.tokenConfirmationAttempts >= Oy) {
      this.logger.error(
        `Failed to authenticate: "${i.error}", check your server auth config`
      ), this.syncState.hasAuth() && this.syncState.clearAuth(), this.authState.state !== "noAuth" && this.setAndReportAuthFailed(this.authState.config.onAuthChange);
      return;
    }
    if (this.authState.state === "waitingForServerConfirmationOfFreshToken" && (this.tokenConfirmationAttempts++, this._logVerbose(
      `retrying reauthentication, ${Oy - this.tokenConfirmationAttempts} attempts remaining`
    )), this.notifyRefreshChange(!0), await this.stopSocket(), this.authState.state === "noAuth")
      return;
    const s = await this.fetchTokenAndGuardAgainstRace(
      this.authState.config.fetchToken,
      {
        forceRefreshToken: !0
      }
    );
    s.isFromOutdatedConfig || (s.value && this.syncState.isNewAuth(s.value) ? (this.authenticate(s.value), this.setAuthState({
      state: "waitingForServerConfirmationOfFreshToken",
      config: this.authState.config,
      token: s.value,
      hadAuth: this.authState.state === "notRefetching" || this.authState.state === "waitingForScheduledRefetch"
    })) : (this._logVerbose("reauthentication failed, could not fetch a new token"), this.syncState.hasAuth() && this.syncState.clearAuth(), this.setAndReportAuthFailed(this.authState.config.onAuthChange)), this.tryRestartSocket());
  }
  // Force refetch the token and schedule another refetch
  // before the token expires - an active client should never
  // need to reauthenticate.
  async refetchToken() {
    if (this.authState.state === "noAuth")
      return;
    this._logVerbose("refetching auth token");
    const i = await this.fetchTokenAndGuardAgainstRace(
      this.authState.config.fetchToken,
      {
        forceRefreshToken: !0
      }
    );
    i.isFromOutdatedConfig || (i.value ? this.syncState.isNewAuth(i.value) ? (this.setAuthState({
      state: "waitingForServerConfirmationOfFreshToken",
      hadAuth: this.syncState.hasAuth(),
      token: i.value,
      config: this.authState.config
    }), this.authenticate(i.value)) : this.setAuthState({
      state: "notRefetching",
      config: this.authState.config
    }) : (this._logVerbose("refetching token failed"), this.syncState.hasAuth() && this.clearAuth(), this.setAndReportAuthFailed(this.authState.config.onAuthChange)), this._logVerbose(
      "restarting WS after auth token fetch (if currently stopped)"
    ), this.tryRestartSocket());
  }
  scheduleTokenRefetch(i, s) {
    if (this.authState.state === "noAuth")
      return;
    const o = this.decodeToken(i);
    if (!o) {
      this.logger.error(
        "Auth token is not a valid JWT, cannot refetch the token"
      );
      return;
    }
    const { iat: h, exp: d } = o;
    if (!h || !d) {
      this.logger.error(
        "Auth token does not have required fields, cannot refetch the token"
      );
      return;
    }
    const y = d - h;
    if (y <= 2) {
      this.logger.error(
        "Auth token does not live long enough, cannot refetch the token"
      );
      return;
    }
    let C;
    if (s !== void 0) {
      const M = (Date.now() - s) / 1e3;
      C = d - M, C <= 0 && (C = 0);
    } else
      C = y;
    let _ = Math.min(
      f1,
      (C - this.refreshTokenLeewaySeconds) * 1e3
    );
    _ <= 0 && (this.logger.warn(
      `Refetching auth token immediately, configured leeway ${this.refreshTokenLeewaySeconds}s is larger than the token's lifetime ${C}s`
    ), _ = 0);
    const N = setTimeout(() => {
      this._logVerbose("running scheduled token refetch"), this.refetchToken();
    }, _);
    this.setAuthState({
      state: "waitingForScheduledRefetch",
      refetchTokenTimeoutId: N,
      config: this.authState.config
    }), this._logVerbose(
      `scheduled preemptive auth token refetching in ${_}ms`
    );
  }
  // Protects against simultaneous calls to `setConfig`
  // while we're fetching a token
  async fetchTokenAndGuardAgainstRace(i, s) {
    const o = ++this.configVersion;
    this._logVerbose(
      `fetching token with config version ${o}`
    );
    const h = await i(s);
    return this.configVersion !== o ? (this._logVerbose(
      `stale config version, expected ${o}, got ${this.configVersion}`
    ), { isFromOutdatedConfig: !0 }) : { isFromOutdatedConfig: !1, value: h };
  }
  stop() {
    this.resetAuthState(), this.configVersion++, this._logVerbose(`config version bumped to ${this.configVersion}`);
  }
  setAndReportAuthFailed(i) {
    i(!1), this.resetAuthState();
  }
  // The sole path to `state === "noAuth"`; consumers rely on this firing
  // `notifyRefreshChange(false)` to pair any in-flight `(true)`. May run
  // when refresh state is already false.
  resetAuthState() {
    this.notifyRefreshChange(!1), this.setAuthState({ state: "noAuth" });
  }
  setAuthState(i) {
    const s = i.state === "waitingForServerConfirmationOfFreshToken" ? {
      hadAuth: i.hadAuth,
      state: i.state,
      token: `...${i.token.slice(-7)}`
    } : { state: i.state };
    switch (this._logVerbose(
      `setting auth state to ${JSON.stringify(s)}`
    ), i.state) {
      case "waitingForScheduledRefetch":
      case "notRefetching":
      case "noAuth":
        this.tokenConfirmationAttempts = 0;
        break;
    }
    this.authState.state === "waitingForScheduledRefetch" && clearTimeout(this.authState.refetchTokenTimeoutId), this.authState = i;
  }
  decodeToken(i) {
    try {
      return Zy(i);
    } catch (s) {
      return this._logVerbose(
        `Error decoding token: ${s instanceof Error ? s.message : "Unknown error"}`
      ), null;
    }
  }
  _logVerbose(i) {
    this.logger.logVerbose(`${i} [v${this.configVersion}]`);
  }
}
const d1 = [
  "convexClientConstructed",
  "convexWebSocketOpen",
  "convexFirstMessageReceived"
];
function g1(r, i) {
  const s = { sessionId: i };
  typeof performance > "u" || !performance.mark || performance.mark(r, { detail: s });
}
function y1(r) {
  let i = r.name.slice(6);
  return i = i.charAt(0).toLowerCase() + i.slice(1), {
    name: i,
    startTime: r.startTime
  };
}
function m1(r) {
  if (typeof performance > "u" || !performance.getEntriesByName)
    return [];
  const i = [];
  for (const s of d1) {
    const o = performance.getEntriesByName(s).filter((h) => h.entryType === "mark").filter((h) => h.detail.sessionId === r);
    i.push(...o);
  }
  return i.map(y1);
}
var v1 = Object.defineProperty, S1 = (r, i, s) => i in r ? v1(r, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[i] = s, Qt = (r, i, s) => S1(r, typeof i != "symbol" ? i + "" : i, s);
class b1 {
  /**
   * @param address - The url of your Convex deployment, often provided
   * by an environment variable. E.g. `https://small-mouse-123.convex.cloud`.
   * @param onTransition - A callback receiving an array of query tokens
   * corresponding to query results that have changed -- additional handlers
   * can be added via `addOnTransitionHandler`.
   * @param options - See {@link BaseConvexClientOptions} for a full description.
   */
  constructor(i, s, o) {
    if (Qt(this, "address"), Qt(this, "state"), Qt(this, "requestManager"), Qt(this, "webSocketManager"), Qt(this, "authenticationManager"), Qt(this, "remoteQuerySet"), Qt(this, "optimisticQueryResults"), Qt(this, "_transitionHandlerCounter", 0), Qt(this, "_nextRequestId"), Qt(this, "_onTransitionFns", /* @__PURE__ */ new Map()), Qt(this, "_sessionId"), Qt(this, "firstMessageReceived", !1), Qt(this, "debug"), Qt(this, "logger"), Qt(this, "maxObservedTimestamp"), Qt(this, "connectionStateSubscribers", /* @__PURE__ */ new Map()), Qt(this, "nextConnectionStateSubscriberId", 0), Qt(this, "_lastPublishedConnectionState"), Qt(this, "markConnectionStateDirty", () => {
      Promise.resolve().then(() => {
        const H = this.connectionState();
        if (JSON.stringify(H) !== JSON.stringify(this._lastPublishedConnectionState)) {
          this._lastPublishedConnectionState = H;
          for (const k of this.connectionStateSubscribers.values())
            k(H);
        }
      });
    }), Qt(this, "mark", (H) => {
      this.debug && g1(H, this.sessionId);
    }), typeof i == "object")
      throw new Error(
        "Passing a ClientConfig object is no longer supported. Pass the URL of the Convex deployment as a string directly."
      );
    o?.skipConvexDeploymentUrlCheck !== !0 && qy(i), o = { ...o };
    const h = o.authRefreshTokenLeewaySeconds ?? 10;
    let d = o.webSocketConstructor;
    if (!d && typeof WebSocket > "u")
      throw new Error(
        "No WebSocket global variable defined! To use Convex in an environment without WebSocket try the HTTP client: https://docs.convex.dev/api/classes/browser.ConvexHttpClient"
      );
    d = d || WebSocket, this.debug = o.reportDebugInfoToConvex ?? !1, this.address = i, this.logger = o.logger === !1 ? Mr({ verbose: o.verbose ?? !1 }) : o.logger !== !0 && o.logger ? o.logger : wr({ verbose: o.verbose ?? !1 });
    const y = i.search("://");
    if (y === -1)
      throw new Error("Provided address was not an absolute URL.");
    const C = i.substring(y + 3), _ = i.substring(0, y);
    let N;
    if (_ === "http")
      N = "ws";
    else if (_ === "https")
      N = "wss";
    else
      throw new Error(`Unknown parent protocol ${_}`);
    const M = `${N}://${C}/api/${Dl}/sync`;
    this.state = new qS(), this.remoteQuerySet = new Ty(
      (H) => this.state.queryPath(H),
      this.logger
    ), this.requestManager = new xS(
      this.logger,
      this.markConnectionStateDirty
    );
    const A = () => {
      this.webSocketManager.pause(), this.state.pause();
    };
    this.authenticationManager = new h1(
      this.state,
      {
        authenticate: (H) => {
          const k = this.state.setAuth(H);
          return this.webSocketManager.sendMessage(k), k.baseVersion;
        },
        stopSocket: () => this.webSocketManager.stop(),
        tryRestartSocket: () => this.webSocketManager.tryRestart(),
        pauseSocket: A,
        resumeSocket: () => this.webSocketManager.resume(),
        clearAuth: () => {
          this.clearAuth();
        }
      },
      {
        logger: this.logger,
        refreshTokenLeewaySeconds: h,
        initialAuthTokenReuse: o.initialAuthTokenReuse ?? !1
      }
    ), this.optimisticQueryResults = new jS(), this.addOnTransitionHandler((H) => {
      s(H.queries.map((k) => k.token));
    }), this._nextRequestId = 0, this._sessionId = u1(this.logger);
    const { unsavedChangesWarning: x } = o;
    if (typeof window > "u" || typeof window.addEventListener > "u") {
      if (x === !0)
        throw new Error(
          "unsavedChangesWarning requested, but window.addEventListener not found! Remove {unsavedChangesWarning: true} from Convex client options."
        );
    } else x !== !1 && window.addEventListener("beforeunload", (H) => {
      if (this.requestManager.hasIncompleteRequests()) {
        H.preventDefault();
        const k = "Are you sure you want to leave? Your changes may not be saved.";
        return (H || window.event).returnValue = k, k;
      }
    });
    this.webSocketManager = new a1(
      M,
      {
        onOpen: (H) => {
          this.mark("convexWebSocketOpen"), this.webSocketManager.sendMessage({
            ...H,
            type: "Connect",
            sessionId: this._sessionId,
            maxObservedTimestamp: this.maxObservedTimestamp
          }), this.remoteQuerySet = new Ty(
            (lt) => this.state.queryPath(lt),
            this.logger
          );
          const [k, mt] = this.state.restart();
          mt && this.webSocketManager.sendMessage(mt), this.webSocketManager.sendMessage(k);
          for (const lt of this.requestManager.restart())
            this.webSocketManager.sendMessage(lt);
        },
        onResume: () => {
          const [H, k] = this.state.resume();
          k && this.webSocketManager.sendMessage(k), H && this.webSocketManager.sendMessage(H);
          for (const mt of this.requestManager.resume())
            this.webSocketManager.sendMessage(mt);
        },
        onMessage: (H) => {
          switch (this.firstMessageReceived || (this.firstMessageReceived = !0, this.mark("convexFirstMessageReceived"), this.reportMarks()), H.type) {
            case "Transition": {
              this.observedTimestamp(H.endVersion.ts), this.authenticationManager.onTransition(H), this.remoteQuerySet.transition(H), this.state.transition(H);
              const k = this.requestManager.removeCompleted(
                this.remoteQuerySet.timestamp()
              );
              this.notifyOnQueryResultChanges(k);
              break;
            }
            case "MutationResponse": {
              H.success && this.observedTimestamp(H.ts);
              const k = this.requestManager.onResponse(H);
              k !== null && this.notifyOnQueryResultChanges(
                /* @__PURE__ */ new Map([
                  [
                    k.requestId,
                    k.result
                  ]
                ])
              );
              break;
            }
            case "ActionResponse": {
              this.requestManager.onResponse(H);
              break;
            }
            case "AuthError": {
              this.authenticationManager.onAuthError(H);
              break;
            }
            case "FatalError": {
              const k = MS(this.logger, H.error);
              throw this.webSocketManager.terminate(), k;
            }
          }
          return {
            hasSyncedPastLastReconnect: this.hasSyncedPastLastReconnect()
          };
        },
        onServerDisconnectError: o.onServerDisconnectError
      },
      d,
      this.logger,
      this.markConnectionStateDirty,
      this.debug
    ), this.mark("convexClientConstructed"), o.expectAuth && A();
  }
  /**
   * Return true if there is outstanding work from prior to the time of the most recent restart.
   * This indicates that the client has not proven itself to have gotten past the issue that
   * potentially led to the restart. Use this to influence when to reset backoff after a failure.
   */
  hasSyncedPastLastReconnect() {
    return this.requestManager.hasSyncedPastLastReconnect() && this.state.hasSyncedPastLastReconnect();
  }
  observedTimestamp(i) {
    (this.maxObservedTimestamp === void 0 || this.maxObservedTimestamp.lessThanOrEqual(i)) && (this.maxObservedTimestamp = i);
  }
  getMaxObservedTimestamp() {
    return this.maxObservedTimestamp;
  }
  /**
   * Compute the current query results based on the remoteQuerySet and the
   * current optimistic updates and call `onTransition` for all the changed
   * queries.
   *
   * @param completedMutations - A set of mutation IDs whose optimistic updates
   * are no longer needed.
   */
  notifyOnQueryResultChanges(i) {
    const s = this.remoteQuerySet.remoteQueryResults(), o = /* @__PURE__ */ new Map();
    for (const [d, y] of s) {
      const C = this.state.queryToken(d);
      if (C !== null) {
        const _ = {
          result: y,
          udfPath: this.state.queryPath(d),
          args: this.state.queryArgs(d)
        };
        o.set(C, _);
      }
    }
    const h = this.optimisticQueryResults.ingestQueryResultsFromServer(
      o,
      new Set(i.keys())
    );
    this.handleTransition({
      queries: h.map((d) => {
        const y = this.optimisticQueryResults.rawQueryResult(d);
        return {
          token: d,
          modification: {
            kind: "Updated",
            result: y
          }
        };
      }),
      reflectedMutations: Array.from(i).map(
        ([d, y]) => ({
          requestId: d,
          result: y
        })
      ),
      timestamp: this.remoteQuerySet.timestamp()
    });
  }
  handleTransition(i) {
    for (const s of this._onTransitionFns.values())
      s(i);
  }
  /**
   * Add a handler that will be called on a transition.
   *
   * Any external side effects (e.g. setting React state) should be handled here.
   *
   * @param fn
   *
   * @returns
   */
  addOnTransitionHandler(i) {
    const s = this._transitionHandlerCounter++;
    return this._onTransitionFns.set(s, i), () => this._onTransitionFns.delete(s);
  }
  /**
   * Get the current JWT auth token and decoded claims.
   */
  getCurrentAuthClaims() {
    const i = this.state.getAuth();
    let s = {};
    if (i && i.tokenType === "User")
      try {
        s = i ? Zy(i.value) : {};
      } catch {
        s = {};
      }
    else
      return;
    return { token: i.value, decoded: s };
  }
  /**
   * Set the authentication token to be used for subsequent queries and mutations.
   * `fetchToken` will be called automatically again if a token expires.
   * `fetchToken` should return `null` if the token cannot be retrieved, for example
   * when the user's rights were permanently revoked.
   * @param fetchToken - an async function returning the JWT-encoded OpenID Connect Identity Token
   * @param onChange - a callback that will be called when the authentication status changes
   * @param onRefreshChange - a callback called with `true` when the socket is paused to fetch a replacement token after a server rejection, and `false` when refresh completes
   */
  setAuth(i, s, o) {
    this.authenticationManager.setConfig(
      i,
      s,
      o
    );
  }
  hasAuth() {
    return this.state.hasAuth();
  }
  /** @internal */
  setAdminAuth(i, s) {
    const o = this.state.setAdminAuth(i, s);
    this.webSocketManager.sendMessage(o);
  }
  clearAuth() {
    const i = this.state.clearAuth();
    this.webSocketManager.sendMessage(i);
  }
  /**
     * Subscribe to a query function.
     *
     * Whenever this query's result changes, the `onTransition` callback
     * passed into the constructor will be called.
     *
     * @param name - The name of the query.
     * @param args - An arguments object for the query. If this is omitted, the
     * arguments will be `{}`.
     * @param options - A {@link SubscribeOptions} options object for this query.
  
     * @returns An object containing a {@link QueryToken} corresponding to this
     * query and an `unsubscribe` callback.
     */
  subscribe(i, s, o) {
    const h = be(s), { modification: d, queryToken: y, unsubscribe: C } = this.state.subscribe(
      i,
      h,
      o?.journal,
      o?.componentPath
    );
    return d !== null && this.webSocketManager.sendMessage(d), {
      queryToken: y,
      unsubscribe: () => {
        const _ = C();
        _ && this.webSocketManager.sendMessage(_);
      }
    };
  }
  /**
   * A query result based only on the current, local state.
   *
   * The only way this will return a value is if we're already subscribed to the
   * query or its value has been set optimistically.
   */
  localQueryResult(i, s) {
    const o = be(s), h = xl(i, o);
    return this.optimisticQueryResults.queryResult(h);
  }
  /**
   * Get query result by query token based on current, local state
   *
   * The only way this will return a value is if we're already subscribed to the
   * query or its value has been set optimistically.
   *
   * @internal
   */
  localQueryResultByToken(i) {
    return this.optimisticQueryResults.queryResult(i);
  }
  /**
   * Whether local query result is available for a token.
   *
   * This method does not throw if the result is an error.
   *
   * @internal
   */
  hasLocalQueryResultByToken(i) {
    return this.optimisticQueryResults.hasQueryResult(i);
  }
  /**
   * @internal
   */
  localQueryLogs(i, s) {
    const o = be(s), h = xl(i, o);
    return this.optimisticQueryResults.queryLogs(h);
  }
  /**
   * Retrieve the current {@link QueryJournal} for this query function.
   *
   * If we have not yet received a result for this query, this will be `undefined`.
   *
   * @param name - The name of the query.
   * @param args - The arguments object for this query.
   * @returns The query's {@link QueryJournal} or `undefined`.
   */
  queryJournal(i, s) {
    const o = be(s), h = xl(i, o);
    return this.state.queryJournal(h);
  }
  /**
   * Get the current {@link ConnectionState} between the client and the Convex
   * backend.
   *
   * @returns The {@link ConnectionState} with the Convex backend.
   */
  connectionState() {
    const i = this.webSocketManager.connectionState();
    return {
      hasInflightRequests: this.requestManager.hasInflightRequests(),
      isWebSocketConnected: i.isConnected,
      hasEverConnected: i.hasEverConnected,
      connectionCount: i.connectionCount,
      connectionRetries: i.connectionRetries,
      timeOfOldestInflightRequest: this.requestManager.timeOfOldestInflightRequest(),
      inflightMutations: this.requestManager.inflightMutations(),
      inflightActions: this.requestManager.inflightActions()
    };
  }
  /**
   * Subscribe to the {@link ConnectionState} between the client and the Convex
   * backend, calling a callback each time it changes.
   *
   * Subscribed callbacks will be called when any part of ConnectionState changes.
   * ConnectionState may grow in future versions (e.g. to provide a array of
   * inflight requests) in which case callbacks would be called more frequently.
   *
   * @returns An unsubscribe function to stop listening.
   */
  subscribeToConnectionState(i) {
    const s = this.nextConnectionStateSubscriberId++;
    return this.connectionStateSubscribers.set(s, i), () => {
      this.connectionStateSubscribers.delete(s);
    };
  }
  /**
     * Execute a mutation function.
     *
     * @param name - The name of the mutation.
     * @param args - An arguments object for the mutation. If this is omitted,
     * the arguments will be `{}`.
     * @param options - A {@link MutationOptions} options object for this mutation.
  
     * @returns - A promise of the mutation's result.
     */
  async mutation(i, s, o) {
    const h = await this.mutationInternal(i, s, o);
    if (!h.success)
      throw h.errorData !== void 0 ? Or(
        h,
        new Ul(
          Na("mutation", i, h)
        )
      ) : new Error(Na("mutation", i, h));
    return h.value;
  }
  /**
   * @internal
   */
  async mutationInternal(i, s, o, h) {
    const { mutationPromise: d } = this.enqueueMutation(
      i,
      s,
      o,
      h
    );
    return d;
  }
  /**
   * @internal
   */
  enqueueMutation(i, s, o, h) {
    const d = be(s);
    this.tryReportLongDisconnect();
    const y = this.nextRequestId;
    if (this._nextRequestId++, o !== void 0) {
      const M = o.optimisticUpdate;
      if (M !== void 0) {
        const A = (k) => {
          M(
            k,
            d
          ) instanceof Promise && this.logger.warn(
            "Optimistic update handler returned a Promise. Optimistic updates should be synchronous."
          );
        }, H = this.optimisticQueryResults.applyOptimisticUpdate(
          A,
          y
        ).map((k) => {
          const mt = this.localQueryResultByToken(k);
          return {
            token: k,
            modification: {
              kind: "Updated",
              result: mt === void 0 ? void 0 : {
                success: !0,
                value: mt,
                logLines: []
              }
            }
          };
        });
        this.handleTransition({
          queries: H,
          reflectedMutations: [],
          timestamp: this.remoteQuerySet.timestamp()
        });
      }
    }
    const C = {
      type: "Mutation",
      requestId: y,
      udfPath: i,
      componentPath: h,
      args: [pe(d)]
    }, _ = this.webSocketManager.sendMessage(C), N = this.requestManager.request(C, _);
    return {
      requestId: y,
      mutationPromise: N
    };
  }
  /**
   * Execute an action function.
   *
   * @param name - The name of the action.
   * @param args - An arguments object for the action. If this is omitted,
   * the arguments will be `{}`.
   * @returns A promise of the action's result.
   */
  async action(i, s) {
    const o = await this.actionInternal(i, s);
    if (!o.success)
      throw o.errorData !== void 0 ? Or(
        o,
        new Ul(Na("action", i, o))
      ) : new Error(Na("action", i, o));
    return o.value;
  }
  /**
   * @internal
   */
  async actionInternal(i, s, o) {
    const h = be(s), d = this.nextRequestId;
    this._nextRequestId++, this.tryReportLongDisconnect();
    const y = {
      type: "Action",
      requestId: d,
      udfPath: i,
      componentPath: o,
      args: [pe(h)]
    }, C = this.webSocketManager.sendMessage(y);
    return this.requestManager.request(y, C);
  }
  /**
   * Close any network handles associated with this client and stop all subscriptions.
   *
   * Call this method when you're done with an {@link BaseConvexClient} to
   * dispose of its sockets and resources.
   *
   * @returns A `Promise` fulfilled when the connection has been completely closed.
   */
  async close() {
    return this.authenticationManager.stop(), this.webSocketManager.terminate();
  }
  /**
   * Return the address for this client, useful for creating a new client.
   *
   * Not guaranteed to match the address with which this client was constructed:
   * it may be canonicalized.
   */
  get url() {
    return this.address;
  }
  /**
   * @internal
   */
  get nextRequestId() {
    return this._nextRequestId;
  }
  /**
   * @internal
   */
  get sessionId() {
    return this._sessionId;
  }
  /**
   * Reports performance marks to the server. This should only be called when
   * we have a functional websocket.
   */
  reportMarks() {
    if (this.debug) {
      const i = m1(this.sessionId);
      this.webSocketManager.sendMessage({
        type: "Event",
        eventType: "ClientConnect",
        event: i
      });
    }
  }
  tryReportLongDisconnect() {
    if (!this.debug)
      return;
    const i = this.connectionState().timeOfOldestInflightRequest;
    if (i === null || Date.now() - i.getTime() <= 60 * 1e3)
      return;
    const s = `${this.address}/api/debug_event`;
    fetch(s, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Convex-Client": `npm-${Dl}`
      },
      body: JSON.stringify({ event: "LongWebsocketDisconnect" })
    }).then((o) => {
      o.ok || this.logger.warn(
        "Analytics request failed with response:",
        o.body
      );
    }).catch((o) => {
      this.logger.warn("Analytics response failed with error:", o);
    });
  }
}
function mr(r) {
  if (typeof r != "object" || r === null || !Array.isArray(r.page) || typeof r.isDone != "boolean" || typeof r.continueCursor != "string")
    throw new Error(`Not a valid paginated query result: ${r?.toString()}`);
  return r;
}
var p1 = Object.defineProperty, T1 = (r, i, s) => i in r ? p1(r, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[i] = s, Cy = (r, i, s) => T1(r, typeof i != "symbol" ? i + "" : i, s);
class E1 {
  constructor(i, s) {
    this.client = i, this.onTransition = s, Cy(this, "paginatedQuerySet", /* @__PURE__ */ new Map()), Cy(this, "lastTransitionTs"), this.lastTransitionTs = Se.fromNumber(0), this.client.addOnTransitionHandler(
      (o) => this.onBaseTransition(o)
    );
  }
  /**
   * Subscribe to a paginated query.
   *
   * @param name - The name of the paginated query function
   * @param args - Arguments for the query (excluding paginationOpts)
   * @param options - Pagination options including initialNumItems
   * @returns Object with paginatedQueryToken and unsubscribe function
   */
  subscribe(i, s, o) {
    const h = Ql(i), d = Sy(
      h,
      s,
      o
    ), y = () => this.removePaginatedQuerySubscriber(d), C = this.paginatedQuerySet.get(d);
    return C ? (C.numSubscribers += 1, {
      paginatedQueryToken: d,
      unsubscribe: y
    }) : (this.paginatedQuerySet.set(d, {
      token: d,
      canonicalizedUdfPath: h,
      args: s,
      numSubscribers: 1,
      options: { initialNumItems: o.initialNumItems },
      nextPageKey: 0,
      pageKeys: [],
      pageKeyToQuery: /* @__PURE__ */ new Map(),
      ongoingSplits: /* @__PURE__ */ new Map(),
      skip: !1,
      id: o.id
    }), this.addPageToPaginatedQuery(d, null, o.initialNumItems), {
      paginatedQueryToken: d,
      unsubscribe: y
    });
  }
  /**
   * Get current results for a paginated query based on local state.
   *
   * Throws an error when one of the pages has errored.
   */
  localQueryResult(i, s, o) {
    const h = Ql(i), d = Sy(
      h,
      s,
      o
    );
    return this.localQueryResultByToken(d);
  }
  /**
   * @internal
   */
  localQueryResultByToken(i) {
    const s = this.paginatedQuerySet.get(i);
    if (!s)
      return;
    const o = this.activePageQueryTokens(s);
    if (o.length === 0)
      return {
        results: [],
        status: "LoadingFirstPage",
        loadMore: (_) => this.loadMoreOfPaginatedQuery(i, _)
      };
    let h = [], d = !1, y = !1;
    for (const _ of o) {
      const N = this.client.localQueryResultByToken(_);
      if (N === void 0) {
        d = !0, y = !1;
        continue;
      }
      const M = mr(N);
      h = h.concat(M.page), y = !!M.isDone;
    }
    let C;
    return d ? C = h.length === 0 ? "LoadingFirstPage" : "LoadingMore" : y ? C = "Exhausted" : C = "CanLoadMore", {
      results: h,
      status: C,
      loadMore: (_) => this.loadMoreOfPaginatedQuery(i, _)
    };
  }
  onBaseTransition(i) {
    const s = i.queries.map((y) => y.token), o = this.queriesContainingTokens(s);
    let h = [];
    o.length > 0 && (this.processPaginatedQuerySplits(
      o,
      (y) => this.client.localQueryResultByToken(y)
    ), h = o.map((y) => ({
      token: y,
      modification: {
        kind: "Updated",
        result: this.localQueryResultByToken(y)
      }
    })));
    const d = {
      ...i,
      paginatedQueries: h
    };
    this.onTransition(d);
  }
  /**
   * Load more items for a paginated query.
   *
   * This *always* causes a transition, the status of the query
   * has probably changed from "CanLoadMore" to "LoadingMore".
   * Data might have changed too: maybe a subscription to this page
   * query already exists (unlikely but possible) or this page query
   * has an optimistic update providing some initial data.
   *
   * @internal
   */
  loadMoreOfPaginatedQuery(i, s) {
    this.mustGetPaginatedQuery(i);
    const o = this.queryTokenForLastPageOfPaginatedQuery(i), h = this.client.localQueryResultByToken(o);
    if (!h)
      return !1;
    const d = mr(h);
    if (d.isDone)
      return !1;
    this.addPageToPaginatedQuery(
      i,
      d.continueCursor,
      s
    );
    const y = {
      timestamp: this.lastTransitionTs,
      reflectedMutations: [],
      queries: [],
      paginatedQueries: [
        {
          token: i,
          modification: {
            kind: "Updated",
            result: this.localQueryResultByToken(i)
          }
        }
      ]
    };
    return this.onTransition(y), !0;
  }
  /**
   * @internal
   */
  queriesContainingTokens(i) {
    if (i.length === 0)
      return [];
    const s = [], o = new Set(i);
    for (const [h, d] of this.paginatedQuerySet)
      for (const y of this.allQueryTokens(d))
        if (o.has(y)) {
          s.push(h);
          break;
        }
    return s;
  }
  /**
   * @internal
   */
  processPaginatedQuerySplits(i, s) {
    for (const o of i) {
      const h = this.mustGetPaginatedQuery(o), { ongoingSplits: d, pageKeyToQuery: y, pageKeys: C } = h;
      for (const [_, [N, M]] of d)
        s(y.get(N).queryToken) !== void 0 && s(y.get(M).queryToken) !== void 0 && this.completePaginatedQuerySplit(
          h,
          _,
          N,
          M
        );
      for (const _ of C) {
        if (d.has(_))
          continue;
        const N = y.get(_);
        if (!N)
          throw new Error(`No page query for active pageKey ${_}`);
        const M = s(N.queryToken);
        if (!M)
          continue;
        const A = mr(M);
        A.splitCursor && (A.pageStatus === "SplitRecommended" || A.pageStatus === "SplitRequired" || // This client-driven page splitting condition will change in the future.
        A.page.length > h.options.initialNumItems * 2) && this.splitPaginatedQueryPage(
          h,
          _,
          N.cursor,
          A.splitCursor,
          // we just checked
          A.continueCursor
        );
      }
    }
  }
  splitPaginatedQueryPage(i, s, o, h, d) {
    const y = i.nextPageKey++, C = i.nextPageKey++, _ = {
      numItems: i.options.initialNumItems,
      id: i.id
    }, N = this.client.subscribe(
      i.canonicalizedUdfPath,
      {
        ...i.args,
        paginationOpts: {
          ..._,
          cursor: o,
          endCursor: h
        }
      }
    );
    i.pageKeyToQuery.set(y, {
      ...N,
      cursor: o
    });
    const M = this.client.subscribe(
      i.canonicalizedUdfPath,
      {
        ...i.args,
        paginationOpts: {
          ..._,
          cursor: h,
          endCursor: d
        }
      }
    );
    i.pageKeyToQuery.set(C, {
      ...M,
      cursor: h
    }), i.ongoingSplits.set(s, [y, C]);
  }
  /**
   * @internal
   */
  addPageToPaginatedQuery(i, s, o) {
    const h = this.mustGetPaginatedQuery(i), d = h.nextPageKey++, y = {
      cursor: s,
      numItems: o,
      id: h.id
    }, C = {
      ...h.args,
      paginationOpts: y
    }, _ = this.client.subscribe(
      h.canonicalizedUdfPath,
      C
    );
    return h.pageKeys.push(d), h.pageKeyToQuery.set(d, {
      ..._,
      cursor: s
    }), _;
  }
  removePaginatedQuerySubscriber(i) {
    const s = this.paginatedQuerySet.get(i);
    if (s && (s.numSubscribers -= 1, !(s.numSubscribers > 0))) {
      for (const o of s.pageKeyToQuery.values())
        o.unsubscribe();
      this.paginatedQuerySet.delete(i);
    }
  }
  completePaginatedQuerySplit(i, s, o, h) {
    const d = i.pageKeyToQuery.get(s);
    i.pageKeyToQuery.delete(s);
    const y = i.pageKeys.indexOf(s);
    i.pageKeys.splice(y, 1, o, h), i.ongoingSplits.delete(s), d.unsubscribe();
  }
  /** The query tokens for all active pages, in result order */
  activePageQueryTokens(i) {
    return i.pageKeys.map(
      (s) => i.pageKeyToQuery.get(s).queryToken
    );
  }
  allQueryTokens(i) {
    return Array.from(i.pageKeyToQuery.values()).map(
      (s) => s.queryToken
    );
  }
  queryTokenForLastPageOfPaginatedQuery(i) {
    const s = this.mustGetPaginatedQuery(i), o = s.pageKeys[s.pageKeys.length - 1];
    if (o === void 0)
      throw new Error(`No pages for paginated query ${i}`);
    return s.pageKeyToQuery.get(o).queryToken;
  }
  mustGetPaginatedQuery(i) {
    const s = this.paginatedQuerySet.get(i);
    if (!s)
      throw new Error("paginated query no longer exists for token " + i);
    return s;
  }
}
var A1 = Object.defineProperty, _1 = (r, i, s) => i in r ? A1(r, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[i] = s, hn = (r, i, s) => _1(r, typeof i != "symbol" ? i + "" : i, s);
const ys = 560;
let Ru;
class O1 {
  /**
   * Create a new {@link ConvexHttpClient}.
   *
   * @param address - The url of your Convex deployment, often provided
   * by an environment variable. E.g. `https://small-mouse-123.convex.cloud`.
   * @param options - An object of options.
   * - `skipConvexDeploymentUrlCheck` - Skip validating that the Convex deployment URL looks like
   * `https://happy-animal-123.convex.cloud` or localhost. This can be useful if running a self-hosted
   * Convex backend that uses a different URL.
   * - `logger` - A logger or a boolean. If not provided, logs to the console.
   * You can construct your own logger to customize logging to log elsewhere
   * or not log at all, or use `false` as a shorthand for a no-op logger.
   * A logger is an object with 4 methods: log(), warn(), error(), and logVerbose().
   * These methods can receive multiple arguments of any types, like console.log().
   * - `auth` - A JWT containing identity claims accessible in Convex functions.
   * This identity may expire so it may be necessary to call `setAuth()` later,
   * but for short-lived clients it's convenient to specify this value here.
   * - `fetch` - A custom fetch implementation to use for all HTTP requests made by this client.
   */
  constructor(i, s) {
    if (hn(this, "address"), hn(this, "auth"), hn(this, "adminAuth"), hn(this, "encodedTsPromise"), hn(this, "debug"), hn(this, "fetchOptions"), hn(this, "fetch"), hn(this, "logger"), hn(this, "mutationQueue", []), hn(this, "isProcessingQueue", !1), typeof s == "boolean")
      throw new Error(
        "skipConvexDeploymentUrlCheck as the second argument is no longer supported. Please pass an options object, `{ skipConvexDeploymentUrlCheck: true }`."
      );
    (s ?? {}).skipConvexDeploymentUrlCheck !== !0 && qy(i), this.logger = s?.logger === !1 ? Mr({ verbose: !1 }) : s?.logger !== !0 && s?.logger ? s.logger : wr({ verbose: !1 }), this.address = i, this.debug = !0, this.auth = void 0, this.adminAuth = void 0, this.fetch = s?.fetch, s?.auth && this.setAuth(s.auth);
  }
  /**
   * Obtain the {@link ConvexHttpClient}'s URL to its backend.
   * @deprecated Use url, which returns the url without /api at the end.
   *
   * @returns The URL to the Convex backend, including the client's API version.
   */
  backendUrl() {
    return `${this.address}/api`;
  }
  /**
   * Return the address for this client, useful for creating a new client.
   *
   * Not guaranteed to match the address with which this client was constructed:
   * it may be canonicalized.
   */
  get url() {
    return this.address;
  }
  /**
   * Set the authentication token to be used for subsequent queries and mutations.
   *
   * Should be called whenever the token changes (i.e. due to expiration and refresh).
   *
   * @param value - JWT-encoded OpenID Connect identity token.
   */
  setAuth(i) {
    this.clearAuth(), this.auth = i;
  }
  /**
   * Set admin auth token to allow calling internal queries, mutations, and actions
   * and acting as an identity.
   *
   * @internal
   */
  setAdminAuth(i, s) {
    if (this.clearAuth(), s !== void 0) {
      const o = new TextEncoder().encode(JSON.stringify(s)), h = btoa(String.fromCodePoint(...o));
      this.adminAuth = `${i}:${h}`;
    } else
      this.adminAuth = i;
  }
  /**
   * Clear the current authentication token if set.
   */
  clearAuth() {
    this.auth = void 0, this.adminAuth = void 0;
  }
  /**
   * Sets whether the result log lines should be printed on the console or not.
   *
   * @internal
   */
  setDebug(i) {
    this.debug = i;
  }
  /**
   * Used to customize the fetch behavior in some runtimes.
   *
   * @internal
   */
  setFetchOptions(i) {
    this.fetchOptions = i;
  }
  /**
   * This API is experimental: it may change or disappear.
   *
   * Execute a Convex query function at the same timestamp as every other
   * consistent query execution run by this HTTP client.
   *
   * This doesn't make sense for long-lived ConvexHttpClients as Convex
   * backends can read a limited amount into the past: beyond 30 seconds
   * in the past may not be available.
   *
   * Create a new client to use a consistent time.
   *
   * @param name - The name of the query.
   * @param args - The arguments object for the query. If this is omitted,
   * the arguments will be `{}`.
   * @returns A promise of the query's result.
   *
   * @deprecated This API is experimental: it may change or disappear.
   */
  async consistentQuery(i, ...s) {
    const o = be(s[0]), h = this.getTimestamp();
    return await this.queryInner(i, o, { timestampPromise: h });
  }
  async getTimestamp() {
    return this.encodedTsPromise ? this.encodedTsPromise : this.encodedTsPromise = this.getTimestampInner();
  }
  async getTimestampInner() {
    const i = this.fetch || Ru || fetch, s = {
      "Content-Type": "application/json",
      "Convex-Client": `npm-${Dl}`
    }, o = await i(`${this.address}/api/query_ts`, {
      ...this.fetchOptions,
      method: "POST",
      headers: s
    });
    if (!o.ok)
      throw new Error(await o.text());
    const { ts: h } = await o.json();
    return h;
  }
  /**
   * Execute a Convex query function.
   *
   * @param name - The name of the query.
   * @param args - The arguments object for the query. If this is omitted,
   * the arguments will be `{}`.
   * @returns A promise of the query's result.
   */
  async query(i, ...s) {
    const o = be(s[0]);
    return await this.queryInner(i, o, {});
  }
  async queryInner(i, s, o) {
    const h = jt(i), d = [pe(s)], y = {
      "Content-Type": "application/json",
      "Convex-Client": `npm-${Dl}`
    };
    this.adminAuth ? y.Authorization = `Convex ${this.adminAuth}` : this.auth && (y.Authorization = `Bearer ${this.auth}`);
    const C = this.fetch || Ru || fetch, _ = o.timestampPromise ? await o.timestampPromise : void 0, N = JSON.stringify({
      path: h,
      format: "convex_encoded_json",
      args: d,
      ..._ ? { ts: _ } : {}
    }), M = _ ? `${this.address}/api/query_at_ts` : `${this.address}/api/query`, A = await C(M, {
      ...this.fetchOptions,
      body: N,
      method: "POST",
      headers: y
    });
    if (!A.ok && A.status !== ys)
      throw new Error(await A.text());
    const x = await A.json();
    if (this.debug)
      for (const H of x.logLines ?? [])
        cl(this.logger, "info", "query", h, H);
    switch (x.status) {
      case "success":
        return Fe(x.value);
      case "error":
        throw x.errorData !== void 0 ? ms(
          x.errorData,
          new Ul(x.errorMessage)
        ) : new Error(x.errorMessage);
      default:
        throw new Error(`Invalid response: ${JSON.stringify(x)}`);
    }
  }
  async mutationInner(i, s) {
    const o = jt(i), h = JSON.stringify({
      path: o,
      format: "convex_encoded_json",
      args: [pe(s)]
    }), d = {
      "Content-Type": "application/json",
      "Convex-Client": `npm-${Dl}`
    };
    this.adminAuth ? d.Authorization = `Convex ${this.adminAuth}` : this.auth && (d.Authorization = `Bearer ${this.auth}`);
    const C = await (this.fetch || Ru || fetch)(`${this.address}/api/mutation`, {
      ...this.fetchOptions,
      body: h,
      method: "POST",
      headers: d
    });
    if (!C.ok && C.status !== ys)
      throw new Error(await C.text());
    const _ = await C.json();
    if (this.debug)
      for (const N of _.logLines ?? [])
        cl(this.logger, "info", "mutation", o, N);
    switch (_.status) {
      case "success":
        return Fe(_.value);
      case "error":
        throw _.errorData !== void 0 ? ms(
          _.errorData,
          new Ul(_.errorMessage)
        ) : new Error(_.errorMessage);
      default:
        throw new Error(`Invalid response: ${JSON.stringify(_)}`);
    }
  }
  async processMutationQueue() {
    if (!this.isProcessingQueue) {
      for (this.isProcessingQueue = !0; this.mutationQueue.length > 0; ) {
        const { mutation: i, args: s, resolve: o, reject: h } = this.mutationQueue.shift();
        try {
          const d = await this.mutationInner(i, s);
          o(d);
        } catch (d) {
          h(d);
        }
      }
      this.isProcessingQueue = !1;
    }
  }
  enqueueMutation(i, s) {
    return new Promise((o, h) => {
      this.mutationQueue.push({ mutation: i, args: s, resolve: o, reject: h }), this.processMutationQueue();
    });
  }
  /**
   * Execute a Convex mutation function. Mutations are queued by default.
   *
   * @param name - The name of the mutation.
   * @param args - The arguments object for the mutation. If this is omitted,
   * the arguments will be `{}`.
   * @param options - An optional object containing
   * @returns A promise of the mutation's result.
   */
  async mutation(i, ...s) {
    const [o, h] = s, d = be(o);
    return h?.skipQueue ? await this.mutationInner(i, d) : await this.enqueueMutation(i, d);
  }
  /**
   * Execute a Convex action function. Actions are not queued.
   *
   * @param name - The name of the action.
   * @param args - The arguments object for the action. If this is omitted,
   * the arguments will be `{}`.
   * @returns A promise of the action's result.
   */
  async action(i, ...s) {
    const o = be(s[0]), h = jt(i), d = JSON.stringify({
      path: h,
      format: "convex_encoded_json",
      args: [pe(o)]
    }), y = {
      "Content-Type": "application/json",
      "Convex-Client": `npm-${Dl}`
    };
    this.adminAuth ? y.Authorization = `Convex ${this.adminAuth}` : this.auth && (y.Authorization = `Bearer ${this.auth}`);
    const _ = await (this.fetch || Ru || fetch)(`${this.address}/api/action`, {
      ...this.fetchOptions,
      body: d,
      method: "POST",
      headers: y
    });
    if (!_.ok && _.status !== ys)
      throw new Error(await _.text());
    const N = await _.json();
    if (this.debug)
      for (const M of N.logLines ?? [])
        cl(this.logger, "info", "action", h, M);
    switch (N.status) {
      case "success":
        return Fe(N.value);
      case "error":
        throw N.errorData !== void 0 ? ms(
          N.errorData,
          new Ul(N.errorMessage)
        ) : new Error(N.errorMessage);
      default:
        throw new Error(`Invalid response: ${JSON.stringify(N)}`);
    }
  }
  /**
   * Execute a Convex function of an unknown type. These function calls are not queued.
   *
   * @param name - The name of the function.
   * @param args - The arguments object for the function. If this is omitted,
   * the arguments will be `{}`.
   * @returns A promise of the function's result.
   *
   * @internal
   */
  async function(i, s, ...o) {
    const h = be(o[0]), d = typeof i == "string" ? i : jt(i), y = JSON.stringify({
      componentPath: s,
      path: d,
      format: "convex_encoded_json",
      args: pe(h)
    }), C = {
      "Content-Type": "application/json",
      "Convex-Client": `npm-${Dl}`
    };
    this.adminAuth ? C.Authorization = `Convex ${this.adminAuth}` : this.auth && (C.Authorization = `Bearer ${this.auth}`);
    const N = await (this.fetch || Ru || fetch)(`${this.address}/api/function`, {
      ...this.fetchOptions,
      body: y,
      method: "POST",
      headers: C
    });
    if (!N.ok && N.status !== ys)
      throw new Error(await N.text());
    const M = await N.json();
    if (this.debug)
      for (const A of M.logLines ?? [])
        cl(this.logger, "info", "any", d, A);
    switch (M.status) {
      case "success":
        return Fe(M.value);
      case "error":
        throw M.errorData !== void 0 ? ms(
          M.errorData,
          new Ul(M.errorMessage)
        ) : new Error(M.errorMessage);
      default:
        throw new Error(`Invalid response: ${JSON.stringify(M)}`);
    }
  }
}
function ms(r, i) {
  return i.data = Fe(r), i;
}
function C1({
  // (Synchronously) returns the current value of our subscription.
  getCurrentValue: r,
  // This function is passed an event handler to attach to the subscription.
  // It should return an unsubscribe function that removes the handler.
  subscribe: i
}) {
  const [s, o] = G.useState(() => ({
    getCurrentValue: r,
    subscribe: i,
    value: r()
  }));
  let h = s.value;
  return (s.getCurrentValue !== r || s.subscribe !== i) && (h = r(), o({
    getCurrentValue: r,
    subscribe: i,
    value: h
  })), G.useEffect(() => {
    let d = !1;
    const y = () => {
      d || o((_) => {
        if (_.getCurrentValue !== r || _.subscribe !== i)
          return _;
        const N = r();
        return _.value === N ? _ : { ..._, value: N };
      });
    }, C = i(y);
    return y(), () => {
      d = !0, C();
    };
  }, [r, i]), h;
}
var R1 = Object.defineProperty, w1 = (r, i, s) => i in r ? R1(r, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[i] = s, qn = (r, i, s) => w1(r, typeof i != "symbol" ? i + "" : i, s);
const M1 = 5e3;
if (typeof j > "u")
  throw new Error("Required dependency 'react' not found");
function ky(r, i, s) {
  function o(h) {
    return U1(h), i.mutation(r, h, {
      optimisticUpdate: s
    });
  }
  return o.withOptimisticUpdate = function(d) {
    if (s !== void 0)
      throw new Error(
        `Already specified optimistic update for mutation ${jt(
          r
        )}`
      );
    return ky(r, i, d);
  }, o;
}
class N1 {
  /**
   * @param address - The url of your Convex deployment, often provided
   * by an environment variable. E.g. `https://small-mouse-123.convex.cloud`.
   * @param options - See {@link ConvexReactClientOptions} for a full description.
   */
  constructor(i, s) {
    if (qn(this, "address"), qn(this, "cachedSync"), qn(this, "cachedPaginatedQueryClient"), qn(this, "listeners"), qn(this, "options"), qn(this, "closed", !1), qn(this, "_logger"), qn(this, "adminAuth"), qn(this, "fakeUserIdentity"), i === void 0)
      throw new Error(
        "No address provided to ConvexReactClient.\nIf trying to deploy to production, make sure to follow all the instructions found at https://docs.convex.dev/production/hosting/\nIf running locally, make sure to run `convex dev` and ensure the .env.local file is populated."
      );
    if (typeof i != "string")
      throw new Error(
        `ConvexReactClient requires a URL like 'https://happy-otter-123.convex.cloud', received something of type ${typeof i} instead.`
      );
    if (!i.includes("://"))
      throw new Error("Provided address was not an absolute URL.");
    this.address = i, this.listeners = /* @__PURE__ */ new Map(), this._logger = s?.logger === !1 ? Mr({ verbose: s?.verbose ?? !1 }) : s?.logger !== !0 && s?.logger ? s.logger : wr({ verbose: s?.verbose ?? !1 }), this.options = { ...s, logger: this._logger };
  }
  /**
   * Return the address for this client, useful for creating a new client.
   *
   * Not guaranteed to match the address with which this client was constructed:
   * it may be canonicalized.
   */
  get url() {
    return this.address;
  }
  /**
   * Lazily instantiate the `BaseConvexClient` so we don't create the WebSocket
   * when server-side rendering.
   *
   * @internal
   */
  get sync() {
    if (this.closed)
      throw new Error("ConvexReactClient has already been closed.");
    return this.cachedSync ? this.cachedSync : (this.cachedSync = this.options.baseClient ?? new b1(
      this.address,
      () => {
      },
      // Use the PaginatedQueryClient's transition instead.
      this.options
    ), this.adminAuth && this.cachedSync.setAdminAuth(this.adminAuth, this.fakeUserIdentity), this.cachedPaginatedQueryClient = new E1(
      this.cachedSync,
      (i) => this.handleTransition(i)
    ), this.cachedSync);
  }
  /**
   * Lazily instantiate the `PaginatedQueryClient` so we don't create it
   * when server-side rendering.
   *
   * @internal
   */
  get paginatedQueryClient() {
    if (this.sync, this.cachedPaginatedQueryClient)
      return this.cachedPaginatedQueryClient;
    throw new Error("Should already be instantiated");
  }
  /**
   * Set the authentication token to be used for subsequent queries and mutations.
   * `fetchToken` will be called automatically again if a token expires.
   * `fetchToken` should return `null` if the token cannot be retrieved, for example
   * when the user's rights were permanently revoked.
   * @param fetchToken - an async function returning the JWT-encoded OpenID Connect Identity Token
   * @param onChange - a callback that will be called when the authentication status changes
   * @param onRefreshChange - a callback called with `true` when the socket is paused to fetch a replacement token after a server rejection, and `false` when refresh completes
   */
  setAuth(i, s, o) {
    if (typeof i == "string")
      throw new Error(
        "Passing a string to ConvexReactClient.setAuth is no longer supported, please upgrade to passing in an async function to handle reauthentication."
      );
    this.sync.setAuth(
      i,
      s ?? (() => {
      }),
      o
    );
  }
  /**
   * Clear the current authentication token if set.
   */
  clearAuth() {
    this.sync.clearAuth();
  }
  /**
   * @internal
   */
  setAdminAuth(i, s) {
    if (this.adminAuth = i, this.fakeUserIdentity = s, this.closed)
      throw new Error("ConvexReactClient has already been closed.");
    this.cachedSync && this.sync.setAdminAuth(i, s);
  }
  /**
   * Construct a new {@link Watch} on a Convex query function.
   *
   * **Most application code should not call this method directly. Instead use
   * the {@link useQuery} hook.**
   *
   * The act of creating a watch does nothing, a Watch is stateless.
   *
   * @param query - A {@link server.FunctionReference} for the public query to run.
   * @param args - An arguments object for the query. If this is omitted,
   * the arguments will be `{}`.
   * @param options - A {@link WatchQueryOptions} options object for this query.
   *
   * @returns The {@link Watch} object.
   */
  watchQuery(i, ...s) {
    const [o, h] = s, d = jt(i);
    return {
      onUpdate: (y) => {
        const { queryToken: C, unsubscribe: _ } = this.sync.subscribe(
          d,
          o,
          h
        ), N = this.listeners.get(C);
        return N !== void 0 ? N.add(y) : this.listeners.set(C, /* @__PURE__ */ new Set([y])), () => {
          if (this.closed)
            return;
          const M = this.listeners.get(C);
          M.delete(y), M.size === 0 && this.listeners.delete(C), _();
        };
      },
      localQueryResult: () => {
        if (this.cachedSync)
          return this.cachedSync.localQueryResult(d, o);
      },
      localQueryLogs: () => {
        if (this.cachedSync)
          return this.cachedSync.localQueryLogs(d, o);
      },
      journal: () => {
        if (this.cachedSync)
          return this.cachedSync.queryJournal(d, o);
      }
    };
  }
  // Let's try out a queryOptions-style API.
  // This method is similar to the React Query API `queryClient.prefetchQuery()`.
  // In the future an ensureQueryData(): Promise<Data> method could exist.
  /**
   * Indicates likely future interest in a query subscription.
   *
   * The implementation currently immediately subscribes to a query. In the future this method
   * may prioritize some queries over others, fetch the query result without subscribing, or
   * do nothing in slow network connections or high load scenarios.
   *
   * To use this in a React component, call useQuery() and ignore the return value.
   *
   * @param queryOptions - A query (function reference from an api object) and its args, plus
   * an optional extendSubscriptionFor for how long to subscribe to the query.
   */
  prewarmQuery(i) {
    const s = i.extendSubscriptionFor ?? M1, h = this.watchQuery(i.query, i.args || {}).onUpdate(() => {
    });
    setTimeout(h, s);
  }
  /**
   * Construct a new {@link PaginatedWatch} on a Convex paginated query function.
   *
   * **Most application code should not call this method directly. Instead use
   * the {@link usePaginatedQuery} hook.**
   *
   * The act of creating a watch does nothing, a Watch is stateless.
   *
   * @param query - A {@link server.FunctionReference} for the public query to run.
   * @param args - An arguments object for the query. If this is omitted,
   * the arguments will be `{}`.
   * @param options - A {@link WatchPaginatedQueryOptions} options object for this query.
   *
   * @returns The {@link PaginatedWatch} object.
   *
   * @internal
   */
  watchPaginatedQuery(i, s, o) {
    const h = jt(i);
    return {
      onUpdate: (d) => {
        const { paginatedQueryToken: y, unsubscribe: C } = this.paginatedQueryClient.subscribe(h, s || {}, o), _ = this.listeners.get(y);
        return _ !== void 0 ? _.add(d) : this.listeners.set(y, /* @__PURE__ */ new Set([d])), () => {
          if (this.closed)
            return;
          const N = this.listeners.get(y);
          N.delete(d), N.size === 0 && this.listeners.delete(y), C();
        };
      },
      localQueryResult: () => this.paginatedQueryClient.localQueryResult(h, s, o)
    };
  }
  /**
   * Execute a mutation function.
   *
   * @param mutation - A {@link server.FunctionReference} for the public mutation
   * to run.
   * @param args - An arguments object for the mutation. If this is omitted,
   * the arguments will be `{}`.
   * @param options - A {@link MutationOptions} options object for the mutation.
   * @returns A promise of the mutation's result.
   */
  mutation(i, ...s) {
    const [o, h] = s, d = jt(i);
    return this.sync.mutation(d, o, h);
  }
  /**
   * Execute an action function.
   *
   * @param action - A {@link server.FunctionReference} for the public action
   * to run.
   * @param args - An arguments object for the action. If this is omitted,
   * the arguments will be `{}`.
   * @returns A promise of the action's result.
   */
  action(i, ...s) {
    const o = jt(i);
    return this.sync.action(o, ...s);
  }
  /**
   * Fetch a query result once.
   *
   * **Most application code should subscribe to queries instead, using
   * the {@link useQuery} hook.**
   *
   * @param query - A {@link server.FunctionReference} for the public query
   * to run.
   * @param args - An arguments object for the query. If this is omitted,
   * the arguments will be `{}`.
   * @returns A promise of the query's result.
   */
  query(i, ...s) {
    const o = this.watchQuery(i, ...s), h = o.localQueryResult();
    return h !== void 0 ? Promise.resolve(h) : new Promise((d, y) => {
      const C = o.onUpdate(() => {
        C();
        try {
          d(o.localQueryResult());
        } catch (_) {
          y(_);
        }
      });
    });
  }
  /**
   * Get the current {@link ConnectionState} between the client and the Convex
   * backend.
   *
   * @returns The {@link ConnectionState} with the Convex backend.
   */
  connectionState() {
    return this.sync.connectionState();
  }
  /**
   * Subscribe to the {@link ConnectionState} between the client and the Convex
   * backend, calling a callback each time it changes.
   *
   * Subscribed callbacks will be called when any part of ConnectionState changes.
   * ConnectionState may grow in future versions (e.g. to provide a array of
   * inflight requests) in which case callbacks would be called more frequently.
   * ConnectionState may also *lose* properties in future versions as we figure
   * out what information is most useful. As such this API is considered unstable.
   *
   * @returns An unsubscribe function to stop listening.
   */
  subscribeToConnectionState(i) {
    return this.sync.subscribeToConnectionState(i);
  }
  /**
   * Get the logger for this client.
   *
   * @returns The {@link Logger} for this client.
   */
  get logger() {
    return this._logger;
  }
  /**
   * Close any network handles associated with this client and stop all subscriptions.
   *
   * Call this method when you're done with a {@link ConvexReactClient} to
   * dispose of its sockets and resources.
   *
   * @returns A `Promise` fulfilled when the connection has been completely closed.
   */
  async close() {
    if (this.closed = !0, this.listeners = /* @__PURE__ */ new Map(), this.cachedPaginatedQueryClient && (this.cachedPaginatedQueryClient = void 0), this.cachedSync) {
      const i = this.cachedSync;
      this.cachedSync = void 0, await i.close();
    }
  }
  /**
   * Handle transitions from both base client and paginated client.
   * This ensures all transitions are processed synchronously and in order.
   */
  handleTransition(i) {
    const s = i.queries.map((h) => h.token), o = i.paginatedQueries.map((h) => h.token);
    this.transition([...s, ...o]);
  }
  transition(i) {
    for (const s of i) {
      const o = this.listeners.get(s);
      if (o)
        for (const h of o)
          h();
    }
  }
}
const Nr = j.createContext(
  void 0
  // in the future this will be a mocked client for testing
);
function z1() {
  return G.useContext(Nr);
}
const q1 = ({ client: r, children: i }) => j.createElement(
  Nr.Provider,
  { value: r },
  i
);
function Ky(r, ...i) {
  const s = i[0] === "skip", o = i[0] === "skip" ? {} : be(i[0]), h = typeof r == "string" ? jy(r) : r, d = jt(h), y = G.useMemo(
    () => s ? {} : { query: { query: h, args: o } },
    // Stringify args so args that are semantically the same don't trigger a
    // rerender. Saves developers from adding `useMemo` on every args usage.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [JSON.stringify(pe(o)), d, s]
  ), _ = H1(y).query;
  if (_ instanceof Error)
    throw _;
  return _;
}
function D1(r) {
  const i = typeof r == "string" ? jy(r) : r, s = G.useContext(Nr);
  if (s === void 0)
    throw new Error(
      "Could not find Convex client! `useMutation` must be used in the React component tree under `ConvexProvider`. Did you forget it? See https://docs.convex.dev/quick-start#set-up-convex-in-your-react-app"
    );
  return G.useMemo(
    () => ky(i, s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [s, jt(i)]
  );
}
function U1(r) {
  if (typeof r == "object" && r !== null && "bubbles" in r && "persist" in r && "isDefaultPrevented" in r)
    throw new Error(
      "Convex function called with SyntheticEvent object. Did you use a Convex function as an event handler directly? Event handlers like onClick receive an event object as their first argument. These SyntheticEvent objects are not valid Convex values. Try wrapping the function like `const handler = () => myMutation();` and using `handler` in the event handler."
    );
}
var x1 = Object.defineProperty, Q1 = (r, i, s) => i in r ? x1(r, i, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[i] = s, vr = (r, i, s) => Q1(r, typeof i != "symbol" ? i + "" : i, s);
class B1 {
  constructor(i) {
    vr(this, "createWatch"), vr(this, "queries"), vr(this, "listeners"), this.createWatch = i, this.queries = {}, this.listeners = /* @__PURE__ */ new Set();
  }
  setQueries(i) {
    for (const s of Object.keys(i)) {
      const { query: o, args: h, paginationOptions: d } = i[s];
      if (jt(o), this.queries[s] === void 0)
        this.addQuery(
          s,
          o,
          h,
          d ? { paginationOptions: d } : {}
        );
      else {
        const y = this.queries[s];
        (jt(o) !== jt(y.query) || JSON.stringify(pe(h)) !== JSON.stringify(pe(y.args)) || JSON.stringify(d) !== JSON.stringify(y.paginationOptions)) && (this.removeQuery(s), this.addQuery(
          s,
          o,
          h,
          d ? { paginationOptions: d } : {}
        ));
      }
    }
    for (const s of Object.keys(this.queries))
      i[s] === void 0 && this.removeQuery(s);
  }
  subscribe(i) {
    return this.listeners.add(i), () => {
      this.listeners.delete(i);
    };
  }
  getLocalResults(i) {
    const s = {};
    for (const o of Object.keys(i)) {
      const { query: h, args: d } = i[o], y = i[o].paginationOptions;
      jt(h);
      const C = this.createWatch(
        h,
        d,
        y ? { paginationOptions: y } : {}
      );
      let _;
      try {
        _ = C.localQueryResult();
      } catch (N) {
        if (N instanceof Error)
          _ = N;
        else
          throw N;
      }
      s[o] = _;
    }
    return s;
  }
  setCreateWatch(i) {
    this.createWatch = i;
    for (const s of Object.keys(this.queries)) {
      const { query: o, args: h, watch: d, paginationOptions: y } = this.queries[s], C = "journal" in d ? d.journal() : void 0;
      this.removeQuery(s), this.addQuery(s, o, h, {
        ...C ? { journal: C } : [],
        ...y ? { paginationOptions: y } : {}
      });
    }
  }
  destroy() {
    for (const i of Object.keys(this.queries))
      this.removeQuery(i);
    this.listeners = /* @__PURE__ */ new Set();
  }
  addQuery(i, s, o, {
    paginationOptions: h,
    journal: d
  }) {
    if (this.queries[i] !== void 0)
      throw new Error(
        `Tried to add a new query with identifier ${i} when it already exists.`
      );
    const y = this.createWatch(s, o, {
      ...d ? { journal: d } : [],
      ...h ? { paginationOptions: h } : {}
    }), C = y.onUpdate(() => this.notifyListeners());
    this.queries[i] = {
      query: s,
      args: o,
      watch: y,
      unsubscribe: C,
      ...h ? { paginationOptions: h } : {}
    };
  }
  removeQuery(i) {
    const s = this.queries[i];
    if (s === void 0)
      throw new Error(`No query found with identifier ${i}.`);
    s.unsubscribe(), delete this.queries[i];
  }
  notifyListeners() {
    for (const i of this.listeners)
      i();
  }
}
function H1(r) {
  const i = z1();
  if (i === void 0)
    throw new Error(
      "Could not find Convex client! `useQuery` must be used in the React component tree under `ConvexProvider`. Did you forget it? See https://docs.convex.dev/quick-start#set-up-convex-in-your-react-app"
    );
  const s = G.useMemo(() => (o, h, {
    journal: d,
    paginationOptions: y
  }) => y ? i.watchPaginatedQuery(o, h, y) : i.watchQuery(o, h, d ? { journal: d } : {}), [i]);
  return L1(r, s);
}
function L1(r, i) {
  const [s] = G.useState(() => new B1(i));
  s.createWatch !== i && s.setCreateWatch(i), G.useEffect(() => () => s.destroy(), [s]);
  const o = G.useMemo(
    () => ({
      getCurrentValue: () => s.getLocalResults(r),
      subscribe: (h) => (s.setQueries(r), s.subscribe(h))
    }),
    [s, r]
  );
  return C1(o);
}
const Jy = G.createContext(void 0);
function V1() {
  const r = G.useContext(Jy);
  if (r === void 0)
    throw new Error(
      "Could not find `ConvexProviderWithAuth` (or `ConvexProviderWithClerk` or `ConvexProviderWithAuth0`) as an ancestor component. This component may be missing, or you might have two instances of the `convex/react` module loaded in your project."
    );
  return r;
}
function Y1({
  children: r,
  client: i,
  useAuth: s
}) {
  const {
    isLoading: o,
    isAuthenticated: h,
    fetchAccessToken: d
  } = s(), [y, C] = G.useState(null), [_, N] = G.useState(!1);
  o && y !== null && (C(null), N(!1)), !o && !h && y !== !1 && (C(!1), N(!1));
  const M = h && (y ?? !1), A = y === null, x = _ && M, H = G.useMemo(
    () => ({
      isLoading: A,
      isAuthenticated: M,
      isRefreshing: x
    }),
    [A, M, x]
  );
  return /* @__PURE__ */ j.createElement(Jy.Provider, { value: H }, /* @__PURE__ */ j.createElement(
    j1,
    {
      authProviderAuthenticated: h,
      fetchAccessToken: d,
      authProviderLoading: o,
      client: i,
      setIsConvexAuthenticated: C,
      setIsRefreshing: N
    }
  ), /* @__PURE__ */ j.createElement(q1, { client: i }, r), /* @__PURE__ */ j.createElement(
    G1,
    {
      authProviderAuthenticated: h,
      fetchAccessToken: d,
      authProviderLoading: o,
      client: i,
      setIsConvexAuthenticated: C,
      setIsRefreshing: N
    }
  ));
}
function j1({
  authProviderAuthenticated: r,
  fetchAccessToken: i,
  authProviderLoading: s,
  client: o,
  setIsConvexAuthenticated: h,
  setIsRefreshing: d
}) {
  return G.useEffect(() => {
    let y = !0;
    if (r)
      return o.setAuth(
        i,
        (C) => {
          y && h(() => C);
        },
        (C) => {
          y && d(C);
        }
      ), () => {
        y = !1, h(
          (C) => C ? !1 : null
        ), d(!1);
      };
  }, [
    r,
    i,
    s,
    o,
    h,
    d
  ]), null;
}
function G1({
  authProviderAuthenticated: r,
  fetchAccessToken: i,
  authProviderLoading: s,
  client: o,
  setIsConvexAuthenticated: h,
  setIsRefreshing: d
}) {
  return G.useEffect(() => {
    if (r)
      return () => {
        o.clearAuth(), h(() => null), d(!1);
      };
  }, [
    r,
    i,
    s,
    o,
    h,
    d
  ]), null;
}
var Sr = { exports: {} }, wu = {};
var Ry;
function X1() {
  if (Ry) return wu;
  Ry = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.fragment");
  function s(o, h, d) {
    var y = null;
    if (d !== void 0 && (y = "" + d), h.key !== void 0 && (y = "" + h.key), "key" in h) {
      d = {};
      for (var C in h)
        C !== "key" && (d[C] = h[C]);
    } else d = h;
    return h = d.ref, {
      $$typeof: r,
      type: o,
      key: y,
      ref: h !== void 0 ? h : null,
      props: d
    };
  }
  return wu.Fragment = i, wu.jsx = s, wu.jsxs = s, wu;
}
var wy;
function Z1() {
  return wy || (wy = 1, Sr.exports = X1()), Sr.exports;
}
var qu = Z1();
const k1 = Object.prototype.toString, K1 = (r) => k1.call(r) === "[object Error]", J1 = /* @__PURE__ */ new Set([
  "network error",
  // Chrome
  "NetworkError when attempting to fetch resource.",
  // Firefox
  "The Internet connection appears to be offline.",
  // Safari 16
  "Network request failed",
  // `cross-fetch`
  "fetch failed",
  // Undici (Node.js)
  "terminated",
  // Undici (Node.js)
  " A network error occurred.",
  // Bun (WebKit)
  "Network connection lost"
  // Cloudflare Workers (fetch)
]);
function $1(r) {
  if (!(r && K1(r) && r.name === "TypeError" && typeof r.message == "string"))
    return !1;
  const { message: s, stack: o } = r;
  return s === "Load failed" || s.startsWith("Load failed (") && s.endsWith(")") ? o === void 0 || "__sentry_captured__" in r : s.startsWith("error sending request for url") || s === "Failed to fetch" || s.startsWith("Failed to fetch (") && s.endsWith(")") ? !0 : J1.has(s);
}
const br = [500, 2e3], F1 = 100, $y = G.createContext(void 0), Fy = G.createContext(void 0);
function I1() {
  return G.useContext(Fy);
}
const Iy = G.createContext(null), pr = "__convexAuthOAuthVerifier", vs = "__convexAuthJWT", Ss = "__convexAuthRefreshToken", My = "__convexAuthServerStateFetchTime";
function W1({ client: r, serverState: i, onChange: s, shouldHandleCode: o, storage: h, storageNamespace: d, replaceURL: y, children: C }) {
  const _ = G.useRef(i?._state.token ?? null), [N, M] = G.useState(_.current === null), [A, x] = G.useState(_.current), H = r.verbose ?? !1, k = G.useCallback((J) => {
    H && (console.debug(`${(/* @__PURE__ */ new Date()).toISOString()} ${J}`), r.logger?.logVerbose(J));
  }, [H]), { storageSet: mt, storageGet: lt, storageRemove: Gt, storageKey: ee } = P1(h, d), [gn, oe] = G.useState(!1), Mt = G.useCallback(async (J) => {
    const z = _.current !== null;
    let D;
    if (J.tokens === null)
      _.current = null, J.shouldStore && (await Gt(vs), await Gt(Ss)), D = null;
    else {
      const { token: L } = J.tokens;
      if (_.current = L, J.shouldStore) {
        const { refreshToken: W } = J.tokens;
        await mt(vs, L), await mt(Ss, W);
      }
      D = L;
    }
    z !== (D !== null) && await s?.(), x(D), M(!1);
  }, [mt, Gt]);
  G.useEffect(() => {
    const J = async (z) => {
      if (gn) {
        z.preventDefault();
        const D = "Are you sure you want to leave? Your changes may not be saved.";
        return z.returnValue = !0, D;
      }
    };
    return Ny("beforeunload", J), () => {
      zy("beforeunload", J);
    };
  }), G.useEffect(() => {
    const J = (z) => {
      (async () => {
        if (z.storageArea === h && z.key === ee(vs)) {
          const D = z.newValue;
          k(`synced access token, is null: ${D === null}`), await Mt({
            shouldStore: !1,
            tokens: D === null ? null : { token: D }
          });
        }
      })();
    };
    return Ny("storage", J), () => zy("storage", J);
  }, [Mt]);
  const ne = G.useCallback(async (J) => {
    let z, D = 0;
    for (; D < br.length; )
      try {
        return await r.unauthenticatedCall("auth:signIn", "code" in J ? { params: { code: J.code }, verifier: J.verifier } : J);
      } catch (L) {
        if (z = L, !$1(L))
          break;
        const W = br[D] + F1 * Math.random();
        D++, k(`verifyCode failed with network error, retry ${D} of ${br.length} in ${W}ms`), await new Promise((I) => setTimeout(I, W));
      }
    throw z;
  }, [r]), et = G.useCallback(async (J) => {
    const { tokens: z } = await ne(J);
    return k(`retrieved tokens, is null: ${z === null}`), await Mt({ shouldStore: !0, tokens: z ?? null }), z !== null;
  }, [r, Mt]), ct = G.useCallback(async (J, z) => {
    const D = z instanceof FormData ? Array.from(z.entries()).reduce((I, [Pt, Te]) => (I[Pt] = Te, I), {}) : z ?? {}, L = await lt(pr) ?? void 0;
    await Gt(pr);
    const W = await r.authenticatedCall("auth:signIn", { provider: J, params: D, verifier: L });
    if (W.redirect !== void 0) {
      const I = new URL(W.redirect);
      return await mt(pr, W.verifier), navigator.product !== "ReactNative" && (window.location.href = I.toString()), { signingIn: !1, redirect: I };
    } else if (W.tokens !== void 0) {
      const { tokens: I } = W;
      return k(`signed in and got tokens, is null: ${I === null}`), await Mt({ shouldStore: !0, tokens: I }), { signingIn: W.tokens !== null };
    }
    return { signingIn: !1 };
  }, [r, Mt, lt]), re = G.useCallback(async () => {
    try {
      await r.authenticatedCall("auth:signOut");
    } catch {
    }
    k("signed out, erasing tokens"), await Mt({ shouldStore: !0, tokens: null });
  }, [Mt, r]), le = G.useCallback(async ({ forceRefreshToken: J }) => {
    if (J) {
      const z = _.current;
      return await eb(Ss, async () => {
        const D = _.current;
        if (D !== z)
          return k(`returning synced token, is null: ${D === null}`), D;
        const L = await lt(Ss) ?? null;
        return L !== null ? (oe(!0), await et({ refreshToken: L }).finally(() => {
          oe(!1);
        }), k(`returning retrieved token, is null: ${D === null}`), _.current) : (oe(!1), k("returning null, there is no refresh token"), null);
      });
    }
    return _.current;
  }, [et, re, lt]), Wt = G.useRef(!1);
  G.useEffect(
    () => {
      if (h === void 0)
        throw new Error("`localStorage` is not available in this environment, set the `storage` prop on `ConvexAuthProvider`!");
      const J = async () => {
        const D = await lt(vs) ?? null;
        k(`retrieved token from storage, is null: ${D === null}`), await Mt({
          shouldStore: !1,
          tokens: D === null ? null : { token: D }
        });
      };
      if (i !== void 0) {
        const D = lt(My), L = (W) => {
          if (!W || i._timeFetched > +W) {
            const { token: I, refreshToken: Pt } = i._state, Te = I === null || Pt === null ? null : { token: I, refreshToken: Pt };
            mt(My, i._timeFetched.toString()), Mt({ tokens: Te, shouldStore: !0 });
          } else
            J();
        };
        D instanceof Promise ? D.then(L) : L(D);
        return;
      }
      const z = typeof window?.location?.search < "u" ? new URLSearchParams(window.location.search).get("code") : null;
      if (!Wt.current) if (z && (o === void 0 || (typeof o == "function" ? o() : o))) {
        Wt.current = !0;
        const D = new URL(window.location.href);
        D.searchParams.delete("code"), (async () => (await y(D.pathname + D.search + D.hash), await ct(void 0, { code: z }), Wt.current = !1))();
      } else
        J();
    },
    // Explicitly chosen dependencies.
    // This effect should mostly only run once
    // on mount.
    [r, lt]
  );
  const ae = G.useMemo(() => ({ signIn: ct, signOut: re }), [ct, re]), Ge = A !== null, yn = G.useMemo(() => ({
    isLoading: N,
    isAuthenticated: Ge,
    fetchAccessToken: le
  }), [le, N, Ge]);
  return qu.jsx(Fy.Provider, { value: yn, children: qu.jsx($y.Provider, { value: ae, children: qu.jsx(Iy.Provider, { value: A, children: C }) }) });
}
function P1(r, i) {
  const s = tb(), o = G.useMemo(() => r ?? s(), [r]), h = i.replace(/[^a-zA-Z0-9]/g, ""), d = G.useCallback((N) => `${N}_${h}`, [i]), y = G.useCallback((N, M) => o.setItem(d(N), M), [o, d]), C = G.useCallback((N) => o.getItem(d(N)), [o, d]), _ = G.useCallback((N) => o.removeItem(d(N)), [o, d]);
  return { storageSet: y, storageGet: C, storageRemove: _, storageKey: d };
}
function tb() {
  const [r, i] = G.useState({});
  return () => ({
    getItem: (s) => r[s],
    setItem: (s, o) => {
      i((h) => ({ ...h, [s]: o }));
    },
    removeItem: (s) => {
      i((o) => {
        const { [s]: h, ...d } = o;
        return d;
      });
    }
  });
}
async function eb(r, i) {
  const s = window?.navigator?.locks;
  return s !== void 0 ? await s.request(r, i) : await nb(r, i);
}
function bs(r) {
  globalThis.__convexAuthMutexes === void 0 && (globalThis.__convexAuthMutexes = {});
  let i = globalThis.__convexAuthMutexes[r];
  return i === void 0 && (globalThis.__convexAuthMutexes[r] = {
    currentlyRunning: null,
    waiting: []
  }), i = globalThis.__convexAuthMutexes[r], i;
}
function Tr(r, i) {
  globalThis.__convexAuthMutexes[r] = i;
}
async function Wy(r, i) {
  const s = bs(r);
  s.currentlyRunning === null ? Tr(r, {
    currentlyRunning: i().finally(() => {
      const o = bs(r).waiting.shift();
      bs(r).currentlyRunning = null, Tr(r, {
        ...bs(r),
        currentlyRunning: o === void 0 ? null : Wy(r, o)
      });
    }),
    waiting: []
  }) : Tr(r, {
    ...s,
    waiting: [...s.waiting, i]
  });
}
async function nb(r, i) {
  return new Promise((o, h) => {
    Wy(r, () => i().then((y) => o(y)).catch((y) => h(y)));
  });
}
function Ny(r, i, s) {
  typeof window > "u" || window.addEventListener?.(r, i, s);
}
function zy(r, i, s) {
  typeof window > "u" || window.removeEventListener?.(r, i, s);
}
function zr() {
  return G.useContext($y);
}
function lb(r) {
  const { client: i, storage: s, storageNamespace: o, replaceURL: h, shouldHandleCode: d, children: y } = r, C = G.useMemo(() => ({
    authenticatedCall(_, N) {
      return i.action(_, N);
    },
    unauthenticatedCall(_, N) {
      return new O1(i.address, {
        logger: i.logger
      }).action(_, N);
    },
    verbose: i.options?.verbose,
    logger: i.logger
  }), [i]);
  return qu.jsx(W1, { client: C, storage: s ?? // Handle SSR, RN, Web, etc.
  // Pretend we always have storage, the component checks
  // it in first useEffect.
  (typeof window > "u" ? void 0 : window?.localStorage), storageNamespace: o ?? i.address, replaceURL: h ?? ((_) => {
    window.history.replaceState({}, "", _);
  }), shouldHandleCode: d, children: qu.jsx(Y1, { client: i, useAuth: I1, children: y }) });
}
function ab() {
  return G.useContext(Iy);
}
function Py(r, i) {
  const s = {
    get(o, h) {
      if (typeof h == "string") {
        const d = [...i, h];
        return Py(r, d);
      } else if (h === Yy) {
        if (i.length < 1) {
          const d = [r, ...i].join(".");
          throw new Error(
            `API path is expected to be of the form \`${r}.childComponent.functionName\`. Found: \`${d}\``
          );
        }
        return "_reference/childComponent/" + i.join("/");
      } else
        return;
    }
  };
  return new Proxy({}, s);
}
const ub = () => Py("components", []), qr = LS;
ub();
const ib = "https://adept-boar-761.convex.cloud", sb = "GameHub", tm = /* @__PURE__ */ j.createElement("label", null, "Nik", /* @__PURE__ */ j.createElement("input", { name: "nick", autoComplete: "nickname", required: !0, minLength: "3", maxLength: "12", pattern: "[a-zA-Z0-9_]{3,12}", title: "3–12 ta lotin harfi, raqam yoki pastki chiziq", placeholder: "Masalan, Sardor_7" }));
function cb({ onPending: r }) {
  const { signIn: i } = zr(), s = Ky(qr.players.google), [o, h] = G.useState(!0), [d, y] = G.useState(""), [C, _] = G.useState(!1);
  async function N(M) {
    if (M.preventDefault(), C) return;
    const A = new FormData(M.currentTarget), x = A.get("email").trim(), H = A.get("password");
    _(!0), y("");
    try {
      if (r(o ? A.get("nick").trim() : ""), !(await (o || x.includes("@") ? i("password", { flow: o ? "signUp" : "signIn", email: x, password: H }) : i("login", { nick: x, password: H }))).signingIn) throw Error();
    } catch {
      r(""), y(o ? "Ro‘yxatdan o‘tib bo‘lmadi. Emailni tekshiring yoki hisobga kiring." : "Login yoki parol xato. Qaytadan urinib ko‘ring.");
    } finally {
      _(!1);
    }
  }
  return /* @__PURE__ */ j.createElement(j.Fragment, null, /* @__PURE__ */ j.createElement("small", null, sb), /* @__PURE__ */ j.createElement("h1", null, o ? "Ro‘yxatdan o‘tish" : "Hisobga kirish"), /* @__PURE__ */ j.createElement("p", null, "O‘yinni boshlash uchun hisobingizga kiring."), /* @__PURE__ */ j.createElement("div", { className: "tabs" }, ["Ro‘yxatdan o‘tish", "Kirish"].map((M, A) => /* @__PURE__ */ j.createElement("button", { key: M, "aria-pressed": o === !A, onClick: () => {
    h(!A), y("");
  } }, M))), s && /* @__PURE__ */ j.createElement(j.Fragment, null, /* @__PURE__ */ j.createElement("button", { className: "google", onClick: async () => {
    try {
      await i("google", { redirectTo: location.pathname });
    } catch {
      y("Google orqali kirib bo‘lmadi.");
    }
  } }, "Google bilan davom etish"), /* @__PURE__ */ j.createElement("p", null, "yoki")), /* @__PURE__ */ j.createElement("form", { onSubmit: N, key: String(o) }, o && tm, /* @__PURE__ */ j.createElement("label", null, o ? "Email" : "Email yoki nik", /* @__PURE__ */ j.createElement("input", { name: "email", autoComplete: "username", required: !0, type: o ? "email" : "text", maxLength: "254", placeholder: o ? "ism@example.com" : "Email yoki nik" })), /* @__PURE__ */ j.createElement("label", null, "Parol", /* @__PURE__ */ j.createElement("input", { type: "password", name: "password", required: !0, minLength: "10", maxLength: "128", autoComplete: o ? "new-password" : "current-password", placeholder: "Kamida 10 ta belgi" })), /* @__PURE__ */ j.createElement("p", { role: "alert" }, d), /* @__PURE__ */ j.createElement("button", { className: "go", disabled: C }, C ? "Kuting…" : o ? "Hisob ochish" : "Kirish", " →")));
}
function ob({ pending: r, clear: i }) {
  const s = D1(qr.players.claim), { signOut: o } = zr(), [h, d] = G.useState(""), [y, C] = G.useState(!1);
  async function _(N) {
    C(!0), d("");
    try {
      await s({ nick: N });
    } catch (M) {
      d(typeof M.data == "string" ? M.data : "Nikni saqlab bo‘lmadi. Qayta urinib ko‘ring.");
    } finally {
      C(!1), i();
    }
  }
  return G.useEffect(() => {
    r && _(r);
  }, []), /* @__PURE__ */ j.createElement(j.Fragment, null, /* @__PURE__ */ j.createElement("small", null, "GameALL"), /* @__PURE__ */ j.createElement("h1", null, "Nik tanlang"), /* @__PURE__ */ j.createElement("p", null, "Bu nom GameHub o‘yinida ko‘rinadi."), /* @__PURE__ */ j.createElement("form", { onSubmit: (N) => {
    N.preventDefault(), _(new FormData(N.currentTarget).get("nick"));
  } }, tm, /* @__PURE__ */ j.createElement("p", { role: "alert" }, h), /* @__PURE__ */ j.createElement("button", { className: "go", disabled: y }, "Saqlash →")), /* @__PURE__ */ j.createElement("button", { onClick: () => o() }, "Chiqish"));
}
const rb = "*{box-sizing:border-box}.gate{position:fixed;inset:0;z-index:2147483646;overflow:auto;pointer-events:auto;margin:0;min-height:100svh;background:linear-gradient(90deg,#080e17e8,#080e17a1),radial-gradient(ellipse at 60% 10%,#f38465,#393358 60%,#211f35);color:#fff;font:16px/1.45 system-ui,sans-serif;display:grid;place-items:center}main{width:min(430px,94vw);padding:22px 0}#account{border:1px solid #ffffff25;background:#111720f5;padding:clamp(18px,5vw,34px);border-radius:22px;box-shadow:0 20px 100px #0006}a{color:inherit;text-decoration:none}main>a{display:inline-block;margin:0 0 18px 8px;font-weight:700}small{color:#ffbd75;font-weight:800;letter-spacing:.09em;text-transform:uppercase}h1{font-size:31px;line-height:1.14;letter-spacing:-.04em;margin:12px 0;overflow-wrap:anywhere}p{color:#b9c5d5;font-size:14px;margin:10px 0 18px}p:empty{display:none}p[role=alert]{color:#ffbda1}input,button,.go{display:block;width:100%;border-radius:10px;padding:13px;color:#fff;font:inherit}input{background:#090e16;border:1px solid #354150;margin-top:6px;font-size:16px}label{display:block;margin:16px 0;font-weight:600;font-size:14px}button,.go{cursor:pointer;font-weight:700;border:0;text-align:center;background:transparent}button:hover{background:#ffffff14}.go,.go:hover{background:#ffbd75;color:#0e1510;margin:18px 0 4px}.google{border:1px solid #414854}.google+p{text-align:center;margin-bottom:0}.tabs{display:flex;background:#070c13;border-radius:12px;padding:4px;margin:22px 0 18px}.tabs button{padding:10px 4px;font-size:14px;color:#bec7d4}.tabs button:first-child{flex:1.7}.tabs button:last-child{flex:1}.tabs button[aria-pressed=true]{background:#303943;color:#fff}button:disabled{opacity:.5}input:focus-visible,button:focus-visible,a:focus-visible{outline:2px solid #ffbd75;outline-offset:2px}:host{font:16px system-ui,sans-serif;color:#fff;-webkit-user-select:text;user-select:text}.gate input{-webkit-user-select:text;user-select:text}.identity{position:fixed;left:50%;transform:translate(-50%);bottom:max(12px,env(safe-area-inset-bottom));background:#201b34ed;z-index:10002;border-radius:22px;padding:4px 12px;display:flex;align-items:center;gap:10px;font-size:14px;pointer-events:auto}.identity b{color:#ffbd75}.identity button{padding:6px;font-size:12px}", fb = new N1(ib), Dr = document.createElement("div");
Dr.id = "spider-account";
const hb = Dr.attachShadow({ mode: "open" }), em = document.createElement("style");
em.textContent = rb;
const nm = document.createElement("div");
hb.append(em, nm);
document.body.append(Dr);
const ps = document.querySelector("[data-game-destination]")?.dataset.gameDestination;
let Er = !1;
function db() {
  const { isLoading: r, isAuthenticated: i } = V1(), { signOut: s } = zr(), o = ab(), h = Ky(qr.players.me, i ? {} : "skip"), [d, y] = G.useState(""), [C, _] = G.useState(!1), N = h?.nick;
  if (G.useEffect(() => {
    if (!r) {
      if (!i || h === null) {
        Er && location.reload();
        return;
      }
      !N || !o || Er || (Er = !0, ps && /^https?:/.test(ps) && location.replace(ps));
    }
  }, [r, i, N, o, h]), !r && i && N && o && !C && ps)
    return /* @__PURE__ */ j.createElement("section", { className: "gate" }, /* @__PURE__ */ j.createElement("main", null, /* @__PURE__ */ j.createElement("div", { id: "account" }, /* @__PURE__ */ j.createElement("p", null, "O‘yin ochilmoqda…"), /* @__PURE__ */ j.createElement("a", { href: "/" }, "← Katalogga qaytish"))));
  let M;
  return r || i && h === void 0 ? M = /* @__PURE__ */ j.createElement("p", null, "Hisob tekshirilmoqda…") : i ? h ? N ? M = /* @__PURE__ */ j.createElement(j.Fragment, null, /* @__PURE__ */ j.createElement("small", null, "GameHub"), /* @__PURE__ */ j.createElement("h1", null, N), /* @__PURE__ */ j.createElement("p", null, C ? "O‘yin yuklanmadi. Sahifani yangilang." : "Hisob tayyor. Asl o‘yin modeli hali serverga joylanmagan."), /* @__PURE__ */ j.createElement("button", { onClick: () => s() }, "Chiqish")) : M = /* @__PURE__ */ j.createElement(ob, { pending: d, clear: () => y("") }) : M = /* @__PURE__ */ j.createElement("button", { onClick: () => s() }, "Qayta kirish") : M = /* @__PURE__ */ j.createElement(cb, { onPending: y }), /* @__PURE__ */ j.createElement("section", { className: "gate" }, /* @__PURE__ */ j.createElement("main", null, /* @__PURE__ */ j.createElement("a", { href: "/", style: { display: "block", marginBottom: 16 } }, "← Katalogga qaytish"), /* @__PURE__ */ j.createElement("div", { id: "account" }, M)));
}
sS.createRoot(nm).render(/* @__PURE__ */ j.createElement(lb, { client: fb }, /* @__PURE__ */ j.createElement(db, null)));
