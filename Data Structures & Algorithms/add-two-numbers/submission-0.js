/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
         let myNewNode = new ListNode();
    let temp = myNewNode;
    let carry = 0;
    let total = 0;

    while (l1 || l2 || carry) {
        total = carry;

        if (l1) {
            total += l1.val;
            l1 = l1.next;
        }

        if (l2) {
            total += l2.val;
            l2 = l2.next;
        }
        carry = Math.floor(total / 10)

        let resultNode = total % 10
        let addedNode = new ListNode(resultNode);
        temp.next = addedNode
        temp = temp.next;
        
    }
    return myNewNode.next;
    }
}
