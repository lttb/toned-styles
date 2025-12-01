import { defineConfig } from '@toned/core';
import reactConfig from "./config.js";
function getProps(elementKey) {
    const ref = (current) => {
        this.refs[elementKey] = current;
    };
    if (this.matcher.interactions[elementKey]) {
        return {
            ref,
            style: (state) => {
                const interactiveState = {
                    ':hover': state.hovered,
                    ':active': state.pressed,
                    ':focus': state.focused,
                };
                if (!this.interactiveState[elementKey]) {
                    this.interactiveState[elementKey] = interactiveState;
                    return this.getCurrentStyle(elementKey);
                }
                this.interactiveState[elementKey] = interactiveState;
                Object.assign(this.modsState, {
                    [`${elementKey}:hover`]: state.hovered,
                    [`${elementKey}:focus`]: state.focused,
                    [`${elementKey}:active`]: state.pressed,
                });
                this.matchStyles();
                this.applyElementStyles();
            },
        };
    }
    return {
        ref,
        ...this.getCurrentStyle(elementKey),
    };
}
export default defineConfig({
    ...reactConfig,
    getProps,
});
//# sourceMappingURL=react-native.js.map