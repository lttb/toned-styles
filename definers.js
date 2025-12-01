import { getConfig } from "./config.js";
import { createStylesheet } from "./StyleSheet/StyleSheet.js";
import { SYMBOL_REF, } from "./types.js";
export const SYMBOL_STYLE = Symbol();
export const SYMBOL_ACCESS = Symbol();
export function defineToken(config) {
    return config;
}
export function defineUnit(resolver) {
    return resolver;
}
export function defineSystem(system, config) {
    const ref = {
        // TODO: separate system from config
        system: { ...system, ...config },
        config,
        t: (...values) => {
            const value = values.reduce((acc, v) => Object.assign(acc, SYMBOL_STYLE in v ? v[SYMBOL_STYLE] : v), {});
            if (SYMBOL_REF in value) {
                return value;
            }
            const result = {
                [SYMBOL_REF]: ref,
                [SYMBOL_STYLE]: value,
                [SYMBOL_ACCESS]: { ref, value },
                get style() {
                    const config = getConfig();
                    const tokens = config.getTokens();
                    return ref.exec({ tokens, useClassName: config.useClassName }, value)
                        .style;
                },
                get className() {
                    const config = getConfig();
                    const tokens = config.getTokens();
                    return ref.exec({ tokens, useClassName: config.useClassName }, value)
                        .className;
                },
            };
            // biome-ignore lint/suspicious/noExplicitAny: ignore
            return result;
        },
        stylesheet: ((rules) => {
            return createStylesheet(ref, rules);
        }),
        exec: (config, tokenStyle) => {
            return Object.entries(tokenStyle).reduce((acc, [k, v]) => {
                if (!v)
                    return acc;
                if (k[0] === ':') {
                    return acc;
                }
                if (k[0] === '$') {
                    return acc;
                }
                if (k === 'style') {
                    Object.assign(acc.style, v);
                    return acc;
                }
                // TODO: should be a classname key?
                if (k === 'className') {
                    acc.className ??= '';
                    acc.className += ` ${v}`;
                    return acc;
                }
                if (config.useClassName && system[k]?.values.includes(v)) {
                    acc.className ??= '';
                    acc.className += ` ${k}_${v}`;
                    return acc;
                }
                Object.assign(acc.style, system[k]?.resolve(v, config.tokens));
                return acc;
            }, { style: {}, className: '_' });
        },
    };
    return ref;
}
//# sourceMappingURL=definers.js.map