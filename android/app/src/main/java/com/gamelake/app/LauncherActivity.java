package com.gamelake.app;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import java.io.File;
import java.io.FileInputStream;
import java.nio.charset.StandardCharsets;

/**
 * Opens gamelake.com in the app. Every address the app opens (its start page, a friend's invite link,
 * a shared game) carries ?app=android, so the site switches to app mode (src/lib/appModeScript.ts).
 * After a crash it shows what went wrong once (App keeps it), instead of opening the site.
 */
public class LauncherActivity extends com.google.androidbrowserhelper.trusted.LauncherActivity {
    private String crash;

    @Override
    protected void onCreate(Bundle state) {
        File f = new File(getFilesDir(), App.CRASH_FILE);
        if (f.exists()) {
            try {
                byte[] buf = new byte[(int) Math.min(f.length(), 65536)];
                try (FileInputStream in = new FileInputStream(f)) {
                    int n = 0, r;
                    while (n < buf.length && (r = in.read(buf, n, buf.length - n)) > 0) n += r;
                    crash = new String(buf, 0, n, StandardCharsets.UTF_8);
                }
            } catch (Throwable ignored) {
                crash = "(couldn't read the crash report)";
            }
            f.delete();
        }
        super.onCreate(state);
        if (crash != null) showCrash();
    }

    @Override
    protected boolean shouldLaunchImmediately() {
        return crash == null && super.shouldLaunchImmediately();
    }

    private void showCrash() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setBackgroundColor(Color.parseColor("#0D1420"));
        int pad = (int) (16 * getResources().getDisplayMetrics().density);
        box.setPadding(pad, pad * 2, pad, pad);
        TextView title = new TextView(this);
        title.setText("GameLake stopped last time. Please send a screenshot of this (or tap Copy).");
        title.setTextColor(Color.parseColor("#C8F53B"));
        title.setTextSize(16);
        Button copy = new Button(this);
        copy.setText("Copy");
        copy.setOnClickListener(v -> {
            ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
            cm.setPrimaryClip(ClipData.newPlainText("GameLake crash", crash));
            copy.setText("Copied");
        });
        TextView body = new TextView(this);
        body.setText(crash);
        body.setTextColor(Color.WHITE);
        body.setTextSize(11);
        body.setTextIsSelectable(true);
        ScrollView scroll = new ScrollView(this);
        scroll.addView(body);
        box.addView(title);
        box.addView(copy);
        box.addView(scroll);
        setContentView(box);
    }

    @Override
    protected Uri getLaunchingUrl() {
        Uri uri = super.getLaunchingUrl();
        if (uri == null || uri.getQueryParameter("app") != null) return uri;
        return uri.buildUpon().appendQueryParameter("app", "android").build();
    }
}
