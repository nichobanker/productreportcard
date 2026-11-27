(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const i of document.querySelectorAll('link[rel="modulepreload"]'))
        s(i);
    new MutationObserver(i => {
        for (const r of i)
            if (r.type === "childList")
                for (const o of r.addedNodes)
                    o.tagName === "LINK" && o.rel === "modulepreload" && s(o)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function n(i) {
        const r = {};
        return i.integrity && (r.integrity = i.integrity),
        i.referrerPolicy && (r.referrerPolicy = i.referrerPolicy),
        i.crossOrigin === "use-credentials" ? r.credentials = "include" : i.crossOrigin === "anonymous" ? r.credentials = "omit" : r.credentials = "same-origin",
        r
    }
    function s(i) {
        if (i.ep)
            return;
        i.ep = !0;
        const r = n(i);
        fetch(i.href, r)
    }
}
)();
/**
* @vue/shared v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function jn(e) {
    const t = Object.create(null);
    for (const n of e.split(","))
        t[n] = 1;
    return n => n in t
}
const k = {}
  , rt = []
  , Oe = () => {}
  , Ms = () => !1
  , Yt = e => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97)
  , Jt = e => e.startsWith("onUpdate:")
  , ie = Object.assign
  , Mn = (e, t) => {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
  , Di = Object.prototype.hasOwnProperty
  , q = (e, t) => Di.call(e, t)
  , M = Array.isArray
  , Ge = e => jt(e) === "[object Map]"
  , vn = e => jt(e) === "[object Set]"
  , ts = e => jt(e) === "[object Date]"
  , R = e => typeof e == "function"
  , X = e => typeof e == "string"
  , We = e => typeof e == "symbol"
  , B = e => e !== null && typeof e == "object"
  , Rs = e => (B(e) || R(e)) && R(e.then) && R(e.catch)
  , Hi = Object.prototype.toString
  , jt = e => Hi.call(e)
  , qi = e => jt(e).slice(8, -1)
  , $i = e => jt(e) === "[object Object]"
  , Rn = e => X(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e
  , bt = jn(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted")
  , Gt = e => {
    const t = Object.create(null);
    return (n => t[n] || (t[n] = e(n)))
}
  , Ui = /-\w/g
  , pe = Gt(e => e.replace(Ui, t => t.slice(1).toUpperCase()))
  , Wi = /\B([A-Z])/g
  , tt = Gt(e => e.replace(Wi, "-$1").toLowerCase())
  , Is = Gt(e => e.charAt(0).toUpperCase() + e.slice(1))
  , on = Gt(e => e ? `on${Is(e)}` : "")
  , Te = (e, t) => !Object.is(e, t)
  , ln = (e, ...t) => {
    for (let n = 0; n < e.length; n++)
        e[n](...t)
}
  , Fs = (e, t, n, s=!1) => {
    Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !1,
        writable: s,
        value: n
    })
}
  , Vi = e => {
    const t = parseFloat(e);
    return isNaN(t) ? e : t
}
;
let ns;
const Xt = () => ns || (ns = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function In(e) {
    if (M(e)) {
        const t = {};
        for (let n = 0; n < e.length; n++) {
            const s = e[n]
              , i = X(s) ? zi(s) : In(s);
            if (i)
                for (const r in i)
                    t[r] = i[r]
        }
        return t
    } else if (X(e) || B(e))
        return e
}
const Ki = /;(?![^(]*\))/g
  , ki = /:([^]+)/
  , Bi = /\/\*[^]*?\*\//g;
function zi(e) {
    const t = {};
    return e.replace(Bi, "").split(Ki).forEach(n => {
        if (n) {
            const s = n.split(ki);
            s.length > 1 && (t[s[0].trim()] = s[1].trim())
        }
    }
    ),
    t
}
function Fn(e) {
    let t = "";
    if (X(e))
        t = e;
    else if (M(e))
        for (let n = 0; n < e.length; n++) {
            const s = Fn(e[n]);
            s && (t += s + " ")
        }
    else if (B(e))
        for (const n in e)
            e[n] && (t += n + " ");
    return t.trim()
}
const Yi = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly"
  , Ji = jn(Yi);
function Ls(e) {
    return !!e || e === ""
}
function Gi(e, t) {
    if (e.length !== t.length)
        return !1;
    let n = !0;
    for (let s = 0; n && s < e.length; s++)
        n = Qt(e[s], t[s]);
    return n
}
function ss(e, t) {
    if (e.size !== t.size)
        return !1;
    const n = Array.from(t)
      , s = new Uint8Array(n.length);
    for (const i of e) {
        let r = -1;
        for (let o = 0; o < n.length; o++)
            if (!s[o] && Qt(i, n[o])) {
                r = o;
                break
            }
        if (r < 0)
            return !1;
        s[r] = 1
    }
    return !0
}
function Qt(e, t) {
    if (e === t)
        return !0;
    let n = ts(e)
      , s = ts(t);
    if (n || s)
        return n && s ? e.getTime() === t.getTime() : !1;
    if (n = We(e),
    s = We(t),
    n || s)
        return e === t;
    if (n = M(e),
    s = M(t),
    n || s)
        return n && s ? Gi(e, t) : !1;
    if (n = B(e),
    s = B(t),
    n || s) {
        if (!n || !s)
            return !1;
        if (n = Ge(e),
        s = Ge(t),
        n || s || (n = vn(e),
        s = vn(t),
        n || s))
            return n && s ? ss(e, t) : !1;
        const i = Object.keys(e).length
          , r = Object.keys(t).length;
        if (i !== r)
            return !1;
        for (const o in e) {
            const l = e.hasOwnProperty(o)
              , a = t.hasOwnProperty(o);
            if (l && !a || !l && a || !Qt(e[o], t[o]))
                return !1
        }
    }
    return String(e) === String(t)
}
/**
* @vue/reactivity v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ee;
class Xi {
    constructor(t=!1) {
        this.detached = t,
        this._active = !0,
        this._on = 0,
        this.effects = [],
        this.cleanups = [],
        this._isPaused = !1,
        this._warnOnRun = !0,
        this.__v_skip = !0,
        !t && ee && (ee.active ? (this.parent = ee,
        this.index = (ee.scopes || (ee.scopes = [])).push(this) - 1) : (this._active = !1,
        this._warnOnRun = !1))
    }
    get active() {
        return this._active
    }
    pause() {
        if (this._active) {
            this._isPaused = !0;
            let t, n;
            if (this.scopes) {
                const s = this.scopes.slice();
                for (t = 0,
                n = s.length; t < n; t++)
                    s[t].pause()
            }
            for (t = 0,
            n = this.effects.length; t < n; t++)
                this.effects[t].pause()
        }
    }
    resume() {
        if (this._active && this._isPaused) {
            this._isPaused = !1;
            let t, n;
            if (this.scopes) {
                const i = this.scopes.slice();
                for (t = 0,
                n = i.length; t < n; t++)
                    i[t].resume()
            }
            const s = this.effects.slice();
            for (t = 0,
            n = s.length; t < n; t++)
                s[t].resume()
        }
    }
    run(t) {
        if (this._active) {
            const n = ee;
            try {
                return ee = this,
                t()
            } finally {
                ee = n
            }
        }
    }
    on() {
        ++this._on === 1 && (this.prevScope = ee,
        ee = this)
    }
    off() {
        if (this._on > 0 && --this._on === 0) {
            if (ee === this)
                ee = this.prevScope;
            else {
                let t = ee;
                for (; t; ) {
                    if (t.prevScope === this) {
                        t.prevScope = this.prevScope;
                        break
                    }
                    t = t.prevScope
                }
            }
            this.prevScope = void 0
        }
    }
    stop(t) {
        if (this._active) {
            this._active = !1;
            let n, s;
            for (n = 0,
            s = this.effects.length; n < s; n++)
                this.effects[n].stop();
            for (this.effects.length = 0,
            n = 0,
            s = this.cleanups.length; n < s; n++)
                this.cleanups[n]();
            if (this.cleanups.length = 0,
            this.scopes) {
                const i = this.scopes.slice();
                for (n = 0,
                s = i.length; n < s; n++)
                    i[n].stop(!0);
                this.scopes.length = 0
            }
            if (!this.detached && this.parent && !t) {
                const i = this.parent.scopes.pop();
                i && i !== this && (this.parent.scopes[this.index] = i,
                i.index = this.index)
            }
            this.parent = void 0
        }
    }
}
function Qi() {
    return ee
}
let K;
const cn = new WeakSet;
class Ns {
    constructor(t) {
        this.fn = t,
        this.deps = void 0,
        this.depsTail = void 0,
        this.flags = 5,
        this.next = void 0,
        this.cleanup = void 0,
        this.scheduler = void 0,
        ee && (ee.active ? ee.effects.push(this) : this.flags &= -2)
    }
    pause() {
        this.flags |= 64
    }
    resume() {
        this.flags & 64 && (this.flags &= -65,
        cn.has(this) && (cn.delete(this),
        this.trigger()))
    }
    notify() {
        this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Hs(this)
    }
    run() {
        if (!(this.flags & 1))
            return this.fn();
        this.flags |= 2,
        is(this),
        qs(this);
        const t = K
          , n = he;
        K = this,
        he = !0;
        try {
            return this.fn()
        } finally {
            $s(this),
            K = t,
            he = n,
            this.flags &= -3
        }
    }
    stop() {
        if (this.flags & 1) {
            for (let t = this.deps; t; t = t.nextDep)
                Dn(t);
            this.deps = this.depsTail = void 0,
            is(this),
            this.onStop && this.onStop(),
            this.flags &= -2
        }
    }
    trigger() {
        this.flags & 64 ? cn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty()
    }
    runIfDirty() {
        yn(this) && this.run()
    }
    get dirty() {
        return yn(this)
    }
}
let Ds = 0, vt, yt;
function Hs(e, t=!1) {
    if (e.flags |= 8,
    t) {
        e.next = yt,
        yt = e;
        return
    }
    e.next = vt,
    vt = e
}
function Ln() {
    Ds++
}
function Nn() {
    if (--Ds > 0)
        return;
    if (yt) {
        let t = yt;
        for (yt = void 0; t; ) {
            const n = t.next;
            t.next = void 0,
            t.flags &= -9,
            t = n
        }
    }
    let e;
    for (; vt; ) {
        let t = vt;
        for (vt = void 0; t; ) {
            const n = t.next;
            if (t.next = void 0,
            t.flags &= -9,
            t.flags & 1)
                try {
                    t.trigger()
                } catch (s) {
                    e || (e = s)
                }
            t = n
        }
    }
    if (e)
        throw e
}
function qs(e) {
    for (let t = e.deps; t; t = t.nextDep)
        t.version = -1,
        t.prevActiveLink = t.dep.activeLink,
        t.dep.activeLink = t
}
function $s(e) {
    let t, n = e.depsTail, s = n;
    for (; s; ) {
        const i = s.prevDep;
        s.version === -1 ? (s === n && (n = i),
        Dn(s),
        Zi(s)) : t = s,
        s.dep.activeLink = s.prevActiveLink,
        s.prevActiveLink = void 0,
        s = i
    }
    e.deps = t,
    e.depsTail = n
}
function yn(e) {
    for (let t = e.deps; t; t = t.nextDep)
        if (t.dep.version !== t.version || t.dep.computed && (Us(t.dep.computed) || t.dep.version !== t.version))
            return !0;
    return !!e._dirty
}
function Us(e) {
    if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17,
    e.globalVersion === St) || (e.globalVersion = St,
    !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !yn(e))))
        return;
    e.flags |= 2;
    const t = e.dep
      , n = K
      , s = he;
    K = e,
    he = !0;
    try {
        qs(e);
        const i = e.fn(e._value);
        (t.version === 0 || Te(i, e._value)) && (e.flags |= 128,
        e._value = i,
        t.version++)
    } catch (i) {
        throw t.version++,
        i
    } finally {
        K = n,
        he = s,
        $s(e),
        e.flags &= -3
    }
}
function Dn(e, t=!1) {
    const {dep: n, prevSub: s, nextSub: i} = e;
    if (s && (s.nextSub = i,
    e.prevSub = void 0),
    i && (i.prevSub = s,
    e.nextSub = void 0),
    n.subs === e && (n.subs = s,
    !s && n.computed)) {
        n.computed.flags &= -5;
        for (let r = n.computed.deps; r; r = r.nextDep)
            Dn(r, !0)
    }
    !t && !--n.sc && n.map && n.map.delete(n.key)
}
function Zi(e) {
    const {prevDep: t, nextDep: n} = e;
    t && (t.nextDep = n,
    e.prevDep = void 0),
    n && (n.prevDep = t,
    e.nextDep = void 0)
}
let he = !0;
const Ws = [];
function Le() {
    Ws.push(he),
    he = !1
}
function Ne() {
    const e = Ws.pop();
    he = e === void 0 ? !0 : e
}
function is(e) {
    const {cleanup: t} = e;
    if (e.cleanup = void 0,
    t) {
        const n = K;
        K = void 0;
        try {
            t()
        } finally {
            K = n
        }
    }
}
let St = 0;
class er {
    constructor(t, n) {
        this.sub = t,
        this.dep = n,
        this.version = n.version,
        this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0
    }
}
class Hn {
    constructor(t) {
        this.computed = t,
        this.version = 0,
        this.activeLink = void 0,
        this.subs = void 0,
        this.map = void 0,
        this.key = void 0,
        this.sc = 0,
        this.__v_skip = !0
    }
    track(t) {
        if (!K || !he || K === this.computed)
            return;
        let n = this.activeLink;
        if (n === void 0 || n.sub !== K)
            n = this.activeLink = new er(K,this),
            K.deps ? (n.prevDep = K.depsTail,
            K.depsTail.nextDep = n,
            K.depsTail = n) : K.deps = K.depsTail = n,
            Vs(n);
        else if (n.version === -1 && (n.version = this.version,
        n.nextDep)) {
            const s = n.nextDep;
            s.prevDep = n.prevDep,
            n.prevDep && (n.prevDep.nextDep = s),
            n.prevDep = K.depsTail,
            n.nextDep = void 0,
            K.depsTail.nextDep = n,
            K.depsTail = n,
            K.deps === n && (K.deps = s)
        }
        return n
    }
    trigger(t) {
        this.version++,
        St++,
        this.notify(t)
    }
    notify(t) {
        Ln();
        try {
            for (let n = this.subs; n; n = n.prevSub)
                n.sub.notify() && n.sub.dep.notify()
        } finally {
            Nn()
        }
    }
}
function Vs(e) {
    if (e.dep.sc++,
    e.sub.flags & 4) {
        const t = e.dep.computed;
        if (t && !e.dep.subs) {
            t.flags |= 20;
            for (let s = t.deps; s; s = s.nextDep)
                Vs(s)
        }
        const n = e.dep.subs;
        n !== e && (e.prevSub = n,
        n && (n.nextSub = e)),
        e.dep.subs = e
    }
}
const _n = new WeakMap
  , Xe = Symbol("")
  , xn = Symbol("")
  , Et = Symbol("");
function ne(e, t, n) {
    if (he && K) {
        let s = _n.get(e);
        s || _n.set(e, s = new Map);
        let i = s.get(n);
        i || (s.set(n, i = new Hn),
        i.map = s,
        i.key = n),
        i.track()
    }
}
function Fe(e, t, n, s, i, r) {
    const o = _n.get(e);
    if (!o) {
        St++;
        return
    }
    const l = a => {
        a && a.trigger()
    }
    ;
    if (Ln(),
    t === "clear")
        o.forEach(l);
    else {
        const a = M(e)
          , p = a && Rn(n);
        if (a && n === "length") {
            const u = Number(s);
            o.forEach( (h, S) => {
                (S === "length" || S === Et || !We(S) && S >= u) && l(h)
            }
            )
        } else
            switch ((n !== void 0 || o.has(void 0)) && l(o.get(n)),
            p && l(o.get(Et)),
            t) {
            case "add":
                a ? p && l(o.get("length")) : (l(o.get(Xe)),
                Ge(e) && l(o.get(xn)));
                break;
            case "delete":
                a || (l(o.get(Xe)),
                Ge(e) && l(o.get(xn)));
                break;
            case "set":
                Ge(e) && l(o.get(Xe));
                break
            }
    }
    Nn()
}
function st(e) {
    const t = H(e);
    return t === e ? t : (ne(t, "iterate", Et),
    ge(e) ? t : t.map(De))
}
function qn(e) {
    return ne(e = H(e), "iterate", Et),
    e
}
function Ee(e, t) {
    return Ve(e) ? Ct(ot(e) ? De(t) : t) : De(t)
}
const tr = {
    __proto__: null,
    [Symbol.iterator]() {
        return an(this, Symbol.iterator, e => Ee(this, e))
    },
    concat(...e) {
        return st(this).concat(...e.map(t => M(t) ? st(t) : t))
    },
    entries() {
        return an(this, "entries", e => (e[1] = Ee(this, e[1]),
        e))
    },
    every(e, t) {
        return je(this, "every", e, t, void 0, arguments)
    },
    filter(e, t) {
        return je(this, "filter", e, t, n => n.map(s => Ee(this, s)), arguments)
    },
    find(e, t) {
        return je(this, "find", e, t, n => Ee(this, n), arguments)
    },
    findIndex(e, t) {
        return je(this, "findIndex", e, t, void 0, arguments)
    },
    findLast(e, t) {
        return je(this, "findLast", e, t, n => Ee(this, n), arguments)
    },
    findLastIndex(e, t) {
        return je(this, "findLastIndex", e, t, void 0, arguments)
    },
    forEach(e, t) {
        return je(this, "forEach", e, t, void 0, arguments)
    },
    includes(...e) {
        return fn(this, "includes", e)
    },
    indexOf(...e) {
        return fn(this, "indexOf", e)
    },
    join(e) {
        return st(this).join(e)
    },
    lastIndexOf(...e) {
        return fn(this, "lastIndexOf", e)
    },
    map(e, t) {
        return je(this, "map", e, t, void 0, arguments)
    },
    pop() {
        return pt(this, "pop")
    },
    push(...e) {
        return pt(this, "push", e)
    },
    reduce(e, ...t) {
        return rs(this, "reduce", e, t)
    },
    reduceRight(e, ...t) {
        return rs(this, "reduceRight", e, t)
    },
    shift() {
        return pt(this, "shift")
    },
    some(e, t) {
        return je(this, "some", e, t, void 0, arguments)
    },
    splice(...e) {
        return pt(this, "splice", e)
    },
    toReversed() {
        return st(this).toReversed()
    },
    toSorted(e) {
        return st(this).toSorted(e)
    },
    toSpliced(...e) {
        return st(this).toSpliced(...e)
    },
    unshift(...e) {
        return pt(this, "unshift", e)
    },
    values() {
        return an(this, "values", e => Ee(this, e))
    }
};
function an(e, t, n) {
    const s = qn(e)
      , i = s[t]();
    return s !== e && !ge(e) && (i._next = i.next,
    i.next = () => {
        const r = i._next();
        return r.done || (r.value = n(r.value)),
        r
    }
    ),
    i
}
const nr = Array.prototype;
function je(e, t, n, s, i, r) {
    const o = qn(e)
      , l = o !== e && !ge(e)
      , a = o[t];
    if (a !== nr[t]) {
        const h = a.apply(e, r);
        return l ? De(h) : h
    }
    let p = n;
    o !== e && (l ? p = function(h, S) {
        return n.call(this, Ee(e, h), S, e)
    }
    : n.length > 2 && (p = function(h, S) {
        return n.call(this, h, S, e)
    }
    ));
    const u = a.call(o, p, s);
    return l && i ? i(u) : u
}
function rs(e, t, n, s) {
    const i = qn(e)
      , r = i !== e && !ge(e);
    let o = n
      , l = !1;
    i !== e && (r ? (l = s.length === 0,
    o = function(p, u, h) {
        return l && (l = !1,
        p = Ee(e, p)),
        n.call(this, p, Ee(e, u), h, e)
    }
    ) : n.length > 3 && (o = function(p, u, h) {
        return n.call(this, p, u, h, e)
    }
    ));
    const a = i[t](o, ...s);
    return l ? Ee(e, a) : a
}
function fn(e, t, n) {
    const s = H(e);
    ne(s, "iterate", Et);
    const i = s[t](...n);
    return (i === -1 || i === !1) && Vn(n[0]) ? (n[0] = H(n[0]),
    s[t](...n)) : i
}
function pt(e, t, n=[]) {
    Le(),
    Ln();
    const s = H(e)[t].apply(e, n);
    return Nn(),
    Ne(),
    s
}
const sr = jn("__proto__,__v_isRef,__isVue")
  , Ks = new Set(Object.getOwnPropertyNames(Symbol).filter(e => e !== "arguments" && e !== "caller").map(e => Symbol[e]).filter(We));
function ir(e) {
    We(e) || (e = String(e));
    const t = H(this);
    return ne(t, "has", e),
    t.hasOwnProperty(e)
}
class ks {
    constructor(t=!1, n=!1) {
        this._isReadonly = t,
        this._isShallow = n
    }
    get(t, n, s) {
        if (n === "__v_skip")
            return t.__v_skip;
        const i = this._isReadonly
          , r = this._isShallow;
        if (n === "__v_isReactive")
            return !i;
        if (n === "__v_isReadonly")
            return i;
        if (n === "__v_isShallow")
            return r;
        if (n === "__v_raw")
            return s === (i ? r ? hr : Js : r ? Ys : zs).get(t) || Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
        const o = M(t);
        if (!i) {
            let a;
            if (o && (a = tr[n]))
                return a;
            if (n === "hasOwnProperty")
                return ir
        }
        const l = Reflect.get(t, n, se(t) ? t : s);
        if ((We(n) ? Ks.has(n) : sr(n)) || (i || ne(t, "get", n),
        r))
            return l;
        if (se(l)) {
            const a = o && Rn(n) ? l : l.value;
            return i && B(a) ? Sn(a) : a
        }
        return B(l) ? i ? Sn(l) : Un(l) : l
    }
}
class Bs extends ks {
    constructor(t=!1) {
        super(!1, t)
    }
    set(t, n, s, i) {
        let r = t[n];
        const o = M(t) && Rn(n);
        if (!this._isShallow) {
            const p = Ve(r);
            if (!ge(s) && !Ve(s) && (r = H(r),
            s = H(s)),
            !o && se(r) && !se(s))
                return p || (r.value = s),
                !0
        }
        const l = o ? Number(n) < t.length : q(t, n)
          , a = Reflect.set(t, n, s, se(t) ? t : i);
        return t === H(i) && a && (l ? Te(s, r) && Fe(t, "set", n, s) : Fe(t, "add", n, s)),
        a
    }
    deleteProperty(t, n) {
        const s = q(t, n);
        t[n];
        const i = Reflect.deleteProperty(t, n);
        return i && s && Fe(t, "delete", n, void 0),
        i
    }
    has(t, n) {
        const s = Reflect.has(t, n);
        return (!We(n) || !Ks.has(n)) && ne(t, "has", n),
        s
    }
    ownKeys(t) {
        return ne(t, "iterate", M(t) ? "length" : Xe),
        Reflect.ownKeys(t)
    }
}
class rr extends ks {
    constructor(t=!1) {
        super(!0, t)
    }
    set(t, n) {
        return !0
    }
    deleteProperty(t, n) {
        return !0
    }
}
const or = new Bs
  , lr = new rr
  , cr = new Bs(!0);
const wn = e => e
  , Lt = e => Reflect.getPrototypeOf(e);
function ar(e, t, n) {
    return function(...s) {
        const i = this.__v_raw
          , r = H(i)
          , o = Ge(r)
          , l = e === "entries" || e === Symbol.iterator && o
          , a = e === "keys" && o
          , p = i[e](...s)
          , u = n ? wn : t ? Ct : De;
        return !t && ne(r, "iterate", a ? xn : Xe),
        ie(Object.create(p), {
            next() {
                const {value: h, done: S} = p.next();
                return S ? {
                    value: h,
                    done: S
                } : {
                    value: l ? [u(h[0]), u(h[1])] : u(h),
                    done: S
                }
            }
        })
    }
}
function Nt(e) {
    return function(...t) {
        return e === "delete" ? !1 : e === "clear" ? void 0 : this
    }
}
function fr(e, t) {
    const n = {
        get(i) {
            const r = this.__v_raw
              , o = H(r)
              , l = H(i);
            e || (Te(i, l) && ne(o, "get", i),
            ne(o, "get", l));
            const {has: a} = Lt(o)
              , p = t ? wn : e ? Ct : De;
            if (a.call(o, i))
                return p(r.get(i));
            if (a.call(o, l))
                return p(r.get(l));
            r !== o && r.get(i)
        },
        get size() {
            const i = this.__v_raw;
            return !e && ne(H(i), "iterate", Xe),
            i.size
        },
        has(i) {
            const r = this.__v_raw
              , o = H(r)
              , l = H(i);
            return e || (Te(i, l) && ne(o, "has", i),
            ne(o, "has", l)),
            i === l ? r.has(i) : r.has(i) || r.has(l)
        },
        forEach(i, r) {
            const o = this
              , l = o.__v_raw
              , a = H(l)
              , p = t ? wn : e ? Ct : De;
            return !e && ne(a, "iterate", Xe),
            l.forEach( (u, h) => i.call(r, p(u), p(h), o))
        }
    };
    return ie(n, e ? {
        add: Nt("add"),
        set: Nt("set"),
        delete: Nt("delete"),
        clear: Nt("clear")
    } : {
        add(i) {
            const r = H(this)
              , o = Lt(r)
              , l = H(i)
              , a = !t && !ge(i) && !Ve(i) ? l : i;
            return o.has.call(r, a) || Te(i, a) && o.has.call(r, i) || Te(l, a) && o.has.call(r, l) || (r.add(a),
            Fe(r, "add", a, a)),
            this
        },
        set(i, r) {
            !t && !ge(r) && !Ve(r) && (r = H(r));
            const o = H(this)
              , {has: l, get: a} = Lt(o);
            let p = l.call(o, i);
            p || (i = H(i),
            p = l.call(o, i));
            const u = a.call(o, i);
            return o.set(i, r),
            p ? Te(r, u) && Fe(o, "set", i, r) : Fe(o, "add", i, r),
            this
        },
        delete(i) {
            const r = H(this)
              , {has: o, get: l} = Lt(r);
            let a = o.call(r, i);
            a || (i = H(i),
            a = o.call(r, i)),
            l && l.call(r, i);
            const p = r.delete(i);
            return a && Fe(r, "delete", i, void 0),
            p
        },
        clear() {
            const i = H(this)
              , r = i.size !== 0
              , o = i.clear();
            return r && Fe(i, "clear", void 0, void 0),
            o
        }
    }),
    ["keys", "values", "entries", Symbol.iterator].forEach(i => {
        n[i] = ar(i, e, t)
    }
    ),
    n
}
function $n(e, t) {
    const n = fr(e, t);
    return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? s : Reflect.get(q(n, i) && i in s ? n : s, i, r)
}
const ur = {
    get: $n(!1, !1)
}
  , dr = {
    get: $n(!1, !0)
}
  , pr = {
    get: $n(!0, !1)
};
const zs = new WeakMap
  , Ys = new WeakMap
  , Js = new WeakMap
  , hr = new WeakMap;
function gr(e) {
    switch (e) {
    case "Object":
    case "Array":
        return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
        return 2;
    default:
        return 0
    }
}
function Un(e) {
    return Ve(e) ? e : Wn(e, !1, or, ur, zs)
}
function mr(e) {
    return Wn(e, !1, cr, dr, Ys)
}
function Sn(e) {
    return Wn(e, !0, lr, pr, Js)
}
function Wn(e, t, n, s, i) {
    if (!B(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
        return e;
    const r = i.get(e);
    if (r)
        return r;
    const o = gr(qi(e));
    if (o === 0)
        return e;
    const l = new Proxy(e,o === 2 ? s : n);
    return i.set(e, l),
    l
}
function ot(e) {
    return Ve(e) ? ot(e.__v_raw) : !!(e && e.__v_isReactive)
}
function Ve(e) {
    return !!(e && e.__v_isReadonly)
}
function ge(e) {
    return !!(e && e.__v_isShallow)
}
function Vn(e) {
    return e ? !!e.__v_raw : !1
}
function H(e) {
    const t = e && e.__v_raw;
    return t ? H(t) : e
}
function br(e) {
    return !q(e, "__v_skip") && Object.isExtensible(e) && Fs(e, "__v_skip", !0),
    e
}
const De = e => B(e) ? Un(e) : e
  , Ct = e => B(e) ? Sn(e) : e;
function se(e) {
    return e ? e.__v_isRef === !0 : !1
}
function vr(e) {
    return yr(e, !1)
}
function yr(e, t) {
    return se(e) ? e : new _r(e,t)
}
class _r {
    constructor(t, n) {
        this.dep = new Hn,
        this.__v_isRef = !0,
        this.__v_isShallow = !1,
        this._rawValue = n ? t : H(t),
        this._value = n ? t : De(t),
        this.__v_isShallow = n
    }
    get value() {
        return this.dep.track(),
        this._value
    }
    set value(t) {
        const n = this._rawValue
          , s = this.__v_isShallow || ge(t) || Ve(t);
        t = s ? t : H(t),
        Te(t, n) && (this._rawValue = t,
        this._value = s ? t : De(t),
        this.dep.trigger())
    }
}
function xr(e) {
    return se(e) ? e.value : e
}
const wr = {
    get: (e, t, n) => t === "__v_raw" ? e : xr(Reflect.get(e, t, n)),
    set: (e, t, n, s) => {
        const i = e[t];
        return se(i) && !se(n) ? (i.value = n,
        !0) : Reflect.set(e, t, n, s)
    }
};
function Gs(e) {
    return ot(e) ? e : new Proxy(e,wr)
}
class Sr {
    constructor(t, n, s) {
        this.fn = t,
        this.setter = n,
        this._value = void 0,
        this.dep = new Hn(this),
        this.__v_isRef = !0,
        this.deps = void 0,
        this.depsTail = void 0,
        this.flags = 16,
        this.globalVersion = St - 1,
        this.next = void 0,
        this.effect = this,
        this.__v_isReadonly = !n,
        this.isSSR = s
    }
    notify() {
        if (this.flags |= 16,
        !(this.flags & 8) && K !== this)
            return Hs(this, !0),
            !0
    }
    get value() {
        const t = this.dep.track();
        return Us(this),
        t && (t.version = this.dep.version),
        this._value
    }
    set value(t) {
        this.setter && this.setter(t)
    }
}
function Er(e, t, n=!1) {
    let s, i;
    return R(e) ? s = e : (s = e.get,
    i = e.set),
    new Sr(s,i,n)
}
const Dt = {}
  , Ut = new WeakMap;
let Je;
function Cr(e, t=!1, n=Je) {
    if (n) {
        let s = Ut.get(n);
        s || Ut.set(n, s = []),
        s.push(e)
    }
}
function Tr(e, t, n=k) {
    const {immediate: s, deep: i, once: r, scheduler: o, augmentJob: l, call: a} = n
      , p = T => i ? T : ge(T) || i === !1 || i === 0 ? Ue(T, 1) : Ue(T);
    let u, h, S, E, N = !1, P = !1;
    if (se(e) ? (h = () => e.value,
    N = ge(e)) : ot(e) ? (h = () => p(e),
    N = !0) : M(e) ? (P = !0,
    N = e.some(T => ot(T) || ge(T)),
    h = () => e.map(T => {
        if (se(T))
            return T.value;
        if (ot(T))
            return p(T);
        if (R(T))
            return a ? a(T, 2) : T()
    }
    )) : R(e) ? t ? h = a ? () => a(e, 2) : e : h = () => {
        if (S) {
            Le();
            try {
                S()
            } finally {
                Ne()
            }
        }
        const T = Je;
        Je = u;
        try {
            return a ? a(e, 3, [E]) : e(E)
        } finally {
            Je = T
        }
    }
    : h = Oe,
    t && i) {
        const T = h
          , J = i === !0 ? 1 / 0 : i;
        h = () => Ue(T(), J)
    }
    const z = Qi()
      , U = () => {
        u.stop(),
        z && z.active && Mn(z.effects, u)
    }
    ;
    if (r && t) {
        const T = t;
        t = (...J) => {
            const fe = T(...J);
            return U(),
            fe
        }
    }
    let I = P ? new Array(e.length).fill(Dt) : Dt;
    const L = T => {
        if (!(!(u.flags & 1) || !u.dirty && !T))
            if (t) {
                const J = u.run();
                if (T || i || N || (P ? J.some( (fe, Q) => Te(fe, I[Q])) : Te(J, I))) {
                    S && S();
                    const fe = Je;
                    Je = u;
                    try {
                        const Q = [J, I === Dt ? void 0 : P && I[0] === Dt ? [] : I, E];
                        I = J,
                        a ? a(t, 3, Q) : t(...Q)
                    } finally {
                        Je = fe
                    }
                }
            } else
                u.run()
    }
    ;
    return l && l(L),
    u = new Ns(h),
    u.scheduler = o ? () => o(L, !1) : L,
    E = T => Cr(T, !1, u),
    S = u.onStop = () => {
        const T = Ut.get(u);
        if (T) {
            if (a)
                a(T, 4);
            else
                for (const J of T)
                    J();
            Ut.delete(u)
        }
    }
    ,
    t ? s ? L(!0) : I = u.run() : o ? o(L.bind(null, !0), !0) : u.run(),
    U.pause = u.pause.bind(u),
    U.resume = u.resume.bind(u),
    U.stop = U,
    U
}
function Ue(e, t=1 / 0, n) {
    if (t <= 0 || !B(e) || e.__v_skip || (n = n || new Map,
    (n.get(e) || 0) >= t))
        return e;
    if (n.set(e, t),
    t--,
    se(e))
        Ue(e.value, t, n);
    else if (M(e))
        for (let s = 0; s < e.length; s++)
            Ue(e[s], t, n);
    else if (vn(e) || Ge(e))
        e.forEach(s => {
            Ue(s, t, n)
        }
        );
    else if ($i(e)) {
        for (const s in e)
            Ue(e[s], t, n);
        for (const s of Object.getOwnPropertySymbols(e))
            Object.prototype.propertyIsEnumerable.call(e, s) && Ue(e[s], t, n)
    }
    return e
}
/**
* @vue/runtime-core v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Mt(e, t, n, s) {
    try {
        return s ? e(...s) : e()
    } catch (i) {
        Zt(i, t, n)
    }
}
function me(e, t, n, s) {
    if (R(e)) {
        const i = Mt(e, t, n, s);
        return i && Rs(i) && i.catch(r => {
            Zt(r, t, n)
        }
        ),
        i
    }
    if (M(e)) {
        const i = [];
        for (let r = 0; r < e.length; r++)
            i.push(me(e[r], t, n, s));
        return i
    }
}
function Zt(e, t, n, s=!0) {
    const i = t ? t.vnode : null
      , {errorHandler: r, throwUnhandledErrorInProduction: o} = t && t.appContext.config || k;
    if (t) {
        let l = t.parent;
        const a = t.proxy
          , p = `https://vuejs.org/error-reference/#runtime-${n}`;
        for (; l; ) {
            const u = l.ec;
            if (u) {
                for (let h = 0; h < u.length; h++)
                    if (u[h](e, a, p) === !1)
                        return
            }
            l = l.parent
        }
        if (r) {
            Le(),
            Mt(r, null, 10, [e, a, p]),
            Ne();
            return
        }
    }
    Ar(e, n, i, s, o)
}
function Ar(e, t, n, s=!0, i=!1) {
    if (i)
        throw e;
    console.error(e)
}
const le = [];
let Se = -1;
const lt = [];
let $e = null
  , it = 0;
const Xs = Promise.resolve();
let Wt = null;
function Or(e) {
    const t = Wt || Xs;
    return e ? t.then(this ? e.bind(this) : e) : t
}
function Pr(e) {
    let t = Se + 1
      , n = le.length;
    for (; t < n; ) {
        const s = t + n >>> 1
          , i = le[s]
          , r = Tt(i);
        r < e || r === e && i.flags & 2 ? t = s + 1 : n = s
    }
    return t
}
function Kn(e) {
    if (!(e.flags & 1)) {
        const t = Tt(e)
          , n = le[le.length - 1];
        !n || !(e.flags & 2) && t >= Tt(n) ? le.push(e) : le.splice(Pr(t), 0, e),
        e.flags |= 1,
        Qs()
    }
}
function Qs() {
    Wt || (Wt = Xs.then(ei))
}
function jr(e) {
    if (!M(e))
        $e && e.id === -1 ? $e.splice(it + 1, 0, e) : e.flags & 1 || (lt.push(e),
        e.flags |= 1);
    else
        for (let t = 0; t < e.length; t++)
            lt.push(e[t]);
    Qs()
}
function os(e, t, n=Se + 1) {
    for (; n < le.length; n++) {
        const s = le[n];
        if (s && s.flags & 2) {
            if (e && s.id !== e.uid)
                continue;
            le.splice(n, 1),
            n--,
            s.flags & 4 && (s.flags &= -2),
            s(),
            s.flags & 4 || (s.flags &= -2)
        }
    }
}
function Zs(e) {
    if (lt.length) {
        const t = [...new Set(lt)].sort( (n, s) => Tt(n) - Tt(s));
        if (lt.length = 0,
        $e) {
            for (let n = 0; n < t.length; n++)
                $e.push(t[n]);
            return
        }
        for ($e = t,
        it = 0; it < $e.length; it++) {
            const n = $e[it];
            n.flags & 4 && (n.flags &= -2),
            n.flags & 8 || n(),
            n.flags &= -2
        }
        $e = null,
        it = 0
    }
}
const Tt = e => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function ei(e) {
    try {
        for (Se = 0; Se < le.length; Se++) {
            const t = le[Se];
            t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2),
            Mt(t, t.i, t.i ? 15 : 14),
            t.flags & 4 || (t.flags &= -2))
        }
    } finally {
        for (; Se < le.length; Se++) {
            const t = le[Se];
            t && (t.flags &= -2)
        }
        Se = -1,
        le.length = 0,
        Zs(),
        Wt = null,
        (le.length || lt.length) && ei()
    }
}
let Ae = null
  , ti = null;
function Vt(e) {
    const t = Ae;
    return Ae = e,
    ti = e && e.type.__scopeId || null,
    t
}
function Mr(e, t=Ae, n) {
    if (!t || e._n)
        return e;
    const s = (...i) => {
        s._d && bs(-1);
        const r = Vt(t)
          , o = Qe.length;
        let l;
        try {
            l = e(...i)
        } finally {
            for (let a = Qe.length; a > o; a--)
                Ti();
            Vt(r),
            s._d && bs(1)
        }
        return l
    }
    ;
    return s._n = !0,
    s._c = !0,
    s._d = !0,
    s
}
function ze(e, t, n, s) {
    const i = e.dirs
      , r = t && t.dirs;
    for (let o = 0; o < i.length; o++) {
        const l = i[o];
        r && (l.oldValue = r[o].value);
        let a = l.dir[s];
        a && (Le(),
        me(a, n, 8, [e.el, l, e, t]),
        Ne())
    }
}
function Rr(e, t) {
    if (ce) {
        let n = ce.provides;
        const s = ce.parent && ce.parent.provides;
        s === n && (n = ce.provides = Object.create(s)),
        n[e] = t
    }
}
function qt(e, t, n=!1) {
    const s = Io();
    if (s || ct) {
        let i = ct ? ct._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
        if (i && e in i)
            return i[e];
        if (arguments.length > 1)
            return n && R(t) ? t.call(s && s.proxy) : t
    }
}
const Ir = Symbol.for("v-scx")
  , Fr = () => qt(Ir);
function un(e, t, n) {
    return ni(e, t, n)
}
function ni(e, t, n=k) {
    const {immediate: s, deep: i, flush: r, once: o} = n
      , l = ie({}, n)
      , a = t && s || !t && r !== "post";
    let p;
    if (Pt) {
        if (r === "sync") {
            const E = Fr();
            p = E.__watcherHandles || (E.__watcherHandles = [])
        } else if (!a) {
            const E = () => {}
            ;
            return E.stop = Oe,
            E.resume = Oe,
            E.pause = Oe,
            E
        }
    }
    const u = ce;
    l.call = (E, N, P) => me(E, u, N, P);
    let h = !1;
    r === "post" ? l.scheduler = E => {
        ae(E, u && u.suspense)
    }
    : r !== "sync" && (h = !0,
    l.scheduler = (E, N) => {
        N ? E() : Kn(E)
    }
    ),
    l.augmentJob = E => {
        t && (E.flags |= 4),
        h && (E.flags |= 2,
        u && (E.id = u.uid,
        E.i = u))
    }
    ;
    const S = Tr(e, t, l);
    return Pt && (p ? p.push(S) : a && S()),
    S
}
function Lr(e, t, n) {
    const s = this.proxy
      , i = X(e) ? e.includes(".") ? si(s, e) : () => s[e] : e.bind(s, s);
    let r;
    R(t) ? r = t : (r = t.handler,
    n = t);
    const o = Rt(this)
      , l = ni(i, r.bind(s), n);
    return o(),
    l
}
function si(e, t) {
    const n = t.split(".");
    return () => {
        let s = e;
        for (let i = 0; i < n.length && s; i++)
            s = s[n[i]];
        return s
    }
}
const Nr = Symbol("_vte")
  , en = e => e.__isTeleport
  , dn = Symbol("_leaveCb");
function Dr(e) {
    let t = e[0];
    if (e.length > 1) {
        for (const n of e)
            if (n.type !== et) {
                t = n;
                break
            }
    }
    return t
}
function ii(e) {
    if (!Bn(e))
        return en(e.type) && e.children ? Dr(e.children) : e;
    if (e.component)
        return e.component.subTree;
    const {shapeFlag: t, children: n} = e;
    if (n) {
        if (t & 16)
            return n[0];
        if (t & 32 && R(n.default))
            return n.default()
    }
}
function kn(e, t) {
    if (e.shapeFlag & 6 && e.component) {
        e.transition = t;
        const n = e.component.subTree;
        kn(en(n.type) && ii(n) || n, t)
    } else
        e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent),
        e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t
}
function ri(e) {
    e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0]
}
function ls(e, t) {
    let n;
    return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable)
}
const Kt = new WeakMap;
function _t(e, t, n, s, i=!1) {
    if (M(e)) {
        e.forEach( (P, z) => _t(P, t && (M(t) ? t[z] : t), n, s, i));
        return
    }
    if (xt(s) && !i) {
        s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && _t(e, t, n, s.component.subTree);
        return
    }
    const r = s.shapeFlag & 4 ? Jn(s.component) : s.el
      , o = i ? null : r
      , {i: l, r: a} = e
      , p = t && t.r
      , u = l.refs === k ? l.refs = {} : l.refs
      , h = l.setupState
      , S = H(h)
      , E = h === k ? Ms : P => ls(u, P) ? !1 : q(S, P)
      , N = (P, z) => !(z && ls(u, z));
    if (p != null && p !== a) {
        if (cs(t),
        X(p))
            u[p] = null,
            E(p) && (h[p] = null);
        else if (se(p)) {
            const P = t;
            N(p, P.k) && (p.value = null),
            P.k && (u[P.k] = null)
        }
    }
    if (R(a))
        Mt(a, l, 12, [o, u]);
    else {
        const P = X(a)
          , z = se(a);
        if (P || z) {
            const U = () => {
                if (e.f) {
                    const I = P ? E(a) ? h[a] : u[a] : N() || !e.k ? a.value : u[e.k];
                    if (i)
                        M(I) && Mn(I, r);
                    else if (M(I))
                        I.includes(r) || I.push(r);
                    else if (P)
                        u[a] = [r],
                        E(a) && (h[a] = u[a]);
                    else {
                        const L = [r];
                        N(a, e.k) && (a.value = L),
                        e.k && (u[e.k] = L)
                    }
                } else
                    P ? (u[a] = o,
                    E(a) && (h[a] = o)) : z && (N(a, e.k) && (a.value = o),
                    e.k && (u[e.k] = o))
            }
            ;
            if (o) {
                const I = () => {
                    U(),
                    Kt.delete(e)
                }
                ;
                I.id = -1,
                Kt.set(e, I),
                ae(I, n)
            } else
                cs(e),
                U()
        }
    }
}
function cs(e) {
    const t = Kt.get(e);
    t && (t.flags |= 8,
    Kt.delete(e))
}
Xt().requestIdleCallback;
Xt().cancelIdleCallback;
const xt = e => !!e.type.__asyncLoader
  , Bn = e => e.type.__isKeepAlive;
function Hr(e, t) {
    oi(e, "a", t)
}
function qr(e, t) {
    oi(e, "da", t)
}
function oi(e, t, n=ce) {
    const s = e.__wdc || (e.__wdc = () => {
        let i = n;
        for (; i; ) {
            if (i.isDeactivated)
                return;
            i = i.parent
        }
        return e()
    }
    );
    if (tn(t, s, n),
    n) {
        let i = n.parent;
        for (; i && i.parent; )
            Bn(i.parent.vnode) && $r(s, t, n, i),
            i = i.parent
    }
}
function $r(e, t, n, s) {
    const i = tn(t, e, s, !0);
    ci( () => {
        Mn(s[t], i)
    }
    , n)
}
function tn(e, t, n=ce, s=!1) {
    if (n) {
        const i = n[e] || (n[e] = [])
          , r = t.__weh || (t.__weh = (...o) => {
            Le();
            const l = Rt(n)
              , a = me(t, n, e, o);
            return l(),
            Ne(),
            a
        }
        );
        return s ? i.unshift(r) : i.push(r),
        r
    }
}
const He = e => (t, n=ce) => {
    (!Pt || e === "sp") && tn(e, (...s) => t(...s), n)
}
  , Ur = He("bm")
  , li = He("m")
  , Wr = He("bu")
  , Vr = He("u")
  , Kr = He("bum")
  , ci = He("um")
  , kr = He("sp")
  , Br = He("rtg")
  , zr = He("rtc");
function Yr(e, t=ce) {
    tn("ec", e, t)
}
const Jr = Symbol.for("v-ndc")
  , En = e => e ? ji(e) ? Jn(e) : En(e.parent) : null
  , wt = ie(Object.create(null), {
    $: e => e,
    $el: e => e.vnode.el,
    $data: e => e.data,
    $props: e => e.props,
    $attrs: e => e.attrs,
    $slots: e => e.slots,
    $refs: e => e.refs,
    $parent: e => En(e.parent),
    $root: e => En(e.root),
    $host: e => e.ce,
    $emit: e => e.emit,
    $options: e => fi(e),
    $forceUpdate: e => e.f || (e.f = () => {
        Kn(e.update)
    }
    ),
    $nextTick: e => e.n || (e.n = Or.bind(e.proxy)),
    $watch: e => Lr.bind(e)
})
  , pn = (e, t) => e !== k && !e.__isScriptSetup && q(e, t)
  , Gr = {
    get({_: e}, t) {
        if (t === "__v_skip")
            return !0;
        const {ctx: n, setupState: s, data: i, props: r, accessCache: o, type: l, appContext: a} = e;
        if (t[0] !== "$") {
            const S = o[t];
            if (S !== void 0)
                switch (S) {
                case 1:
                    return s[t];
                case 2:
                    return i[t];
                case 4:
                    return n[t];
                case 3:
                    return r[t]
                }
            else {
                if (pn(s, t))
                    return o[t] = 1,
                    s[t];
                if (i !== k && q(i, t))
                    return o[t] = 2,
                    i[t];
                if (q(r, t))
                    return o[t] = 3,
                    r[t];
                if (n !== k && q(n, t))
                    return o[t] = 4,
                    n[t];
                Cn && (o[t] = 0)
            }
        }
        const p = wt[t];
        let u, h;
        if (p)
            return t === "$attrs" && ne(e.attrs, "get", ""),
            p(e);
        if ((u = l.__cssModules) && (u = u[t]))
            return u;
        if (n !== k && q(n, t))
            return o[t] = 4,
            n[t];
        if (h = a.config.globalProperties,
        q(h, t))
            return h[t]
    },
    set({_: e}, t, n) {
        const {data: s, setupState: i, ctx: r} = e;
        return pn(i, t) ? (i[t] = n,
        !0) : s !== k && q(s, t) ? (s[t] = n,
        !0) : q(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n,
        !0)
    },
    has({_: {data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: r, type: o}}, l) {
        let a;
        return !!(n[l] || e !== k && l[0] !== "$" && q(e, l) || pn(t, l) || q(r, l) || q(s, l) || q(wt, l) || q(i.config.globalProperties, l) || (a = o.__cssModules) && a[l])
    },
    defineProperty(e, t, n) {
        return n.get != null ? e._.accessCache[t] = 0 : q(n, "value") && this.set(e, t, n.value, null),
        Reflect.defineProperty(e, t, n)
    }
};
function as(e) {
    return M(e) ? e.reduce( (t, n) => (t[n] = null,
    t), {}) : e
}
let Cn = !0;
function Xr(e) {
    const t = fi(e)
      , n = e.proxy
      , s = e.ctx;
    Cn = !1,
    t.beforeCreate && fs(t.beforeCreate, e, "bc");
    const {data: i, computed: r, methods: o, watch: l, provide: a, inject: p, created: u, beforeMount: h, mounted: S, beforeUpdate: E, updated: N, activated: P, deactivated: z, beforeDestroy: U, beforeUnmount: I, destroyed: L, unmounted: T, render: J, renderTracked: fe, renderTriggered: Q, errorCaptured: re, serverPrefetch: Ke, expose: be, inheritAttrs: Pe, components: qe, directives: nt, filters: O} = t;
    if (p && Qr(p, s, null),
    o)
        for (const D in o) {
            const V = o[D];
            R(V) && (s[D] = V.bind(n))
        }
    if (i) {
        const D = i.call(n, n);
        B(D) && (e.data = Un(D))
    }
    if (Cn = !0,
    r)
        for (const D in r) {
            const V = r[D]
              , ke = R(V) ? V.bind(n, n) : R(V.get) ? V.get.bind(n, n) : Oe
              , It = !R(V) && R(V.set) ? V.set.bind(n) : Oe
              , Be = qo({
                get: ke,
                set: It
            });
            Object.defineProperty(s, D, {
                enumerable: !0,
                configurable: !0,
                get: () => Be.value,
                set: ve => Be.value = ve
            })
        }
    if (l)
        for (const D in l)
            ai(l[D], s, n, D);
    if (a) {
        const D = R(a) ? a.call(n) : a;
        Reflect.ownKeys(D).forEach(V => {
            Rr(V, D[V])
        }
        )
    }
    u && fs(u, e, "c");
    function Y(D, V) {
        M(V) ? V.forEach(ke => D(ke.bind(n))) : V && D(V.bind(n))
    }
    if (Y(Ur, h),
    Y(li, S),
    Y(Wr, E),
    Y(Vr, N),
    Y(Hr, P),
    Y(qr, z),
    Y(Yr, re),
    Y(zr, fe),
    Y(Br, Q),
    Y(Kr, I),
    Y(ci, T),
    Y(kr, Ke),
    M(be))
        if (be.length) {
            const D = e.exposed || (e.exposed = {});
            be.forEach(V => {
                Object.defineProperty(D, V, {
                    get: () => n[V],
                    set: ke => n[V] = ke,
                    enumerable: !0
                })
            }
            )
        } else
            e.exposed || (e.exposed = {});
    J && e.render === Oe && (e.render = J),
    Pe != null && (e.inheritAttrs = Pe),
    qe && (e.components = qe),
    nt && (e.directives = nt),
    Ke && ri(e)
}
function Qr(e, t, n=Oe) {
    M(e) && (e = Tn(e));
    for (const s in e) {
        const i = e[s];
        let r;
        B(i) ? "default" in i ? r = qt(i.from || s, i.default, !0) : r = qt(i.from || s) : r = qt(i),
        se(r) ? Object.defineProperty(t, s, {
            enumerable: !0,
            configurable: !0,
            get: () => r.value,
            set: o => r.value = o
        }) : t[s] = r
    }
}
function fs(e, t, n) {
    me(M(e) ? e.map(s => s.bind(t.proxy)) : e.bind(t.proxy), t, n)
}
function ai(e, t, n, s) {
    let i = s.includes(".") ? si(n, s) : () => n[s];
    if (X(e)) {
        const r = t[e];
        R(r) && un(i, r)
    } else if (R(e))
        un(i, e.bind(n));
    else if (B(e))
        if (M(e))
            e.forEach(r => ai(r, t, n, s));
        else {
            const r = R(e.handler) ? e.handler.bind(n) : t[e.handler];
            R(r) && un(i, r, e)
        }
}
function fi(e) {
    const t = e.type
      , {mixins: n, extends: s} = t
      , {mixins: i, optionsCache: r, config: {optionMergeStrategies: o}} = e.appContext
      , l = r.get(t);
    let a;
    return l ? a = l : !i.length && !n && !s ? a = t : (a = {},
    i.length && i.forEach(p => kt(a, p, o, !0)),
    kt(a, t, o)),
    B(t) && r.set(t, a),
    a
}
function kt(e, t, n, s=!1) {
    const {mixins: i, extends: r} = t;
    r && kt(e, r, n, !0),
    i && i.forEach(o => kt(e, o, n, !0));
    for (const o in t)
        if (!(s && o === "expose")) {
            const l = Zr[o] || n && n[o];
            e[o] = l ? l(e[o], t[o]) : t[o]
        }
    return e
}
const Zr = {
    data: us,
    props: ds,
    emits: ds,
    methods: gt,
    computed: gt,
    beforeCreate: oe,
    created: oe,
    beforeMount: oe,
    mounted: oe,
    beforeUpdate: oe,
    updated: oe,
    beforeDestroy: oe,
    beforeUnmount: oe,
    destroyed: oe,
    unmounted: oe,
    activated: oe,
    deactivated: oe,
    errorCaptured: oe,
    serverPrefetch: oe,
    components: gt,
    directives: gt,
    watch: to,
    provide: us,
    inject: eo
};
function us(e, t) {
    return t ? e ? function() {
        return ie(R(e) ? e.call(this, this) : e, R(t) ? t.call(this, this) : t)
    }
    : t : e
}
function eo(e, t) {
    return gt(Tn(e), Tn(t))
}
function Tn(e) {
    if (M(e)) {
        const t = {};
        for (let n = 0; n < e.length; n++)
            t[e[n]] = e[n];
        return t
    }
    return e
}
function oe(e, t) {
    return e ? [...new Set([].concat(e, t))] : t
}
function gt(e, t) {
    return e ? ie(Object.create(null), e, t) : t
}
function ds(e, t) {
    return e ? M(e) && M(t) ? [...new Set([...e, ...t])] : ie(Object.create(null), as(e), as(t ?? {})) : t
}
function to(e, t) {
    if (!e)
        return t;
    if (!t)
        return e;
    const n = ie(Object.create(null), e);
    for (const s in t)
        n[s] = oe(e[s], t[s]);
    return n
}
function ui() {
    return {
        app: null,
        config: {
            isNativeTag: Ms,
            performance: !1,
            globalProperties: {},
            optionMergeStrategies: {},
            errorHandler: void 0,
            warnHandler: void 0,
            compilerOptions: {}
        },
        mixins: [],
        components: {},
        directives: {},
        provides: Object.create(null),
        optionsCache: new WeakMap,
        propsCache: new WeakMap,
        emitsCache: new WeakMap
    }
}
let no = 0;
function so(e, t) {
    return function(s, i=null) {
        R(s) || (s = ie({}, s)),
        i != null && !B(i) && (i = null);
        const r = ui()
          , o = new WeakSet
          , l = [];
        let a = !1;
        const p = r.app = {
            _uid: no++,
            _component: s,
            _props: i,
            _container: null,
            _context: r,
            _instance: null,
            version: $o,
            get config() {
                return r.config
            },
            set config(u) {},
            use(u, ...h) {
                return o.has(u) || (u && R(u.install) ? (o.add(u),
                u.install(p, ...h)) : R(u) && (o.add(u),
                u(p, ...h))),
                p
            },
            mixin(u) {
                return r.mixins.includes(u) || r.mixins.push(u),
                p
            },
            component(u, h) {
                return h ? (r.components[u] = h,
                p) : r.components[u]
            },
            directive(u, h) {
                return h ? (r.directives[u] = h,
                p) : r.directives[u]
            },
            mount(u, h, S) {
                if (!a) {
                    const E = p._ceVNode || Ze(s, i);
                    return E.appContext = r,
                    S === !0 ? S = "svg" : S === !1 && (S = void 0),
                    e(E, u, S),
                    a = !0,
                    p._container = u,
                    u.__vue_app__ = p,
                    Jn(E.component)
                }
            },
            onUnmount(u) {
                l.push(u)
            },
            unmount() {
                a && (me(l, p._instance, 16),
                e(null, p._container),
                delete p._container.__vue_app__)
            },
            provide(u, h) {
                return r.provides[u] = h,
                p
            },
            runWithContext(u) {
                const h = ct;
                ct = p;
                try {
                    return u()
                } finally {
                    ct = h
                }
            }
        };
        return p
    }
}
let ct = null;
const io = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${pe(t)}Modifiers`] || e[`${tt(t)}Modifiers`];
function ro(e, t, ...n) {
    if (e.isUnmounted)
        return;
    const s = e.vnode.props || k;
    let i = n;
    const r = t.startsWith("update:")
      , o = r && io(s, t.slice(7));
    o && (o.trim && (i = n.map(u => X(u) ? u.trim() : u)),
    o.number && (i = i.map(Vi)));
    let l, a = s[l = on(t)] || s[l = on(pe(t))];
    !a && r && (a = s[l = on(tt(t))]),
    a && me(a, e, 6, i);
    const p = s[l + "Once"];
    if (p) {
        if (!e.emitted)
            e.emitted = {};
        else if (e.emitted[l])
            return;
        e.emitted[l] = !0,
        me(p, e, 6, i)
    }
}
const oo = new WeakMap;
function di(e, t, n=!1) {
    const s = n ? oo : t.emitsCache
      , i = s.get(e);
    if (i !== void 0)
        return i;
    const r = e.emits;
    let o = {}
      , l = !1;
    if (!R(e)) {
        const a = p => {
            const u = di(p, t, !0);
            u && (l = !0,
            ie(o, u))
        }
        ;
        !n && t.mixins.length && t.mixins.forEach(a),
        e.extends && a(e.extends),
        e.mixins && e.mixins.forEach(a)
    }
    return !r && !l ? (B(e) && s.set(e, null),
    null) : (M(r) ? r.forEach(a => o[a] = null) : ie(o, r),
    B(e) && s.set(e, o),
    o)
}
function nn(e, t) {
    return !e || !Yt(t) ? !1 : (t = t.slice(2),
    t = t === "Once" ? t : t.replace(/Once$/, ""),
    q(e, t[0].toLowerCase() + t.slice(1)) || q(e, tt(t)) || q(e, t))
}
function ps(e) {
    const {type: t, vnode: n, proxy: s, withProxy: i, propsOptions: [r], slots: o, attrs: l, emit: a, render: p, renderCache: u, props: h, data: S, setupState: E, ctx: N, inheritAttrs: P} = e
      , z = Vt(e);
    let U, I;
    try {
        if (n.shapeFlag & 4) {
            const T = i || s
              , J = T;
            U = Ce(p.call(J, T, u, h, E, S, N)),
            I = l
        } else {
            const T = t;
            U = Ce(T.length > 1 ? T(h, {
                attrs: l,
                slots: o,
                emit: a
            }) : T(h, null)),
            I = t.props ? l : lo(l)
        }
    } catch (T) {
        Qe.length = 0,
        Zt(T, e, 1),
        U = Ze(et)
    }
    let L = U;
    if (I && P !== !1) {
        const T = Object.keys(I)
          , {shapeFlag: J} = L;
        T.length && J & 7 && (r && T.some(Jt) && (I = co(I, r)),
        L = at(L, I, !1, !0))
    }
    if (n.dirs && (L = at(L, null, !1, !0),
    L.dirs = L.dirs ? L.dirs.concat(n.dirs) : n.dirs),
    n.transition) {
        const T = en(L.type) && ii(L) || L;
        kn(T, n.transition)
    }
    return U = L,
    Vt(z),
    U
}
const lo = e => {
    let t;
    for (const n in e)
        (n === "class" || n === "style" || Yt(n)) && ((t || (t = {}))[n] = e[n]);
    return t
}
  , co = (e, t) => {
    const n = {};
    for (const s in e)
        (!Jt(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
    return n
}
;
function ao(e, t, n) {
    const {props: s, children: i, component: r} = e
      , {props: o, children: l, patchFlag: a} = t
      , p = r.emitsOptions;
    if (t.dirs || t.transition)
        return !0;
    if (n && a >= 0) {
        if (a & 1024)
            return !0;
        if (a & 16)
            return s ? hs(s, o, p) : !!o;
        if (a & 8) {
            const u = t.dynamicProps;
            for (let h = 0; h < u.length; h++) {
                const S = u[h];
                if (pi(o, s, S) && !nn(p, S))
                    return !0
            }
        }
    } else
        return (i || l) && (!l || !l.$stable) ? !0 : s === o ? !1 : s ? o ? hs(s, o, p) : !0 : !!o;
    return !1
}
function hs(e, t, n) {
    const s = Object.keys(t);
    if (s.length !== Object.keys(e).length)
        return !0;
    for (let i = 0; i < s.length; i++) {
        const r = s[i];
        if (pi(t, e, r) && !nn(n, r))
            return !0
    }
    return !1
}
function pi(e, t, n) {
    const s = e[n]
      , i = t[n];
    return n === "style" && B(s) && B(i) ? !Qt(s, i) : s !== i
}
function fo({vnode: e, parent: t, suspense: n}, s) {
    for (; t; ) {
        const i = t.subTree;
        if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = s,
        e = i),
        i === e)
            (e = t.vnode).el = s,
            t = t.parent;
        else
            break
    }
    n && n.activeBranch === e && (n.vnode.el = s)
}
const hi = {}
  , gi = () => Object.create(hi)
  , mi = e => Object.getPrototypeOf(e) === hi;
function uo(e, t, n, s=!1) {
    const i = {}
      , r = gi();
    e.propsDefaults = Object.create(null),
    bi(e, t, i, r);
    for (const o in e.propsOptions[0])
        o in i || (i[o] = void 0);
    n ? e.props = s ? i : mr(i) : e.type.props ? e.props = i : e.props = r,
    e.attrs = r
}
function po(e, t, n, s) {
    const {props: i, attrs: r, vnode: {patchFlag: o}} = e
      , l = H(i)
      , [a] = e.propsOptions;
    let p = !1;
    if ((s || o > 0) && !(o & 16)) {
        if (o & 8) {
            const u = e.vnode.dynamicProps;
            for (let h = 0; h < u.length; h++) {
                let S = u[h];
                if (nn(e.emitsOptions, S))
                    continue;
                const E = t[S];
                if (a)
                    if (q(r, S))
                        E !== r[S] && (r[S] = E,
                        p = !0);
                    else {
                        const N = pe(S);
                        i[N] = An(a, l, N, E, e, !1)
                    }
                else
                    E !== r[S] && (r[S] = E,
                    p = !0)
            }
        }
    } else {
        bi(e, t, i, r) && (p = !0);
        let u;
        for (const h in l)
            (!t || !q(t, h) && ((u = tt(h)) === h || !q(t, u))) && (a ? n && (n[h] !== void 0 || n[u] !== void 0) && (i[h] = An(a, l, h, void 0, e, !0)) : delete i[h]);
        if (r !== l)
            for (const h in r)
                (!t || !q(t, h)) && (delete r[h],
                p = !0)
    }
    p && Fe(e.attrs, "set", "")
}
function bi(e, t, n, s) {
    const [i,r] = e.propsOptions;
    let o = !1, l;
    if (t)
        for (let a in t) {
            if (bt(a))
                continue;
            const p = t[a];
            let u;
            i && q(i, u = pe(a)) ? !r || !r.includes(u) ? n[u] = p : (l || (l = {}))[u] = p : nn(e.emitsOptions, a) || (!(a in s) || p !== s[a]) && (s[a] = p,
            o = !0)
        }
    if (r) {
        const a = H(n)
          , p = l || k;
        for (let u = 0; u < r.length; u++) {
            const h = r[u];
            n[h] = An(i, a, h, p[h], e, !q(p, h))
        }
    }
    return o
}
function An(e, t, n, s, i, r) {
    const o = e[n];
    if (o != null) {
        const l = q(o, "default");
        if (l && s === void 0) {
            const a = o.default;
            if (o.type !== Function && !o.skipFactory && R(a)) {
                const {propsDefaults: p} = i;
                if (n in p)
                    s = p[n];
                else {
                    const u = Rt(i);
                    s = p[n] = a.call(null, t),
                    u()
                }
            } else
                s = a;
            i.ce && i.ce._setProp(n, s)
        }
        o[0] && (r && !l ? s = !1 : o[1] && (s === "" || s === tt(n)) && (s = !0))
    }
    return s
}
const ho = new WeakMap;
function vi(e, t, n=!1) {
    const s = n ? ho : t.propsCache
      , i = s.get(e);
    if (i)
        return i;
    const r = e.props
      , o = {}
      , l = [];
    let a = !1;
    if (!R(e)) {
        const u = h => {
            a = !0;
            const [S,E] = vi(h, t, !0);
            ie(o, S),
            E && l.push(...E)
        }
        ;
        !n && t.mixins.length && t.mixins.forEach(u),
        e.extends && u(e.extends),
        e.mixins && e.mixins.forEach(u)
    }
    if (!r && !a)
        return B(e) && s.set(e, rt),
        rt;
    if (M(r))
        for (let u = 0; u < r.length; u++) {
            const h = pe(r[u]);
            gs(h) && (o[h] = k)
        }
    else if (r)
        for (const u in r) {
            const h = pe(u);
            if (gs(h)) {
                const S = r[u]
                  , E = o[h] = M(S) || R(S) ? {
                    type: S
                } : ie({}, S)
                  , N = E.type;
                let P = !1
                  , z = !0;
                if (M(N))
                    for (let U = 0; U < N.length; ++U) {
                        const I = N[U]
                          , L = R(I) && I.name;
                        if (L === "Boolean") {
                            P = !0;
                            break
                        } else
                            L === "String" && (z = !1)
                    }
                else
                    P = R(N) && N.name === "Boolean";
                E[0] = P,
                E[1] = z,
                (P || q(E, "default")) && l.push(h)
            }
        }
    const p = [o, l];
    return B(e) && s.set(e, p),
    p
}
function gs(e) {
    return e[0] !== "$" && !bt(e)
}
const zn = e => e === "_" || e === "_ctx" || e === "$stable"
  , Yn = e => M(e) ? e.map(Ce) : [Ce(e)]
  , go = (e, t, n) => {
    if (t._n)
        return t;
    const s = Mr( (...i) => Yn(t(...i)), n);
    return s._c = !1,
    s
}
  , yi = (e, t, n) => {
    const s = e._ctx;
    for (const i in e) {
        if (zn(i))
            continue;
        const r = e[i];
        if (R(r))
            t[i] = go(i, r, s);
        else if (r != null) {
            const o = Yn(r);
            t[i] = () => o
        }
    }
}
  , _i = (e, t) => {
    const n = Yn(t);
    e.slots.default = () => n
}
  , xi = (e, t, n) => {
    for (const s in t)
        (n || !zn(s)) && (e[s] = t[s])
}
  , mo = (e, t, n) => {
    const s = e.slots = gi();
    if (e.vnode.shapeFlag & 32) {
        const i = t._;
        i ? (xi(s, t, n),
        n && Fs(s, "_", i, !0)) : yi(t, s)
    } else
        t && _i(e, t)
}
  , bo = (e, t, n) => {
    const {vnode: s, slots: i} = e;
    let r = !0
      , o = k;
    if (s.shapeFlag & 32) {
        const l = t._;
        l ? n && l === 1 ? r = !1 : xi(i, t, n) : (r = !t.$stable,
        yi(t, i)),
        o = t
    } else
        t && (_i(e, t),
        o = {
            default: 1
        });
    if (r)
        for (const l in i)
            !zn(l) && o[l] == null && delete i[l]
}
  , ae = wo;
function vo(e) {
    return yo(e)
}
function yo(e, t) {
    const n = Xt();
    n.__VUE__ = !0;
    const {insert: s, remove: i, patchProp: r, createElement: o, createText: l, createComment: a, setText: p, setElementText: u, parentNode: h, nextSibling: S, setScopeId: E=Oe, insertStaticContent: N} = e
      , P = (c, f, d, v=null, b=null, g=null, x=void 0, _=null, y=!!f.dynamicChildren) => {
        if (c === f)
            return;
        c && !ht(c, f) && (v = Ft(c),
        ve(c, b, g, !0),
        c = null),
        f.patchFlag === -2 && (y = !1,
        f.dynamicChildren = null);
        const {type: m, ref: A, shapeFlag: w} = f;
        switch (m) {
        case sn:
            z(c, f, d, v);
            break;
        case et:
            U(c, f, d, v);
            break;
        case gn:
            c == null && I(f, d, v, x);
            break;
        case Re:
            qe(c, f, d, v, b, g, x, _, y);
            break;
        default:
            w & 1 ? J(c, f, d, v, b, g, x, _, y) : w & 6 ? nt(c, f, d, v, b, g, x, _, y) : (w & 64 || w & 128) && m.process(c, f, d, v, b, g, x, _, y, ut)
        }
        A != null && b ? _t(A, c && c.ref, g, f || c, !f) : A == null && c && c.ref != null && _t(c.ref, null, g, c, !0)
    }
      , z = (c, f, d, v) => {
        if (c == null)
            s(f.el = l(f.children), d, v);
        else {
            const b = f.el = c.el;
            f.children !== c.children && p(b, f.children)
        }
    }
      , U = (c, f, d, v) => {
        c == null ? s(f.el = a(f.children || ""), d, v) : f.el = c.el
    }
      , I = (c, f, d, v) => {
        [c.el,c.anchor] = N(c.children, f, d, v, c.el, c.anchor)
    }
      , L = ({el: c, anchor: f}, d, v) => {
        let b;
        for (; c && c !== f; )
            b = S(c),
            s(c, d, v),
            c = b;
        s(f, d, v)
    }
      , T = ({el: c, anchor: f}) => {
        let d;
        for (; c && c !== f; )
            d = S(c),
            i(c),
            c = d;
        i(f)
    }
      , J = (c, f, d, v, b, g, x, _, y) => {
        if (f.type === "svg" ? x = "svg" : f.type === "math" && (x = "mathml"),
        c == null)
            fe(f, d, v, b, g, x, _, y);
        else {
            const m = c.el && c.el._isVueCE ? c.el : null;
            try {
                m && m._beginPatch(),
                Ke(c, f, b, g, x, _, y)
            } finally {
                m && m._endPatch()
            }
        }
    }
      , fe = (c, f, d, v, b, g, x, _) => {
        let y, m;
        const {props: A, shapeFlag: w, transition: C, dirs: j} = c;
        if (y = c.el = o(c.type, g, A && A.is, A),
        w & 8 ? u(y, c.children) : w & 16 && re(c.children, y, null, v, b, hn(c, g), x, _),
        j && ze(c, null, v, "created"),
        Q(y, c, c.scopeId, x, v),
        A) {
            for (const W in A)
                W !== "value" && !bt(W) && r(y, W, null, A[W], g, v);
            "value" in A && r(y, "value", null, A.value, g),
            (m = A.onVnodeBeforeMount) && we(m, v, c)
        }
        j && ze(c, null, v, "beforeMount");
        const F = _o(b, C);
        F && C.beforeEnter(y),
        s(y, f, d),
        ((m = A && A.onVnodeMounted) || F || j) && ae( () => {
            try {
                m && we(m, v, c),
                F && C.enter(y),
                j && ze(c, null, v, "mounted")
            } finally {}
        }
        , b)
    }
      , Q = (c, f, d, v, b) => {
        if (d && E(c, d),
        v)
            for (let g = 0; g < v.length; g++)
                E(c, v[g]);
        if (b) {
            let g = b.subTree;
            if (f === g || Ci(g.type) && (g.ssContent === f || g.ssFallback === f)) {
                const x = b.vnode;
                Q(c, x, x.scopeId, x.slotScopeIds, b.parent)
            }
        }
    }
      , re = (c, f, d, v, b, g, x, _, y=0) => {
        for (let m = y; m < c.length; m++) {
            const A = c[m] = _ ? Ie(c[m]) : Ce(c[m]);
            P(null, A, f, d, v, b, g, x, _)
        }
    }
      , Ke = (c, f, d, v, b, g, x) => {
        const _ = f.el = c.el;
        let {patchFlag: y, dynamicChildren: m, dirs: A} = f;
        y |= c.patchFlag & 16;
        const w = c.props || k
          , C = f.props || k;
        let j;
        if (d && Ye(d, !1),
        (j = C.onVnodeBeforeUpdate) && we(j, d, f, c),
        A && ze(f, c, d, "beforeUpdate"),
        d && Ye(d, !0),
        m && (!c.dynamicChildren || c.dynamicChildren.length !== m.length) && (y = 0,
        x = !1,
        m = null),
        (w.innerHTML && C.innerHTML == null || w.textContent && C.textContent == null) && u(_, ""),
        m ? be(c.dynamicChildren, m, _, d, v, hn(f, b), g) : x || V(c, f, _, null, d, v, hn(f, b), g, !1),
        y > 0) {
            if (y & 16)
                Pe(_, w, C, d, b);
            else if (y & 2 && w.class !== C.class && r(_, "class", null, C.class, b),
            y & 4 && r(_, "style", w.style, C.style, b),
            y & 8) {
                const F = f.dynamicProps;
                for (let W = 0; W < F.length; W++) {
                    const $ = F[W]
                      , G = w[$]
                      , Z = C[$];
                    (Z !== G || $ === "value") && r(_, $, G, Z, b, d)
                }
            }
            y & 1 && c.children !== f.children && u(_, f.children)
        } else
            !x && m == null && Pe(_, w, C, d, b);
        ((j = C.onVnodeUpdated) || A) && ae( () => {
            j && we(j, d, f, c),
            A && ze(f, c, d, "updated")
        }
        , v)
    }
      , be = (c, f, d, v, b, g, x) => {
        for (let _ = 0; _ < f.length; _++) {
            const y = c[_]
              , m = f[_]
              , A = y.el && (y.type === Re || !ht(y, m) || y.shapeFlag & 198) ? h(y.el) : d;
            P(y, m, A, null, v, b, g, x, !0)
        }
    }
      , Pe = (c, f, d, v, b) => {
        if (f !== d) {
            if (f !== k)
                for (const g in f)
                    !bt(g) && !(g in d) && r(c, g, f[g], null, b, v);
            for (const g in d) {
                if (bt(g))
                    continue;
                const x = d[g]
                  , _ = f[g];
                x !== _ && g !== "value" && r(c, g, _, x, b, v)
            }
            "value" in d && r(c, "value", f.value, d.value, b)
        }
    }
      , qe = (c, f, d, v, b, g, x, _, y) => {
        const m = f.el = c ? c.el : l("")
          , A = f.anchor = c ? c.anchor : l("");
        let {patchFlag: w, dynamicChildren: C, slotScopeIds: j} = f;
        j && (_ = _ ? _.concat(j) : j),
        c == null ? (s(m, d, v),
        s(A, d, v),
        re(f.children || [], d, A, b, g, x, _, y)) : w > 0 && w & 64 && C && c.dynamicChildren && c.dynamicChildren.length === C.length ? (be(c.dynamicChildren, C, d, b, g, x, _),
        (f.key != null || b && f === b.subTree) && wi(c, f, !0)) : V(c, f, d, A, b, g, x, _, y)
    }
      , nt = (c, f, d, v, b, g, x, _, y) => {
        f.slotScopeIds = _,
        c == null ? f.shapeFlag & 512 ? b.ctx.activate(f, d, v, x, y) : O(f, d, v, b, g, x, y) : te(c, f, y)
    }
      , O = (c, f, d, v, b, g, x) => {
        const _ = c.component = Ro(c, v, b);
        if (Bn(c) && (_.ctx.renderer = ut),
        Fo(_, !1, x),
        _.asyncDep) {
            if (b && b.registerDep(_, Y, x),
            !c.el) {
                const y = _.subTree = Ze(et);
                U(null, y, f, d),
                c.placeholder = y.el
            }
        } else
            Y(_, c, f, d, b, g, x)
    }
      , te = (c, f, d) => {
        const v = f.component = c.component;
        if (ao(c, f, d))
            if (v.asyncDep && !v.asyncResolved) {
                D(v, f, d);
                return
            } else
                v.next = f,
                v.update();
        else
            f.el = c.el,
            v.vnode = f
    }
      , Y = (c, f, d, v, b, g, x) => {
        const _ = () => {
            if (c.isMounted) {
                let {next: w, bu: C, u: j, parent: F, vnode: W} = c;
                {
                    const _e = Si(c);
                    if (_e) {
                        w && (w.el = W.el,
                        D(c, w, x)),
                        _e.asyncDep.then( () => {
                            ae( () => {
                                c.isUnmounted || m()
                            }
                            , b)
                        }
                        );
                        return
                    }
                }
                let $ = w, G;
                Ye(c, !1),
                w ? (w.el = W.el,
                D(c, w, x)) : w = W,
                C && ln(C),
                (G = w.props && w.props.onVnodeBeforeUpdate) && we(G, F, w, W),
                Ye(c, !0);
                const Z = ps(c)
                  , ye = c.subTree;
                c.subTree = Z,
                P(ye, Z, h(ye.el), Ft(ye), c, b, g),
                w.el = Z.el,
                $ === null && fo(c, Z.el),
                j && ae(j, b),
                (G = w.props && w.props.onVnodeUpdated) && ae( () => we(G, F, w, W), b)
            } else {
                let w;
                const {el: C, props: j} = f
                  , {bm: F, m: W, parent: $, root: G, type: Z} = c
                  , ye = xt(f);
                Ye(c, !1),
                F && ln(F),
                !ye && (w = j && j.onVnodeBeforeMount) && we(w, $, f),
                Ye(c, !0);
                {
                    G.ce && G.ce._hasShadowRoot() && G.ce._injectChildStyle(Z, c.parent ? c.parent.type : void 0);
                    const _e = c.subTree = ps(c);
                    P(null, _e, d, v, c, b, g),
                    f.el = _e.el
                }
                if (W && ae(W, b),
                !ye && (w = j && j.onVnodeMounted)) {
                    const _e = f;
                    ae( () => we(w, $, _e), b)
                }
                (f.shapeFlag & 256 || $ && xt($.vnode) && $.vnode.shapeFlag & 256) && c.a && ae(c.a, b),
                c.isMounted = !0,
                f = d = v = null
            }
        }
        ;
        c.scope.on();
        const y = c.effect = new Ns(_);
        c.scope.off();
        const m = c.update = y.run.bind(y)
          , A = c.job = y.runIfDirty.bind(y);
        A.i = c,
        A.id = c.uid,
        y.scheduler = () => Kn(A),
        Ye(c, !0),
        m()
    }
      , D = (c, f, d) => {
        f.component = c;
        const v = c.vnode.props;
        c.vnode = f,
        c.next = null,
        po(c, f.props, v, d),
        bo(c, f.children, d),
        Le(),
        os(c),
        Ne()
    }
      , V = (c, f, d, v, b, g, x, _, y=!1) => {
        const m = c && c.children
          , A = c ? c.shapeFlag : 0
          , w = f.children
          , {patchFlag: C, shapeFlag: j} = f;
        if (C > 0) {
            if (C & 128) {
                It(m, w, d, v, b, g, x, _, y);
                return
            } else if (C & 256) {
                ke(m, w, d, v, b, g, x, _, y);
                return
            }
        }
        j & 8 ? (A & 16 && ft(m, b, g),
        w !== m && u(d, w)) : A & 16 ? j & 16 ? It(m, w, d, v, b, g, x, _, y) : ft(m, b, g, !0) : (A & 8 && u(d, ""),
        j & 16 && re(w, d, v, b, g, x, _, y))
    }
      , ke = (c, f, d, v, b, g, x, _, y) => {
        c = c || rt,
        f = f || rt;
        const m = c.length
          , A = f.length
          , w = Math.min(m, A);
        let C;
        for (C = 0; C < w; C++) {
            const j = f[C] = y ? Ie(f[C]) : Ce(f[C]);
            P(c[C], j, d, null, b, g, x, _, y)
        }
        m > A ? ft(c, b, g, !0, !1, w) : re(f, d, v, b, g, x, _, y, w)
    }
      , It = (c, f, d, v, b, g, x, _, y) => {
        let m = 0;
        const A = f.length;
        let w = c.length - 1
          , C = A - 1;
        for (; m <= w && m <= C; ) {
            const j = c[m]
              , F = f[m] = y ? Ie(f[m]) : Ce(f[m]);
            if (ht(j, F))
                P(j, F, d, null, b, g, x, _, y);
            else
                break;
            m++
        }
        for (; m <= w && m <= C; ) {
            const j = c[w]
              , F = f[C] = y ? Ie(f[C]) : Ce(f[C]);
            if (ht(j, F))
                P(j, F, d, null, b, g, x, _, y);
            else
                break;
            w--,
            C--
        }
        if (m > w) {
            if (m <= C) {
                const j = C + 1
                  , F = j < A ? f[j].el : v;
                for (; m <= C; )
                    P(null, f[m] = y ? Ie(f[m]) : Ce(f[m]), d, F, b, g, x, _, y),
                    m++
            }
        } else if (m > C)
            for (; m <= w; )
                ve(c[m], b, g, !0),
                m++;
        else {
            const j = m
              , F = m
              , W = new Map;
            for (m = F; m <= C; m++) {
                const ue = f[m] = y ? Ie(f[m]) : Ce(f[m]);
                ue.key != null && W.set(ue.key, m)
            }
            let $, G = 0;
            const Z = C - F + 1;
            let ye = !1
              , _e = 0;
            const dt = new Array(Z);
            for (m = 0; m < Z; m++)
                dt[m] = 0;
            for (m = j; m <= w; m++) {
                const ue = c[m];
                if (G >= Z) {
                    ve(ue, b, g, !0);
                    continue
                }
                let xe;
                if (ue.key != null)
                    xe = W.get(ue.key);
                else
                    for ($ = F; $ <= C; $++)
                        if (dt[$ - F] === 0 && ht(ue, f[$])) {
                            xe = $;
                            break
                        }
                xe === void 0 ? ve(ue, b, g, !0) : (dt[xe - F] = m + 1,
                xe >= _e ? _e = xe : ye = !0,
                P(ue, f[xe], d, null, b, g, x, _, y),
                G++)
            }
            const Qn = ye ? xo(dt) : rt;
            for ($ = Qn.length - 1,
            m = Z - 1; m >= 0; m--) {
                const ue = F + m
                  , xe = f[ue]
                  , Zn = f[ue + 1]
                  , es = ue + 1 < A ? Zn.el || Ei(Zn) : v;
                dt[m] === 0 ? P(null, xe, d, es, b, g, x, _, y) : ye && ($ < 0 || m !== Qn[$] ? Be(xe, d, es, 2) : $--)
            }
        }
    }
      , Be = (c, f, d, v, b=null) => {
        const {el: g, type: x, transition: _, children: y, shapeFlag: m} = c;
        if (m & 6) {
            Be(c.component.subTree, f, d, v);
            return
        }
        if (m & 128) {
            c.suspense.move(f, d, v);
            return
        }
        if (m & 64) {
            x.move(c, f, d, ut);
            return
        }
        if (x === Re) {
            s(g, f, d);
            for (let w = 0; w < y.length; w++)
                Be(y[w], f, d, v);
            s(c.anchor, f, d);
            return
        }
        if (x === gn) {
            L(c, f, d);
            return
        }
        if (v !== 2 && m & 1 && _)
            if (v === 0)
                _.persisted && !g[dn] ? s(g, f, d) : (_.beforeEnter(g),
                s(g, f, d),
                ae( () => _.enter(g), b));
            else {
                const {leave: w, delayLeave: C, afterLeave: j} = _
                  , F = () => {
                    c.ctx.isUnmounted ? i(g) : s(g, f, d)
                }
                  , W = () => {
                    const $ = g._isLeaving || !!g[dn];
                    g._isLeaving && g[dn](!0),
                    _.persisted && !$ ? F() : w(g, () => {
                        F(),
                        j && j()
                    }
                    )
                }
                ;
                C ? C(g, F, W) : W()
            }
        else
            s(g, f, d)
    }
      , ve = (c, f, d, v=!1, b=!1) => {
        const {type: g, props: x, ref: _, children: y, dynamicChildren: m, shapeFlag: A, patchFlag: w, dirs: C, cacheIndex: j, memo: F} = c;
        if (w === -2 && (b = !1),
        _ != null && (Le(),
        _t(_, null, d, c, !0),
        Ne()),
        j != null && (f.renderCache[j] = void 0),
        A & 256) {
            f.ctx.deactivate(c);
            return
        }
        const W = A & 1 && C
          , $ = !xt(c);
        let G;
        if ($ && (G = x && x.onVnodeBeforeUnmount) && we(G, f, c),
        A & 6)
            Ni(c.component, d, v);
        else {
            if (A & 128) {
                c.suspense.unmount(d, v);
                return
            }
            W && ze(c, null, f, "beforeUnmount"),
            A & 64 ? c.type.remove(c, f, d, ut, v) : m && !m.hasOnce && (g !== Re || w > 0 && w & 64) ? ft(m, f, d, !1, !0) : (g === Re && w & 384 || !b && A & 16) && ft(y, f, d),
            v && Gn(c)
        }
        const Z = F != null && j == null;
        ($ && (G = x && x.onVnodeUnmounted) || W || Z) && ae( () => {
            G && we(G, f, c),
            W && ze(c, null, f, "unmounted"),
            Z && (c.el = null)
        }
        , d)
    }
      , Gn = c => {
        const {type: f, el: d, anchor: v, transition: b} = c;
        if (f === Re) {
            Li(d, v);
            return
        }
        if (f === gn) {
            T(c);
            return
        }
        const g = () => {
            i(d),
            b && !b.persisted && b.afterLeave && b.afterLeave()
        }
        ;
        if (c.shapeFlag & 1 && b && !b.persisted) {
            const {leave: x, delayLeave: _} = b
              , y = () => x(d, g);
            _ ? _(c.el, g, y) : y()
        } else
            g()
    }
      , Li = (c, f) => {
        let d;
        for (; c !== f; )
            d = S(c),
            i(c),
            c = d;
        i(f)
    }
      , Ni = (c, f, d) => {
        const {bum: v, scope: b, job: g, subTree: x, um: _, m: y, a: m} = c;
        ms(y),
        ms(m),
        v && ln(v),
        b.stop(),
        g && (g.flags |= 8,
        ve(x, c, f, d)),
        _ && ae(_, f),
        ae( () => {
            c.isUnmounted = !0
        }
        , f)
    }
      , ft = (c, f, d, v=!1, b=!1, g=0) => {
        for (let x = g; x < c.length; x++)
            ve(c[x], f, d, v, b)
    }
      , Ft = c => {
        if (c.shapeFlag & 6)
            return Ft(c.component.subTree);
        if (c.shapeFlag & 128)
            return c.suspense.next();
        const f = S(c.anchor || c.el)
          , d = f && f[Nr];
        return d ? S(d) : f
    }
    ;
    let rn = !1;
    const Xn = (c, f, d) => {
        let v;
        c == null ? f._vnode && (ve(f._vnode, null, null, !0),
        v = f._vnode.component) : P(f._vnode || null, c, f, null, null, null, d),
        f._vnode = c,
        rn || (rn = !0,
        os(v),
        Zs(),
        rn = !1)
    }
      , ut = {
        p: P,
        um: ve,
        m: Be,
        r: Gn,
        mt: O,
        mc: re,
        pc: V,
        pbc: be,
        n: Ft,
        o: e
    };
    return {
        render: Xn,
        hydrate: void 0,
        createApp: so(Xn)
    }
}
function hn({type: e, props: t}, n) {
    return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n
}
function Ye({effect: e, job: t}, n) {
    n ? (e.flags |= 32,
    t.flags |= 4) : (e.flags &= -33,
    t.flags &= -5)
}
function _o(e, t) {
    return (!e || e && !e.pendingBranch) && t && !t.persisted
}
function wi(e, t, n=!1) {
    const s = e.children
      , i = t.children;
    if (M(s) && M(i))
        for (let r = 0; r < s.length; r++) {
            const o = s[r];
            let l = i[r];
            l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = i[r] = Ie(i[r]),
            l.el = o.el),
            !n && l.patchFlag !== -2 && wi(o, l)),
            l.type === sn && (l.patchFlag === -1 && (l = i[r] = Ie(l)),
            l.el = o.el),
            l.type === et && !l.el && (l.el = o.el)
        }
}
function xo(e) {
    const t = e.slice()
      , n = [0];
    let s, i, r, o, l;
    const a = e.length;
    for (s = 0; s < a; s++) {
        const p = e[s];
        if (p !== 0) {
            if (i = n[n.length - 1],
            e[i] < p) {
                t[s] = i,
                n.push(s);
                continue
            }
            for (r = 0,
            o = n.length - 1; r < o; )
                l = r + o >> 1,
                e[n[l]] < p ? r = l + 1 : o = l;
            p < e[n[r]] && (r > 0 && (t[s] = n[r - 1]),
            n[r] = s)
        }
    }
    for (r = n.length,
    o = n[r - 1]; r-- > 0; )
        n[r] = o,
        o = t[o];
    return n
}
function Si(e) {
    const t = e.subTree.component;
    if (t)
        return t.asyncDep && !t.asyncResolved ? t : Si(t)
}
function ms(e) {
    if (e)
        for (let t = 0; t < e.length; t++)
            e[t].flags |= 8
}
function Ei(e) {
    if (e.placeholder)
        return e.placeholder;
    const t = e.component;
    return t ? Ei(t.subTree) : null
}
const Ci = e => e.__isSuspense;
function wo(e, t) {
    t && t.pendingBranch ? M(e) ? t.effects.push(...e) : t.effects.push(e) : jr(e)
}
const Re = Symbol.for("v-fgt")
  , sn = Symbol.for("v-txt")
  , et = Symbol.for("v-cmt")
  , gn = Symbol.for("v-stc")
  , Qe = [];
let de = null;
function So(e=!1) {
    Qe.push(de = e ? null : [])
}
function Ti() {
    Qe.pop(),
    de = Qe[Qe.length - 1] || null
}
let At = 1;
function bs(e, t=!1) {
    At += e,
    e < 0 && de && t && (de.hasOnce = !0)
}
function Eo(e) {
    return e.dynamicChildren = At > 0 ? de || rt : null,
    Ti(),
    At > 0 && de && de.push(e),
    e
}
function Co(e, t, n, s, i, r) {
    return Eo(Pi(e, t, n, s, i, r, !0))
}
function Ai(e) {
    return e ? e.__v_isVNode === !0 : !1
}
function ht(e, t) {
    return e.type === t.type && e.key === t.key
}
const Oi = ({key: e}) => e ?? null
  , $t = ({ref: e, ref_key: t, ref_for: n}) => (typeof e == "number" && (e = "" + e),
e != null ? X(e) || se(e) || R(e) ? {
    i: Ae,
    r: e,
    k: t,
    f: !!n
} : e : null);
function Pi(e, t=null, n=null, s=0, i=null, r=e === Re ? 0 : 1, o=!1, l=!1) {
    const a = {
        __v_isVNode: !0,
        __v_skip: !0,
        type: e,
        props: t,
        key: t && Oi(t),
        ref: t && $t(t),
        scopeId: ti,
        slotScopeIds: null,
        children: n,
        component: null,
        suspense: null,
        ssContent: null,
        ssFallback: null,
        dirs: null,
        transition: null,
        el: null,
        anchor: null,
        target: null,
        targetStart: null,
        targetAnchor: null,
        staticCount: 0,
        shapeFlag: r,
        patchFlag: s,
        dynamicProps: i,
        dynamicChildren: null,
        appContext: null,
        ctx: Ae
    };
    return l ? (Bt(a, n),
    r & 128 && e.normalize(a)) : n && (a.shapeFlag |= X(n) ? 8 : 16),
    At > 0 && !o && de && (a.patchFlag > 0 || r & 6) && a.patchFlag !== 32 && de.push(a),
    a
}
const Ze = To;
function To(e, t=null, n=null, s=0, i=null, r=!1) {
    if ((!e || e === Jr) && (e = et),
    Ai(e)) {
        const l = at(e, t, !0);
        return n && Bt(l, n),
        At > 0 && !r && de && (l.shapeFlag & 6 ? de[de.indexOf(e)] = l : de.push(l)),
        l.patchFlag = -2,
        l
    }
    if (Ho(e) && (e = e.__vccOpts),
    t) {
        t = Ao(t);
        let {class: l, style: a} = t;
        l && !X(l) && (t.class = Fn(l)),
        B(a) && (Vn(a) && !M(a) && (a = ie({}, a)),
        t.style = In(a))
    }
    const o = X(e) ? 1 : Ci(e) ? 128 : en(e) ? 64 : B(e) ? 4 : R(e) ? 2 : 0;
    return Pi(e, t, n, s, i, o, r, !0)
}
function Ao(e) {
    return e ? Vn(e) || mi(e) ? ie({}, e) : e : null
}
function at(e, t, n=!1, s=!1) {
    const {props: i, ref: r, patchFlag: o, children: l, transition: a} = e
      , p = t ? Po(i || {}, t) : i
      , u = {
        __v_isVNode: !0,
        __v_skip: !0,
        type: e.type,
        props: p,
        key: p && Oi(p),
        ref: t && t.ref ? n && r ? M(r) ? r.concat($t(t)) : [r, $t(t)] : $t(t) : r,
        scopeId: e.scopeId,
        slotScopeIds: e.slotScopeIds,
        children: l,
        target: e.target,
        targetStart: e.targetStart,
        targetAnchor: e.targetAnchor,
        staticCount: e.staticCount,
        shapeFlag: e.shapeFlag,
        patchFlag: t && e.type !== Re ? o === -1 ? 16 : o | 16 : o,
        dynamicProps: e.dynamicProps,
        dynamicChildren: e.dynamicChildren,
        appContext: e.appContext,
        dirs: e.dirs,
        transition: a,
        component: e.component,
        suspense: e.suspense,
        ssContent: e.ssContent && at(e.ssContent),
        ssFallback: e.ssFallback && at(e.ssFallback),
        placeholder: e.placeholder,
        el: e.el,
        anchor: e.anchor,
        ctx: e.ctx,
        ce: e.ce
    };
    return a && s && kn(u, a.clone(u)),
    u
}
function Oo(e=" ", t=0) {
    return Ze(sn, null, e, t)
}
function Ce(e) {
    return e == null || typeof e == "boolean" ? Ze(et) : M(e) ? Ze(Re, null, e.slice()) : Ai(e) ? Ie(e) : Ze(sn, null, String(e))
}
function Ie(e) {
    return e.el === null && e.patchFlag !== -1 || e.memo ? e : at(e)
}
function Bt(e, t) {
    let n = 0;
    const {shapeFlag: s} = e;
    if (t == null)
        t = null;
    else if (M(t))
        n = 16;
    else if (typeof t == "object")
        if (s & 65) {
            const i = t.default;
            i && (i._c && (i._d = !1),
            Bt(e, i()),
            i._c && (i._d = !0));
            return
        } else {
            n = 32;
            const i = t._;
            !i && !mi(t) ? t._ctx = Ae : i === 3 && Ae && (Ae.slots._ === 1 ? t._ = 1 : (t._ = 2,
            e.patchFlag |= 1024))
        }
    else if (R(t)) {
        if (s & 65) {
            Bt(e, {
                default: t
            });
            return
        }
        t = {
            default: t,
            _ctx: Ae
        },
        n = 32
    } else
        t = String(t),
        s & 64 ? (n = 16,
        t = [Oo(t)]) : n = 8;
    e.children = t,
    e.shapeFlag |= n
}
function Po(...e) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
        const s = e[n];
        for (const i in s)
            if (i === "class")
                t.class !== s.class && (t.class = Fn([t.class, s.class]));
            else if (i === "style")
                t.style = In([t.style, s.style]);
            else if (Yt(i)) {
                const r = t[i]
                  , o = s[i];
                o && r !== o && !(M(r) && r.includes(o)) ? t[i] = r ? [].concat(r, o) : o : o == null && r == null && !Jt(i) && (t[i] = o)
            } else
                i !== "" && (t[i] = s[i])
    }
    return t
}
function we(e, t, n, s=null) {
    me(e, t, 7, [n, s])
}
const jo = ui();
let Mo = 0;
function Ro(e, t, n) {
    const s = e.type
      , i = (t ? t.appContext : e.appContext) || jo
      , r = {
        uid: Mo++,
        vnode: e,
        type: s,
        parent: t,
        appContext: i,
        root: null,
        next: null,
        subTree: null,
        effect: null,
        update: null,
        job: null,
        scope: new Xi(!0),
        render: null,
        proxy: null,
        exposed: null,
        exposeProxy: null,
        withProxy: null,
        provides: t ? t.provides : Object.create(i.provides),
        ids: t ? t.ids : ["", 0, 0],
        accessCache: null,
        renderCache: [],
        components: null,
        directives: null,
        propsOptions: vi(s, i),
        emitsOptions: di(s, i),
        emit: null,
        emitted: null,
        propsDefaults: k,
        inheritAttrs: s.inheritAttrs,
        ctx: k,
        data: k,
        props: k,
        attrs: k,
        slots: k,
        refs: k,
        setupState: k,
        setupContext: null,
        suspense: n,
        suspenseId: n ? n.pendingId : 0,
        asyncDep: null,
        asyncResolved: !1,
        isMounted: !1,
        isUnmounted: !1,
        isDeactivated: !1,
        bc: null,
        c: null,
        bm: null,
        m: null,
        bu: null,
        u: null,
        um: null,
        bum: null,
        da: null,
        a: null,
        rtg: null,
        rtc: null,
        ec: null,
        sp: null
    };
    return r.ctx = {
        _: r
    },
    r.root = t ? t.root : r,
    r.emit = ro.bind(null, r),
    e.ce && e.ce(r),
    r
}
let ce = null;
const Io = () => ce || Ae;
let zt, Ot;
{
    const e = Xt()
      , t = (n, s) => {
        let i;
        return (i = e[n]) || (i = e[n] = []),
        i.push(s),
        r => {
            i.length > 1 ? i.forEach(o => o(r)) : i[0](r)
        }
    }
    ;
    zt = t("__VUE_INSTANCE_SETTERS__", n => ce = n),
    Ot = t("__VUE_SSR_SETTERS__", n => Pt = n)
}
const Rt = e => {
    const t = ce;
    return zt(e),
    e.scope.on(),
    () => {
        e.scope.off(),
        zt(t)
    }
}
  , vs = () => {
    ce && ce.scope.off(),
    zt(null)
}
;
function ji(e) {
    return e.vnode.shapeFlag & 4
}
let Pt = !1;
function Fo(e, t=!1, n=!1) {
    t && Ot(t);
    const {props: s, children: i} = e.vnode
      , r = ji(e);
    uo(e, s, r, t),
    mo(e, i, n || t);
    const o = r ? Lo(e, t) : void 0;
    return t && Ot(!1),
    o
}
function Lo(e, t) {
    const n = e.type;
    e.accessCache = Object.create(null),
    e.proxy = new Proxy(e.ctx,Gr);
    const {setup: s} = n;
    if (s) {
        Le();
        const i = e.setupContext = s.length > 1 ? Do(e) : null
          , r = Rt(e)
          , o = Mt(s, e, 0, [e.props, i])
          , l = Rs(o);
        if (Ne(),
        r(),
        (l || e.sp) && !xt(e) && ri(e),
        l) {
            if (o.then(vs, vs),
            t)
                return o.then(a => {
                    Ot(!0);
                    try {
                        ys(e, a, t)
                    } finally {
                        Ot(!1)
                    }
                }
                ).catch(a => {
                    Zt(a, e, 0)
                }
                );
            e.asyncDep = o
        } else
            ys(e, o)
    } else
        Mi(e)
}
function ys(e, t, n) {
    R(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : B(t) && (e.setupState = Gs(t)),
    Mi(e)
}
function Mi(e, t, n) {
    const s = e.type;
    e.render || (e.render = s.render || Oe);
    {
        const i = Rt(e);
        Le();
        try {
            Xr(e)
        } finally {
            Ne(),
            i()
        }
    }
}
const No = {
    get(e, t) {
        return ne(e, "get", ""),
        e[t]
    }
};
function Do(e) {
    const t = n => {
        e.exposed = n || {}
    }
    ;
    return {
        attrs: new Proxy(e.attrs,No),
        slots: e.slots,
        emit: e.emit,
        expose: t
    }
}
function Jn(e) {
    return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Gs(br(e.exposed)),{
        get(t, n) {
            if (n in t)
                return t[n];
            if (n in wt)
                return wt[n](e)
        },
        has(t, n) {
            return n in t || n in wt
        }
    })) : e.proxy
}
function Ho(e) {
    return R(e) && "__vccOpts" in e
}
const qo = (e, t) => Er(e, t, Pt)
  , $o = "3.5.42";
/**
* @vue/runtime-dom v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let On;
const _s = typeof window < "u" && window.trustedTypes;
if (_s)
    try {
        On = _s.createPolicy("vue", {
            createHTML: e => e
        })
    } catch {}
const Ri = On ? e => On.createHTML(e) : e => e
  , Uo = "http://www.w3.org/2000/svg"
  , Wo = "http://www.w3.org/1998/Math/MathML"
  , Me = typeof document < "u" ? document : null
  , xs = Me && Me.createElement("template")
  , Vo = {
    insert: (e, t, n) => {
        t.insertBefore(e, n || null)
    }
    ,
    remove: e => {
        const t = e.parentNode;
        t && t.removeChild(e)
    }
    ,
    createElement: (e, t, n, s) => {
        const i = t === "svg" ? Me.createElementNS(Uo, e) : t === "mathml" ? Me.createElementNS(Wo, e) : n ? Me.createElement(e, {
            is: n
        }) : Me.createElement(e);
        return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple),
        i
    }
    ,
    createText: e => Me.createTextNode(e),
    createComment: e => Me.createComment(e),
    setText: (e, t) => {
        e.nodeValue = t
    }
    ,
    setElementText: (e, t) => {
        e.textContent = t
    }
    ,
    parentNode: e => e.parentNode,
    nextSibling: e => e.nextSibling,
    querySelector: e => Me.querySelector(e),
    setScopeId(e, t) {
        e.setAttribute(t, "")
    },
    insertStaticContent(e, t, n, s, i, r) {
        const o = n ? n.previousSibling : t.lastChild;
        if (i && (i === r || i.nextSibling))
            for (; t.insertBefore(i.cloneNode(!0), n),
            !(i === r || !(i = i.nextSibling)); )
                ;
        else {
            xs.innerHTML = Ri(s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e);
            const l = xs.content;
            if (s === "svg" || s === "mathml") {
                const a = l.firstChild;
                for (; a.firstChild; )
                    l.appendChild(a.firstChild);
                l.removeChild(a)
            }
            t.insertBefore(l, n)
        }
        return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild]
    }
}
  , Ko = Symbol("_vtc");
function ko(e, t, n) {
    const s = e[Ko];
    s && (t = (t ? [t, ...s] : [...s]).join(" ")),
    t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t
}
const ws = Symbol("_vod")
  , Bo = Symbol("_vsh")
  , zo = Symbol("")
  , Yo = /(?:^|;)\s*display\s*:/;
function Jo(e, t, n) {
    const s = e.style
      , i = X(n);
    let r = !1;
    if (n && !i) {
        if (t)
            if (X(t))
                for (const o of t.split(";")) {
                    const l = o.slice(0, o.indexOf(":")).trim();
                    n[l] == null && mt(s, l, "")
                }
            else
                for (const o in t)
                    n[o] == null && mt(s, o, "");
        for (const o in n) {
            o === "display" && (r = !0);
            const l = n[o];
            l != null ? Xo(e, o, !X(t) && t ? t[o] : void 0, l) || mt(s, o, l) : mt(s, o, "")
        }
    } else if (i) {
        if (t !== n) {
            const o = s[zo];
            o && (n += ";" + o),
            s.cssText = n,
            r = Yo.test(n)
        }
    } else
        t && e.removeAttribute("style");
    ws in e && (e[ws] = r ? s.display : "",
    e[Bo] && (s.display = "none"))
}
const Ht = /\s*!important$/;
function mt(e, t, n) {
    if (M(n))
        n.forEach(s => mt(e, t, s));
    else if (n == null && (n = ""),
    t.startsWith("--"))
        Ht.test(n) ? e.setProperty(t, n.replace(Ht, ""), "important") : e.setProperty(t, n);
    else {
        const s = Go(e, t);
        Ht.test(n) ? e.setProperty(tt(s), n.replace(Ht, ""), "important") : e[s] = n
    }
}
const Ss = ["Webkit", "Moz", "ms"]
  , mn = {};
function Go(e, t) {
    const n = mn[t];
    if (n)
        return n;
    let s = pe(t);
    if (s !== "filter" && s in e)
        return mn[t] = s;
    s = Is(s);
    for (let i = 0; i < Ss.length; i++) {
        const r = Ss[i] + s;
        if (r in e)
            return mn[t] = r
    }
    return t
}
function Xo(e, t, n, s) {
    return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && X(s) && n === s
}
const Es = "http://www.w3.org/1999/xlink";
function Cs(e, t, n, s, i, r=Ji(t)) {
    s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Es, t.slice(6, t.length)) : e.setAttributeNS(Es, t, n) : n == null || r && !Ls(n) ? e.removeAttribute(t) : e.setAttribute(t, r ? "" : We(n) ? String(n) : n)
}
function Ts(e, t, n, s, i) {
    if (t === "innerHTML" || t === "textContent") {
        n != null && (e[t] = t === "innerHTML" ? Ri(n) : n);
        return
    }
    const r = e.tagName;
    if (t === "value" && r !== "PROGRESS" && !r.includes("-")) {
        const l = r === "OPTION" ? e.getAttribute("value") || "" : e.value
          , a = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
        (l !== a || !("_value" in e)) && (e.value = a),
        n == null && e.removeAttribute(t),
        e._value = n;
        return
    }
    let o = !1;
    if (n === "" || n == null) {
        const l = typeof e[t];
        l === "boolean" ? n = Ls(n) : n == null && l === "string" ? (n = "",
        o = !0) : l === "number" && (n = 0,
        o = !0)
    }
    try {
        e[t] = n
    } catch {}
    o && e.removeAttribute(i || t)
}
function Qo(e, t, n, s) {
    e.addEventListener(t, n, s)
}
function Zo(e, t, n, s) {
    e.removeEventListener(t, n, s)
}
const As = Symbol("_vei");
function el(e, t, n, s, i=null) {
    const r = e[As] || (e[As] = {})
      , o = r[t];
    if (s && o)
        o.value = s;
    else {
        const [l,a] = sl(t);
        if (s) {
            const p = r[t] = ol(s, i);
            Qo(e, l, p, a)
        } else
            o && (Zo(e, l, o, a),
            r[t] = void 0)
    }
}
const tl = /(Once|Passive|Capture)$/
  , nl = /^on:?(?:Once|Passive|Capture)$/;
function sl(e) {
    let t, n;
    for (; (n = e.match(tl)) && !nl.test(e); )
        t || (t = {}),
        e = e.slice(0, e.length - n[1].length),
        t[n[1].toLowerCase()] = !0;
    return [e[2] === ":" ? e.slice(3) : tt(e.slice(2)), t]
}
let bn = 0;
const il = Promise.resolve()
  , rl = () => bn || (il.then( () => bn = 0),
bn = Date.now());
function ol(e, t) {
    const n = s => {
        if (!s._vts)
            s._vts = Date.now();
        else if (s._vts <= n.attached)
            return;
        const i = n.value;
        if (M(i)) {
            const r = s.stopImmediatePropagation;
            s.stopImmediatePropagation = () => {
                r.call(s),
                s._stopped = !0
            }
            ;
            const o = i.slice()
              , l = [s];
            for (let a = 0; a < o.length && !s._stopped; a++) {
                const p = o[a];
                p && me(p, t, 5, l)
            }
        } else
            me(i, t, 5, [s])
    }
    ;
    return n.value = e,
    n.attached = rl(),
    n
}
const Os = e => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123
  , ll = (e, t, n, s, i, r) => {
    const o = i === "svg";
    t === "class" ? ko(e, s, o) : t === "style" ? Jo(e, n, s) : Yt(t) ? Jt(t) || el(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1),
    !0) : t[0] === "^" ? (t = t.slice(1),
    !1) : cl(e, t, s, o)) ? (Ts(e, t, s),
    !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Cs(e, t, s, o, r, t !== "value")) : e._isVueCE && (al(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !X(s))) ? Ts(e, pe(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s),
    Cs(e, t, s, o))
}
;
function cl(e, t, n, s) {
    if (s)
        return !!(t === "innerHTML" || t === "textContent" || t in e && Os(t) && R(n));
    if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
        return !1;
    if (t === "width" || t === "height") {
        const i = e.tagName;
        if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
            return !1
    }
    return Os(t) && X(n) ? !1 : t in e
}
function al(e, t) {
    const n = e._def.props;
    if (!n)
        return !1;
    const s = pe(t);
    return Array.isArray(n) ? n.some(i => pe(i) === s) : Object.keys(n).some(i => pe(i) === s)
}
const fl = ie({
    patchProp: ll
}, Vo);
let Ps;
function ul() {
    return Ps || (Ps = vo(fl))
}
const dl = ( (...e) => {
    const t = ul().createApp(...e)
      , {mount: n} = t;
    return t.mount = s => {
        const i = hl(s);
        if (!i)
            return;
        const r = t._component;
        !R(r) && !r.render && !r.template && (r.template = i.innerHTML),
        i.nodeType === 1 && (i.textContent = "");
        const o = n(i, !1, pl(i));
        return i instanceof Element && (i.removeAttribute("v-cloak"),
        i.setAttribute("data-v-app", "")),
        o
    }
    ,
    t
}
);
function pl(e) {
    if (e instanceof SVGElement)
        return "svg";
    if (typeof MathMLElement == "function" && e instanceof MathMLElement)
        return "mathml"
}
function hl(e) {
    return X(e) ? document.querySelector(e) : e
}
const Pn = document.createElement("style");
Pn.textContent = `
  footer.report-footer > .report-footer-inner {
    width: min(1250px, calc(100% - 32px));
    min-height: 325px;
    margin: 0 auto;
    padding: 40px 0 32px;
    color: #fff;
    font-family: inherit;
    font-size: 12.6px !important;
    line-height: 1.4;
  }
  footer.report-footer {
    padding: 0;
    background: #2695df;
  }
  .report-footer-brand {
    width: 230px;
  }
  .report-footer-logo {
    display: block;
    width: 180px;
    height: 60px;
    background: #fff;
  }
  .report-footer-logo img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .report-footer-brand p {
    margin: 30px 0 0;
    line-height: 1.4;
    font-size: 12.6px !important;
  }
  .report-footer-bottom {
    display: flex;
    width: 100%;
    box-sizing: border-box;
    align-items: center;
    justify-content: space-between;
    margin-top: 55px;
    padding-top: 18px;
    border-top: 1px solid rgba(255, 255, 255, .9);
    font-size: 12.6px !important;
  }
  .report-footer-bottom nav {
    display: flex;
    margin: 0;
    align-items: center;
    gap: 14px;
    font-size: 12.6px !important;
    white-space: nowrap;
  }
  .report-footer-bottom a {
    color: inherit;
    text-decoration: none;
  }
  .report-footer-bottom a:hover,
  .report-footer-bottom a:focus-visible {
    text-decoration: underline;
  }
  @media (max-width: 700px) {
    .report-footer-inner {
      min-height: 300px;
      padding: 24px 18px;
      width: 100%;
    }
    .report-footer-bottom {
      align-items: flex-start;
      flex-direction: column;
      gap: 12px;
      margin-top: 55px;
    }
    .report-footer-bottom nav {
      flex-wrap: wrap;
      gap: 8px;
    }
  }
  #carouselTestimonials swiper-container {
    width: calc(100% - 32px) !important;
    max-width: none !important;
    margin: 0 16px !important;
    padding: 0 !important;
    gap: 30px !important;
  }
  #carouselTestimonials .section-y > .container-x {
    width: calc(100% - 36px) !important;
    max-width: none !important;
    margin: 0 18px !important;
  }
  #carouselTestimonials swiper-slide {
    flex: 0 0 calc((100% - 90px) / 4) !important;
    width: calc((100% - 90px) / 4) !important;
    min-width: 0 !important;
    min-height: 300px !important;
    margin-bottom: 20px !important;
  }
  #carouselTestimonials swiper-slide > lib-carousel-testimonials-slide > div {
    display: flex;
    height: 100% !important;
    min-height: 300px !important;
    flex-direction: column;
    padding: 30px !important;
  }
  #carouselTestimonials .section-y > .flex.items-center {
    width: calc(100% - 32px) !important;
    margin: 0 16px !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
  }
  #carouselTestimonials swiper-slide p {
    font-size: 80% !important;
    line-height: 1.45;
  }
  @media (max-width: 700px) {
    #carouselTestimonials swiper-container {
      width: calc(100% - 32px) !important;
      margin: 0 16px !important;
    }
    #carouselTestimonials .section-y > .container-x {
      width: calc(100% - 32px) !important;
      margin: 0 16px !important;
    }
    #carouselTestimonials swiper-slide {
      flex: 0 0 calc((100% - 20px) / 2) !important;
      width: calc((100% - 20px) / 2) !important;
    }
  }
  @media (max-width: 480px) {
    #carouselTestimonials swiper-slide {
      flex: 0 0 100% !important;
      width: 100% !important;
    }
    #carouselTestimonials swiper-container {
      width: calc(100% - 32px) !important;
      margin: 0 16px !important;
    }
  }
  .application-success-overlay {
    position: fixed;
    inset: 0;
    z-index: 1100;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, .55);
    padding: 20px;
  }
  .application-success-popup {
    display: flex;
    width: min(100%, 640px);
    min-height: 240px;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 20px;
    padding: 48px 32px;
    background: #fff;
    border-radius: 6px;
    box-shadow: 0 12px 40px rgba(0, 0, 0, .25);
    text-align: center;
  }
  .application-success-check {
    display: flex;
    width: 76px;
    height: 76px;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: #16a34a;
    color: #fff;
    font-size: 54px;
    font-weight: 700;
    line-height: 1;
  }
  .application-success-text {
    color: #166534;
    font-size: 30px;
    font-weight: 700;
  }
  @media (max-width: 700px) {
    .application-success-popup {
      min-height: 200px;
      padding: 36px 20px;
    }
    .application-success-text {
      font-size: 23px;
    }
  }
`;
function gl() {
    document.getElementById("application-success-styles") || (Pn.id = "application-success-styles",
    document.head.appendChild(Pn)),
    document.querySelectorAll("p").forEach(function(O) {
        O.textContent.indexOf("payouts of $0.50 - $300.00") !== -1 && (O.innerHTML = O.innerHTML.replace("payouts of $0.50 - $300.00", "payouts of $250 - $500.00"))
    });
    var e = ["carouselValueProps", "carouselRecentQuizzes", "carouselOffers"];
    e.forEach(function(O) {
        document.querySelectorAll("#" + O).forEach(function(te) {
            var Y = te.closest("lib-carousel-value-props, lib-carousel-recent-quizzes, lib-carousel-offer") || te;
            Y.remove()
        })
    });
    var t = document.querySelector("#heroCarousel");
    if (t) {
        var n = Array.from(t.querySelectorAll("swiper-slide")), s = 0, i, r = t.querySelector(".autoplay-progress"), o = !1, l = function(O) {
            s = (O + n.length) % n.length,
            n.forEach(function(Y, D) {
                Y.classList.toggle("hero-slide-active", D === s),
                Y.setAttribute("aria-hidden", D === s ? "false" : "true")
            });
            var te = t.querySelector(".swiper-pagination");
            te && (te.innerHTML = n.map(function(Y, D) {
                return '<span class="hero-pagination-dot' + (D === s ? " active" : "") + '" aria-hidden="true"></span>'
            }).join(""))
        }, a = function() {
            window.clearInterval(i),
            !o && n.length > 1 && (i = window.setInterval(function() {
                l(s + 1)
            }, 5e3))
        };
        l(0);
        var p = t.querySelector(".swiper-button-prev")
          , u = t.querySelector(".swiper-button-next");
        p && p.addEventListener("click", function() {
            l(s - 1),
            a()
        }),
        u && u.addEventListener("click", function() {
            l(s + 1),
            a()
        }),
        r && r.addEventListener("click", function() {
            o = !o,
            r.setAttribute("aria-label", o ? "Resume autoplay" : "Pause autoplay");
            var O = r.querySelector("i");
            O && (O.className = o ? "bi text-xl text-gray-800 bi-play-fill" : "bi text-xl text-gray-800 bi-pause-fill"),
            a()
        }),
        a()
    }
    var h = document.querySelector("#carouselTestimonials");
    if (h) {
        var S = h.querySelector("swiper-container")
          , E = h.querySelectorAll("swiper-slide")
          , N = h.querySelector(".swiper-button-prev")
          , P = h.querySelector(".swiper-button-next")
          , z = function(O) {
            if (!(!S || !E.length)) {
                var te = E[0].getBoundingClientRect().width + 2;
                S.scrollBy({
                    left: O * te,
                    behavior: "smooth"
                })
            }
        };
        N && N.addEventListener("click", function() {
            z(-1)
        }),
        P && P.addEventListener("click", function() {
            z(1)
        })
    }
    document.querySelectorAll("#carouselMockSurveys h2 strong").forEach(function(O) {
        O.textContent = "Survey:"
    });
    var U = document.querySelector("lib-carousel-mock-surveys");
    U && U.remove(),
    document.querySelectorAll("lib-utility-nav, #mobile-nav-trigger").forEach(function(O) {
        O.remove()
    }),
    document.querySelectorAll("header .nav-toggle-icon").forEach(function(O) {
        O.remove()
    }),
    document.querySelectorAll("header lib-main-nav").forEach(function(O) {
        O.remove()
    }),
    document.querySelectorAll("lib-faq").forEach(function(O) {
        O.remove()
    }),
    document.querySelectorAll("lib-steps").forEach(function(O) {
        O.innerHTML = ['<section class="content-wrapper job-summary-section">', '  <div class="container-x section-y">', '    <div class="job-summary">', "      <h2>Earn money by sharing your opinion in local stores and restaurants</h2>", "      <p>Visit assigned locations as a regular customer, report on service quality, and get paid for every completed visit. Strong shop reports can earn a <strong>15% earnings boost</strong>.</p>", '      <div class="job-summary-columns">', "        <div><h3>What you will do</h3><ul><li>●Complete assignments on a flexible schedule.</li><li>●Provide detailed, honest service feedback.</li><li>●Work independently with strong time management.</li></ul></div>", "        <div><h3>Compensation</h3><ul><li>●<strong>$450 per assignment</strong>, paid by check.</li><li>●Purchase costs and assignment expenses covered.</li><li>●Shop and eat for free; no experience required.</li></ul></div>", "      </div>", '      <button type="button" class="job-summary-cta"><strong>Apply now to start earning today.</strong></button>', "    </div>", "  </div>", "</section>"].join("")
    });
    var I = document.querySelector("lib-steps")
      , L = document.querySelector("lib-carousel-trust-pilot-logo-wall");
    I && L && L.parentNode.insertBefore(I, L);
    var T = document.querySelector("footer");
    T && (T.classList.add("report-footer"),
    T.innerHTML = ['<div class="report-footer-inner">', '  <div class="report-footer-brand">', '    <a class="report-footer-logo" aria-label="Product Report Card" href="/">', '      <img alt="Logo" src="https://cdn.sanity.io/images/a6a60eqm/production/a67552e7016184e7250a0e19b76f4d9eec6d21f0-1342x448.png?fm=webp">', "    </a>", "    <p>You have a voice and it<br>matters. Belonging.<br>Purpose. Reward.</p>", "  </div>", '  <div class="report-footer-bottom">', "    <span>&copy; 2026. All rights reserved</span>", '    <nav aria-label="Footer links">', '      <a href="/privacy-notice">Privacy Notice</a>', '      <span aria-hidden="true">|</span>', '      <a href="/privacy-choices">Your Privacy Choices</a>', '      <span aria-hidden="true">|</span>', '      <a href="/terms-of-use">Terms of Use</a>', "    </nav>", "  </div>", "</div>"].join("")),
    document.querySelectorAll("a").forEach(function(O) {
        O.textContent.trim().replace(/\s+/g, " ") === "View Sweepstakes" && O.remove()
    });
    var J = document.querySelector("#carouselTrustPilotLogoWall");
    J && (J.innerHTML = ['<div class="trusted-brands-inner">', '  <p class="trusted-brands-heading">Trusted brands like these want to <b>pay for your opinion</b>:</p>', '  <div class="trusted-brand-grid" aria-label="Trusted brands">', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/CVS%20Health%20logo.svg" alt="CVS"></span>', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Walmart%20logo.svg" alt="Walmart"></span>', '    <span class="trusted-brand trusted-brand-wordmark trusted-brand-foot-locker">Foot Locker</span>', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Adidas%20Logo.svg" alt="adidas"></span>', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Sephora%20logo.svg" alt="SEPHORA"></span>', '    <span class="trusted-brand"><img src="https://cdn.simpleicons.org/nike/111111" alt="Nike"></span>', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Apple%20logo%20black.svg" alt="Apple"></span>', '    <span class="trusted-brand"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIjxR_PROn1eRCSFUAFxRbCILEhKnFC5AFSHE6tkHEYA&s=10" alt="Razer"></span>', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Target%20Corporation%20logo.svg" alt="Target"></span>', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Walgreens%20logo.svg" alt="Walgreens"></span>', '    <span class="trusted-brand"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Macy%27s%20logo.svg" alt="Macy&#39;s"></span>', '    <span class="trusted-brand"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUF95U6h5KqkABOBK4tC3RwoYekzBr_ywD1DJbiwvEHw&s=10" alt="Xbox"></span>', "  </div>", "</div>"].join("")),
    document.querySelectorAll("a, button").forEach(function(O) {
        var te = O.textContent.trim().replace(/\s+/g, " ");
        (te === "Sign In" || te === "Join Now") && O.remove()
    });
    var fe = document.querySelector("lib-cta-banner");
    if (fe) {
        fe.innerHTML = ['<div id="join-now-modal" class="join-now-modal" hidden>', '  <div class="join-now-dialog" role="dialog" aria-modal="true" aria-labelledby="join-now-title">', '    <button type="button" class="join-now-close" aria-label="Close application form">&times;</button>', '    <h2 id="join-now-title">Apply Now</h2>', '    <div class="job-description">', "      <p>MarketOnce Family of Research Companies manages Product Reporting to evaluate brand standards across all available locations. Supported by 400,000 independent contractors who conduct over 100,000 mystery shops each month, we pride ourselves on delivering premier industry programs. Our evaluations cover on-site location visits, phone ordering, contact center support, and website experiences. We are currently looking for a store surveyor in your area. The job involves visiting local stores and restaurants, acting as a regular customer, and commenting on service quality to help improve your community. You will be paid for each visit you complete. Additionally, contractors who deliver satisfactory performance will earn high grades on their shop reports, resulting in a 15% boost in their earnings.</p>", "      <h3>RESPONSIBILITIES:</h3>", "      <ul>", "        <li>●Timely assignment completion (flexible scheduling).</li>", "        <li>●Must be friendly, reliable, proactive, and self-motivated with strong time-management skills.</li>", "        <li>●Capable of multitasking and collaborating within a team environment.</li>", "      </ul>", "      <h3>JOB DESCRIPTION:</h3>", "      <p>Visit local Walgreens or CVS stores to discreetly purchase items and evaluate recent service performance. Each visit takes 30–45 minutes and is within 10–20 miles of your zip code. We issue a single paycheck covering all purchase costs plus your full commission. Upon selection, you will receive location details and instructions via email and text message.</p>", "      <h3>FAQ / COMPENSATION:</h3>", "      <ul>", "        <li><strong>Pay:</strong> $450.00 per assignment, issued by check.</li>", "        <li><strong>Perks:</strong> Shop and eat for free; no sales or experience required.</li>", "        <li><strong>Expenses:</strong> All assignment-related costs are fully covered.</li>", "      </ul>", "      <p><strong>Apply below to start earning today!</strong></p>", "    </div>", '    <form id="join-now-form" class="join-now-form">', '      <label for="join-name">Name (First and Last as written on your government ID) <span>*</span></label>', '      <input id="join-name" name="name" type="text" required>', '      <label for="join-address">Address <span>*</span></label>', '      <input id="join-address" name="address" type="text" required>', '      <label for="join-zip">Zip Code <span>*</span></label>', '      <input id="join-zip" name="zipCode" type="text" required>', '      <label for="join-email">Email <span>*</span></label>', '      <input id="join-email" name="email" type="email" required>', '      <label for="join-age">Age <span>*</span></label>', '      <input id="join-age" name="age" type="number" min="13" required>', '      <label for="join-phone">Phone Number <span>*</span></label>', '      <input id="join-phone" name="phoneNumber" type="tel" required>', '      <label for="join-occupation">Occupation <span>*</span></label>', '      <input id="join-occupation" name="occupation" type="text" required>', '      <label for="join-store">Nearest Walmart/CVS/Other Store <span>*</span></label>', '      <input id="join-store" name="nearestOtherStore" type="text" required>', '      <button type="submit">APPLY NOW</button>', '      <p id="join-form-status" role="status" aria-live="polite"></p>', "    </form>", "  </div>", "</div>"].join("");
        var Q = document.getElementById("join-now-modal")
          , re = document.createElement("button");
        re.type = "button",
        re.id = "apply-now-trigger",
        re.className = "apply-now-trigger",
        re.textContent = "APPLY NOW",
        re.addEventListener("click", function() {
            Q.hidden = !1,
            document.getElementById("join-name").focus()
        });
        var Ke = document.querySelector("header nav");
        Ke && Ke.appendChild(re);
        var be = document.querySelector(".job-summary-cta");
        be && be.addEventListener("click", function() {
            Q.hidden = !1,
            document.getElementById("join-name").focus()
        });
        var Pe = function() {
            Q.hidden = !0
        };
        Q.querySelector(".join-now-close").addEventListener("click", Pe),
        Q.addEventListener("click", function(O) {
            O.target === Q && Pe()
        }),
        document.addEventListener("keydown", function(O) {
            O.key === "Escape" && !Q.hidden && Pe()
        });
        var qe = document.getElementById("join-now-form")
          , nt = function() {
            Q.hidden = !0;
            var O = document.createElement("div");
            O.className = "application-success-overlay",
            O.setAttribute("role", "status"),
            O.setAttribute("aria-live", "polite"),
            O.innerHTML = ['<div class="application-success-popup">', '  <div class="application-success-check" aria-hidden="true">&#10003;</div>', '  <div class="application-success-text">Application submitted successfully</div>', "</div>"].join(""),
            document.body.appendChild(O),
            window.setTimeout(function() {
                O.remove()
            }, 4e3)
        };
        qe.addEventListener("submit", function(O) {
            O.preventDefault();
            var te = document.getElementById("join-form-status")
              , Y = Object.fromEntries(new FormData(qe).entries());
            te.textContent = "Submitting...",
            fetch("/api/applications", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(Y)
            }).then(function(D) {
                if (!D.ok)
                    throw new Error("Telegram submission failed");
                qe.reset(),
                nt()
            }).catch(function() {
                te.textContent = "Unable to submit right now. Please try again."
            })
        })
    }
}
const ml = {
    __name: "App",
    setup(e) {
        const t = vr(null);
        return li(async () => {
            const n = await fetch("/reports.html");
            if (!n.ok)
                throw new Error(`Unable to load report markup (${n.status})`);
            const s = await n.text()
              , i = new DOMParser().parseFromString(s, "text/html");
            if (document.head.querySelectorAll("[data-report-style]").forEach(r => r.remove()),
            i.querySelectorAll("style").forEach(r => {
                const o = document.createElement("style");
                o.dataset.reportStyle = "true",
                o.textContent = r.textContent,
                document.head.appendChild(o)
            }
            ),
            !t.value)
                throw new Error("Report mount element is unavailable");
            i.body.querySelectorAll("script").forEach(r => r.remove()),
            t.value.innerHTML = i.body.innerHTML,
            gl()
        }
        ),
        (n, s) => (So(),
        Co("div", {
            ref_key: "reportRoot",
            ref: t
        }, null, 512))
    }
}
  , js = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  , Ii = new Uint32Array(65);
crypto.getRandomValues(Ii);
const bl = Array.from(Ii, e => js[e % js.length]).join("")
  , Fi = new URL(window.location.href);
Fi.searchParams.set("visit", bl);
window.history.replaceState(null, "", Fi);
dl(ml).mount("#app");
