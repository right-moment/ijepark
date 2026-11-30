import Link from "next/link";
import EmailLink from "@/components/EmailLink";

export default function TermsPage() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-3xl bg-white p-8 sm:p-12 rounded-2xl shadow-sm overflow-y-auto max-h-[80vh]">
        <h1 className="text-3xl font-bold tracking-tight text-gray-800 mb-2">
          Terms of Service for IJE
        </h1>
        <p className="text-sm text-gray-500 mb-8">Last Updated: November 30, 2026</p>
        
        <div className="text-gray-600 space-y-4 text-sm leading-relaxed">
          <p>
            Welcome to IJE. By accessing or using our applications (the &quot;Service&quot;), you agree to be bound by these Terms of Service. Please read them carefully.
          </p>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">1. Acceptance of Terms</h2>
          <p>
            By installing and using the Service provided by IJE, you agree to these terms. If you do not agree, please do not use the Service. These terms apply to all users and visitors of our applications.
          </p>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">2. Description of Service</h2>
          <p>
            IJE provides productivity, daily planning, and lifestyle applications (including &quot;Three Today&quot; and &quot;DOTORY&quot;). The Service is provided &quot;as is&quot; and &quot;as available.&quot; We reserve the right to modify or discontinue any part of the Service at any time.
          </p>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">3. App-Specific Terms</h2>

          <h3 className="text-md font-bold text-gray-900 mt-6 mb-3 border-l-2 border-[#2EC4B6] pl-2.5">
            Three Today : Tasks &amp; To-do
          </h3>
          <p>
            Three Today is a task management application designed to help users focus on a small number of tasks each day.
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li><strong>Local Storage:</strong> Task data is stored locally on the user&apos;s device without developer-hosted synchronization servers.</li>
            <li><strong>Advertisements:</strong> Three Today may display advertisements through third-party advertising providers such as Google AdMob. Privacy choices and ad preferences may be managed in accordance with applicable laws and service settings.</li>
          </ul>

          <div id="dotory" className="scroll-mt-6">
            <h3 className="text-md font-bold text-gray-900 mt-8 mb-3 border-l-2 border-[#2EC4B6] pl-2.5">
              DOTORY. To Do List &amp; Planner
            </h3>
            <p>
              DOTORY. To Do List &amp; Planner is an offline-focused task management and daily planning application for Android.
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-2">
              <li><strong>No Account &amp; No Developer Server:</strong> DOTORY requires no user registration or sign-in, and operates without developer-operated servers or proprietary cloud synchronization.</li>
              <li><strong>Local Data Storage:</strong> All user records—including task titles, details, categories, scheduled dates, due dates, completion history, and discarded records—are stored locally on your device in an internal SQLite database.</li>
              <li><strong>Backup and Restoration:</strong> The app provides manual backup and restoration features. You can export your data as an unencrypted JSON file or share it with external applications and services. When restoring from a backup file, all existing records and categories currently in the app will be completely replaced. Because manual backup files are not encrypted, you are responsible for storing and safeguarding them securely.</li>
              <li><strong>System Backups:</strong> Android system auto-backup may be supported depending on your device and operating system settings. Managing, inspecting, or deleting operating system backups is your direct responsibility.</li>
              <li><strong>Pricing &amp; Future Features:</strong> DOTORY is currently provided as a free application with no advertisements and no in-app purchases. IJE reserves the right to introduce optional premium features, subscriptions, or advertisements in future releases, subject to updated terms.</li>
            </ul>
          </div>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">4. User Responsibilities</h2>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li><strong>Data Management:</strong> All data is stored locally on your device unless otherwise stated. You are solely responsible for managing, securing, and backing up your data. IJE is not liable for any data loss resulting from device failure, uninstallation, data restoration, or operating system issues.</li>
            <li><strong>Acceptable Use:</strong> You agree not to use the Service for any illegal activities or to interfere with the proper functioning of the Service.</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">5. Intellectual Property</h2>
          <p>
            All content, logos (including the &apos;ije&apos; logo), designs, and software code within the Service are the exclusive property of IJE. You may not copy, modify, or distribute our intellectual property without prior written consent.
          </p>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">6. Third-Party Services &amp; Ads</h2>
          <p>
            Certain applications within the Service may include third-party components (e.g., Google AdMob for advertisements in Three Today). In addition, when you share or export data to external applications or services, your interactions are governed by the respective third party&apos;s terms and privacy policies. IJE is not responsible for the content, privacy practices, or availability of these third parties. (DOTORY contains no third-party advertisements or analytics SDKs.)
          </p>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">7. Paid Services and Refunds (If applicable)</h2>
          <p>If the Service offers in-app purchases or subscriptions:</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>Payments are processed through the Google Play Store or Apple App Store.</li>
            <li>Refund requests must be handled according to the respective store&apos;s refund policies.</li>
          </ul>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">8. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, IJE shall not be liable for any indirect, incidental, or consequential damages arising out of your use or inability to use the Service, even if we have been advised of the possibility of such damages.
          </p>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">9. Changes to Terms</h2>
          <p>
            We may update these Terms of Service from time to time. We will notify you of any changes by posting the new terms on this page. Your continued use of the Service after changes are posted constitutes your acceptance of the new terms.
          </p>

          <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">10. Contact Us</h2>
          <p>If you have any questions about these Terms, please contact us at:</p>
          <ul className="list-none mt-2 space-y-2">
            <li><strong>Email:</strong> <EmailLink className="hover:text-gray-800 underline underline-offset-2" /></li>
            <li><strong>Website:</strong> ijepark.com</li>
          </ul>
        </div>

        <div className="mt-10 border-t pt-6">
          <Link 
            href="/" 
            className="inline-flex items-center text-gray-500 hover:text-gray-900 transition-colors font-medium"
          >
            &larr; Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
