package com.davedupax.offlinepos;

import android.provider.Settings;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "DeviceIdentity")
public class DeviceIdentityPlugin extends Plugin {

    @PluginMethod
    public void getId(PluginCall call) {
        String androidId = Settings.Secure.getString(
            getContext().getContentResolver(),
            Settings.Secure.ANDROID_ID
        );

        if (androidId == null || androidId.isEmpty()) {
            call.reject("Unable to retrieve Android Device ID.");
            return;
        }

        JSObject result = new JSObject();
        result.put("id", "MRPOS-" + androidId.toUpperCase());
        call.resolve(result);
    }
}
