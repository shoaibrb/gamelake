package com.gamelake.app;

import com.google.androidbrowserhelper.trusted.NotificationPermissionRequestHandler;

/** Shows the site's web push (daily reminders) as the app's own notifications and asks for the permission. */
public class DelegationService extends com.google.androidbrowserhelper.trusted.DelegationService {
    @Override
    public void onCreate() {
        super.onCreate();
        registerExtraCommandHandler(new NotificationPermissionRequestHandler());
    }
}
