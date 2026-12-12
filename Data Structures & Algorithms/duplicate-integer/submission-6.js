class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        for (let i = 1; i < nums.length; i++) {
            for (let j = 0; j < i; j++) {
                if(nums[i] == nums[j] && i != j) {
                    return true
                } 
            }
        }
        return false;
    }
}
