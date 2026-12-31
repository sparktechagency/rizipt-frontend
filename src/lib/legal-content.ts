/**
 * Legal Content Data Model & Fetching Helper
 * Matches the backend API endpoint: GET {{BASE_URL_v1}}/disclaimers/:type
 * Cached using Next.js ISR with revalidate: 3600 (at least 1 hour).
 */

export type LegalDisclaimerType = "privacy_policy" | "terms_of_service";

export interface LegalDisclaimerData {
  _id?: string;
  type: LegalDisclaimerType;
  content: string;
  createdAt?: string;
  updatedAt?: string;
  formattedDate?: string;
}

export interface DisclaimerApiResponse {
  success: boolean;
  message?: string;
  data: {
    _id?: string;
    type: string;
    content: string;
    createdAt?: string;
    updatedAt?: string;
  } | null;
}

export const DEFAULT_PRIVACY_POLICY_HTML = `
<h1>Rizipt &ndash; Official Privacy Policy</h1>
<p><strong>Last Updated: November 30, 2026</strong></p>

<h2>1. Introduction</h2>
<p>Welcome to Rizipt.</p>
<p>Rizipt (&ldquo;Rizipt,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy and safeguarding your personal information, digital receipts, and purchase records.</p>
<p>This Privacy Policy explains how we collect, use, process, store, disclose, and protect information when you access or use the Rizipt mobile application, website, and related services (collectively, the &ldquo;Services&rdquo;).</p>
<p>Rizipt provides digital receipt management, receipt scanning and optical character recognition (OCR), expense organization, merchant promotions, coupon matching, and digital receipt services through participating merchants.</p>
<p>We collect and process personal information only for legitimate business purposes, to provide our Services, and as otherwise permitted by applicable law.</p>
<p>By using Rizipt, you acknowledge that you have read this Privacy Policy. Where applicable law requires consent, we will request your consent separately.</p>
<p>
  <strong>Business/Legal Entity:</strong> Ludari Ventures LLC<br />
  <strong>Application:</strong> Rizipt<br />
  <strong>Website:</strong> <a href="https://rizipt.com">https://rizipt.com</a>
</p>

<h2>2. Information We Collect</h2>
<p>We collect information that you provide directly, information generated through your use of Rizipt, and certain information collected automatically from your device.</p>

<h3>A. Information You Provide</h3>
<h4>Account Information</h4>
<ul>
  <li>Name and email address.</li>
  <li>Account username and authentication credentials.</li>
  <li>Contact information and account preferences.</li>
  <li>Other information you voluntarily provide when creating or managing your account.</li>
</ul>
<p>Passwords and authentication credentials are protected using appropriate security measures. Passwords should not be stored in plaintext.</p>

<h4>Receipt Images and Purchase Information</h4>
<p>When you scan, upload, import, or receive digital receipts through Rizipt, we may collect:</p>
<ul>
  <li>Photographs and digital images of receipts.</li>
  <li>Merchant and store names.</li>
  <li>Transaction dates and times.</li>
  <li>Item descriptions and itemized purchase information.</li>
  <li>Quantities, prices, taxes, discounts, and transaction totals.</li>
  <li>Payment method descriptions appearing on receipts, where applicable.</li>
  <li>Receipt identification numbers and transaction references.</li>
  <li>Other information contained in uploaded or digitally issued receipts.</li>
</ul>
<p>Please avoid uploading receipts containing unnecessary sensitive information.</p>

<h4>Communications and Customer Support</h4>
<ul>
  <li>Emails and messages sent to our support team.</li>
  <li>Feedback, suggestions, and inquiries.</li>
  <li>Information voluntarily provided during customer service interactions.</li>
</ul>

<h3>B. Information Collected Automatically</h3>
<p>When you use Rizipt, we may automatically collect certain technical and usage information, including:</p>

<h4>Device and Technical Information</h4>
<ul>
  <li>Device type, model, and operating system.</li>
  <li>Application version and device identifiers.</li>
  <li>Internet Protocol (IP) address.</li>
  <li>Network and connectivity information.</li>
  <li>Application diagnostics, crash reports, and performance metrics.</li>
</ul>

<h4>Usage Information</h4>
<ul>
  <li>Features accessed and interactions with the application.</li>
  <li>Receipt scanning and processing activity.</li>
  <li>General application usage statistics.</li>
  <li>Error logs and operational performance information.</li>
</ul>

<h4>Location Information (Optional)</h4>
<p>With your permission, Rizipt may access approximate or precise location information, depending on the permissions you grant and the features you use.</p>
<p>Location information may be used to:</p>
<ul>
  <li>Identify participating merchants near you.</li>
  <li>Display relevant local promotions and discounts.</li>
  <li>Improve merchant discovery and location-based services.</li>
</ul>
<p>You can manage or revoke location permissions through your device settings. Location access is not required for basic receipt management unless a particular feature requires it.</p>

<h3>C. Information From Third Parties</h3>
<p>We may receive information from participating merchants, digital receipt providers, authentication providers, and other authorized service partners.</p>
<p>For example, participating merchants may provide digital receipts or transaction information when you request or authorize receipt delivery through Rizipt.</p>
<p>We only process such information for disclosed purposes and in accordance with applicable law and relevant agreements.</p>

<h2>3. How We Process Receipt Data and OCR Technology</h2>
<p>Rizipt is designed to minimize unnecessary exposure of your personal purchase information.</p>

<h3>On-Device Processing</h3>
<p>Where supported, optical character recognition (OCR) and receipt image processing take place directly on your mobile device.</p>
<p>Where on-device processing is unavailable or additional processing is required, receipt images or extracted information may be securely transmitted to authorized service providers or Rizipt-controlled infrastructure for processing.</p>

<h3>Receipt Storage and Encryption</h3>
<p>Receipt images and extracted records may be stored locally on your device and/or on secure cloud infrastructure, depending on the application configuration and features you use.</p>
<p>Where implemented, encryption protections include:</p>
<ul>
  <li>AES-256 encryption for supported stored data.</li>
  <li>TLS 1.3 or equivalent secure transport encryption for supported data transmissions.</li>
  <li>Access restrictions and authentication controls.</li>
  <li>Appropriate safeguards against unauthorized access, alteration, and disclosure.</li>
</ul>
<p>Actual security protections may vary depending on the device, operating system, and services involved.</p>

<h3>No Sale of Raw Receipt Records</h3>
<p>Rizipt does not sell raw receipt images or identifiable itemized consumer purchase histories to third-party data brokers or advertising networks.</p>
<p>We do not use receipt records for unrelated advertising purposes without appropriate disclosure and any consent or choice required by applicable law.</p>

<h2>4. How We Use Your Information</h2>
<p>We use collected information for the following purposes:</p>

<h3>A. Receipt Management and Organization</h3>
<ul>
  <li>Scan and extract information from physical and digital receipts.</li>
  <li>Organize transactions into folders and categories.</li>
  <li>Support expense tracking and reporting.</li>
  <li>Help users manage tax-related, deductible, and business expenses.</li>
</ul>

<h3>B. Merchant Promotions and Coupon Matching</h3>
<ul>
  <li>Identify relevant discounts, vouchers, and promotional offers.</li>
  <li>Match participating merchant offers with relevant user preferences.</li>
  <li>Display merchant promotions and savings opportunities.</li>
  <li>Improve the relevance of promotional recommendations.</li>
</ul>
<p>Merchant matching may use merchant names, purchase categories, product information, and other relevant receipt attributes.</p>

<h3>C. Digital Receipt Services</h3>
<ul>
  <li>Facilitate digital receipt issuance and delivery from participating merchant point-of-sale systems.</li>
  <li>Associate digital receipts with authorized user accounts.</li>
  <li>Maintain receipt delivery and transaction records.</li>
</ul>

<h3>D. Application Operations and Security</h3>
<ul>
  <li>Maintain application functionality and service availability.</li>
  <li>Monitor performance and diagnose technical issues.</li>
  <li>Detect fraudulent, abusive, or unauthorized activity.</li>
  <li>Protect accounts and infrastructure.</li>
  <li>Comply with applicable legal obligations.</li>
</ul>

<h3>E. Customer Support and Communications</h3>
<ul>
  <li>Respond to inquiries and support requests.</li>
  <li>Communicate important service updates.</li>
  <li>Notify users of material changes to the Services or this Privacy Policy.</li>
</ul>

<h2>5. How We Share Your Information</h2>
<p>Rizipt does not disclose personal information indiscriminately.</p>
<p>We may disclose certain information to the following categories of recipients when reasonably necessary for the purposes described in this Privacy Policy.</p>

<h3>A. Service Providers</h3>
<p>We may engage authorized third-party providers to support:</p>
<ul>
  <li>Cloud hosting and data storage.</li>
  <li>OCR and document processing.</li>
  <li>Authentication and account management.</li>
  <li>Analytics and application diagnostics.</li>
  <li>Customer support.</li>
  <li>Security and fraud prevention.</li>
</ul>
<p>These providers may process information on our behalf under appropriate contractual and security obligations.</p>

<h3>B. Participating Merchants and Promotional Partners</h3>
<p>When users access merchant promotions, discounts, or digital receipt services, certain information may be processed or shared with participating merchants or partners as necessary to provide the requested service.</p>
<p>The information shared depends on the particular feature and may include relevant merchant, transaction, or promotional information.</p>
<p>We will disclose the applicable sharing practices and obtain consent where required.</p>
<p>Rizipt does not automatically provide participating merchants with unrestricted access to users&rsquo; complete receipt archives or identifiable purchase histories.</p>

<h3>C. Legal and Regulatory Requirements</h3>
<p>We may disclose information when reasonably necessary to:</p>
<ul>
  <li>Comply with applicable laws, regulations, or legal processes.</li>
  <li>Respond to valid requests from authorized governmental authorities.</li>
  <li>Protect the rights, safety, and security of Rizipt, our users, or others.</li>
  <li>Investigate suspected fraud, abuse, or security incidents.</li>
</ul>

<h3>D. Business Transfers</h3>
<p>If Rizipt undergoes a merger, acquisition, restructuring, financing, or sale of business assets, personal information may be transferred as part of that transaction, subject to applicable legal requirements and appropriate safeguards.</p>

<h3>E. No Unauthorized Commercial Sale</h3>
<p>Rizipt does not sell personal information or share personal information for cross-context behavioral advertising except as expressly disclosed and permitted by applicable law. Where applicable, users will be provided with the required rights and mechanisms to opt out.</p>

<h2>6. Data Retention and Deletion</h2>
<p>Rizipt retains personal information only for as long as reasonably necessary to provide its Services, fulfill the purposes described in this Privacy Policy, maintain application security, resolve disputes, and comply with applicable legal and regulatory obligations.</p>
<p>We follow a data retention and deletion schedule designed to minimize unnecessary storage of personal information while allowing users to maintain control over their digital receipts and purchase records.</p>

<h3>A. Retention Periods by Information Category</h3>
<p>Subject to applicable legal requirements and the exceptions described below, Rizipt follows these retention guidelines:</p>
<ul>
  <li><strong>Account Information:</strong> Your name, email address, username, and related account details are retained while your account remains active. Following a verified account deletion request, applicable account information will be deleted within 30 days.</li>
  <li><strong>Authentication Information:</strong> Passwords, authentication credentials, and related account security information are retained while your account remains active. Upon account deletion, applicable credentials will be revoked and deleted within 30 days.</li>
  <li><strong>Receipt Images and Digital Receipts:</strong> Original receipt images and digital receipts are retained for as long as your account remains active or until you choose to delete individual receipts. Following a verified deletion request, applicable receipt images will be deleted from active systems within 30 days.</li>
  <li><strong>Extracted Receipt Information and Purchase Records:</strong> Information extracted from receipts, including merchant names, item descriptions, transaction dates, prices, taxes, and purchase totals, is retained while needed to provide receipt management and expense organization services. Such information will be deleted within 30 days following a verified deletion request, unless a lawful exception applies.</li>
  <li><strong>Temporary OCR and Processing Files:</strong> Temporary receipt images, processing copies, and intermediate OCR files are deleted within 30 days after successful processing, unless temporarily required to resolve technical issues or fulfill another disclosed purpose.</li>
  <li><strong>Device and Application Information:</strong> Device identifiers, operating system information, and related application information are retained while necessary to maintain account functionality, security, and service performance. Identifiable information is deleted or de-identified within 30 days following account deletion, unless retention is legally necessary.</li>
  <li><strong>Application Usage and Analytics Information:</strong> Identifiable or pseudonymous application usage and analytics information is retained for up to 13 months from collection, after which it is deleted or de-identified.</li>
  <li><strong>IP Addresses and Security Logs:</strong> IP addresses, access logs, and related security information are generally retained for up to 12 months from collection. Information associated with an ongoing security investigation may be retained longer when reasonably necessary.</li>
  <li><strong>Crash Reports and Diagnostic Information:</strong> Application crash reports, error logs, and performance diagnostics are retained for up to 12 months from collection, after which they are deleted or de-identified.</li>
  <li><strong>Location Information:</strong> Optional location information is retained for no longer than 30 days from collection, or for a shorter period when the requested location-based service no longer requires it.</li>
  <li><strong>Customer Support Communications:</strong> Support messages, inquiries, and related correspondence are retained for up to 24 months after the relevant support matter is closed.</li>
  <li><strong>Customer Support Attachments:</strong> Files and attachments submitted during support interactions are generally deleted within 90 days after the relevant support matter is closed, unless required for an ongoing investigation or dispute.</li>
  <li><strong>Merchant Promotion and Coupon Matching Information:</strong> Information used to identify or match promotional offers is retained for up to 90 days following the matching activity or expiration of the relevant offer, whichever is applicable.</li>
  <li><strong>Digital Receipt Delivery Records:</strong> Records associated with digital receipt delivery are retained for up to 24 months following delivery, unless the receipt is separately maintained in your personal receipt archive.</li>
  <li><strong>Fraud Prevention and Security Investigation Records:</strong> Information necessary to investigate suspected fraud, unauthorized access, or security incidents may be retained for up to 24 months after the relevant investigation is closed, or longer when legally necessary.</li>
  <li><strong>Privacy Rights Requests:</strong> Records documenting consumer privacy requests and Rizipt&rsquo;s responses are maintained for at least 24 months, as required by applicable California privacy regulations. These records are maintained securely and used only for permitted privacy compliance purposes.</li>
  <li><strong>Backup Copies:</strong> Information deleted from active systems may remain temporarily in encrypted system backups for a maximum of 90 days under our backup rotation and deletion procedures. Such information is not restored or used for ordinary business purposes except where necessary for disaster recovery, security, or legal compliance. Deleted information will be removed through the applicable backup expiration process.</li>
  <li><strong>Legal, Regulatory, and Compliance Records:</strong> Certain information may be retained for the period required by applicable laws, regulations, court orders, contractual obligations, or documented legal preservation requirements.</li>
  <li><strong>Aggregated and De-Identified Information:</strong> Information that has been properly aggregated or de-identified so that it cannot reasonably be used to identify or be linked to an individual may be retained for analytics, statistical reporting, and service improvement, provided it remains de-identified and is not re-identified except as permitted by applicable law.</li>
</ul>
<p>These retention periods represent Rizipt&rsquo;s general retention practices and may be adjusted where necessary to comply with applicable legal requirements or changes in our Services.</p>

<h3>B. Account and Data Deletion</h3>
<p>You may request deletion of your Rizipt account and associated personal information through the account settings within the application or by contacting us at <a href="mailto:privacy@rizipt.com">privacy@rizipt.com</a>.</p>
<p><strong>Upon receiving and verifying a valid deletion request, Rizipt will:</strong></p>
<ol>
  <li>Delete applicable personal information from active systems within 30 days, subject to applicable legal requirements and permitted exceptions.</li>
  <li>Delete or instruct authorized service providers and contractors to delete applicable personal information, as required by law.</li>
  <li>Remove applicable receipt images, extracted purchase records, and account information associated with your account.</li>
  <li>Allow remaining encrypted backup copies to expire through the applicable backup deletion schedule, which will not exceed 90 days after deletion from active systems.</li>
  <li>Retain only the limited information that is legally required or otherwise permitted under applicable privacy laws.</li>
</ol>
<p>Rizipt will process deletion requests within the timeframes required by applicable law. Where a request cannot be fully completed, we will provide an explanation to the extent required by law.</p>

<h3>C. Exceptions to Deletion</h3>
<p>In certain circumstances, Rizipt may retain limited personal information when reasonably necessary or legally permitted, including to:</p>
<ul>
  <li>Complete a transaction or provide a service requested by you.</li>
  <li>Comply with applicable federal, state, or local laws and regulations.</li>
  <li>Detect, investigate, or prevent fraud, unauthorized access, and security incidents.</li>
  <li>Resolve disputes and enforce applicable agreements.</li>
  <li>Establish, exercise, or defend legal claims.</li>
  <li>Maintain records required by applicable privacy, financial, tax, or regulatory obligations.</li>
</ul>
<p>Any information retained under these exceptions will be restricted to the relevant lawful purpose and will not be used for unrelated commercial purposes.</p>

<h3>D. User Control Over Receipt Records</h3>
<p>Rizipt recognizes that digital receipts and purchase histories may contain important personal and financial information.</p>
<p>You may delete individual receipts or request deletion of your account and associated records at any time, subject to applicable legal exceptions.</p>
<p>We encourage users to export or download any receipts and records they wish to preserve before submitting an account deletion request.</p>

<h3>E. Retention Policy Updates</h3>
<p>Rizipt periodically reviews its data retention practices to ensure that personal information is not retained longer than reasonably necessary for the purposes for which it was collected.</p>
<p>Any material changes to our retention practices will be reflected in an updated version of this Privacy Policy, together with the applicable revision date.</p>

<h2>7. Your Privacy Rights and Choices</h2>
<p>Depending on your location and applicable privacy laws, you may have certain rights regarding your personal information.</p>
<p>These rights may include:</p>
<ul>
  <li><strong>Right to Know and Access:</strong> Request information about the personal information we collect, use, and disclose.</li>
  <li><strong>Right to Correction:</strong> Request correction of inaccurate personal information.</li>
  <li><strong>Right to Deletion:</strong> Request deletion of personal information, subject to applicable exceptions.</li>
  <li><strong>Right to Data Portability:</strong> Request a copy of certain personal information in a usable format.</li>
  <li><strong>Right to Opt Out:</strong> Opt out of the sale or sharing of personal information where applicable.</li>
  <li><strong>Right to Limit Certain Uses:</strong> Request limitations on certain uses or disclosures of sensitive personal information where applicable.</li>
  <li><strong>Right to Withdraw Consent:</strong> Withdraw consent where processing relies on your consent.</li>
  <li><strong>Right to Non-Discrimination:</strong> Exercise applicable privacy rights without unlawful discrimination.</li>
</ul>

<h3>California Residents</h3>
<p>If you are a California resident and Rizipt is subject to the California Consumer Privacy Act, as amended by the California Privacy Rights Act (CCPA/CPRA), you may have additional rights.</p>
<p>These include the right to know, access, correct, and delete personal information, and the right to opt out of the sale or sharing of personal information, where applicable.</p>
<p>You may submit privacy requests using the contact information in Section 13.</p>
<p>We will verify requests as required by law and respond within applicable statutory deadlines.</p>
<p>You may also designate an authorized agent to submit certain requests on your behalf, subject to applicable verification requirements.</p>
<p>Rizipt will not unlawfully discriminate against individuals for exercising their privacy rights.</p>

<h2>8. Data Security</h2>
<p>Rizipt takes reasonable administrative, technical, and organizational measures to protect personal information against unauthorized access, loss, misuse, alteration, and disclosure.</p>
<p>Depending on the systems and services involved, these measures may include:</p>
<ul>
  <li>Encryption of supported data at rest and in transit.</li>
  <li>Secure authentication and access controls.</li>
  <li>Restricted employee and service-provider access.</li>
  <li>Infrastructure monitoring and security assessments.</li>
  <li>Appropriate data backup and recovery procedures.</li>
  <li>Security incident detection and response procedures.</li>
</ul>
<p>Although we take reasonable precautions, no method of electronic storage or internet transmission can be guaranteed to be completely secure.</p>
<p>In the event of a personal information security incident, Rizipt will take appropriate steps to investigate, mitigate, and provide notifications as required by applicable law.</p>

<h2>9. Third-Party Services and External Links</h2>
<p>Rizipt may integrate with or link to third-party websites, platforms, merchant services, and technology providers.</p>
<p>These third parties may have separate privacy policies and data processing practices.</p>
<p>Rizipt is not responsible for the privacy practices of independent third-party websites or services that it does not control.</p>
<p>We encourage users to review the applicable privacy policies before providing information to third-party services.</p>

<h2>10. Children&rsquo;s Privacy</h2>
<p>Rizipt is not intended for children under the age of 13, and we do not knowingly collect personal information from children under 13 without the legally required parental consent.</p>
<p>If we become aware that personal information has been collected from a child in violation of applicable law, we will take appropriate steps to delete that information.</p>
<p>Parents or legal guardians who believe that a child has provided personal information to Rizipt may contact us using the information below.</p>

<h2>11. International Data Processing</h2>
<p>Rizipt and its authorized service providers may process or store personal information in countries other than the country where you reside.</p>
<p>Where international transfers occur, we will implement appropriate contractual, technical, and organizational safeguards as required by applicable privacy laws.</p>
<p>Where required, additional transfer mechanisms or user consent will be obtained.</p>

<h2>12. Changes to This Privacy Policy</h2>
<p>We may update this Privacy Policy from time to time to reflect changes in our Services, technology, business operations, or applicable legal requirements.</p>
<p>When material changes are made, we will provide appropriate notice through the application, our website, email, or other legally required communication channels.</p>
<p>The revised policy will display an updated &ldquo;Last Updated&rdquo; date.</p>
<p>We encourage users to review this Privacy Policy periodically.</p>

<h2>13. Contact Us</h2>
<p>If you have questions, concerns, requests, or complaints regarding this Privacy Policy or the handling of your personal information, please contact Rizipt through the following channels.</p>
<p>
  <strong>Privacy Inquiries and Data Rights Requests</strong><br />
  Email: <a href="mailto:privacy@rizipt.com">privacy@rizipt.com</a>
</p>
<p>
  <strong>General Customer Support</strong><br />
  Email: <a href="mailto:support@rizipt.com">support@rizipt.com</a>
</p>
<p>
  <strong>Website</strong><br />
  <a href="https://rizipt.com">https://rizipt.com</a>
</p>
<p>
  <strong>Business/Legal Entity</strong><br />
  LUDARI VENTURES LLC
</p>
<p>
  <strong>Business Mailing Address</strong><br />
  Lathrop, CA
</p>
<p>We will review and respond to privacy-related inquiries and requests in accordance with applicable laws and regulatory requirements.</p>
<hr />
<p><strong>&copy; 2026 Rizipt. All Rights Reserved.</strong></p>
`;

