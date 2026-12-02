class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let result = [];
        for (let i = 1; i < nums.length; i++) {
            for (let j = 0; j < i; j++) {
                if (nums[i] + nums[j] == target) {
                    result.push(j);
                    result.push(i);
                }
            }
        }
        return result;
    }
}
