package org.example;

// ListMakers.java
import java.lang.ref.ReferenceQueue;
import java.lang.ref.WeakReference;

public class ListMakers {

    /** Membuat linked list lokal TIDAK mengembalikan head (tidak escape).
     *  Mengembalikan WeakReference ke head untuk diuji dari luar. */
    public static WeakReference<Node> createDanglingListReturnWeakRef(int n, ReferenceQueue<Object> q) {
        Node head = null;
        for (int i = 0; i < n; i++) {
            Node nn = new Node(i);
            nn.next = head;
            head = nn;
        }
        // Kembalikan hanya WeakReference, referensi kuat (head) tetap lokal.
        return new WeakReference<>(head, q);
    }

    /** Membuat linked list dan MENGEMBALIKAN head (escape). */
    public static Node createEscapingList(int n) {
        Node head = null;
        for (int i = 0; i < n; i++) {
            Node nn = new Node(i);
            nn.next = head;
            head = nn;
        }
        return head; // escape via return
    }
}
