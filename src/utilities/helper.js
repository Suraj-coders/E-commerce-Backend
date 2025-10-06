export default class Helper {

    static clearSearch(obj) {
        for (const [key, value] of Object.entries(obj)) {
            if (typeof value === "object") {
                Helper.clearSearch(value); // Corrected recursive call
            } else {
                if (typeof value === 'undefined' || (typeof value === 'string' && value.length < 1)) {
                    delete obj[key];
                }
            }
        }
    }

    static createDocKey(str) {
        const charPart = str.substring(0, 4);
        let numPart = str.substring(4, str.length);
        numPart = Number(numPart) + 1;
        return charPart + numPart;
    }
}
