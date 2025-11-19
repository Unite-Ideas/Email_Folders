# Email Folders

This repository contains resources that help you test MailExtension functionality that enumerates Thunderbird accounts and folders.

## Thunderbird Test Profile

Follow the steps in [`profiles/TEST_PROFILE_SETUP.md`](profiles/TEST_PROFILE_SETUP.md) to create a clean Thunderbird profile that you can use while loading the sample extension temporarily.

## Sample MailExtension

The `extensions/sample-mail-extension` directory includes a minimal MailExtension that adds a browser action for listing accounts and folders. It requests the required `accountsRead` and `folders` permissions in `manifest.json` so that the background script can call `browser.accounts.list()` and traverse each folder tree.

### Files

| File | Purpose |
| --- | --- |
| `manifest.json` | Declares metadata, the background script, browser action, icons, and permissions. |
| `background.js` | Collects accounts and folder hierarchies, responding to popup messages. |
| `popup.html` / `popup.js` / `popup.css` | Provide a simple UI to trigger enumeration and display the hierarchy. |
| `icons/icon.svg` | Toolbar and add-on icon asset. |

### Loading the Extension

1. Start Thunderbird with the test profile.
2. Open **Add-ons and Themes → Extensions → Debug Add-ons**.
3. Use **Load Temporary Add-on** and select `extensions/sample-mail-extension/manifest.json`.
4. Click the toolbar button and press **Refresh** to fetch account and folder data.
