# Thunderbird Test Profile Setup

Follow these steps to create a clean Thunderbird profile that you can use while testing the sample MailExtension that ships in this repository.

1. **Launch the Profile Manager**
   ```bash
   thunderbird -ProfileManager
   ```
   If Thunderbird is already running, shut it down first.

2. **Create a New Profile**
   * Click **Create Profile**.
   * Name the profile `EmailFoldersTest` (or any name you prefer).
   * Choose a convenient location for the profile folder, or accept the default location and finish the wizard.

3. **Start Thunderbird with the Test Profile**
   * Select the new `EmailFoldersTest` profile in the Profile Manager.
   * Leave **Use the selected profile without asking** unchecked so you can easily switch back to your normal profile later.
   * Click **Start Thunderbird**.

4. **Configure Test Accounts (optional)**
   * Add the accounts you want to use for testing folder enumeration.
   * Alternatively, use the built-in **Local Folders** account to experiment with folder traversal.

5. **Load the Sample MailExtension**
   * Open the Thunderbird **Add-ons and Themes** manager, switch to the **Extensions** tab, and click **Debug Add-ons**.
   * In the **Temporary Extensions** section, click **Load Temporary Add-on** and choose the `manifest.json` file inside `extensions/sample-mail-extension`.

With the profile running, you can exercise the extension UI and background script without risking your primary Thunderbird data.
