package org.example;

// SingleLinkedList.java
public class SingleLinkedList {
    Node head;   // pointer ke awal list

    // 1) insertAtEnd: O(n)
    public void insertAtEnd(int data) {
        Node n = new Node(data);
        if (head == null) {
            head = n;
            return;
        }
        Node cur = head;
        while (cur.next != null){
            System.out.println(cur.data);
            cur = cur.next;
        }
        cur.next = n;
    }

    // 2) insertAtBeginning: O(1)
    public void insertAtBeginning(int data) {
        Node n = new Node(data);
//        System.out.println(head.data);
        n.next = head;
        head = n;
    }

    // 3) deleteByValue: hapus kemunculan pertama, O(n)
    public boolean deleteByValue(int data) {
        if (head == null) return false;

        if (head.data == data) {
            head = head.next;         // biarkan node lama tak ter-referensi -> GC
            return true;
        }
        Node prev = head, cur = head.next;
        while (cur != null) {
            if (cur.data == data) {
                prev.next = cur.next; // putuskan referensi ke cur -> GC
                return true;
            }
            prev = cur;
            cur = cur.next;
        }
        return false;
    }

    // 4) display: cetak dari head ke tail
    public void display() {
        Node cur = head;
        StringBuilder sb = new StringBuilder();
        while (cur != null) {
            sb.append(cur.data);
            if (cur.next != null) sb.append(" -> ");
            cur = cur.next;
        }
        System.out.println(sb.toString());
    }
}
