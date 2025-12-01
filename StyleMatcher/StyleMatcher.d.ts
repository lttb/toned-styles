type StyleValue = string | number | number;
type StyleObject = Record<string, StyleValue>;
type StyleRules = Record<string, StyleObject>;
interface NestedStyleRules {
    [selector: string]: any;
}
type ModValue = string;
type PropertyMap = {
    [key: string]: {
        [value: string]: number;
    };
};
type SchemeConfig = {
    [key: string]: Set<string>;
};
type RulesList = {
    [key: string]: {
        rule: any;
    };
};
type InteractionList = Record<string, Record<string, boolean>>;
type Config = {
    scheme: SchemeConfig;
    list: RulesList;
};
type MatcherScheme = Record<string, Set<ModValue>>;
type MatcherList = Record<string, {
    rule: StyleRules;
}>;
export declare class StyleMatcher<Schema extends NestedStyleRules = NestedStyleRules> {
    #private;
    propertyBits: PropertyMap;
    compiledRules: Array<{
        bitMask: number;
        bitValue: number;
        original: string;
        rule: any;
    }>;
    useAtPrefix: boolean;
    scheme: MatcherScheme;
    list: MatcherList;
    interactions: InteractionList;
    elementSet: Set<string>;
    bits: Array<[string, PropertyMap[string]]>;
    cache: Map<number, any>;
    constructor(rules: NestedStyleRules);
    private flattenRules;
    private parseSelector;
    private parseAtSelector;
    compile(config: Config): void;
    private getMask;
    getPropsBits(props: Partial<Schema>): number;
    match(props: Partial<Schema & Record<`${string}:${string}`, boolean> & Record<`@${string}.${string}`, boolean>>): any;
    isEqual(elementKey: string, style1: any, style2: any): boolean;
}
export {};
//# sourceMappingURL=StyleMatcher.d.ts.map