export const DEFAULT_TERMS_OF_SERVICE_HTML = `
<h1>Terms of Service</h1>
<p>
  These Terms of Service constitute a legally binding agreement between you and Rizipt Technologies Inc. (&ldquo;Rizipt&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;), governing your access to and use of the Rizipt mobile applications, website (<a href="https://rizipt.com">https://rizipt.com</a>), and related features.
</p>

<h2>1. The Rizipt Platform</h2>
<p>
  Rizipt provides smart digital document tools including on-device AI receipt capture, expense categorization, and smart coupon discovery. By using the platform, you agree to comply with all terms and applicable laws.
</p>

<h2>2. User Accounts & Security</h2>
<p>
  When creating an account with Rizipt, you agree to provide truthful and complete information, safeguard your credentials, and notify us immediately of any unauthorized access at <a href="mailto:support@rizipt.com">support@rizipt.com</a>.
</p>

<h2>3. Acceptable Use Policy</h2>
<p>You agree not to:</p>
<ul>
  <li>Upload forged, fraudulent, counterfeit, or unlawfully obtained receipts.</li>
  <li>Manipulate coupon redemption counters, reverse-engineer promo codes, or attempt unauthorized API exploits.</li>
  <li>Interfere with, disable, or tamper with the security infrastructure or server integrity of the Service.</li>
  <li>Use automated crawlers, scrapers, or bots to harvest data from the platform.</li>
</ul>

<h2>4. Merchant Promotions & In-App Deals</h2>
<blockquote>
  <strong>Partner Offers:</strong> Partner promotions and discount vouchers surfaced in Rizipt are subject to terms and expiration dates set by individual retail merchants. Rizipt facilitates discovery but does not warrant the merchant's underlying physical goods or services.
</blockquote>

<h2>5. Intellectual Property</h2>
<p>
  The Rizipt name, logos, product design, software code, and mobile interfaces are the exclusive intellectual property of Rizipt Technologies Inc. You retain ownership of the personal receipt photographs and documents you upload.
</p>

<h2>6. Disclaimers & Limitation of Liability</h2>
<p>
  The Service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. While our OCR engine delivers high recognition precision, we encourage users to verify critical tax totals prior to filing official tax returns.
</p>

<h2>7. Contact Information</h2>
<p>
  For legal inquiries regarding these Terms of Service, contact:
</p>
<p>
  <strong>Legal Department:</strong> <a href="mailto:legal@rizipt.com">legal@rizipt.com</a><br />
  <strong>Customer Support:</strong> <a href="mailto:support@rizipt.com">support@rizipt.com</a>
</p>
`;

