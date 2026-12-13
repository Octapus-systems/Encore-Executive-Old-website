export interface NavMenuItem {
  id: number;
  parentId: number;
  title: string;
  url: string;
  order: number;
  children?: NavMenuItem[];
}

export interface SiteMenus {
  header: NavMenuItem[];
  "header-mobile": NavMenuItem[];
  "services-footer": NavMenuItem[];
  "misc-footer": NavMenuItem[];
}

export interface HeroSlide {
  id: number;
  path: string;
  alt: string;
}

export interface ServiceCardItem {
  number: string;
  title: string;
  href: string;
  imagePath: string;
  alt: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  title: string;
  content: string;
}

export interface ServiceBannerItem {
  id: string;
  title: string;
  imagePath: string;
  imageSide: "left" | "right";
  overlayOpacity: number;
  bodyHtml: string;
}

export interface FleetBannerItem {
  id: string;
  title: string;
  subtitle: string;
  buttonLabel: string;
  imagePath: string;
  imageSide: "left" | "right";
  overlayOpacity: number;
  bodyHtml: string;
}

export interface YoastHeadJson {
  title?: string;
  description?: string;
  canonical?: string;
  robots?: {
    index?: string;
    follow?: string;
  };
  og_locale?: string;
  og_type?: string;
  og_title?: string;
  og_description?: string;
  og_url?: string;
  og_site_name?: string;
  og_image?: Array<{ url: string; width?: number; height?: number; type?: string }>;
  twitter_card?: string;
  schema?: Record<string, unknown>;
}

export interface WpPageData {
  id: number;
  slug: string;
  title: string;
  contentHtml: string;
  yoastHeadJson?: YoastHeadJson;
}

export const SITE_INFO = {
  name: "Encore Executive Travel",
  phoneDisplay: "01924 806 407",
  phoneFooterDisplay: "01924 806407",
  phoneHref: "tel:01924806407",
  whatsappNumber: "+447818708692",
  whatsappHref: "https://api.whatsapp.com/send?phone=447818708692",
  facebookHref: "https://www.facebook.com/profile.php?id=61556259310695",
  logoPath: "/wp-content/uploads/2024/08/ee-logo.png",
  breadcrumbBgPath: "/wp-content/uploads/2024/08/s-class.png",
  faviconPath: "/wp-content/uploads/2024/05/favicon1.png",
  footerBlurb:
    "We believe that the journey is just as important as the destination. This is the ethos with which we deliver our service.",
  companyRegistration:
    "Encore Executive Travel Ltd is a company registered in England and Wales. Company Regulation Number 16637937.",
};

