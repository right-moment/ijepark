import Link from "next/link";
import EmailLink from "@/components/EmailLink";

export default function PrivacyPage() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-3xl bg-white p-8 sm:p-12 rounded-2xl shadow-sm overflow-y-auto max-h-[80vh]">
        <h1 className="text-3xl font-bold tracking-tight text-gray-800 mb-2">
          Privacy Policy for IJE
        </h1>
        <p className="text-sm text-gray-500 mb-8">Last Updated: November 30, 2026</p>
        
        <div className="text-gray-600 space-y-4 text-sm leading-relaxed">
          <p>
            IJE (&quot;we,&quot; &quot;our,&quot; or &quot;the Developer&quot;) is committed to protecting your privacy. This Privacy Policy applies to applications provided by IJE. Some data practices may differ depending on the specific app, and app-specific disclosures are provided where applicable.
          </p>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">1. Information We Collect</h2>
          <p>Our apps may process the following types of information depending on the specific app and features used:</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li><strong>User-Inputted Data:</strong> Information entered by the user, such as task titles, descriptions or details, categories, due dates, scheduled dates, start/end times, task status, archived or discarded records, and completion history.</li>
            <li><strong>Device and Diagnostic Information:</strong> For apps that utilize diagnostic tools, basic technical information such as OS version, device model, crash information, and performance-related data may be processed to diagnose errors and improve app stability. (DOTORY does not collect or transmit diagnostic or crash reporting data.)</li>
            <li><strong>Advertising Identifiers:</strong> For apps that contain ads, third-party advertising providers such as Google AdMob may process the Google Advertising ID, IP address, app interaction information, diagnostic information, and other device identifiers to provide ads, measure ad performance, prevent fraud and abuse, and maintain advertising services. (DOTORY contains no advertisements or advertising SDKs.)</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">2. How We Use Your Information</h2>
          <p>We use information for the following purposes:</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>To provide core app functionality.</li>
            <li>To store and manage user data on the device.</li>
            <li>To diagnose errors and improve app performance (where applicable).</li>
            <li>For ad-supported apps, to display advertisements through Google AdMob, measure ad performance, and prevent fraud or abuse.</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">3. App-Specific Disclosures</h2>
          <h3 className="text-md font-bold text-gray-900 mt-6 mb-3 border-l-2 border-[#2EC4B6] pl-2.5">
            Three Today : Tasks &amp; To-do
          </h3>
          <p>
            Three Today is a simple task management app designed to help users focus on a small number of tasks each day.
          </p>
          <p>
            In Three Today, user-inputted task data, including task titles, descriptions, due dates, start/end times, task status, archived records, and completion history, is stored locally on the user&apos;s device. We do not operate our own server to sync, upload, or store this task data.
          </p>
          <p>
            Please note that if you use device backup, operating system backup, cloud backup, or device transfer features, locally stored app data may be included depending on your device and account settings.
          </p>
          <p>
            Three Today may display advertisements through Google AdMob. Depending on your region and applicable privacy laws, you may be shown a consent or privacy options screen before ads are requested. Where required, you can choose whether to allow personalized ads or manage your privacy choices. If privacy options are required in your region, the app may provide a menu option that allows you to reopen the privacy choices screen.
          </p>

          <div id="dotory" className="scroll-mt-6">
            <h3 className="text-md font-bold text-gray-900 mt-8 mb-3 border-l-2 border-[#2EC4B6] pl-2.5">
              DOTORY. To Do List &amp; Planner
            </h3>
            <p>
              DOTORY. To Do List &amp; Planner is an offline-focused task management and daily planning application for Android.
            </p>
            <p className="mt-2">
              <strong>No Account and No Server Collection:</strong> DOTORY does not require user registration or login. We do not operate developer-hosted servers for this app. IJE does not collect your personal data on developer-operated servers, transmit it to third parties for its own purposes, or sell it.
            </p>
            <p className="mt-2">
              <strong>No Advertising, Analytics, or Tracking:</strong> DOTORY does not contain advertisements or advertising SDKs. The app does not include third-party analytics, user tracking, or automated crash reporting SDKs, nor does it collect or transmit device identifiers.
            </p>
            <p className="mt-2">
              <strong>Local Data Storage:</strong> All user data—including task titles, details, categories, scheduled dates, due dates, completion records, and discarded records—is stored locally in an internal SQLite database on your device. The app does not provide proprietary cloud synchronization.
            </p>
            <p className="mt-2">
              <strong>Operating System Backups:</strong> Android system auto-backup is enabled for the app. Depending on your device and Google account settings, locally stored app data may be included in operating system backups or device transfers.
            </p>
            <p className="mt-2">
              <strong>Manual Backup, Sharing, and Restoration:</strong> You may manually export and save your data as an unencrypted JSON backup file, or share it with external applications or storage services. Because manual backup files are not encrypted, you are responsible for storing and safeguarding them securely. Any backup file shared with an external service or app is subject to that service&apos;s privacy policy. Restoring data from a backup file replaces all existing records and categories within the app.
            </p>
            <p className="mt-2">
              <strong>Data Deletion and Management:</strong> You have full control over your local data. You can permanently delete records within the app, clear app data via your Android device settings, or uninstall the application. Separately saved backup files and operating system backups are not managed or deleted automatically by the app and must be managed directly by you.
            </p>
            <p className="mt-2">
              <strong>Target Audience:</strong> DOTORY is intended for users aged 13 and older.
            </p>
          </div>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">4. Data Storage and Third-Party Services</h2>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li><strong>Local Storage:</strong> User-inputted data is stored on your local device unless otherwise stated in the app-specific disclosures.</li>
            <li><strong>No Sale of Personal Data:</strong> We do not sell your personal data.</li>
            <li><strong>Third-Party Services:</strong> Apps that include third-party services may allow those services to collect, process, and share certain information according to their own privacy policies and applicable law.</li>
          </ul>
          <p className="mt-4">For ad-supported apps (such as Three Today), our apps may use Google AdMob. Google may process information in accordance with its own policies:</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                Google Privacy Policy
              </a>
            </li>
            <li>
              <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                How Google uses information from apps or sites that use its services
              </a>
            </li>
            <li>
              <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                Google Advertising Policy
              </a>
            </li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">5. Data Retention and Deletion</h2>
          <p>User-inputted data remains on your device as long as the app is installed, unless you delete it within the app.</p>
          <p>Data may be deleted by:</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>Manually deleting tasks or records within the app.</li>
            <li>Clearing the app&apos;s data through your device settings.</li>
            <li>Uninstalling the application from your device.</li>
          </ul>
          <p className="mt-2">For ad-supported apps, some advertising-related data may be retained by third-party advertising providers according to their own policies.</p>
          <p className="mt-2">Separately exported backup files and operating system backups must be managed directly by the user.</p>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">6. Your Rights and Choices</h2>
          <p>
            You can access, modify, or delete user-inputted data within the app. Since our apps do not currently require a user account, most user-inputted data is controlled directly on your device.
          </p>
          <p>For ad-supported apps, you may also be able to manage advertising preferences through:</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>The in-app privacy options screen, where available.</li>
            <li>Your device advertising settings.</li>
            <li>Google ad settings.</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">7. Children&apos;s Privacy</h2>
          <p>
            Our apps are not intended for children under the age of 13 or the legal age required in your jurisdiction. We do not knowingly collect personal information from children.
          </p>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">8. Security</h2>
          <p>
            We follow standard security guidelines provided by operating systems such as Android and iOS to protect user data. However, please be aware that local data security also depends on your device&apos;s lock settings, backup settings, operating system security, and overall device security state.
          </p>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">9. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. When we make changes, we will update the &quot;Last Updated&quot; date at the top of this page.
          </p>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">10. Contact Us</h2>
          <p>If you have any questions regarding this Privacy Policy, please contact us at:</p>
          <ul className="list-none mt-2 space-y-2">
            <li><strong>Email:</strong> <EmailLink className="hover:text-gray-800 underline underline-offset-2" /></li>
            <li><strong>Website:</strong> ijepark.com</li>
          </ul>
        </div>

        <div className="mt-10 border-t pt-6">
          <Link 
            href="/" 
            className="inline-flex items-center text-gray-500 hover:text-gray-950 transition-colors font-medium"
          >
            &larr; Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
