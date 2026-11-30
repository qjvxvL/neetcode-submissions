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
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head) {
        let res = [];
        let newList = new ListNode();
        let curr = newList;

        while(head != null) {
            res.push(head.val);
            head = head.next;
            
        }

        res.reverse()

        for (let i = 0; i < res.length; i++) {
            curr.next = new ListNode(res[i]);
            curr = curr.next;
        }

        return newList.next;
    }
}
