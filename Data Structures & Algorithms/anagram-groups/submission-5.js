class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let myGroup = {};


        for (let i = 0; i < strs.length; i++) {
            let key = strs[i].split("").sort().join("")

            if (!myGroup[key]) {
                myGroup[key] = [];
            }
            myGroup[key].push(strs[i]);
        }

        return Object.values(myGroup);
    }
}
