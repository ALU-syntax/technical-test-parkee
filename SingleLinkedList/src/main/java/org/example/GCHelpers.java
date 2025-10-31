package org.example;

import java.lang.ref.ReferenceQueue;
import java.lang.ref.WeakReference;
import java.time.Duration;

public class GCHelpers {
    /** Minta GC lalu tunggu referensi masuk ke ReferenceQueue (maks timeout). */
    public static boolean awaitCleared(WeakReference<?> ref,
                                       ReferenceQueue<Object> q,
                                       Duration timeout) throws InterruptedException {
        long deadline = System.nanoTime() + timeout.toNanos();

        while (System.nanoTime() < deadline) {

            System.gc();     // minta GC (tidak dijamin, tapi praktiknya cukup)
            System.runFinalization();
            System.out.println(ref.get());
            if (q.poll() != null || ref.get() == null) return true;
            Thread.sleep(10);
        }
        return ref.get() == null;
    }
}
