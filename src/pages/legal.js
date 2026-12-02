// Legal pages for the Techvix Driver mobile app (linked from the app and Google Play).

const CONTACT = 'support@techvix.us'; // 👈 make sure this inbox exists and is monitored
const UPDATED = '2 December 2026';
const APP = 'Techvix Driver';

export function driverPrivacy() {
  return {
    title: `${APP} – Privacy Policy | Techvix`,
    description: `How the ${APP} mobile app collects, uses, shares and deletes your data.`,
    theme: 'light',
    mount: 'basic',
    html: `
<section class="inh" data-theme="light"><div class="wrap">
  <h1 class="inh__t" data-split="hero">${APP} – Privacy Policy</h1>
  <p class="inh__lead" data-hero-fade>Effective date: ${UPDATED} · Developer: Techvix</p>
</div></section>
<section class="section"><div class="wrap legal">

  <p>This Privacy Policy explains how the <b>${APP}</b> mobile app ("the app") collects, uses, shares, protects and deletes information. The app is developed by <b>Techvix</b> ("we", "us") and is used by professional drivers working for transport companies that use our platform ("your company").</p>

  <h2>1. Who this app is for</h2>
  <p>The app is a work tool for professional drivers. Driver accounts are <b>created by your company</b>; you cannot create an account inside the app. The app is not intended for anyone under 18 years old.</p>

  <h2>2. Information we collect</h2>

  <h3>2.1 Account and login information</h3>
  <ul>
    <li><b>Email address and password</b> – used to sign you in. When you sign in, the app first uses your email address to find the company (or companies) your account belongs to, and then sends your email and password to our servers over an encrypted connection to verify them. The app does not store your password.</li>
    <li><b>Profile information</b> – your name, driver ID, phone number (if your company added one) and the company you work for, shown on your profile.</li>
    <li><b>Sign-in tokens</b> – after you sign in, the app stores secure sign-in tokens in your device's protected storage so you stay signed in and your session can be renewed. They are removed when you log out.</li>
  </ul>

  <h3>2.2 Shipment and work information</h3>
  <p>Your company assigns shipments to you. The app displays and updates information such as load numbers, stop addresses and facility names, pickup and delivery times, reference numbers, truck and trailer numbers, the broker or customer company for the load, shipment and stop status, and the time you accepted a shipment, arrived at a stop or departed a stop. This information is provided by your company and updated by your actions in the app.</p>

  <h3>2.3 Precise location</h3>
  <ul>
    <li>The app collects your <b>precise location only at the moment you tap "Depart"</b> at a stop, to record where the stop was completed. This location is sent to our servers together with the stop.</li>
    <li>The app does <b>not</b> track your location continuously and does <b>not</b> collect location in the background.</li>
    <li>Location is used only with your permission ("while using the app"). If you deny permission, you will not be able to record a departure.</li>
  </ul>

  <h3>2.4 Photos and documents</h3>
  <ul>
    <li>When you scan a document with the camera or choose a photo from your gallery, the selected document (for example a proof of delivery, bill of lading or receipt) is uploaded to our servers and linked to the shipment and stop.</li>
    <li>We also store details about each document: its type, original file name, upload date and time, the stop it belongs to, who uploaded it, and its review status (for example "Pending Review", "Verified" or "Rejected" with a comment).</li>
    <li>The app only accesses the photos or documents <b>you choose</b>. It does not scan or upload the rest of your gallery.</li>
    <li>Temporary copies created on your device during scanning, converting a photo or opening a document are stored in the app's temporary storage and are removed automatically.</li>
  </ul>

  <h3>2.5 Notifications</h3>
  <ul>
    <li>To send you shipment notifications, the app uses <b>Firebase Cloud Messaging</b> (a Google service), which gives your device a <b>push identifier</b>. We store this identifier with your account so we can send notifications to your device. It is removed from your account when you log out.</li>
    <li>We store the notifications sent to you (for example "Shipment Accepted") and whether you have read them.</li>
  </ul>

  <h3>2.6 Information we do not collect</h3>
  <ul>
    <li>We do <b>not</b> show advertising and do <b>not</b> use your data for advertising.</li>
    <li>We do <b>not</b> sell your personal information.</li>
    <li>We do <b>not</b> access your contacts, SMS, call logs or microphone.</li>
    <li>We do <b>not</b> use analytics or tracking tools to follow you across other apps or websites.</li>
  </ul>

  <h2>3. App permissions</h2>
  <ul>
    <li><b>Camera</b> – to scan delivery documents. Used only when you open the scanner.</li>
    <li><b>Location (precise, while using the app)</b> – to record where you departed a stop.</li>
    <li><b>Notifications</b> – to show shipment notifications.</li>
    <li><b>Photos</b> – the app uses your phone's system photo picker, so it only receives the photos you select.</li>
    <li><b>Internet</b> – to communicate with our servers.</li>
  </ul>
  <p>You can change these permissions at any time in your phone's settings. Some features will not work without them.</p>

  <h2>4. How we use information</h2>
  <ul>
    <li>To sign you in and keep your session secure</li>
    <li>To show you the shipments and stops assigned to you</li>
    <li>To record accepted shipments, arrivals, departures and their locations and times</li>
    <li>To store and share delivery documents with your company for verification, billing and record keeping</li>
    <li>To send you notifications about your shipments and documents</li>
    <li>To provide support, prevent misuse and keep the service secure</li>
  </ul>

  <h2>5. How information is shared</h2>
  <ul>
    <li><b>Your company</b> – your company (and its dispatchers and administrators) can see your profile, shipment activity, departure locations and uploaded documents, because the app is a work tool provided by them.</li>
    <li><b>Customers involved in a shipment</b> – your company may share delivery records and documents with the shipper, broker or customer of that load.</li>
    <li><b>Service providers</b> – we use trusted providers to run the service: <b>Microsoft Azure</b> (servers and secure document storage) and <b>Google Firebase Cloud Messaging</b> (notifications). They process data only to provide these services to us.</li>
    <li><b>Navigation apps you choose</b> – when you tap "Navigation", the stop's destination coordinates are passed to the navigation app on your phone (for example Trucker Path or Google Maps). That app's own privacy policy applies.</li>
    <li><b>Legal reasons</b> – if required by law or to protect the safety, rights or property of people or the service.</li>
  </ul>
  <p>We do not sell or rent your personal information to anyone.</p>

  <h2>6. How long we keep data</h2>
  <ul>
    <li><b>Shipment records, stop activity (including departure locations), uploaded documents and notifications</b> are kept for <b>3 months</b> from the date they are created, and are then deleted.</li>
    <li><b>Account and profile information</b> is kept while your account is active. It is deleted when your company closes your account, or within <b>5–7 business days</b> after you request deletion (see section 8).</li>
    <li><b>Your device's push identifier</b> is removed from your account when you log out or when your account is deleted.</li>
    <li><b>Sign-in tokens</b> on your device are removed when you log out or uninstall the app.</li>
  </ul>

  <h2>7. How we protect data</h2>
  <ul>
    <li>All communication between the app and our servers is encrypted using HTTPS.</li>
    <li>Sign-in tokens are stored in your device's protected storage, and sessions expire and are renewed automatically.</li>
    <li>Uploaded documents are stored in secure cloud storage. Links to view a document are generated on request and expire after a short time.</li>
    <li>Access to data is limited to your account, your company and authorised staff who need it to run the service.</li>
  </ul>
  <p>No method of storage or transmission is 100% secure, but we use industry-standard measures to protect your information.</p>

  <h2>8. Your choices and rights</h2>
  <ul>
    <li><b>Access and correction</b> – you can see your profile in the app. To correct your details, contact your company or email us.</li>
    <li><b>Delete your account and data</b> – you can request deletion at any time. We complete deletion requests within <b>5–7 business days</b>. See <a href="/driver-app/delete-account">Request account deletion</a>.</li>
    <li><b>Permissions</b> – you can turn camera, location and notification permissions on or off in your phone's settings.</li>
    <li><b>Log out</b> – logging out removes your sign-in tokens from the device and stops notifications for your account on that device.</li>
  </ul>

  <h2>9. Children</h2>
  <p>The app is intended for professional drivers aged 18 or older. We do not knowingly collect information from children.</p>

  <h2>10. Changes to this policy</h2>
  <p>We may update this policy from time to time. When we do, we will change the effective date above. Significant changes will be communicated through the app or by your company.</p>

  <h2>11. Contact us</h2>
  <p>If you have questions about this policy or your data, contact Techvix at <a href="mailto:${CONTACT}">${CONTACT}</a>.</p>
</div></section>`,
  };
}

