class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let result = {};
        let check = 0;
        for (const item of nums) {
            result[item] = (result[item] || 0) + 1;
        }
        let listedElements = Object.entries(result)
        .sort((a, b) => b[1] - a[1])
        .map(pair => pair[0]);

        let finalResult = [];
        for (let i = 0; i < k; i++) {
            finalResult.push(listedElements[i])
        }
        return finalResult;
    } 
}
