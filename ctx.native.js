import { createContext } from 'react';
export const defineContext = (tokens) => new Proxy(tokens, {
    get(_target, prop) {
        const value = _target[prop];
        if (typeof value !== 'string') {
            return value;
        }
        if (value.startsWith('var')) {
            return _target[value.slice(6, -1)];
        }
        if (value.includes('px')) {
            return Number.parseInt(value, 10);
        }
        return value;
    },
});
export const TokensContext = createContext(defineContext({}));
//# sourceMappingURL=ctx.native.js.map