export function driverDeleteAccount() {
  const mail = `mailto:${CONTACT}?subject=Delete%20my%20Techvix%20Driver%20account`;
  return {
    title: `${APP} – Request Account Deletion | Techvix`,
    description: `How to request deletion of your ${APP} account and data.`,
    theme: 'light',
    mount: 'basic',
    html: `
<section class="inh" data-theme="light"><div class="wrap">
  <h1 class="inh__t" data-split="hero">${APP} – Request Account Deletion</h1>
  <p class="inh__lead" data-hero-fade>Developer: Techvix</p>
</div></section>
<section class="section"><div class="wrap legal">

  <p>You can ask us to delete your <b>${APP}</b> account and the data linked to it at any time.</p>

  <h2>How to request deletion</h2>
  <ol>
    <li>Email <a href="${mail}">${CONTACT}</a> from the email address you use to sign in to the app.</li>
    <li>Use the subject <b>"Delete my Techvix Driver account"</b>.</li>
    <li>We may reply to confirm the request comes from you.</li>
    <li>We complete deletion within <b>5–7 business days</b> and email you when it is done.</li>
  </ol>
  <p><a class="legal__btn" href="${mail}">Email deletion request</a></p>

  <h2>What we delete</h2>
  <ul>
    <li>Your driver account and sign-in details</li>
    <li>Your profile information (name, phone number, driver ID)</li>
    <li>Your device's push identifier and your notifications</li>
  </ul>

  <h2>What may be kept for a limited time</h2>
  <p>Shipment records, stop activity (including departure locations) and delivery documents you uploaded for your company's shipments may be kept until the end of our <b>3-month retention period</b>, because your company needs them to complete deliveries, billing and record keeping. After 3 months they are deleted.</p>

  <h2>Questions</h2>
  <p>See our <a href="/driver-app/privacy">Privacy Policy</a> or email <a href="mailto:${CONTACT}">${CONTACT}</a>.</p>
</div></section>`,
  };
}