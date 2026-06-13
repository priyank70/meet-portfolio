/**
 * Portfolio Data Store — Meet Maraviya
 * ─────────────────────────────────────
 * All content is driven from this file.
 * To add a project: push a new object into portfolioData.projects[]
 * Zero UI changes required.
 */
window.portfolioData = {

  personal: {
    name: "Meet Maraviya",
    initials: "MM",
    title: "Frontend Developer | CRO Developer",
    headline: "Frontend Developer & AB Testing Specialist",
    subheadline: "I build high-converting ecommerce experiences through experimentation, CRO, and precision frontend engineering.",
    about: "I am a passionate, enthusiastic, and professional Web Designer / Front-End Developer who loves nothing more than creating and developing beautiful web experiences. With 8+ years of dedication to studying and freelancing, I combine deep frontend expertise with conversion-rate optimization and A/B testing to deliver measurable business results.",
    email: "meet.maraviya@gmail.com",
    linkedin: "https://linkedin.com/in/meetmaraviya",
    github: "https://github.com/meetmaraviya",
    location: "Available Worldwide · Remote",
    availability: "Available for Work",
    stats: {
      projects: 45,
      abTests: 120,
      pageTypes: 10,
      yearsExperience: 8
    }
  },

  skills: {
    frontend: [
      "WordPress", "Shopify", "HTML5", "CSS3",
      "jQuery", "JavaScript", "Ajax",
      "Responsive Design", "PSD to HTML", "Bootstrap"
    ],
    cms: ["Marketo", "Sitefinity", "Webflow", "Unbounce"],
    abTesting: [
      "Google Optimize", "Adobe Target", "AB Tasty",
      "Optimizely", "Unbounce", "Mida",
      "Webtrends Optimize", "Webflow Optimize"
    ],
    design: [
      "Adobe Photoshop", "Adobe XD", "Adobe Illustrator",
      "Adobe InDesign", "Figma"
    ]
  },

  categories: [
    { id: "all",                   label: "All Projects",            color: "#6366f1" },
    { id: "landing-page",          label: "Landing Page",            color: "#6366f1" },
    { id: "product-page",          label: "Product Page",            color: "#8b5cf6" },
    { id: "collection-page",       label: "Collection Page",         color: "#3b82f6" },
    { id: "pricing-page",          label: "Pricing Page",            color: "#10b981" },
    { id: "checkout-experience",   label: "Checkout Experience",     color: "#f43f5e" }
  ],

  projects: [
    {
      id: 'lotus-car-rental-redesign',
      title: 'Lotus Car Rental Booking Experience',
      category: 'collection-page',
      shortDescription: 'Complete redesign of the car rental booking and filter experience.',
      date: '2026',
      featured: true,
      isLive: true,
      thumbnail: { gradient: '135deg, #2563eb, #1e40af' },
      liveUrl: 'https://www.lotuscarrental.is/rent-a-car-in-iceland',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Redesign', 'Booking', 'CRO', 'Filters'],
      overview: 'A full-page redesign of the Lotus Car Rental booking page. The goal was to streamline the user journey, making it easier to filter, compare, and select rental cars in Iceland.',
      whatChanged: [
        'Completely redesigned the rental car cards for better visual hierarchy.',
        'Overhauled the filtering system for intuitive usage.',
        'Updated all action buttons to be more prominent.'
      ],
      frontendWork: [
        'Built responsive, high-fidelity UI components (cards, buttons, filters).',
        'Ensured seamless cross-browser layout compatibility.',
        'Implemented dynamic layout adjustments for mobile users.'
      ],
      technicalChallenges: [
        'Maintaining complex state for multiple filter combinations.',
        'Optimizing the layout rendering for a large list of vehicles.'
      ],
      beforeImage: 'images/product-control.jpg',
      afterImage: 'images/product-variant.jpg',
      beforeDescription: 'The original car rental listing with less visual clarity.',
      afterDescription: 'The redesigned layout featuring clean cards, clear buttons, and intuitive filters.'
    },
    {
      id: 'lotus-insurances-redesign',
      title: 'Lotus Car Rental Insurances Redesign',
      category: 'checkout-experience',
      shortDescription: 'A complete structural overhaul of the insurances selection page to improve clarity, trust, and conversion.',
      date: '2026',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #f59e0b, #d97706' },
      liveUrl: 'https://www.lotuscarrental.is/rent-a-car-in-iceland/insurances',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Insurances', 'Checkout', 'CRO', 'Pricing Cards'],
      overview: 'Redesigned the insurance add-on step in the Lotus Car Rental booking funnel. The goal was to simplify complex coverage options, highlight the premium packages, and reduce user hesitation during checkout.',
      whatChanged: [
        'Redesigned the coverage tiers into clean, comparative pricing cards.',
        'Added prominent visual highlights and badges for recommended insurance packages.',
        'Simplified the terms and conditions into digestible bullet points with interactive tooltips.'
      ],
      frontendWork: [
        'Built a responsive, mobile-first flexbox layout for the insurance cards.',
        'Implemented custom interactive tooltips for coverage explanations without cluttering the UI.',
        'Created sticky summary actions for easy progression to the next step.'
      ],
      technicalChallenges: [
        'Handling complex dynamic pricing updates based on rental duration and vehicle type.',
        'Ensuring seamless data integration with the existing booking engine state.'
      ],
      beforeImage: 'images/insurances-c.jpg',
      afterImage: 'images/insurances-v.jpg',
      beforeDescription: 'The original insurance selection with dense text and unclear distinctions between tiers.',
      afterDescription: 'The new streamlined comparative card layout.'
    },
    {
      id: 'lotus-extras-redesign',
      title: 'Lotus Car Rental Extras Selection',
      category: 'checkout-experience',
      shortDescription: 'Redesigned the add-ons and extras selection UI for a smoother, high-converting booking flow.',
      date: '2026',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #10b981, #047857' },
      liveUrl: 'https://www.lotuscarrental.is/rent-a-car-in-iceland/extras',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Add-ons', 'Checkout', 'CRO', 'UX'],
      overview: 'Revamped the "Extras" step of the booking funnel. The objective was to make add-ons like Wi-Fi, camping gear, and child seats easier to discover and add to the cart without overwhelming the user.',
      whatChanged: [
        'Restructured the extras into categorized grids rather than a long, daunting list.',
        'Added clear, high-quality iconography and descriptions for each add-on.',
        'Optimized the "Add/Remove" interaction to feel instantaneous and tactile.'
      ],
      frontendWork: [
        'Implemented a dynamic quantity selector and toggle system for add-ons.',
        'Built real-time cart total recalculation based on selected extras and rental duration.',
        'Optimized mobile layout with horizontally scrollable categories to prevent vertical fatigue.'
      ],
      technicalChallenges: [
        'Managing complex state for maximum quantity limits (e.g. max seats based on car capacity).',
        'Ensuring instantaneous visual feedback without waiting for server responses.'
      ],
      beforeImage: 'images/extras-c.jpg',
      afterImage: 'images/extras-v.jpg',
      beforeDescription: 'A dense and overwhelming list of add-ons that was difficult to navigate.',
      afterDescription: 'A clean, categorized, and highly interactive extras selection grid.'
    },
    {
      id: 'lotus-personal-redesign',
      title: 'Lotus Car Rental Personal Details',
      category: 'checkout-experience',
      shortDescription: 'A streamlined, friction-free redesign of the checkout and personal details form.',
      date: '2026',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #8b5cf6, #5b21b6' },
      liveUrl: 'https://www.lotuscarrental.is/rent-a-car-in-iceland/personal',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO', 'Forms'],
      tags: ['Forms', 'Checkout', 'CRO', 'UX'],
      overview: 'The final major step of the booking funnel: collecting driver details and processing the reservation. The primary goal was to eliminate form friction, reduce cognitive load, and ensure high trust during data entry.',
      whatChanged: [
        'Redesigned the form layout from a single long column into logical, bite-sized sections.',
        'Added inline validation to prevent submission errors before they occur.',
        'Improved the visual hierarchy of the booking summary to reinforce trust and transparency.'
      ],
      frontendWork: [
        'Built custom, highly-accessible form inputs with floating labels and instant visual feedback.',
        'Implemented complex conditional validation logic based on the driver\'s country and age.',
        'Optimized autocomplete attributes to drastically speed up form completion on mobile devices.'
      ],
      technicalChallenges: [
        'Managing strict validation states while keeping the UI feeling fast, lightweight, and unintrusive.',
        'Securely handling the transition from personal details into the payment gateway without losing session data.'
      ],
      beforeImage: 'images/personal-c.jpg',
      afterImage: 'images/personal-v.jpg',
      beforeDescription: 'A rigid, traditional form layout with poor error handling.',
      afterDescription: 'A modern, segmented checkout experience with inline validation.'
    },
    {
      id: 'lotus-receipt-redesign',
      title: 'Lotus Car Rental Booking Receipt',
      category: 'checkout-experience',
      shortDescription: 'A complete redesign of the final booking receipt page, focusing on booking confirmation clarity and dynamic print layout.',
      date: '2026',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #f43f5e, #be123c' },
      liveUrl: 'https://www.lotuscarrental.is/rent-a-car-in-iceland/receipt',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Receipt', 'Checkout', 'CRO', 'UX'],
      overview: 'The final step of the car rental checkout funnel. The goal of the receipt page redesign was to provide a clean, reassuring summary of the rental, highlight pickup instructions, and offer a print- and download-friendly layout.',
      whatChanged: [
        'Redesigned the receipt page layout with structured, clear sections for booking details, vehicle info, and pickup/drop-off instructions.',
        'Implemented high-visibility status tags and a dedicated "Next Steps" section to guide travelers arriving in Iceland.',
        'Simplified the cost breakdown and payment status to reinforce transparent pricing and details.'
      ],
      frontendWork: [
        'Created a modular checkout summary component displaying rental duration, selected options, and coverage.',
        'Engineered a print-specific CSS stylesheet (@media print) to ensure clean, professional physical or PDF printouts.',
        'Optimized responsive typography and layout for mobile, making it easy for customers to reference the receipt at the rental desk.'
      ],
      technicalChallenges: [
        'Structuring dynamic data rendering to accommodate variable add-ons, insurance packages, and local taxes.',
        'Creating print-optimized layouts that remove navigation headers, footers, and interactive buttons while preserving key booking information.'
      ],
      beforeImage: 'images/receipt-c.jpg',
      afterImage: 'images/receipt-v.jpg',
      beforeDescription: 'The original checkout confirmation receipt with dense text and basic formatting.',
      afterDescription: 'A structured, responsive confirmation page with clear highlights and a print-optimized design.'
    },
    {
      id: 'lotus-home-redesign',
      title: 'Lotus Car Rental Homepage',
      category: 'landing-page',
      shortDescription: 'A complete redesign of the Lotus Car Rental homepage to optimize user engagement and booking funnel entry.',
      date: '2026',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #06b6d4, #0891b2' },
      liveUrl: 'https://www.lotuscarrental.is/',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Homepage', 'Landing Page', 'CRO', 'UX'],
      overview: 'A comprehensive redesign of the main homepage to increase search completion, decrease bounce rate, and drive more traffic into the booking funnel. The focus was on clarifying key value propositions and simplifying the search form.',
      whatChanged: [
        'Re-engineered the hero booking search widget with a cleaner, highly-responsive input layout.',
        'Restructured the key value propositions (no deposit, unlimited mileage) into high-contrast visual badges below the fold.',
        'Simplified the navigation header and prominent call-to-actions (CTAs) for mobile users.'
      ],
      frontendWork: [
        'Implemented custom date-picker and dropdown selector elements to improve usability and reduce input errors.',
        'Developed a responsive layout with smooth transitions for tabbed vehicle category highlights.',
        'Optimized media assets and critical CSS paths to ensure fast first-paint times on slow mobile connections.'
      ],
      technicalChallenges: [
        'Ensuring the search widget inputs validate correctly across different localization formats and time zones.',
        'Designing a lightweight slider for reviews and testimonials that remains fully performant without heavy dependencies.'
      ],
      beforeImage: 'images/lotuscarrental-home-c.jpg',
      afterImage: 'images/lotuscarrental-home-v.jpg',
      beforeDescription: 'The original homepage with a complex layout and cluttered booking widget.',
      afterDescription: 'The redesigned homepage featuring a clean hero area, simplified search widget, and clear value statements.'
    },
    {
      id: 'lucyandyak-pdp-size-redesign',
      title: 'Lucy & Yak Product Page Size Selector',
      category: 'product-page',
      shortDescription: 'A conversion-focused redesign of the size selection interface on the Lucy & Yak product detail pages.',
      date: '2026',
      featured: true,
      isLive: false,
      thumbnail: { gradient: '135deg, #ec4899, #8b5cf6' },
      liveUrl: 'https://lucyandyak.com/collections/new-in',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Product Page', 'Size Selector', 'CRO', 'UX'],
      overview: 'An experiment designed to optimize the size selection experience on Lucy & Yak\'s product detail pages (PDP). By redesigning the size options layout and integrating clearer availability status, the goal was to reduce sizing hesitation and add-to-cart friction.',
      whatChanged: [
        'Redesigned the size selector layout from a traditional dropdown or basic grid into an interactive button list with clearer active states.',
        'Implemented visual strikes and lower opacity for out-of-stock sizes to immediately communicate availability.',
        'Integrated a highly accessible and intuitive sizing guide link directly above the size selector.'
      ],
      frontendWork: [
        'Built responsive size tile elements with clean focus rings and custom transition effects.',
        'Coded dynamic helper labels to display remaining inventory alerts (e.g. "Only 2 left") when selecting low-stock sizes.',
        'Engineered flexible flexbox/grid containers to handle variable size lists (e.g., standard vs. petite sizes) cleanly across screen dimensions.'
      ],
      technicalChallenges: [
        'Synchronizing the custom selected size state with the native Shopify e-commerce cart drawer system.',
        'Ensuring high accessibility compliance (WCAG 2.1 AA) for focus states and screen-reader announcements when sizing selections change.'
      ],
      beforeImage: 'images/lucyandyak-product-control.jpg',
      afterImage: 'images/lucyandyak-product-variant.jpg',
      beforeDescription: 'The original product detail page with less intuitive size selection layout.',
      afterDescription: 'The redesigned product detail page featuring a modernized size-selection interface with clear visual cues.'
    },
    {
      id: 'lucyandyak-collection-banner-redesign',
      title: 'Lucy & Yak Collection Grid Promo Banner',
      category: 'collection-page',
      shortDescription: 'Implementation and optimization of an inline promotional banner for gift cards within the product collection grid.',
      date: '2026',
      featured: false,
      isLive: false,
      thumbnail: { gradient: '135deg, #10b981, #3b82f6' },
      liveUrl: 'https://lucyandyak.com/collections',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Collection Page', 'Promo Banner', 'CRO', 'UX'],
      overview: 'An A/B test targeting the collection pages to promote Lucy & Yak\'s gift card offerings. The variant introduces a highly engaging, brand-aligned promotional card ("Gift Card Boost") directly within the product grid list, utilizing empty space and high-intent browsing moments.',
      whatChanged: [
        'Designed and integrated a modular promotional grid card template styled specifically to blend with product items.',
        'Added compelling value messaging ("Gift Card Boost") with a distinct Call-to-Action to encourage gifting during active catalog browsing.',
        'Optimized the placement index in the product loop (e.g. after the 6th or 8th product card) for optimal visibility and click-through rates.'
      ],
      frontendWork: [
        'Developed a responsive grid banner using CSS Grid spanning 1 or 2 columns based on viewport sizes (mobile vs. desktop).',
        'Ensured consistent card height and vertical alignment matching neighboring product items.',
        'Coded smooth hover scaling animations and highlight outlines to increase promotional engagement.'
      ],
      technicalChallenges: [
        'Dynamically injecting the promotional banner component directly into the Shopify Liquid loop or Javascript collection rendering engine.',
        'Ensuring the custom injected card does not break keyboard navigation order (Tab index) or catalog layout flow.'
      ],
      beforeImage: 'images/lucyandyak-collection-control.jpg',
      afterImage: 'images/lucyandyak-collection-variant.jpg',
      beforeDescription: 'The original collection catalog grid displaying only product items without any inline promos.',
      afterDescription: 'The redesigned collection grid featuring an integrated "Gift Card Boost" promotional banner.'
    },
    {
      id: 'dutchbarn-pdp-social-proof',
      title: 'Dutch Barn Vodka Social Proof Banner',
      category: 'product-page',
      shortDescription: 'Implementation of a dynamic social proof and popularity banner overlaid on the main product image.',
      date: '2026',
      featured: false,
      isLive: false,
      thumbnail: { gradient: '135deg, #0f766e, #115e59' },
      liveUrl: 'https://dutchbarn.com/products/dutch-barn-vodka',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Product Page', 'Social Proof', 'CRO', 'UX'],
      overview: 'An experiment designed to leverage social proof on the Dutch Barn Vodka product page. The variant introduces a dynamic popularity banner overlaid directly on the primary product image, indicating purchase velocity ("XXX sold in the last 24 hours") to build trust and urgency.',
      whatChanged: [
        'Designed and integrated a floating popularity banner overlay on the product media gallery component.',
        'Added real-time messaging displaying item velocity/popularity metrics based on recent sales.',
        'Optimized styling to align with Dutch Barn\'s premium, minimalist brand design.'
      ],
      frontendWork: [
        'Built an absolute-positioned floating banner component that overlays perfectly on the responsive image container across all viewport sizes.',
        'Implemented custom CSS layouts to ensure the banner remains legible and doesn\'t block key product details or zoom indicators.',
        'Added entry fade-in animations to draw subtle attention to the badge on page load.'
      ],
      technicalChallenges: [
        'Handling responsive positioning so the overlay stays in the correct relative position during mobile swipe gestures on the image gallery.',
        'Ensuring screen-readers correctly parse the accessibility descriptions of the visual overlay banner.'
      ],
      beforeImage: 'images/Product-dutch-barn-vodka-control.jpg',
      afterImage: 'images/Product-dutch-barn-vodka-variant.jpg',
      beforeDescription: 'The original product detail page showing only the clean product image.',
      afterDescription: 'The redesigned product page featuring a floating popularity and sales velocity banner overlay.'
    },
    {
      id: 'generationtux-pdp-sticky-bar',
      title: 'Generation Tux Sticky Customization Bar',
      category: 'product-page',
      shortDescription: 'Implementation of a sticky product configuration and action bar at the bottom of the product page.',
      date: '2026',
      featured: true,
      isLive: false,
      thumbnail: { gradient: '135deg, #1e293b, #0f172a' },
      liveUrl: 'https://generationtux.com/collection/tuxedos-and-suits/mystic-blue-peak-lapel-suit',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Product Page', 'Sticky Bar', 'CRO', 'UX'],
      overview: 'An experiment designed to increase booking/customization progression on Generation Tux product pages. The variant adds a detailed sticky bottom bar that displays selected items, current pricing, and a clear call-to-action ("Customize Fit" or "Rent Suit") that remains accessible as users scroll through suit details.',
      whatChanged: [
        'Designed and built a sticky bottom bar component to display real-time configuration summary and price.',
        'Added prominent primary CTAs directly on the sticky bar for immediate access during scroll.',
        'Optimized styling to match Generation Tux\'s clean, luxury branding with subtle borders and shadows.'
      ],
      frontendWork: [
        'Implemented responsive CSS layout rules to show/hide specific options (e.g. detailed items vs. price/CTA only) based on screen width.',
        'Created smooth viewport-entry transitions when scrolling past the main configuration form.',
        'Ensured the sticky element has proper z-index layering to sit on top of product details but beneath modal dialogues.'
      ],
      technicalChallenges: [
        'Managing smooth intersection observation to transition the sticky footer in/out as the main add-to-cart button enters or leaves the viewport.',
        'Syncing the sticky bar options dynamically as users change colors, sizes, or custom items in the main builder.'
      ],
      beforeImage: 'images/generationtux-C.jpg',
      afterImage: 'images/generationtux-V.jpg',
      beforeDescription: 'The original product detail page without a sticky configuration summary or action bar.',
      afterDescription: 'The redesigned product page featuring a dynamic sticky bottom bar that summarizes details, price, and actions.'
    },
    {
      id: 'wefeedraw-hero-tabs',
      title: 'We Feed Raw Interactive Info Tabs',
      category: 'landing-page',
      shortDescription: 'An interactive, tabbed content switcher built directly below the hero section of the subscription landing page.',
      date: '2026',
      featured: false,
      isLive: false,
      thumbnail: { gradient: '135deg, #ea580c, #c2410c' },
      liveUrl: 'https://try.wefeedraw.com/meals-fb-mof',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Landing Page', 'Interactive Tabs', 'CRO', 'UX'],
      overview: 'An A/B test on the primary subscription landing page for We Feed Raw. The variant replaces a static text layout below the hero with an interactive tab switcher, allowing prospective customers to quickly toggle between recipe plans, transition guides, and ingredient transparency details.',
      whatChanged: [
        'Designed and integrated a tabbed button navigation layout below the hero section.',
        'Developed modular content cards that switch visibility dynamically depending on the active tab selection.',
        'Simplified complex informational text into clean visual chunks separated by toggle states.'
      ],
      frontendWork: [
        'Coded a pure vanilla JavaScript tab state manager with accessibility keyboard controls (arrow keys, Space/Enter).',
        'Implemented smooth opacity and translation fade-in animations for tab content changes.',
        'Built a horizontal scroll fallback for mobile devices so all tab headers remain visible and readable.'
      ],
      technicalChallenges: [
        'Ensuring instant layout paint and preventing content shift (CLS) during tab switches on various screen heights.',
        'Tracking click events on individual tab options to feed analytics engines without slowing down UI transitions.'
      ],
      beforeImage: 'images/wefeedraw-home-c.jpg',
      afterImage: 'images/wefeedraw-home-V.jpg',
      beforeDescription: 'The original subscription landing page with static content blocks below the fold.',
      afterDescription: 'The redesigned landing page featuring a highly interactive tabbed navigation widget for streamlined information.'
    },
    {
      id: 'rasa-contact-redesign',
      title: 'Rasa Contact & Lead Gen Page',
      category: 'landing-page',
      shortDescription: 'A complete redesign of Rasa\'s B2B contact and lead generation page to streamline enterprise inquiries.',
      date: '2026',
      featured: true,
      isLive: false,
      thumbnail: { gradient: '135deg, #7c3aed, #4f46e5' },
      liveUrl: 'https://rasa.com/connect-with-rasa',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Landing Page', 'Contact Form', 'CRO', 'UX'],
      overview: 'A comprehensive redesign of Rasa\'s core B2B contact and consultation landing page. The objective was to decrease form abandonment and elevate the quality of incoming developer and enterprise sales leads by restructuring page hierarchy and form UX.',
      whatChanged: [
        'Redesigned the layout into a clean two-column split, putting form fields on one side and trust-building social proof on the other.',
        'Re-engineered form fields with floating labels, clear field groupings, and customized input selectors.',
        'Improved mobile responsiveness to prevent page zoom behaviors during form interactions.'
      ],
      frontendWork: [
        'Coded highly responsive layout components that shift seamlessly from side-by-side on desktop to a stacked layout on mobile.',
        'Implemented advanced frontend input validation rules that check email formats (blocking generic domains like gmail/yahoo for enterprise leads) in real time.',
        'Built smooth transitions for input states (hover, focus, active, error) with modern border transitions.'
      ],
      technicalChallenges: [
        'Creating custom validation middleware that checks enterprise email requirements without introducing delays to the form submission process.',
        'Ensuring the custom form elements work reliably with HubSpot or Marketo integration script handlers.'
      ],
      beforeImage: 'images/Rasa-C.jpg',
      afterImage: 'images/Rasa-V.jpg',
      beforeDescription: 'The original contact page with traditional form styling and standard page hierarchy.',
      afterDescription: 'The completely redesigned contact page featuring modern form elements and streamlined information panels.'
    },
    {
      id: 'tenable-pricing-redesign',
      title: 'Tenable Nessus Campaign Pricing Page',
      category: 'pricing-page',
      shortDescription: 'A comprehensive redesign of the Nessus multi-product campaign purchase landing page to simplify licensing selection.',
      date: '2026',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #0284c7, #0369a1' },
      liveUrl: 'https://www.tenable.com/lp/campaigns/25/nessus-multiprdct/buy',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Pricing Page', 'B2B Checkout', 'CRO', 'UX'],
      overview: 'An optimization test on Tenable\'s Nessus buy-flow landing page. The redesigned variant replaces the old, dense table-based buy layout with modern pricing cards, a clean quantity multiplier widget, and an optimized path to the cart.',
      whatChanged: [
        'Redesigned the Nessus pricing grid into elegant, high-contrast B2B product selection cards.',
        'Created an interactive licensing calculator that dynamically scales pricing based on seat counts and support tiers.',
        'Reorganized product details, technical requirements, and FAQ sections into clean tabs at the bottom to reduce scroll fatigue.'
      ],
      frontendWork: [
        'Developed modular CSS layouts using modern Flexbox grids for comparative product features.',
        'Coded a custom JS calculator component that instantly updates licensing quotes in real time based on user configurations.',
        'Optimized styling consistency across custom buttons and select states for a unified premium UI.'
      ],
      technicalChallenges: [
        'Synchronizing complex dynamic quantity pricing logic with the Eloqua/Salesforce backend e-commerce cart URL generation.',
        'Building custom keyboard accessible number sliders for license quantity inputs.'
      ],
      beforeImage: 'images/Tenable-LP-C.jpg',
      afterImage: 'images/Tenable-LP-V.jpg',
      beforeDescription: 'The original campaigns purchase page with complex tables and high cognitive load.',
      afterDescription: 'The redesigned campaigns page featuring simplified pricing cards and a dynamic quantity selector.'
    },
    {
      id: 'tenable-one-landing-redesign',
      title: 'Tenable One Campaign Landing Page',
      category: 'landing-page',
      shortDescription: 'A conversion-driven redesign of the Tenable One exposure management campaign landing page.',
      date: '2026',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #f97316, #c2410c' },
      liveUrl: 'https://www.tenable.com/lp/campaigns/25/tenable-one/',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Landing Page', 'Lead Generation', 'CRO', 'UX'],
      overview: 'An enterprise-focused A/B test redesigning the campaign landing page for Tenable One. The variant replaces a traditional layout with a clean, high-impact hero structure, optimized benefit cards, and a simplified demo request flow to improve B2B customer acquisition.',
      whatChanged: [
        'Reconstructed the hero header with clear typography, bold call-to-actions, and an integrated product graphic.',
        'Redesigned the lead collection form with cleaner inputs, responsive grids, and reduced cognitive friction.',
        'Reorganized client testimonial sections and product feature highlights into highly readable sections below the fold.'
      ],
      frontendWork: [
        'Coded responsive flexbox benefit cards that scale beautifully across varying viewport widths.',
        'Implemented accessible, semantic HTML form controls with clear visual indicator states for focus and error.',
        'Optimized styling files and page rendering paths to ensure fast interactive responses on mobile networks.'
      ],
      technicalChallenges: [
        'Ensuring the custom form interacts perfectly with enterprise-wide marketing automation tracking codes.',
        'Handling responsive high-resolution assets without impacting overall page performance and LCP.'
      ],
      beforeImage: 'images/Tenable-5059-LP-C.jpg',
      afterImage: 'images/Tenable-5059-LP-V.jpg',
      beforeDescription: 'The original Tenable One campaign page with dense content and standard layout.',
      afterDescription: 'The redesigned campaign page featuring a modern hero design, organized benefits grid, and an optimized form.'
    },
    {
      id: 'vodafone-pacotes-pricing',
      title: 'Vodafone Portugal Packages Pricing Table',
      category: 'pricing-page',
      shortDescription: 'A modular, conversion-focused packages and pricing comparison table for Vodafone Portugal broadband plans.',
      date: '2026',
      featured: true,
      isLive: false,
      thumbnail: { gradient: '135deg, #ef4444, #dc2626' },
      liveUrl: 'https://www.vodafone.pt/pacotes/',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Pricing Page', 'Comparison Table', 'CRO', 'UX'],
      overview: 'An A/B test designed to optimize package comparisons on Vodafone Portugal\'s fiber broadband page. The variant introduces a completely redesigned, highly detailed comparative pricing table below the fold, enabling users to easily evaluate broadband speed, TV channels, and mobile SIM limits side-by-side.',
      whatChanged: [
        'Replaced standard package listing layouts with a structured, multi-column comparative grid layout.',
        'Added prominent badges highlighting key features (e.g., HBO Max included, speed boosts) and price highlights.',
        'Standardized action buttons across all package columns to create a consistent and clean buy flow.'
      ],
      frontendWork: [
        'Coded a responsive comparative layout using CSS Grid that smoothly adapts to horizontal scroll panels on tablet and mobile viewports.',
        'Implemented a sticky table headers mechanism so column package names remain visible as the customer scrolls down through deep technical specifications.',
        'Added subtle CSS hover zoom scales and shadow lifts to active comparison rows to improve scannability.'
      ],
      technicalChallenges: [
        'Developing an accessible horizontal scroll indicator for mobile viewports to prevent user confusion when viewing wide comparative tables.',
        'Configuring the table UI to handle dynamically injected promo pricing tags without creating page layout shifts (CLS).'
      ],
      beforeImage: 'images/pacotes-c.jpg',
      afterImage: 'images/pacotes-V.jpg',
      beforeDescription: 'The original broadband packages page displaying traditional listing layouts with dense detail blocks.',
      afterDescription: 'The redesigned page featuring a clean, responsive, and comparative pricing table.'
    },
    {
      id: 'invoicesimple-pricing-redesign',
      title: 'Invoice Simple Pricing & Plans',
      category: 'pricing-page',
      shortDescription: 'A sleek, conversion-focused redesign of the SaaS subscription pricing and packages page.',
      date: '2026',
      featured: false,
      isLive: false,
      thumbnail: { gradient: '135deg, #2563eb, #3b82f6' },
      liveUrl: 'https://www.invoicesimple.com/pricing-packages',
      technologies: ['HTML5', 'CSS3', 'Vanilla JS', 'CRO'],
      tags: ['Pricing Page', 'SaaS Checkout', 'CRO', 'UX'],
      overview: 'An A/B test targeting the pricing page for Invoice Simple. The variant modernizes the SaaS plans presentation by introducing clean, comparative pricing cards, a billing cycle toggle (Monthly vs. Annual), and restructured benefit lists to reduce cart drop-offs.',
      whatChanged: [
        'Reconstructed the subscription card design with premium borders, typography, and clear visual tiering.',
        'Implemented a clean billing duration toggle (Monthly/Annual) showing explicit percentage savings.',
        'Simplified plan detail bullet points to focus on high-value features (e.g. unlimited invoices, client management).'
      ],
      frontendWork: [
        'Coded a custom interactive toggle button that dynamically updates the price values across all cards with swift animation transitions.',
        'Styled responsive cards that align side-by-side on desktop and stack into structured full-width cards on mobile.',
        'Ensured clean border highlights and active plan highlights to drive focus towards the recommended tier.'
      ],
      technicalChallenges: [
        'Developing dynamic JavaScript functions to update multiple price string states instantly without causing page layout shift (CLS).',
        'Making sure the checkout links generated for each plan dynamically adapt to selected coupon/annual discount codes.'
      ],
      beforeImage: 'images/Invoice-simple-C.jpg',
      afterImage: 'images/Invoice-simple-V.jpg',
      beforeDescription: 'The original pricing layout with complex details and less clear plan distinction.',
      afterDescription: 'The redesigned pricing page featuring comparative cards, billing toggle, and structured benefit highlights.'
    }
  ]
};
