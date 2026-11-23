package com.gamelake.app;

import android.app.Application;
import android.os.Build;
import java.io.File;
import java.io.FileWriter;
import java.io.PrintWriter;

/** Keeps the last crash in a file so the next launch can show it (CrashReport), then lets Android handle it as usual. */
public class App extends Application {
    static final String CRASH_FILE = "last_crash.txt";

    @Override
    public void onCreate() {
        super.onCreate();
        final Thread.UncaughtExceptionHandler previous = Thread.getDefaultUncaughtExceptionHandler();
        Thread.setDefaultUncaughtExceptionHandler((thread, error) -> {
            try (PrintWriter out = new PrintWriter(new FileWriter(new File(getFilesDir(), CRASH_FILE)))) {
                out.println("GameLake " + BuildConfig.VERSION_NAME + " (" + BuildConfig.VERSION_CODE + ")");
                out.println(Build.MANUFACTURER + " " + Build.MODEL + ", Android " + Build.VERSION.RELEASE + " (API " + Build.VERSION.SDK_INT + ")");
                out.println("Thread: " + thread.getName());
                error.printStackTrace(out);
            } catch (Throwable ignored) {
                // nothing more we can do
            }
            if (previous != null) previous.uncaughtException(thread, error);
        });
    }
}
