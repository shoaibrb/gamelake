package com.gamelake.app;

import android.net.Uri;

/**
 * Opens gamelake.com in the app. Every address the app opens (its start page, a friend's invite link,
 * a shared game) carries ?app=android, so the site switches to app mode (src/lib/appModeScript.ts).
 */
public class LauncherActivity extends com.google.androidbrowserhelper.trusted.LauncherActivity {
    @Override
    protected Uri getLaunchingUrl() {
        Uri uri = super.getLaunchingUrl();
        if (uri == null || uri.getQueryParameter("app") != null) return uri;
        return uri.buildUpon().appendQueryParameter("app", "android").build();
    }
}
