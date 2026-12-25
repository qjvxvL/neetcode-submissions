class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let result = new Map();

        for (let i = 0; i < numbers.length; i++) {
            let current = numbers[i];
            let complement = target - current;

            if (result.has(complement)) {
                return [result.get(complement) + 1, i + 1];
            }
            result.set(current, i)
        }
        return [];
    }
}
