import { camelToKebab } from "./utils.js";
export function getStyleNodeById(id) {
    if (typeof document === 'undefined') {
        // support virtual stylesheet
        return null;
    }
    let node = document.getElementById(id);
    if (!node) {
        node = document.createElement('style');
        node.id = id;
        document.head.appendChild(node);
    }
    return node;
}
const tokens = new Proxy({}, {
    get(_target, prop) {
        return `var(--${prop})`;
    },
});
export function generate({ breakpoints, ...system }) {
    let styles = '';
    if (breakpoints) {
        const bpValues = breakpoints.__breakpoints;
        const PSEUDO_STATES = ['hover', 'focus', 'active'];
        let rootRule = '';
        let rules = '';
        PSEUDO_STATES.forEach((pseudo) => {
            const name = `--toned_${pseudo}`;
            rootRule += `${name}: initial;`;
            // make it work as expected with nested elements
            rules += `._:${pseudo} {${name}: ;} ._:${pseudo} ._ {${name}: initial;} ._:${pseudo} ._:${pseudo} {${name}: ;}`;
        });
        for (const [key, value] of Object.entries(bpValues)) {
            const varName = `--media-${camelToKebab(key).replace('@', '')}`;
            rootRule += `${varName}: initial;`;
            rules += `@media (min-width: ${value}px) { ${varName}: ; }`;
        }
        styles += `html {${rootRule}}`;
        styles += rules;
    }
    // handle custom tokens
    for (const key in system) {
        const token = system[key];
        if (!token)
            continue;
        token.values.forEach((value) => {
            if (value instanceof Number || value instanceof String) {
                // TODO: support dynamic placeholders
                return;
            }
            const result = token.resolve(value, tokens);
            if (!result)
                return;
            let cssRule = '';
            for (const cssProp in result) {
                cssRule += `${camelToKebab(cssProp)}:${result[cssProp]};`;
            }
            const ruleKey = `${key}_${value}`;
            cssRule = `.${ruleKey}{${cssRule}}`;
            styles += cssRule;
        });
    }
    return styles;
}
export function inject(system) {
    const sheet = getStyleNodeById('toned/main');
    if (!sheet) {
        return;
    }
    const styles = generate(system);
    sheet.innerHTML = styles;
}
//# sourceMappingURL=dom.js.map