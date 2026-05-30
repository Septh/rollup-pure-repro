import lib from 'lib';

function fn0(val) {
    const ret = lib.func(val);
    return ret
}

function fn1(val) {
    const ret = /*#__PURE__*/lib.func2(val);
    ret.foo.forEach((thing, i) => ret.foo[i] = /*#__PURE__*/lib.func2(thing));
    return ret
}

function fn2(val) {
    const ret = lib.func(val);
    for (let i = 0; i < ret.foo.length; i++)
        ret.foo[i] = lib.func(ret.foo[i]);
    return ret
}

function fn3(val) {
    const ret = lib.func(val);
    ret.foo = ret.foo.map(x => lib.func(x));
    return ret
}

function fn4(val) {
    const ret = lib.func(val);
    ret.foo = ret.foo.map(lib.func);
    return ret
}

export { fn0, fn1, fn2, fn3, fn4 };
