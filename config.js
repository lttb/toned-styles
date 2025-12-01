const SYMBOL_CONFIG = Symbol.for('@toned/core/CONFIG');
const customGlobal = globalThis;
customGlobal[SYMBOL_CONFIG] ??= {
    getTokens: () => ({}),
    useClassName: false,
    useMedia: false,
    // TODO
    getProps() {
        return {};
    },
    initRef: () => { },
    initInteraction: () => { },
};
const config = customGlobal[SYMBOL_CONFIG];
export function getConfig() {
    return config;
}
export function setConfig(newConfig) {
    return Object.assign(config, newConfig);
}
export function defineConfig(newConfig) {
    return Object.assign({}, config, newConfig);
}
//# sourceMappingURL=config.js.map