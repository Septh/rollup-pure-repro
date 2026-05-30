import lib from 'lib'

// ❌ Wrong
export function fn1(val) {
    const ret = lib.func(val)
    ret.foo.forEach((thing, i) => ret.foo[i] = lib.func(thing))
    return ret
}

// ✅ Correct (note: lib.func2 instead of lib.func)
export function fn2(val) {
    const ret = /*#__PURE__*/lib.func2(val)
    ret.foo.forEach((thing, i) => ret.foo[i] = /*#__PURE__*/lib.func2(thing))
    return ret
}

// ✅ Correct
export function fn3(val) {
    const ret = lib.func(val)
    for (let i = 0; i < ret.foo.length; i++)
        ret.foo[i] = lib.func(ret.foo[i])
    return ret
}

// ✅ Correct
export function fn4(val) {
    const ret = lib.func(val)
    ret.foo = ret.foo.map(x => lib.func(x))
    return ret
}

// ✅ Correct
export function fn5(val) {
    const ret = lib.func(val)
    ret.foo = ret.foo.map(lib.func)
    return ret
}
