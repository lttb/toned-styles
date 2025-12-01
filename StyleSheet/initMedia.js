// TODO: move to configuration
export const initMedia = ({ config, }) => {
    const w = typeof window === 'undefined' ? null : window;
    const medias = Object.fromEntries(Object.entries(config?.breakpoints?.__breakpoints ?? {}).map(([key, value]) => [key, w?.matchMedia(`(min-width: ${value}px)`)]));
    const mediaEmitter = new Emitter(Object.fromEntries(Object.entries(medias).map(([key, value]) => [key, value?.matches])));
    // NOTE: have to use `addListener` for expo-media compat
    Object.entries(medias).forEach(([key, value]) => {
        // has to use deprecated `addListener` for expo compat
        value?.addListener((e) => {
            mediaEmitter.emit({ [key]: e.matches });
        });
    });
    return mediaEmitter;
};
class Emitter {
    data;
    listeners = new Set();
    constructor(data) {
        this.data = data;
    }
    emit(data) {
        Object.assign(this.data, data);
        this.listeners.forEach((cb) => {
            cb(data);
        });
    }
    sub(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }
}
//# sourceMappingURL=initMedia.js.map