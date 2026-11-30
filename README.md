# Dave Dupax Offline POS — starter project

Responsive offline-first POS starter for Android, tablets, and desktop browsers.

## Included now
- Responsive dashboard and navigation
- Local IndexedDB product inventory
- Product registration with barcode/manual code, name, price, quantity, and optional image
- Inventory list and delete
- Inventory export as UTF-8 CSV (opens in Microsoft Excel)
- Sales cart with manual barcode lookup, editable quantity, remove item, cash and change calculation
- Receipt text settings saved locally
- About page with Vision and Mission placeholder
- Capacitor Android project configuration

## Important unfinished integrations
This is a working starter, **not a finished production APK**. Before real store use, add and test:
- Signed offline license activation and separate administrator license generator
- Camera barcode/QR scanning
- Bluetooth thermal printer integration and receipt formatting
- Stock deduction, sales history, backup/restore, tax/discount rules
- App icon, splash screen, and final privacy/security review

Do not distribute this starter as a secure licensed product yet. A license key must use public-key signatures; never put a shared signing secret inside the app.

## Build Android APK
Install Node.js (18+ recommended) and Android Studio with Android SDK.
1. Extract this ZIP.
2. Open terminal in this folder and run `npm install`
3. Run `npm run build`
4. Run `npx cap add android`
5. Run `npx cap sync android`
6. Run `npx cap open android`
7. In Android Studio, wait for Gradle sync, then Build > Build Bundle(s) / APK(s) > Build APK(s).

The debug APK is normally at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Run on PC / tablet browser
`npm install` then `npm run start`, or host the built `dist` folder on a local web server. The app's product data is stored per browser/device and does not automatically sync between devices.

## Excel export
Inventory > Download Excel (CSV). Excel can open the downloaded CSV file. A true `.xlsx` export can be added in a later version.


## Update checker configuration
The app checks this GitHub Pages manifest when the user opens **Check Updates**:
`https://bjchack.github.io/pos/offlineapps/version.json`

The manifest should contain JSON such as:
```json
{
  "version": "1.0.0",
  "versionCode": 1,
  "appName": "Dave Dupax Offline POS",
  "updateAvailable": false,
  "downloadUrl": "",
  "releaseNotes": "Initial release"
}
```
The URL assumes the repository is published at `https://bjchack.github.io/pos/` and the folder is `offlineapps` (corrected path spelling from the earlier `oflineapps`). Verify the GitHub Pages path before publishing. The update checker only reports a newer version; it does not silently install APKs.