export const DEFAULT_MENUS: SiteMenus = {
  header: [
    { id: 42, parentId: 0, title: "Home", url: "/", order: 1 },
    {
      id: 40,
      parentId: 0,
      title: "Services",
      url: "/services/",
      order: 2,
      children: [
        { id: 173, parentId: 40, title: "Airport Transfers", url: "/services/#1", order: 3 },
        { id: 176, parentId: 40, title: "Wedding Chauffeur Services", url: "/services/#2", order: 4 },
        { id: 174, parentId: 40, title: "Event Chauffeur Services", url: "/services/#3", order: 5 },
        { id: 175, parentId: 40, title: "Corporate Travel", url: "/services/#4", order: 6 },
        { id: 177, parentId: 40, title: "Executive Travel", url: "/services/#5", order: 7 },
      ],
    },
    { id: 41, parentId: 0, title: "Fleet", url: "/fleet/", order: 8 },
    { id: 39, parentId: 0, title: "About", url: "/about/", order: 9 },
  ],
  "header-mobile": [
    { id: 632, parentId: 0, title: "Home", url: "/", order: 1 },
    {
      id: 591,
      parentId: 0,
      title: "Services",
      url: "/services/",
      order: 2,
      children: [
        { id: 592, parentId: 591, title: "Airport Transfers", url: "/services/#1", order: 3 },
        { id: 593, parentId: 591, title: "Wedding Chauffeur Services", url: "/services/#2", order: 4 },
        { id: 594, parentId: 591, title: "Event Chauffeur Services", url: "/services/#3", order: 5 },
        { id: 595, parentId: 591, title: "Corporate Travel", url: "/services/#4", order: 6 },
        { id: 596, parentId: 591, title: "Executive Travel", url: "/services/#5", order: 7 },
      ],
    },
    { id: 590, parentId: 0, title: "Fleet", url: "/fleet/", order: 8 },
    { id: 588, parentId: 0, title: "About", url: "/about/", order: 9 },
    { id: 589, parentId: 0, title: "Enquire", url: "/enquire/", order: 10 },
  ],
  "services-footer": [
    { id: 604, parentId: 0, title: "Airport Transfers", url: "/services/#1", order: 1 },
    { id: 605, parentId: 0, title: "Wedding Chauffeur Services", url: "/services/#2", order: 2 },
    { id: 606, parentId: 0, title: "Event Chauffeur Services", url: "/services/#3", order: 3 },
    { id: 608, parentId: 0, title: "Corporate Travel", url: "/services/#4", order: 4 },
    { id: 609, parentId: 0, title: "Executive Travel", url: "/services/#5", order: 5 },
  ],
  "misc-footer": [
    { id: 621, parentId: 0, title: "Enquire", url: "/enquire/", order: 1 },
    { id: 622, parentId: 0, title: "About", url: "/about/", order: 2 },
    { id: 623, parentId: 0, title: "Fleet", url: "/fleet/", order: 3 },
    { id: 625, parentId: 0, title: "Privacy Policy", url: "/privacy-policy/", order: 4 },
  ],
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1043,
    path: "/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-18-at-23.54.25-1.jpeg",
    alt: "Encore Executive luxury chauffeur fleet vehicle",
  },
  {
    id: 1040,
    path: "/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-18-at-23.54.25-2.jpeg",
    alt: "Encore Executive chauffeur exterior view",
  },
  {
    id: 1042,
    path: "/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-18-at-23.54.25-6.jpeg",
    alt: "Encore Executive chauffeur interior luxury",
  },
  {
    id: 1041,
    path: "/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-18-at-23.54.24-1.jpeg",
    alt: "Encore Executive executive travel vehicle",
  },
];

export const HOME_SERVICE_CARDS: ServiceCardItem[] = [
  {
    number: "01",
    title: "Airport Transfers",
    href: "/services/#1",
    imagePath: "/wp-content/uploads/2024/08/1-Airport-Transfers-portrait.jpg",
    alt: "Airport Transfers chauffeur service",
  },
  {
    number: "02",
    title: "Wedding Chauffeur",
    href: "/services/#2",
    imagePath: "/wp-content/uploads/2024/08/4-Wedding-Chauffeur-portrait-1.jpg",
    alt: "Wedding Chauffeur service",
  },
  {
    number: "03",
    title: "Event Chauffeur",
    href: "/services/#3",
    imagePath: "/wp-content/uploads/2024/08/2-event-chauffeur-portrait.jpg",
    alt: "Event Chauffeur service",
  },
  {
    number: "04",
    title: "Corporate Travel",
    href: "/services/#4",
    imagePath: "/wp-content/uploads/2024/08/3-corporate-travel-portrait-1-1.jpg",
    alt: "Corporate Travel chauffeur service",
  },
  {
    number: "05",
    title: "Executive Travel",
    href: "/services/#5",
    imagePath: "/wp-content/uploads/2024/08/5-exec-travel-portrait.jpg",
    alt: "Executive Travel chauffeur service",
  },
];

export const EXPECT_ITEMS_COL_1 = [
  "Professional and Certified",
  "Fully Licensed and Insured",
  "Complimentary drink and snacks",
  "Phone chargers",
];

export const EXPECT_ITEMS_COL_2 = [
  "Luxury Fleet",
  "Punctual",
  "Personalised Service",
  "DBS checked chauffeurs",
];

