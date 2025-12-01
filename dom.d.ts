import type { Breakpoints, TokenStyleDeclaration } from './types.ts';
export declare function getStyleNodeById(id: string): HTMLStyleElement | null;
export declare function generate<const s extends TokenStyleDeclaration>({ breakpoints, ...system }: s): string;
export declare function inject<const S extends TokenStyleDeclaration | {
    breakpoints?: Breakpoints<any>;
}>(system: S): void;
//# sourceMappingURL=dom.d.ts.map