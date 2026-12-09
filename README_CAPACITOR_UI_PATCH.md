# SA Tourism Capacitor UI patch

This patch adds a Capacitor-only presentation for the Android app while keeping
the normal website/mobile-responsive header and bottom navigation unchanged.

## Files
Copy the files in this patch into the matching paths in your repository:

- `client/capacitor.config.ts`
- `client/src/components/CapacitorBridge.tsx`
- `client/src/components/Header.tsx`
- `client/src/components/MobileBottomNav.tsx`
- `client/src/app/globals.css`
- `client/src/app/(site)/layout.tsx`

`Footer.tsx` is intentionally not changed: the five-item bar visible in the
screenshot is rendered by `MobileBottomNav.tsx`, while `Footer.tsx` is the
long-form page footer.

## Important deployment note

Your Capacitor configuration loads the live website using `server.url`:
`https://saudtourism.ksaplatforms.com`.

Therefore:
1. Apply these source changes to the Next.js client project.
2. Build and deploy the updated website to the same domain.
3. Run `npx cap sync android` and rebuild/reinstall the Android APK so the
   native StatusBar configuration is synchronized.

The APK will then use the new styles when it loads the deployed website.
The website itself will not receive the native-only styles because they are
activated only when `Capacitor.isNativePlatform()` is true.

## Notes
- The native app uses an edge-to-edge status bar and CSS safe-area spacing.
- The native status bar uses light foreground icons for the dark navy header.
- The bottom navigation gets a taller app-specific layout and safe-area padding.
- Test on a physical Android device, especially one with a display cutout and
  gesture navigation. Android OEM navigation-bar insets can vary.