/**
 * Format ISO date string to readable format e.g. "August 30, 2026"
 */
function formatDate(dateString?: string): string {
  if (!dateString) return "October 12, 2026";
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return "October 12, 2026";
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "October 12, 2026";
  }
}

/**
 * Fetch legal disclaimer from backend API with Next.js 1-hour ISR cache.
 * Matches endpoint: GET {{BASE_URL}}/disclaimers/:type
 * type: "privacy_policy" | "terms_of_service"
 */
export async function getLegalDisclaimer(
  type: LegalDisclaimerType
): Promise<LegalDisclaimerData> {
  const isPrivacy = type === "privacy_policy";
  const fallbackHtml = isPrivacy
    ? DEFAULT_PRIVACY_POLICY_HTML
    : DEFAULT_TERMS_OF_SERVICE_HTML;

  // Check possible backend base URL environment variables
  const baseApiUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "";

  if (baseApiUrl) {
    try {
      const endpoint = `${baseApiUrl}/disclaimers/${type}`;

      const res = await fetch(endpoint, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        // Cache for at least 1 hour (3600 seconds)
        next: {
          revalidate: 3600,
          tags: ["disclaimers"],
        },
      });

      if (res.ok) {
        const json: DisclaimerApiResponse = await res.json();
        if (json?.success && json?.data?.content) {
          return {
            _id: json.data._id,
            type,
            content: json.data.content,
            createdAt: json.data.createdAt,
            updatedAt: json.data.updatedAt,
            formattedDate: formatDate(json.data.updatedAt || json.data.createdAt),
          };
        }
      }
    } catch (err) {
      console.warn(`[getLegalDisclaimer] Error fetching ${type} from backend:`, err);
    }
  }

  // Graceful fallback with formal legal document content
  return {
    type,
    content: fallbackHtml,
    formattedDate: "November 30, 2026",
  };
}
