class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
       let result = new Map();

    for (let i = 0; i <= nums.length; i++) {
        result[nums[i]] = (result[nums[i]] || 0) + 1; 
    }

    let listedElements = Object.entries(result);
    let newResult = listedElements.sort((a, b) => b[1] - a[1]).map(a => Number(a[0]));

    let finalResult = [];
    for (let i = 0; i < k; i++) {
        finalResult.push(newResult[i])
    }
    return finalResult;
    }
}