export const CLIENT_REVIEWS: ReviewItem[] = [
  {
    id: "7957fe3",
    name: "Perfect for Events",
    title: "Corporate Travel",
    content:
      "Booked for a corporate event, and everything was flawless. The chauffeur was professional, and our guests were impressed. Will use again for all future events!",
  },
  {
    id: "a23a2b6",
    name: "Highly Recommend!",
    title: "Executive Travel",
    content:
      "Outstanding service from start to finish. The booking process was easy, and the journey was comfortable. Great value for executive travel.",
  },
  {
    id: "a49cbc7",
    name: "Always On Time",
    title: "Airport Transfers",
    content:
      "Exceptional service! They tracked our flight and ensured we arrived on time despite a delay. Can't thank them enough for the peace of mind.",
  },
  {
    id: "3220ac0",
    name: "Excellent Service!",
    title: "Executive Travel",
    content:
      "Professional and punctual. The chauffeur made my business trip smooth and stress-free. Highly recommend for anyone needing reliable executive travel.",
  },
  {
    id: "fb86237",
    name: "Luxury and Comfort",
    title: "Airport Transfer",
    content:
      "The vehicle was immaculate, and the ride was incredibly comfortable. It was the perfect start to our vacation. Will definitely book again!",
  },
  {
    id: "2237225",
    name: "Top-Notch Experience",
    title: "Executive Travel",
    content:
      "Impressed with the attention to detail and high-quality service. The chauffeur was courteous, and the car was pristine. A truly top-notch experience.",
  },
  {
    id: "bd694bb",
    name: "Top-Notch Experience",
    title: "Event Chauffeur",
    content:
      "Used their service for an event, and they exceeded all expectations. Punctual, courteous, and the car was spotless. The sweets and drinks were a lovely surprise!",
  },
];

export const SERVICES_BANNERS: ServiceBannerItem[] = [
  {
    id: "1",
    title: "airport transfers",
    imagePath: "/wp-content/uploads/2024/08/airport-transfers.jpg",
    imageSide: "left",
    overlayOpacity: 0.7,
    bodyHtml:
      "<p>Begin your journey stress-free with our premium airport transfer service. Whether you're traveling for business or pleasure, we ensure you reach your destination on time and in comfort. Our team monitors live flight data to adjust for any changes, guaranteeing that you are never kept waiting. From the moment you step into one of our luxury vehicles, your journey becomes our priority.</p>",
  },
  {
    id: "2",
    title: "Wedding Chauffeur",
    imagePath: "/wp-content/uploads/2024/08/wedding-chauffeur.jpg",
    imageSide: "right",
    overlayOpacity: 0.6,
    bodyHtml:
      "<p>Your wedding day is one of the most important days of your life, and we are here to make it unforgettable. Our wedding chauffeur services include a stunning vehicle to complement your special day, complete with a professional driver to ensure you arrive in style. We also offer shuttle services for guests, so everyone can enjoy the celebration without worry.</p>",
  },
  {
    id: "3",
    title: "Event Chauffeur",
    imagePath: "/wp-content/uploads/2024/08/event-chauffeur.jpg",
    imageSide: "left",
    overlayOpacity: 0.7,
    bodyHtml:
      "<p>Make a grand entrance at your next event with our exclusive chauffeur services. Whether it's a day at the races, a night at the theater, or a special occasion like a prom, our luxury vehicles and professional drivers ensure you arrive in style. We cater to a variety of events, including:</p><ul><li>York Races</li><li>The Royal Ascot</li><li>Cheltenham Races</li><li>Proms and other special occasions</li></ul>",
  },
  {
    id: "4",
    title: "Corporate Travel",
    imagePath: "/wp-content/uploads/2024/08/corporate-travel.jpg",
    imageSide: "right",
    overlayOpacity: 0.6,
    bodyHtml:
      "<p>Impress your clients and partners with our corporate travel services. We understand the importance of punctuality and professionalism in business, and our chauffeurs are trained to provide a discreet and efficient service. Whether you're attending a conference, a business meeting, or a corporate event, our vehicles provide a conducive environment for work or relaxation.</p>",
  },
  {
    id: "5",
    title: "Executive Travel",
    imagePath: "/wp-content/uploads/2024/08/executive-travel.jpg",
    imageSide: "left",
    overlayOpacity: 0.7,
    bodyHtml:
      "<p>For those who demand the best, our executive travel service offers unparalleled luxury and convenience. Whether you need regular transport for business or a one-off journey, we provide a service that is tailored to your needs, with the option of setting up a corporate account for ease of booking and billing.</p>",
  },
];

