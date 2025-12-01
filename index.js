import { getConfig } from '@toned/core/config.js';
import { SYMBOL_INIT, } from '@toned/core/types.js';
import { useRef } from 'react';
export function useStyles(stylesheet, state) {
    const ref = useRef(null);
    if (ref.current?.stylesheet !== stylesheet) {
        const config = getConfig();
        ref.current = {
            stylesheet,
            state,
            result: stylesheet[SYMBOL_INIT](config, state),
        };
    }
    if (ref.current?.state !== state) {
        // @ts-expect-error hidden API
        ref.current.result.applyState(state);
    }
    return ref.current?.result;
}
//# sourceMappingURL=index.js.map