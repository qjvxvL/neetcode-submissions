class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
      return strs.map(str =>`${str.length}:${str}`).join("");
    }


    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let result = [];
        for (let i = 0; i < str.length; i++) {
            const colon = str.indexOf(":", i);
            const len = parseInt(str.slice(i, colon));
            result.push(str.slice(colon + 1, colon + 1 + len))
            i = colon + len
        }
        return result
    }
}
