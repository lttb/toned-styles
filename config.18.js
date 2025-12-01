import { defineConfig } from '@toned/core';
import * as ReactAll from 'react';
const React = ReactAll;
export default (context) => defineConfig({
    getTokens() {
        // @ts-expect-error
        return React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED?.ReactCurrentDispatcher.current?.readContext(context);
    },
});
//# sourceMappingURL=config.18.js.map