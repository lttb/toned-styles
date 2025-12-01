import { defineConfig } from '@toned/core';
import reactConfig from "./config.js";
function getProps(elementKey) {
    const ref = (current) => {
        this.refs[elementKey] = current;
    };
    if (this.matcher.interactions[elementKey]) {
        return {
            ref,
            ...this.getCurrentStyle(elementKey),
            ...this.setOn(elementKey, ':hover', 'onMouseOver', 'onMouseOut'),
            ...this.setOn(elementKey, ':active', 'onMouseDown', 'onMouseUp'),
            ...this.setOn(elementKey, ':focus', 'onBlur', 'onFocus'),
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
//# sourceMappingURL=react-web.js.map