export const FLEET_BANNERS: FleetBannerItem[] = [
  {
    id: "1",
    title: "Mercedes EQS+",
    subtitle: "Silent Luxury. Effortless Elegance",
    buttonLabel: "Mercedes EQS+ - 4 seats",
    imagePath: "/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-18-at-23.54.25-2-1.jpeg",
    imageSide: "left",
    overlayOpacity: 0.7,
    bodyHtml: `<p>The Mercedes-Benz EQS 450+ is the all-electric evolution of luxury chauffeuring. As Mercedes' flagship electric saloon, it delivers the refinement you'd expect from the brand's finest, with the added benefit of a whisper-quiet, zero-emission ride.</p><p>Whether you're travelling for business or leisure, the EQS offers an exceptionally serene environment with features that include:</p><ul><li>High-speed Wi-Fi to keep you connected</li><li>Sumptuous leather upholstery throughout</li><li>Complimentary bottled water</li><li>Heated seats with multi-zone climate control</li><li>A generous boot for your luggage</li><li>Active ambient lighting and a panoramic sunroof to enhance your journey</li><li>Burmester surround-sound system for a premium audio experience</li><li>Acoustic privacy glass for added discretion and calm</li><li>Phone chargers to keep your devices powered</li></ul><p>Accommodating up to four passengers, the EQS 450+ is the perfect choice for those who demand the highest standards of comfort, luxury and sustainability.</p>`,
  },
  {
    id: "2",
    title: "Mercedes V-Class",
    subtitle: "Luxury for Larger Groups",
    buttonLabel: "Mercedes V-Class - 7 seats",
    imagePath: "/wp-content/uploads/2025/07/WhatsApp-Image-2025-07-07-at-21.46.37_48419d84-1.jpg",
    imageSide: "right",
    overlayOpacity: 0.6,
    bodyHtml: `<p>For group travel, the Mercedes V-Class is the ideal choice. This XLWB model offers generous space and versatile seating arrangements, making it perfect for corporate events, airport transfers, or family outings.</p><p>Features include:</p><ul><li>Premium leather seating with a conference-style configuration</li><li>High-speed Wi-Fi to keep your group connected</li><li>Complimentary bottled water</li><li>Ambient lighting and a starlight roof for a touch of luxury</li><li>A large boot for all your luggage needs</li><li>Phone chargers for all passengers</li></ul><p>With seating for up to seven passengers, the V-Class ensures that everyone travels in comfort and style.</p>`,
  },
];

export const ABOUT_PARAGRAPHS = [
  "With years of experience in the executive travel industry, our director’s passion for excellence comes from a deep-rooted family tradition of providing exceptional transport services. Following in the footsteps of his father, who run a successful transport business, our director has built a company that combines a legacy of professionalism with modern luxury.",
  "From premium airport transfers to corporate and event chauffeur services, Encore Executive Travel is dedicated to exceeding your expectations. Our fleet of high-end vehicles, including the sophisticated Mercedes EQS+ and spacious V-Class, ensures that your journey is as comfortable as it is stylish. Whether you’re traveling for business or a special occasion, we treat every journey with the same level of importance, tailoring our services to meet your unique needs.",
  "At Encore, we believe in creating memorable experiences. Our chauffeurs are fully licensed, insured, and DBS cleared, offering not just a ride, but a seamless experience marked by punctuality, courtesy, and attention to detail. Complimentary refreshments, onboard Wi-Fi, and luxury features ensure that every journey with us is one of absolute comfort.",
  "When you choose Encore Executive Travel, you’re not just booking transportation—you’re choosing a family tradition of excellence. Let us be a part of your journey, delivering the luxury you deserve every step of the way.",
];

