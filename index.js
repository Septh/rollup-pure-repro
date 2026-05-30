import lib from 'lib'

export function fn(val) {
    const ret = lib.func(val)
    ret.foo.forEach((thing, i) => ret.foo[i] = lib.func(thing))
    return ret
}

export function fn1(val) {
    const ret = /*#__PURE__*/lib.func2(val)
    ret.foo.forEach((thing, i) => ret.foo[i] = /*#__PURE__*/lib.func2(thing))
    return ret
}

export function fn2(val) {
    const ret = lib.func(val)
    for (let i = 0; i < ret.foo.length; i++)
        ret.foo[i] = lib.func(ret.foo[i])
    return ret
}

export function fn3(val) {
    const ret = lib.func(val)
    ret.foo = ret.foo.map(x => lib.func(x))
    return ret
}

export function fn4(val) {
    const ret = lib.func(val)
    ret.foo = ret.foo.map(lib.func)
    return ret
}
