import { type ModType, type Stylesheet, type TokenStyle, type TokenStyleDeclaration } from '@toned/core/types.js';
type UseStylesResult<S extends TokenStyleDeclaration, T extends Record<string, TokenStyle<S>>> = {
    [k in keyof T]: Record<never, never> & {
        style?: any;
    };
};
export declare function useStyles<S extends TokenStyleDeclaration, T extends Record<string, TokenStyle<S>>, M extends ModType = never>(stylesheet: Stylesheet<S, T, M>): UseStylesResult<S, T>;
export declare function useStyles<S extends TokenStyleDeclaration, T extends Record<string, TokenStyle<S>>, M extends ModType>(stylesheet: Stylesheet<S, T, M>, state: NoInfer<M>): UseStylesResult<S, T>;
export {};
//# sourceMappingURL=index.d.ts.map