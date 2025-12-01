import { defineConfig } from '@toned/core';
import * as ReactAll from 'react';
const { use } = ReactAll;
export default (context) => defineConfig({
    getTokens() {
        return use(context);
    },
});
//# sourceMappingURL=config.19.js.map