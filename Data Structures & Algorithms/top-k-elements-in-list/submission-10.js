class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let result = {};

        for (let num of nums) {
            result[num] = (result[num] || 0) + 1;
        }
        let listElements = Object.entries(result)
        .sort((a, b) => b[1] - a[1])
        .map(pair => Number(pair[0]));
        console.log(listElements)

        let finalResult = [];
        for (let i = 0; i < k; i++) {
            finalResult.push(listElements[i]);
        }
        return finalResult;

    }
}
