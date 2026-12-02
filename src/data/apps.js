// Techvix mobile apps and the facts their privacy / account-deletion pages are built from.
// One object per app. To add an app, copy an object, give it a new `slug`, and describe
// exactly what THAT app collects, uses and shares (Google checks the policy matches the app).
// Pages are generated at /apps/<slug>/privacy and /apps/<slug>/delete-account.

export const APPS = [
  {
    slug: 'tms-driver',
    name: 'Techvix TMS Driver',
    updated: '2 December 2026',
    tagline: 'A mobile app for professional drivers to manage assigned shipments, stops and delivery documents.',

    intro:
      'The app is used by professional drivers working for transport companies that use our platform ("your company").',

    audience:
      'The app is a work tool for professional drivers. Driver accounts are <b>created by your company</b>; you cannot create an account inside the app. The app is not intended for anyone under 18 years old.',

    // "Information we collect" — HTML with numbered <h3> sub-sections.
    collect: `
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
  </ul>`,

    permissions: [
      '<b>Camera</b> – to scan delivery documents. Used only when you open the scanner.',
      '<b>Location (precise, while using the app)</b> – to record where you departed a stop.',
      '<b>Notifications</b> – to show shipment notifications.',
      "<b>Photos</b> – the app uses your phone's system photo picker, so it only receives the photos you select.",
      '<b>Internet</b> – to communicate with our servers.',
    ],

    uses: [
      'To sign you in and keep your session secure',
      'To show you the shipments and stops assigned to you',
      'To record accepted shipments, arrivals, departures and their locations and times',
      'To store and share delivery documents with your company for verification, billing and record keeping',
      'To send you notifications about your shipments and documents',
      'To provide support, prevent misuse and keep the service secure',
    ],

    sharing: [
      '<b>Your company</b> – your company (and its dispatchers and administrators) can see your profile, shipment activity, departure locations and uploaded documents, because the app is a work tool provided by them.',
      '<b>Customers involved in a shipment</b> – your company may share delivery records and documents with the shipper, broker or customer of that load.',
      '<b>Service providers</b> – we use trusted providers to run the service: <b>Microsoft Azure</b> (servers and secure document storage) and <b>Google Firebase Cloud Messaging</b> (notifications). They process data only to provide these services to us.',
      '<b>Navigation apps you choose</b> – when you tap "Navigation", the stop\'s destination coordinates are passed to the navigation app on your phone (for example Trucker Path or Google Maps). That app\'s own privacy policy applies.',
      '<b>Legal reasons</b> – if required by law or to protect the safety, rights or property of people or the service.',
    ],

    retentionPeriod: '3 months',
    deletionDays: '5–7 business days',
    retention: [
      '<b>Shipment records, stop activity (including departure locations), uploaded documents and notifications</b> are kept for <b>3 months</b> from the date they are created, and are then deleted.',
      '<b>Account and profile information</b> is kept while your account is active. It is deleted when your company closes your account, or within <b>5–7 business days</b> after you request deletion.',
      "<b>Your device's push identifier</b> is removed from your account when you log out or when your account is deleted.",
      '<b>Sign-in tokens</b> on your device are removed when you log out or uninstall the app.',
    ],

    security: [
      'All communication between the app and our servers is encrypted using HTTPS.',
      "Sign-in tokens are stored in your device's protected storage, and sessions expire and are renewed automatically.",
      'Uploaded documents are stored in secure cloud storage. Links to view a document are generated on request and expire after a short time.',
      'Access to data is limited to your account, your company and authorised staff who need it to run the service.',
    ],

    // "Your choices and rights" — the account-deletion item is added automatically.
    rights: [
      '<b>Access and correction</b> – you can see your profile in the app. To correct your details, contact your company or email us.',
      "<b>Permissions</b> – you can turn camera, location and notification permissions on or off in your phone's settings.",
      '<b>Log out</b> – logging out removes your sign-in tokens from the device and stops notifications for your account on that device.',
    ],

    children:
      'The app is intended for professional drivers aged 18 or older. We do not knowingly collect information from children.',

    // Account-deletion page
    deletes: [
      'Your driver account and sign-in details',
      'Your profile information (name, phone number, driver ID)',
      "Your device's push identifier and your notifications",
    ],
    keeps:
      "Shipment records, stop activity (including departure locations) and delivery documents you uploaded for your company's shipments may be kept until the end of our <b>3-month retention period</b>, because your company needs them to complete deliveries, billing and record keeping. After 3 months they are deleted.",
  },
];

export const findApp = (slug) => APPS.find((a) => a.slug === slug);
