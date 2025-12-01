// required for types portability
export const sym = (name) => Symbol.for(`@toned/core/${name}`);
const camelToKebabRe = /([a-z0-9]|(?=[A-Z]))([A-Z])/g;
export function camelToKebab(str) {
    return str.replace(camelToKebabRe, '$1-$2').toLowerCase();
}
//# sourceMappingURL=utils.js.map