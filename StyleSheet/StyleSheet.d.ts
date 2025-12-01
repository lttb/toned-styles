import { StyleMatcher } from '../StyleMatcher/StyleMatcher.ts';
import { type Config, type ModType, type StylesheetValue, type TokenStyleDeclaration, type TokenSystem, type Tokens } from '../types.ts';
type PseudoState = ':hover' | ':focus' | ':active';
type AnyValue = any;
type Ref = AnyValue;
type State = Record<string, Record<PseudoState | 'base', boolean>>;
type ElementKey = string;
type ElementStyle = AnyValue;
type AppliedStyle = AnyValue;
type StyleDecl = Record<ElementKey, ElementStyle>;
type ModState = AnyValue;
export declare function createStylesheet<S extends TokenStyleDeclaration, Mods extends ModType, T>(ref: TokenSystem<S>, rules: StylesheetValue<S, Mods, T>): any;
type BaseRef = TokenSystem<TokenStyleDeclaration>;
type BaseRules = StylesheetValue<AnyValue, AnyValue, AnyValue>;
export declare class Base {
    config: Config;
    ref: BaseRef;
    rules: BaseRules;
    tokens: Tokens;
    state: State;
    stateCache: Record<ElementKey, Map<number, AppliedStyle>>;
    refs: Record<ElementKey, Ref>;
    matcher: StyleMatcher;
    modsState: ModState;
    modsStyle: StyleDecl;
    modsStylePrev: StyleDecl;
    interactiveState: Record<string, Record<string, boolean>>;
    constructor({ ref, rules, config, modsState, }: {
        ref: BaseRef;
        rules: BaseRules;
        config?: Config;
        modsState?: ModState;
    });
    matchStyles(): void;
    getCurrentStyle(key: ElementKey): any;
    applyTokens(value: ElementStyle): AppliedStyle;
    applyElementStyles(): void;
    applyState(modsState: ModState): void;
    setOn: (elementKey: ElementKey, pseudo: PseudoState, onIn: string, onOut: string) => {
        [x: string]: () => void;
    };
}
export {};
//# sourceMappingURL=StyleSheet.d.ts.map