const WILDCARD = '*';
export class StyleMatcher {
    propertyBits = {};
    compiledRules = [];
    useAtPrefix;
    scheme;
    list;
    interactions;
    elementSet;
    bits;
    cache = new Map();
    constructor(rules) {
        const { scheme, list, interactions, elementSet } = this.flattenRules(rules);
        this.elementSet = elementSet;
        this.interactions = interactions;
        this.scheme = scheme;
        this.list = list;
        this.useAtPrefix = false;
        // console.dir(list, { depth: null })
        this.compile({ scheme, list });
        this.bits = Object.entries(this.propertyBits);
    }
    flattenRules(rules) {
        const elementSet = new Set();
        const interactions = {};
        const list = {};
        const scheme = {};
        const modIndex = new Map();
        const traverseMod = (selector, mod, modValue, rule, propPrefix) => {
            scheme[mod] ??= new Set();
            scheme[mod].add(modValue);
            const nextMap = new Map(selector);
            nextMap.set(mod, modValue);
            traverse(nextMap, rule, propPrefix);
        };
        const processElementRule = (elementKey, rule) => {
            const currentRule = {};
            for (const ruleKey in rule) {
                if (ruleKey[0] === '$') {
                    const elementKey = ruleKey.replace(/^\$/, '');
                    currentRule[elementKey] = rule[ruleKey];
                }
                else {
                    currentRule[elementKey] ??= {};
                    currentRule[elementKey][ruleKey] = rule[ruleKey];
                }
            }
            return currentRule;
        };
        const traverseElement = (selector, elementKey, elementRule, propPrefix = '') => {
            const result = {};
            elementSet.add(elementKey);
            Object.keys(elementRule).forEach((key) => {
                if (key[0] === ':') {
                    const mod = `${elementKey}${key}`;
                    const modValue = 'true';
                    interactions[elementKey] ??= {};
                    interactions[elementKey][key] = true;
                    const currentRule = processElementRule(elementKey, elementRule[key]);
                    traverseMod(selector, mod, modValue, currentRule);
                }
                else if (key[0] === '[') {
                    const [mod, modValue] = this.parseSelector(key);
                    const currentRule = processElementRule(elementKey, elementRule[key]);
                    traverseMod(selector, mod, modValue, currentRule);
                }
                else if (key[0] === '@') {
                    const [mod, modValue] = this.parseAtSelector(key);
                    const currentRule = processElementRule(elementKey, elementRule[key]);
                    traverseMod(selector, mod, modValue, currentRule, this.useAtPrefix ? `${mod}_${modValue}_` : undefined);
                }
                else {
                    result[propPrefix + key] = elementRule[key];
                }
            });
            return result;
        };
        const traverse = (selector, node, propPrefix) => {
            const selectorRule = Object.create(null);
            selector.forEach((_value, key) => {
                if (!modIndex.has(key)) {
                    modIndex.set(key, modIndex.size);
                }
            });
            const listKey = Array.from(modIndex.keys())
                .map((key) => {
                return `${key}=${selector.get(key) || WILDCARD}`;
            })
                .join('|');
            list[listKey] ??= { rule: selectorRule };
            Object.assign(list[listKey].rule, selectorRule);
            Object.keys(node).forEach((key) => {
                if (key[0] === '[') {
                    const [mod, modValue] = this.parseSelector(key);
                    traverseMod(selector, mod, modValue, node[key]);
                }
                else if (key[0] === '@') {
                    const [mod, modValue] = this.parseAtSelector(key);
                    traverseMod(selector, mod, modValue, node[key]);
                }
                else {
                    const elementKey = key.replace(/^\$/, '');
                    const elementRule = traverseElement(selector, elementKey, node[key], propPrefix);
                    selectorRule[elementKey] = elementRule;
                }
            });
        };
        traverse(new Map(), rules);
        return { scheme, list, interactions, elementSet };
    }
    parseSelector(selector) {
        const [name, value = '*'] = selector.slice(1, -1).split('=');
        return [name, value];
    }
    parseAtSelector(selector) {
        return [selector, String(true)];
    }
    compile(config) {
        // First, create a mapping of each property:value to a unique bit position
        let bitPosition = 0;
        for (const [property, values] of Object.entries(config.scheme)) {
            this.propertyBits[property] = {};
            for (const value of values) {
                this.propertyBits[property][value] = 1 << bitPosition;
                bitPosition++;
            }
        }
        // Then compile each rule into its bitmask
        for (const [ruleStr, ruleData] of Object.entries(config.list)) {
            if (ruleStr === '')
                continue; // Skip empty rule
            let bitMask = 0;
            let bitValue = 0;
            const conditions = ruleStr.split('|');
            for (const condition of conditions) {
                const [property, value = '*'] = condition.split('=');
                if (value === WILDCARD)
                    continue;
                // TODO: improve unknown properties handling
                if (!(property &&
                    this.propertyBits[property] &&
                    this.propertyBits[property][value] !== undefined))
                    continue;
                const propertyBitValue = this.propertyBits[property][value];
                bitMask |= this.getMask(this.propertyBits[property]);
                bitValue |= propertyBitValue;
            }
            this.compiledRules.push({
                bitMask,
                bitValue,
                original: ruleStr,
                rule: ruleData.rule,
            });
        }
    }
    getMask(valuesMap) {
        let mask = 0;
        for (const value of Object.values(valuesMap)) {
            mask |= value;
        }
        return mask;
    }
    getPropsBits(props) {
        let bits = 0;
        this.bits.forEach((x) => {
            const prop = x[0];
            const value = props[prop];
            // TODO: improve unknown properties handling
            if (!value || x[1][value] === undefined)
                return;
            bits |= x[1][value];
        });
        return bits;
    }
    #elementHash = Symbol.for('@toned/core/StyleMatcher/elementHash');
    #propsBits = Symbol.for('@toned/core/StyleMatcher/propsBits');
    match(props) {
        const propsBits = this.getPropsBits(props);
        if (this.cache.has(propsBits)) {
            return this.cache.get(propsBits);
        }
        // Match against compiled rules
        const result = {};
        for (const elementKey in this.list['']?.rule) {
            result[elementKey] ??= {};
            Object.assign(result[elementKey], this.list[''].rule[elementKey]);
        }
        result[this.#elementHash] = {};
        result[this.#propsBits] = propsBits;
        for (const compiledRule of this.compiledRules) {
            if ((propsBits & compiledRule.bitMask) !== compiledRule.bitValue)
                continue;
            for (const elementKey in compiledRule.rule) {
                result[elementKey] ??= {};
                Object.assign(result[elementKey], compiledRule.rule[elementKey]);
                result[this.#elementHash][elementKey] ^= compiledRule.bitValue;
            }
        }
        this.cache.set(propsBits, result);
        return result;
    }
    isEqual(elementKey, style1, style2) {
        return (style1?.[this.#elementHash]?.[elementKey] ===
            style2?.[this.#elementHash]?.[elementKey]);
    }
}
//# sourceMappingURL=StyleMatcher.js.map