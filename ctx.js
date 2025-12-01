import { createContext } from 'react';
export const defineContext = (tokens) => new Proxy(tokens, {
    get(_target, prop) {
        return `var(--${prop})`;
    },
});
export const TokensContext = createContext(defineContext({}));
//# sourceMappingURL=ctx.js.map