export const PRIVACY_POLICY_HTML = `<section class="part unnumberedpart"><ol class="sections"><li class="section numberedsection"><ol class="units"><li class="sectionTitle"><h3>Introduction</h3></li><li class="unit numberedunit">We are committed to safeguarding the privacy of our website visitors.</li><li class="unit numberedunit">This policy applies where we are acting as a data controller with respect to the personal data of such persons; in other words, where we determine the purposes and means of the processing of that personal data.</li></ol></li><li class="section numberedsection"><ol class="units"><li class="sectionTitle"><h3>The personal data that we collect</h3></li><li class="unit numberedunit">In this Section 2 we have set out the general categories of personal data that we process.</li><li class="unit numberedunit">We may process data enabling us to get in touch with you ("<dfn>contact data</dfn>"). The source of the contact data is you.</li><li class="unit numberedunit">We may process data about your use of our website and services ("<dfn>usage data</dfn>"). The usage data may include your IP address, geographical location, browser type and version, operating system, referral source, length of visit, page views and website navigation paths, as well as information about the timing, frequency and pattern of your service use. The source of the usage data is our analytics tracking system.</li></ol></li><li class="section numberedsection"><ol class="units"><li class="sectionTitle"><h3>Purposes of processing and legal bases</h3></li><li class="unit numberedunit">In this Section 3, we have set out the purposes for which we may process personal data and the legal bases of the processing.</li><li class="unit numberedunit"><strong>Relationships and communications</strong> - We may process contact data, account data, customer relationship data, transaction data and/or communication data for the purposes of managing our relationships, communicating with you (excluding communicating for the purposes of direct marketing) by email, SMS, post, fax and/or telephone, providing support services and complaint handling. The legal basis for this processing is our legitimate interests, namely communications with our website visitors, service users, individual customers and customer personnel, the maintenance of our relationships, enabling the use of our services, and the proper administration of our website, services and business.</li><li class="unit numberedunit"><strong>Record keeping </strong>- We may process your personal data for the purposes of creating and maintaining our databases, back-up copies of our databases and our business records generally. The legal basis for this processing is our legitimate interests, namely ensuring that we have access to all the information we need to properly and efficiently run our business in accordance with this policy.</li><li class="unit numberedunit"><strong>Legal claims</strong> - We may process your personal data where necessary for the establishment, exercise or defence of legal claims, whether in court proceedings or in an administrative or out-of-court procedure. The legal basis for this processing is our legitimate interests, namely the protection and assertion of our legal rights, your legal rights and the legal rights of others.</li><li class="unit numberedunit"><strong>Legal compliance and vital interests</strong> - We may also process your personal data where such processing is necessary for compliance with a legal obligation to which we are subject or in order to protect your vital interests or the vital interests of another natural person.</li></ol></li><li class="section numberedsection"><ol class="units"><li class="sectionTitle"><h3>Providing your personal data to others</h3></li><li class="unit numberedunit">Your personal data held in our website database will be stored on the servers of our hosting services providers.</li><li class="unit numberedunit">In addition to the specific disclosures of personal data set out in this Section 4, we may disclose your personal data where such disclosure is necessary for compliance with a legal obligation to which we are subject, or in order to protect your vital interests or the vital interests of another natural person. We may also disclose your personal data where such disclosure is necessary for the establishment, exercise, or defence of legal claims, whether in court proceedings or in an administrative or out-of-court procedure.</li></ol></li><li class="section numberedsection"><ol class="units"><li class="sectionTitle"><h3>Retaining and deleting personal data</h3></li><li class="unit numberedunit">This Section 5 sets out our data retention policies and procedures, which are designed to help ensure that we comply with our legal obligations in relation to the retention and deletion of personal data.</li><li class="unit numberedunit">Personal data that we process for any purpose or purposes shall not be kept for longer than is necessary for that purpose or those purposes.</li><li class="unit numberedunit">We will retain your personal data as follows:<br /><ol class="listitem"><li class="">contact data will be retained for a minimum period of 12 months following the date of the most recent contact between you and us, and for a maximum period of 24 months following that date.</li></ol></li><li class="unit numberedunit">Notwithstanding the other provisions of this Section 5, we may retain your personal data where such retention is necessary for compliance with a legal obligation to which we are subject, or in order to protect your vital interests or the vital interests of another natural person.</li></ol></li><li class="section numberedsection"><ol class="units"><li style="list-style-type: none;"><ol class="units"><li class="sectionTitle"><h3>Your rights</h3></li><li class="unit numberedunit">In this Section 6, we have listed the rights that you have under data protection law.</li><li class="unit numberedunit">Your principal rights under data protection law are:<br /><ol class="listitem"><li><strong>the right to access</strong> - you can ask for copies of your personal data;</li><li><strong>the right to rectification</strong> - you can ask us to rectify inaccurate personal data and to complete incomplete personal data;</li><li><strong>the right to erasure</strong> - you can ask us to erase your personal data;</li><li><strong>the right to restrict processing</strong> - you can ask us to restrict the processing of your personal data;</li><li><strong>the right to object to processing</strong> - you can object to the processing of your personal data;</li><li><strong>the right to data portability</strong> - you can ask that we transfer your personal data to another organisation or to you;</li><li><strong>the right to complain to a supervisory authority</strong> - you can complain about our processing of your personal data; and</li><li><strong>the right to withdraw consent</strong> - to the extent that the legal basis of our processing of your personal data is consent, you can withdraw that consent.</li></ol></li><li class="unit numberedunit">These rights are subject to certain limitations and exceptions. You can learn more about the rights of data subjects by visiting <a href="https://edpb.europa.eu/our-work-tools/general-guidance/gdpr-guidelines-recommendations-best-practices_en" target="_blank" rel="noopener noreferrer">https://edpb.europa.eu/our-work-tools/general-guidance/gdpr-guidelines-recommendations-best-practices_en</a> and <a href="https://ico.org.uk/for-organisations/guide-to-data-protection/guide-to-the-general-data-protection-regulation-gdpr/individual-rights/" target="_blank" rel="noopener noreferrer">https://ico.org.uk/for-organisations/guide-to-data-protection/guide-to-the-general-data-protection-regulation-gdpr/individual-rights/</a></li><li class="unit numberedunit">You may exercise any of your rights in relation to your personal data by written notice to us, using the contact details set out below.</li></ol></li></ol></li><li class="section numberedsection"><ol class="units"><li class="sectionTitle"><h3>About cookies</h3></li><li class="unit numberedunit">A cookie is a file containing an identifier (a string of letters and numbers) that is sent by a web server to a web browser and is stored by the browser. The identifier is then sent back to the server each time the browser requests a page from the server.</li><li class="unit numberedunit">Cookies may be either "persistent" cookies or "session" cookies: a persistent cookie will be stored by a web browser and will remain valid until its set expiry date, unless deleted by the user before the expiry date; a session cookie, on the other hand, will expire at the end of the user session, when the web browser is closed.</li><li class="unit numberedunit">Cookies may not contain any information that personally identifies a user, but personal data that we store about you may be linked to the information stored in and obtained from cookies.</li></ol></li><li class="section numberedsection"><ol class="units"><li class="sectionTitle"><h3>Cookies that we use</h3></li><li class="unit numberedunit">We use cookies for the following purposes:<br /><ol class="listitem"><li><strong>security</strong> - we use cookies as an element of the security measures used to protect our website generally; and</li><li><strong>analysis</strong> - we use cookies to help us to analyse the use and performance of our website and services.</li></ol></li></ol></li><li class="section numberedsection"><ol class="units"><li class="sectionTitle"><h3>Cookies used by our service providers</h3></li><li class="unit numberedunit">Our service providers use cookies and those cookies may be stored on your computer when you visit our website.</li><li class="unit numberedunit">We use Google Analytics. Google Analytics gathers information about the use of our website by means of cookies. The information gathered is used to create reports about the use of our website. You can find out more about Google's use of information by visiting <a href="https://www.google.com/policies/privacy/partners/" target="_blank" rel="noopener noreferrer">https://www.google.com/policies/privacy/partners/</a> and you can review Google's privacy policy at <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">https://policies.google.com/privacy</a></li></ol></li><li class="section numberedsection"><ol class="units"><li class="sectionTitle"><h3>Managing cookies</h3></li><li class="unit numberedunit">Most browsers allow you to refuse to accept cookies and to delete cookies. The methods for doing so vary from browser to browser, and from version to version. You can however obtain up-to-date information about blocking and deleting cookies via these links:<br /><ol class="listitem"><li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">(Chrome);</a></li><li><a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer">(Firefox);</a></li><li><a href="https://help.opera.com/en/latest/security-and-privacy/" target="_blank" rel="noopener noreferrer">(Opera);</a></li><li><a href="https://support.microsoft.com/en-gb/help/17442/windows-internet-explorer-delete-manage-cookies" target="_blank" rel="noopener noreferrer">(Internet Explorer);</a></li><li><a href="https://support.apple.com/en-gb/guide/safari/manage-cookies-and-website-data-sfri11471/mac" target="_blank" rel="noopener noreferrer">(Safari); and</a></li><li><a href="https://support.microsoft.com/en-gb/help/4468242/microsoft-edge-browsing-data-and-privacy" target="_blank" rel="noopener noreferrer">(Edge).</a></li></ol></li><li class="unit numberedunit">Blocking all cookies will have a negative impact upon the usability of many websites.</li></ol></li><li class="section numberedsection"><ol class="units"><li class="sectionTitle"><h3>Amendments</h3></li><li class="unit numberedunit">We may update this policy from time to time by publishing a new version on our website.</li><li class="unit numberedunit">You should check this page occasionally to ensure you are happy with any changes to this policy.</li></ol></li><li class="section numberedsection"><ol class="units"><li class="sectionTitle"><h3>Our details</h3></li><li class="unit numberedunit">This website is owned and operated by Encore Executive Travel Ltd.</li><li class="unit numberedunit">You can contact us:<br /><ol class="listitem"><li>by telephone on 01924 806407</li><li>by post at 206a Bridge Road, Horbury, Wakefield, England, WF4 5PS</li></ol></li></ol></li></ol></section>`;
