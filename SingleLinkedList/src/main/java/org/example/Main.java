package org.example;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    static void main() {
        SingleLinkedList list = new SingleLinkedList();
        list.insertAtBeginning(3);      // 3
        list.insertAtEnd(5);            // 3 -> 5
        list.insertAtBeginning(1);      // 1 -> 3 -> 5
        list.display();
        list.deleteByValue(3);          // 1 -> 5
        list.display();
    }
}
