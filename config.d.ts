import type { Config, Tokens } from './types.ts';
declare const config: Readonly<{
    getTokens: () => Tokens;
    useClassName: boolean;
    useMedia: boolean;
    getProps(this: any, elementKey: string): {};
    initRef: () => void;
    initInteraction: () => void;
}>;
export declare function getConfig(): Config;
export declare function setConfig(newConfig: Partial<typeof config>): Readonly<{
    getTokens: () => Tokens;
    useClassName: boolean;
    useMedia: boolean;
    getProps(this: any, elementKey: string): {};
    initRef: () => void;
    initInteraction: () => void;
}> & Partial<Readonly<{
    getTokens: () => Tokens;
    useClassName: boolean;
    useMedia: boolean;
    getProps(this: any, elementKey: string): {};
    initRef: () => void;
    initInteraction: () => void;
}>>;
export declare function defineConfig(newConfig: Partial<typeof config>): Readonly<{
    getTokens: () => Tokens;
    useClassName: boolean;
    useMedia: boolean;
    getProps(this: any, elementKey: string): {};
    initRef: () => void;
    initInteraction: () => void;
}> & Partial<Readonly<{
    getTokens: () => Tokens;
    useClassName: boolean;
    useMedia: boolean;
    getProps(this: any, elementKey: string): {};
    initRef: () => void;
    initInteraction: () => void;
}>>;
export {};
//# sourceMappingURL=config.d.ts.map