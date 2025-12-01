import type { TokenStyleDeclaration, TokenSystem } from '../types.ts';
export declare const initMedia: <S extends TokenStyleDeclaration>({ config, }: TokenSystem<S>) => Emitter<Partial<Record<string, boolean>>>;
declare class Emitter<T extends Record<string, any>> {
    data: T;
    private listeners;
    constructor(data: T);
    emit(data: Partial<T>): void;
    sub(listener: (data: Partial<T>) => void): () => boolean;
}
export {};
//# sourceMappingURL=initMedia.d.ts.map