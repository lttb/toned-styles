import { getConfig } from "../config.js";
import { StyleMatcher } from "../StyleMatcher/StyleMatcher.js";
import { SYMBOL_INIT, SYMBOL_REF, } from "../types.js";
import { initMedia } from "./initMedia.js";
import { unitlessNumbers } from "./unitlessNumbers.js";
const setStyles = (curr, styleObject) => {
    if (!curr)
        return;
    // TODO: move to config
    if (curr.setNativeProps) {
        // TODO: how to merge with existing styles?
        curr.setNativeProps({ style: styleObject.style });
    }
    else {
        if (styleObject.style) {
            // can't remove style completely as element might styles from other sources
            // curr.removeAttribute('style');
            const result = {};
            for (const key in styleObject.style) {
                const v = styleObject.style[key];
                if (typeof v === 'number' && !unitlessNumbers.has(key)) {
                    result[key] = v + 'px';
                }
                else {
                    result[key] = v;
                }
            }
            Object.assign(curr.style, result);
        }
        if (styleObject.className) {
            // TODO: handle existing classnames (not from toned)
            curr.className = styleObject.className;
        }
    }
};
export function createStylesheet(ref, rules) {
    class LocalBase extends Base {
    }
    Object.entries(rules).forEach(([elementKey, _elementRule]) => {
        Object.defineProperty(LocalBase.prototype, elementKey, {
            get() {
                const result = this.config.getProps.call(this, elementKey);
                return result;
            },
        });
    });
    return Object.assign({
        [SYMBOL_REF]: ref,
        [SYMBOL_INIT]: (config, modsState) => {
            return new LocalBase({
                // TODO: fix types
                ref: ref,
                rules,
                config,
                modsState,
            });
        },
    });
}
export class Base {
    config;
    ref;
    rules;
    tokens;
    state;
    stateCache;
    refs;
    matcher;
    modsState;
    modsStyle;
    modsStylePrev;
    interactiveState = {};
    constructor({ ref, rules, config, modsState, }) {
        this.config = config ?? getConfig();
        this.ref = ref;
        this.rules = rules;
        this.tokens = this.config.getTokens();
        this.state = {};
        this.stateCache = {};
        this.refs = {};
        this.matcher = new StyleMatcher(rules);
        const mediaEmitter = initMedia(this.ref);
        // TODO: think about perf improvements
        this.modsState = {
            ...modsState,
            ...mediaEmitter.data,
        };
        // this.modsStyle = this.matcher.match(this.modsState)
        this.matchStyles();
        mediaEmitter.sub(() => {
            this.applyState(mediaEmitter.data || {});
        });
        // console.log(this.matcher.list)
    }
    // mergeStyles(a: StyleDecl, b?: StyleDecl) {
    // 	const style: StyleDecl = {}
    //
    // 	for (const key in a) {
    // 		style[key] = Object.assign({}, a[key], b?.[key])
    // 	}
    //
    // 	return style
    // }
    // getInteractionState(key: ElementKey) {
    // 	const {
    // 		base,
    // 		':hover': hover,
    // 		':focus': focus,
    // 		':active': active,
    // 	} = this.state[key]
    //
    // 	return +base | (+hover << 1) | (+focus << 2) | (+active << 3)
    // }
    matchStyles() {
        this.modsStylePrev = this.modsStyle;
        this.modsStyle = this.matcher.match(this.modsState);
    }
    getCurrentStyle(key) {
        const result = this.applyTokens(this.modsStyle[key]);
        return result;
    }
    applyTokens(value) {
        return this.ref.exec({ tokens: this.tokens, useClassName: this.config.useClassName }, value);
    }
    applyElementStyles() {
        this.matcher.elementSet.forEach((elementKey) => {
            if (this.matcher.isEqual(elementKey, this.modsStylePrev, this.modsStyle)) {
                return;
            }
            setStyles(this.refs[elementKey], this.getCurrentStyle(elementKey));
        });
    }
    applyState(modsState) {
        Object.assign(this.modsState, modsState);
        this.matchStyles();
        this.applyElementStyles();
    }
    setOn = (elementKey, pseudo, onIn, onOut) => {
        return {
            [onIn]: () => {
                this.applyState({
                    [`${elementKey}${pseudo}`]: true,
                });
            },
            [onOut]: () => {
                this.applyState({
                    [`${elementKey}${pseudo}`]: false,
                });
            },
        };
    };
}
//# sourceMappingURL=StyleSheet.js.map