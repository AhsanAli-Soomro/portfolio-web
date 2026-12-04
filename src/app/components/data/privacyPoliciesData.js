export const privacyPoliciesData = [
  {
    slug: "arrow-out",
    appName: "Arrow Out",
    effectiveDate: "October 2, 2026",
    intro:
      "This policy explains how Arrow Out handles information when you use the game.",

    sections: [
      {
        title: "Information stored on your device",
        paragraphs: [
          "Arrow Out stores the name and age you enter, game progress, hints, settings, and purchase-state preferences locally on your device. This information is used to provide your profile and save your progress.",
          "Arrow Out does not operate an account server and does not transmit this locally stored profile information to the developer.",
        ],
      },
      {
        title: "Advertising and third-party processing",
        paragraphs: [
          "Arrow Out uses third-party advertising services, including Google AdMob and Start.io, to show rewarded, interstitial, and other in-game advertisements. These advertising partners and their networks may collect and process information such as device identifiers (e.g., Advertising ID, Android ID), IP address, general location derived from IP, device specifications, diagnostics, and ad interactions to provide, secure, measure, and personalize advertising where permitted.",
          "Consent choices may be requested before ads are loaded, in compliance with applicable privacy regulations and store policies.",
        ],
        links: [
          {
            label: "Google's Privacy Policy",
            href: "https://policies.google.com/privacy",
          },
          {
            label: "Google's advertising information",
            href: "https://policies.google.com/technologies/ads",
          },
          {
            label: "Start.io Privacy Policy",
            href: "https://www.start.io/policy/privacy-policy/",
          },
        ],
      },
      {
        title: "Children",
        paragraphs: [
          "The age entered in the game is stored locally. The app's Play Store target-audience declaration and advertising configuration must accurately reflect the audiences selected by the developer.",
          "The developer does not knowingly collect children's profile information on a server.",
        ],
      },
      {
        title: "Data retention and deletion",
        paragraphs: [
          "Local game data remains on your device until you select Settings → Reset Progress, clear the app's storage, or uninstall the app.",
          "Information processed by third-party ad partners (including Google and Start.io) is retained according to their respective privacy policies and your device/ad settings.",
        ],
      },
      {
        title: "Security and policy changes",
        paragraphs: [
          "Reasonable measures are used to limit collection and keep game data local.",
          "This policy may be updated when the game's features or legal requirements change. The effective date above will be revised when changes are made.",
        ],
      },
      {
        title: "Contact",
        paragraphs: [
          "For privacy-related questions or support, contact us at:",
        ],
        email: "dev.ahsan01@gmail.com",
      },
    ],
  },
  {
    slug: "dead-trail",
    appName: "Dead Trail: Sector 7",
    developer: "AHS Studio (ahsstudio)",
    website: "https://ahsanalisoomro.vercel.app",
    effectiveDate: "December 3, 2026",
    intro:
      "This Privacy Policy explains how AHS Studio (ahsstudio) handles information when you play Dead Trail: Sector 7 on Android and supported mobile platforms.",

    sections: [
      {
        title: "Information Collection and Use",
        paragraphs: [
          "Dead Trail: Sector 7 is designed for offline and single-player tactical gameplay without requiring user account registration or login.",
          "AHS Studio (ahsstudio) does not directly collect, store, or transmit personally identifiable information (PII) such as your real name, email address, phone number, or home address on developer-owned servers.",
        ],
      },
      {
        title: "Local Game Progress Storage (PlayerPrefs)",
        paragraphs: [
          "Your gameplay progress—including your virtual coins balance, unlocked tactical weapons, modular optics/scopes, weapon skins, loadout inventory, survival high scores, and graphics/audio settings—is stored locally on your device via Unity PlayerPrefs.",
          "This local save data remains solely on your device to preserve your game state between sessions and is never uploaded to external developer servers.",
        ],
      },
      {
        title: "Third-Party Services & Advertising (Google AdMob & Google Play Services)",
        paragraphs: [
          "Dead Trail: Sector 7 integrates Google Play Services and Google AdMob to deliver rewarded and interstitial advertisements, support core Android platform functionality, and help prevent invalid traffic or fraud.",
          "These third-party SDKs may automatically collect and process device identifiers (such as the Google Advertising ID), device model, operating system version, IP-derived approximate location, app crash diagnostics, and ad interaction events in accordance with Google's privacy and advertising policies. Where required by regional regulations (such as GDPR), user consent choices are presented before personalized ads are served.",
        ],
        links: [
          {
            label: "Google's Privacy Policy",
            href: "https://policies.google.com/privacy",
          },
          {
            label: "Google AdMob Policy & Information",
            href: "https://support.google.com/admob/answer/6128543",
          },
        ],
      },
      {
        title: "Data Security & User Choices (Opt-Out)",
        paragraphs: [
          "We apply reasonable technical safeguards to minimize data exposure and keep all gameplay progression strictly local on your device. Because third-party ad networks may process device-level identifiers, transmission to Google services is protected using standard encrypted HTTPS connections.",
          "You can opt out of personalized advertising or reset your Advertising ID at any time through your Android Device Settings (Settings > Google > Ads > Delete advertising ID or Opt out of Ads Personalization). You can also remove all locally stored game progress (PlayerPrefs) by clearing the app's storage in Android settings or uninstalling Dead Trail: Sector 7.",
        ],
      },
      {
        title: "Children's Privacy (Age Rating Compliance)",
        paragraphs: [
          "Dead Trail: Sector 7 features fictional zombie survival combat and is intended for audiences aged 16+ (Teen / Mature).",
          "We do not knowingly collect or solicit personal data from children under the age of 13 (or the applicable minimum age in your jurisdiction under COPPA or GDPR). If you believe a child has provided personal information through any third-party service, please contact us immediately so we can address the issue.",
        ],
      },
      {
        title: "Changes to This Policy & Contact Information",
        paragraphs: [
          "AHS Studio (ahsstudio) may update this Privacy Policy periodically as game features, ad integrations, or legal compliance requirements evolve. Any updates will be published on this page with a revised effective date.",
          "If you have any questions, data safety inquiries, or support requests regarding Dead Trail: Sector 7, please contact AHS Studio (ahsstudio):",
        ],
        email: "ahsanalisoomro147@gmail.com",
        links: [
          {
            label: "AHS Studio (ahsstudio) Portfolio",
            href: "https://ahsanalisoomro.vercel.app",
          },
        ],
      },
    ],
  },
];
