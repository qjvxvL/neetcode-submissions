class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        const seen = new Map();

        for (let i = 0; i < numbers.length; i++) {
            const current = numbers[i];
            const complement = target - current;

            if (seen.has(complement)) {
                return [seen.get(complement) + 1, i + 1];
            }
            seen.set(current, i)

        }
        return [];
    }
}
