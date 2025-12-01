import { type TokenConfig, type TokenSystem, type Tokens } from './types.ts';
export declare const SYMBOL_STYLE: unique symbol;
export declare const SYMBOL_ACCESS: unique symbol;
export type { TokenSystem };
export declare function defineToken<const Values extends readonly any[], Result extends {}>(config: TokenConfig<Values, Result>): TokenConfig<Values, Result>;
export declare function defineUnit<T>(resolver: (value: T, tokens: Tokens) => number | string | undefined): (value: T, tokens: Tokens) => number | string | undefined;
type Breakpoints<O> = {
    __breakpoints: O;
};
export declare function defineSystem<const S extends Record<string, TokenConfig<any, any>>, const C extends {
    breakpoints?: Breakpoints<any>;
}>(system: S, config?: C): TokenSystem<S, C>;
//# sourceMappingURL=definers.d.ts.map