// MemoryBehaviorTest.java
import org.example.GCHelpers;
import org.example.Node;
import org.junit.jupiter.api.Test;
import org.example.*;
import org.example.ListMakers;
import static org.junit.jupiter.api.Assertions.*;
import java.util.List;

import java.lang.ref.ReferenceQueue;
import java.lang.ref.WeakReference;
import java.time.Duration;
import java.util.ArrayList;

public class MemoryBehaviorTest {

    @Test
    void nonEscapingList_becomesCollectable() throws Exception {
        ReferenceQueue<Object> q = new ReferenceQueue<>();
        WeakReference<Node> weak = ListMakers.createDanglingListReturnWeakRef(50, q);

        // Setelah method selesai, satu-satunya "jejak" tinggal WeakReference.
        // Harus bisa ter-GC.
        boolean collected = GCHelpers.awaitCleared(weak, q, Duration.ofSeconds(3000));
        assertTrue(collected, "Node head seharusnya ter-koleksi karena tidak escape dari method");
    }

    @Test
    void escapingList_notCollectable_untilStrongRefCleared() throws Exception {
        // List escape via return → ada referensi kuat di sini
        Node head = ListMakers.createEscapingList(50);
        ReferenceQueue<Object> q = new ReferenceQueue<>();
        WeakReference<Node> weak = new WeakReference<>(head, q);

        // Selama masih ada 'head' (strong ref), mestinya TIDAK ter-GC
        System.gc(); System.runFinalization();
        assertNotNull(weak.get(), "Masih reachable karena ada referensi kuat");

        // Putuskan referensi kuat → sekarang eligible
        head = null;

        boolean collected = GCHelpers.awaitCleared(weak, q, Duration.ofSeconds(3));
        assertTrue(collected, "Setelah strong ref di-null-kan, head harus ter-koleksi GC");
    }

    @Test
    void arrayList_slotNulling_makesElementCollectable() throws Exception {
        // Buat objek besar agar "terasa" di GC (opsional, tapi membantu).
        class Big {
            byte[] blob = new byte[2_000_000]; // ~2MB
        }

        List<Big> list = new ArrayList<>();
        for (int i = 0; i < 5; i++) list.add(new Big());

        Big victim = list.get(2);
        ReferenceQueue<Object> q = new ReferenceQueue<>();
        WeakReference<Big> weakVictim = new WeakReference<>(victim, q);

        // Hapus elemen index 2 → ArrayList akan geser & men-null-kan slot terakhir
        list.remove(2);

        // Masih ada ref kuat 'victim' di variabel lokal → belum koleksi
        System.gc();
        System.runFinalization();
        assertNotNull(weakVictim.get(), "Masih ada referensi kuat lokal (victim)");

        // Putuskan referensi kuat lokal
        victim = null;

        // Sekarang harus bisa ter-GC
        boolean collected = GCHelpers.awaitCleared(weakVictim, q, Duration.ofSeconds(5));
        assertTrue(collected, "Setelah tidak ada referensi kuat, objek elemen ArrayList harus ter-koleksi GC");
    }
}
