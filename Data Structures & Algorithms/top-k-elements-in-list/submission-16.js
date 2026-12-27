class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
       let result = {};
       let realResult = [];
       for (let num of nums) {
            result[num] = (result[num] || 0) + 1;

       } 
       let listedElements = Object.entries(result).sort((a, b) => b[1] - a[1]).map(a => Number(a[0]));

       for (let i = 0; i < k; i++) {
            realResult.push(listedElements[i]);
       }

       return realResult;

    }
}
