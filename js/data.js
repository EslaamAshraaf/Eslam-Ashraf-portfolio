/* Project data — edit this file to update the cards on the home page AND the case-study modals.
   Replace each "#" in `links` with your real Google Play / App Store / GitHub repository URL.
   `icon` is the app icon shown on the home page (hero + cards), `cover` the app screen used on cards & case studies, `images` the screenshot carousel. */
window.PROJECTS = [
  {
    id: 'farrah-now', name: 'Farrah now', kind: 'Social travel', emoji: '📍', g: 'g1',
    tagline: 'Discover nearby places, share moments and explore together.',
    summary: 'A social discovery app for iOS and Android that helps people find, view and share places around them.',
    highlights: ['Google Maps & geolocation to find nearby places', 'Google Sign-In and deep linking', 'Camera, microphone and photo library sharing'],
    chips: ['Flutter', 'Clean Architecture', 'MVVM', 'FCM'],
    images: ['assets/projects/farrah-now/1.webp', 'assets/projects/farrah-now/2.webp', 'assets/projects/farrah-now/3.webp'],
    cover: 'assets/projects/farrah-now/cover.webp',
    icon: 'assets/projects/farrah-now/icon.png',
    overview: 'A cross-platform social discovery app built with Flutter for iOS and Android. Users find and view nearby places on the map, sign in with Google, and share photos and audio, all on a scalable codebase structured with Clean Architecture and the MVVM pattern.',
    facts: [['Platforms', 'iOS & Android'], ['Framework', 'Flutter & Dart'], ['Architecture', 'Clean Architecture · MVVM'], ['Notifications', 'Firebase Cloud Messaging']],
    features: [
      ['Nearby places', 'Google Maps API and geolocation let users find and view places around them.'],
      ['Secure sign-in', 'Google Sign-In and deep linking for a secure, seamless login experience.'],
      ['Media sharing', 'Camera, microphone and photo library integration for sharing moments.'],
      ['Real-time alerts', 'Push notifications delivered with Firebase Cloud Messaging.']
    ],
    stack: {
      'Framework': ['Flutter', 'Dart'],
      'Architecture': ['Clean Architecture', 'MVVM'],
      'Maps & location': ['Google Maps API', 'Geolocation'],
      'Auth & linking': ['Google Sign-In', 'Deep Linking'],
      'Device APIs': ['Camera', 'Microphone', 'Photo Library'],
      'Messaging': ['Firebase Cloud Messaging']
    },
    challenge: {
      problem: 'Fuse continuous device geolocation with map-backed place discovery while keeping the UI free of platform-service concerns, and make authenticated sessions survive deep-link entry from external surfaces.',
      solution: 'Clean Architecture under MVVM: domain use-cases stay framework-agnostic, repositories abstract Maps, location and auth providers, and view-models expose immutable state streams. Auth session lifecycle is first-class state so deep links mid-session resolve without re-auth; media capture sits behind an injectable device-API gateway for testability.'
    },
    polish: [
      'Location updates debounced and batched so map interaction stays on the main path',
      'Media compression handled off the UI thread',
      'Responsive layouts across phone classes',
      'FCM notifications surfaced without blocking the UI'
    ],
    links: {
      play: 'https://play.google.com/store/apps/details?id=com.wanderr.app&hl=en',
      store: 'https://apps.apple.com/us/app/farrah-now/id6760767174?l=ar',
      repo: '#'
    }
  },
  {
    id: 'mv-limousine', name: 'MV Limousine', kind: 'Car rental', emoji: '🚘', g: 'g2',
    tagline: 'Standard and VIP car rental with live pricing and tracking.',
    summary: 'A rental experience with two service tiers, live pricing, driver availability and multi-step booking.',
    highlights: ['Google Maps & Places for delivery and tracking links', 'Complex state handled with Cubit', 'Data layer on a RESTful Laravel API'],
    chips: ['Flutter', 'Cubit', 'Google Places', 'Laravel API', 'FCM'],
    images: ['assets/projects/mv-limousine/1.webp', 'assets/projects/mv-limousine/2.webp', 'assets/projects/mv-limousine/3.webp'],
    cover: 'assets/projects/mv-limousine/cover.webp',
    icon: 'assets/projects/mv-limousine/icon.png',
    overview: 'A cross-platform car rental app supporting two distinct service tiers: Standard and VIP. It handles delivery locations, dynamic tracking links for orders and multi-step booking workflows, on top of a RESTful Laravel API.',
    facts: [['Platforms', 'iOS & Android'], ['State management', 'Cubit (BLoC)'], ['Backend', 'RESTful Laravel API'], ['Maps', 'Google Maps & Places SDK']],
    features: [
      ['Two service tiers', 'Standard and VIP experiences supported in one app.'],
      ['Delivery & tracking', 'Google Maps & Places SDK handle delivery locations and generate dynamic tracking links for orders.'],
      ['Live booking logic', 'Cubit manages real-time price calculations, driver availability and multi-step booking workflows.'],
      ['Robust data layer', 'Interacts with a RESTful Laravel API for car data, owner profiles and order history.'],
      ['Push notifications', 'Real-time updates delivered with Firebase Cloud Messaging.']
    ],
    stack: {
      'Framework': ['Flutter', 'Dart'],
      'State management': ['Cubit (BLoC)'],
      'Backend': ['RESTful Laravel API'],
      'Maps & places': ['Google Maps SDK', 'Google Places SDK'],
      'Messaging': ['Firebase Cloud Messaging']
    },
    challenge: {
      problem: 'A single booking funnel spans two service tiers with live price recalculation, driver availability, delivery-location selection, and an order lifecycle that must stay consistent across multi-step navigation and intermittent connectivity.',
      solution: 'The booking flow is an explicit Cubit state machine — typed states with guarded transitions per step, with price recalculation as a pure derivation of current state. Dio interceptors centralize auth, error normalization and retries behind a repository layer over the Laravel API; Maps and Places sit behind service abstractions; order tracking is a reactive stream.'
    },
    polish: [
      'Booking wizard state preserved across route transitions',
      'Price and availability calls debounced to cut API chatter',
      'Live tracking stays smooth under status updates',
      'Dual-tier flows responsive across devices'
    ],
    links: {
      play: 'https://play.google.com/store/apps/details?id=com.Triple.MVLimousine&hl=en',
      store: 'https://apps.apple.com/eg/app/mv-limousine/id6757188466',
      repo: '#'
    }
  },
  {
    id: 'babytrack', name: 'BabyTrack', kind: 'Baby care · On-device AI', emoji: '👶', g: 'g3',
    tagline: 'Growth tracking and real-time cry detection, in a Liquid Glass interface.',
    summary: 'Growth tracking, analytics and real-time cry detection, wrapped in a custom Liquid Glass interface.',
    highlights: ['On-device TensorFlow Lite cry classifier', 'Dio networking with token-refresh interceptors', 'Arabic & English with full RTL, light & dark themes'],
    chips: ['Riverpod', 'go_router', 'TFLite', 'fl_chart', 'Dio'],
    images: ['assets/projects/babytrack/1.webp', 'assets/projects/babytrack/2.webp', 'assets/projects/babytrack/3.webp'],
    cover: 'assets/projects/babytrack/cover.webp',
    icon: 'assets/projects/babytrack/icon.png',
    overview: 'A cross-platform baby care app for iOS and Android with 20+ screens, real-time cry detection, growth tracking and analytics. It pairs an on-device TensorFlow Lite audio classifier with a server-side prediction API, and wraps everything in a custom Liquid Glass UI.',
    facts: [['Platforms', 'iOS & Android'], ['State management', 'Riverpod'], ['Navigation', 'go_router'], ['On-device AI', 'TensorFlow Lite']],
    features: [
      ['Real-time cry detection', 'An on-device TensorFlow Lite audio classifier, alongside a server-side prediction API.'],
      ['Growth tracking & analytics', '20+ screens with animated dashboards and interactive charts built with fl_chart.'],
      ['Robust networking', 'Dio with token-refresh interceptors, integrating Laravel and Sanctum REST APIs for authentication, baby profiles and notifications.'],
      ['Arabic & English', 'Full localization with RTL support and persistent light and dark themes.'],
      ['Liquid Glass UI', 'A custom glass-style interface with animated dashboards.'],
      ['Secure by default', 'flutter_secure_storage for credentials and Firebase Cloud Messaging for push notifications.']
    ],
    stack: {
      'Framework': ['Flutter', 'Dart'],
      'State & navigation': ['Riverpod', 'go_router'],
      'Networking': ['Dio', 'Token-refresh interceptors', 'Laravel Sanctum REST APIs'],
      'Machine learning': ['TensorFlow Lite', 'Server-side prediction API'],
      'UI & charts': ['Liquid Glass UI', 'fl_chart', 'Arabic/English RTL', 'Light & dark themes'],
      'Security & messaging': ['flutter_secure_storage', 'Firebase Cloud Messaging']
    },
    challenge: {
      problem: 'Run continuous audio-based cry classification on-device with acceptable latency and battery cost, reconcile model inferences with server-side predictions, keep auth fresh across long sessions, and drive 20+ chart-heavy screens inside a heavily animated custom UI.',
      solution: 'A two-tier ML pipeline: on-device TensorFlow Lite classifier for real-time, privacy-preserving detection plus a server-side prediction API, reconciled at the domain level. Riverpod providers stream classification events reactively; Dio token-refresh uses single-flight refresh with queued replay to eliminate race conditions; credentials live in flutter_secure_storage; go_router keeps the 20+ screen tree declarative.'
    },
    polish: [
      'Inference runs off the UI isolate',
      'fl_chart dashboards animate without jank via scoped Riverpod rebuilds',
      'Full Arabic RTL with persistent light and dark themes',
      'Secure credential storage by default'
    ],
    links: {
      play: 'https://play.google.com/store/apps/details?id=com.babytrackk.app',
      store: 'https://apps.apple.com/us/app/baby-track/id6770317630',
      repo: '#'
    }
  },
  {
    id: 'foteek', name: 'Foteek', kind: 'E-commerce · Footwear', emoji: '👟', g: 'g4',
    tagline: 'A sneaker store — brands, wishlist, cart and live order tracking.',
    summary: 'A footwear shopping app with brand filters, product discovery, wishlist, cart and end-to-end order tracking.',
    highlights: ['Brand discovery — Nike, Adidas, Puma, Reebok', 'Order tracking across All, Active, Completed and Cancelled', 'Wishlist, cart and profile in one clean retail UI'],
    chips: ['Flutter', 'E-commerce', 'Search & filters', 'Order tracking'],
    images: ['assets/projects/foteek/1.webp', 'assets/projects/foteek/2.webp', 'assets/projects/foteek/3.webp'],
    cover: 'assets/projects/foteek/cover.webp',
    icon: 'assets/projects/foteek/icon.png',
    overview: 'A cross-platform footwear store where customers discover sneakers by brand, search the catalogue, save favourites to a wishlist and follow every order from confirmation to delivery. The UI pairs a monochrome base with a single strong accent, keeping product photography front and centre.',
    facts: [['Platforms', 'iOS & Android'], ['Category', 'E-commerce · Footwear'], ['Core flows', 'Search · Wishlist · Cart · Orders'], ['Order states', 'All · Active · Completed · Cancelled']],
    features: [
      ['Brand discovery', 'A brand row and filters let shoppers jump straight to Nike, Adidas, Puma and Reebok.'],
      ['Featured products', 'Home surfaces featured products with favourites and quick product cards.'],
      ['Wishlist & cart', 'Save products for later and collect picks into a single cart before checkout.'],
      ['Order tracking', 'Every order shows its live status — pending confirmation through to completed or cancelled.'],
      ['Profile & notifications', 'A lightweight profile tab with notifications and account settings.']
    ],
    stack: {
      'Framework': ['Flutter', 'Dart'],
      'UI': ['Search & brand filters', 'Product grids & cards', 'Cart & wishlist'],
      'Flows': ['Order history', 'Order status tracking', 'Notifications']
    },
    challenge: {
      problem: 'Keep catalogue search, brand filters, wishlist mutations and cart operations instantly consistent while orders move through four lifecycle states — without stale UI or duplicate sources of truth between tabs.',
      solution: 'Immutable domain models behind a repository-backed data layer, with presentation state derived reactively so a wishlist mutation reflects instantly across grids, cards and detail screens. Order status is a single enum driving both tab filters and per-item presentation; search and brand filters compose as pure predicate layers over the catalogue stream.'
    },
    polish: [
      'Lazy product grids with image caching for smooth scrolling',
      'Optimistic cart and wishlist actions with API reconciliation',
      'Single-accent design system keeps product photography dominant',
      'Lightweight profile and notifications preserve navigation speed'
    ],
    links: {
      play: 'https://play.google.com/store/apps/details?id=com.footek.triple&hl=en',
      store: 'https://apps.apple.com/au/app/footek/id6795145200',
      repo: '#'
    }
  },
  {
    id: 'rbcs', name: 'RBCS', kind: 'E-learning · Medical', emoji: '🩺', g: 'g5',
    tagline: 'A medical learning hub — classes, specialties and mentors.',
    summary: 'An e-learning app for medical learners: categorised classes, free video previews, lesson breakdowns and top mentors.',
    highlights: ['Class catalogue by category and specialty', 'Course detail with lessons, reviews and free previews', 'Mentor profiles, ratings and favourites'],
    chips: ['Flutter', 'E-learning', 'Video lessons', 'Course detail'],
    images: ['assets/projects/rbcs/1.webp', 'assets/projects/rbcs/2.webp', 'assets/projects/rbcs/3.webp'],
    cover: 'assets/projects/rbcs/cover.webp',
    icon: 'assets/projects/rbcs/icon.png',
    overview: 'A medical learning hub that organises classes, specialties and mentors around one home feed. Learners browse categories, open a class detail screen with a free video preview, work through structured lessons and keep the classes they care about in favourites.',
    facts: [['Platforms', 'iOS & Android'], ['Domain', 'Medical education'], ['Content', 'Classes · Lessons · Mentors'], ['Extras', 'Ratings · Free previews']],
    features: [
      ['Learning hub home', 'Greeting header, category carousel, featured classes and a top-mentor rail.'],
      ['Class detail', 'Video hero with a free preview, category, duration, lesson count and mentor.'],
      ['Structured lessons', 'Expandable lesson lists with sections, free items and locked content.'],
      ['Ratings & reviews', 'Star ratings and reviews for classes, plus a tools tab per class.'],
      ['Favourites', 'Save classes and mentors to revisit later.']
    ],
    stack: {
      'Framework': ['Flutter', 'Dart'],
      'UI': ['Category carousels', 'Video previews', 'Tabbed class detail'],
      'Flows': ['Search & filters', 'Favourites', 'Mentor profiles']
    },
    challenge: {
      problem: 'Present a deep content hierarchy — category to class to lesson sections with free vs. locked items — alongside ratings, reviews and mentors, without overwhelming learners or duplicating state logic per content type.',
      solution: 'A layered domain graph of categories, classes, lesson sections and mentors behind a content repository; the class-detail screen composes reusable sections from one view-model. Free-preview vs. locked access rules live at the domain level; favourites are a reactive persisted set syncing hearts across rails and cards; video playback sits behind its own abstraction.'
    },
    polish: [
      'Carousels and lesson lists virtualized for smooth scrolling',
      'Expandable lesson sections animate without layout thrash',
      'Tabs preserve scroll and playback state',
      'Ratings rendered from pre-aggregated streams to avoid waterfalls'
    ],
    links: { play: '#', store: '#', repo: '#' }
  },
  {
    id: 'gobite', name: 'GoBite', kind: 'Food delivery · RTL', emoji: '🍔', g: 'g6',
    tagline: 'Order food the easy way — restaurants, offers and fast delivery.',
    summary: 'An Arabic (RTL) food ordering app with restaurants, daily offers, favourites, cart and order tracking.',
    highlights: ['Full Arabic interface with complete RTL support', 'Restaurant menus with categories, discounts and ratings', 'Cart, favourites and order history'],
    chips: ['Flutter', 'Arabic RTL', 'Food ordering', 'Cart & checkout'],
    images: ['assets/projects/gobite/1.webp', 'assets/projects/gobite/2.webp', 'assets/projects/gobite/3.webp'],
    cover: 'assets/projects/gobite/cover.webp',
    icon: 'assets/projects/gobite/icon.png',
    overview: 'An Arabic food ordering app built right-to-left from the ground up. Customers pick a restaurant, browse a menu with categories and discounts, add items to the cart and follow the order — with first-order offers and daily promos built into the home feed.',
    facts: [['Platforms', 'iOS & Android'], ['Language', 'Arabic · Full RTL'], ['Core flows', 'Restaurants · Menu · Cart · Orders'], ['Promos', 'Discounts & first-order offers']],
    features: [
      ['Restaurant discovery', 'A restaurant list with search, ratings and delivery info for the customer area.'],
      ['Menu & categories', 'Dish grids with prices, ratings, discount badges and category chips.'],
      ['Favourites & cart', 'Heart any dish, then collect the order in a cart before checking out.'],
      ['Orders', 'Order history and live order status from the customer account.'],
      ['Offers', 'First-order discounts and promo banners surfaced on the home feed.']
    ],
    stack: {
      'Framework': ['Flutter', 'Dart'],
      'Localization': ['Arabic', 'Full RTL layouts'],
      'UI': ['Menu grids', 'Cart & checkout', 'Offers & banners'],
      'Flows': ['Restaurant list', 'Order history', 'Favourites']
    },
    challenge: {
      problem: 'Deliver a production ordering experience that is natively RTL — not a mirrored afterthought — while cart, favourites, promo eligibility and order status stay consistent across deep navigation stacks.',
      solution: 'RTL designed in from the design-system level: direction-aware spacing and alignment plus ARB-based localization so mirrored layouts are structural. The cart is one reactive aggregate with promo eligibility and totals as pure functions; restaurants, menus and discounts stream through a catalogue repository; order tracking drives history and live status from a single stream.'
    },
    polish: [
      'Menu grids lazy-loaded with cached imagery',
      'Promo eligibility resolved client-side against cart state',
      'RTL transitions and gestures validated at edge cases',
      'Responsive across device classes with native-feeling RTL motion'
    ],
    links: {
      play: 'https://play.google.com/store/apps/details?id=com.gobite.triple',
      store: 'https://apps.apple.com/ng/app/gobite/id6800733653',
      repo: '#'
    }
  },
  {
    id: 'instacare', name: 'Instacare', kind: 'Health · Home radiology', emoji: '🩻', g: 'g7',
    tagline: 'Book a home radiology visit and follow the radiographer live.',
    summary: 'A patient app for home radiology: pick a scan, compare nearby centres, then track the visit live.',
    highlights: ['Ultrasound, X-ray, CT and DEXA booked at home', 'Live radiographer tracking on the map', 'Reports and images delivered in the app'],
    chips: ['Flutter', 'Laravel API', 'Google Maps', 'FCM'],
    images: ['assets/projects/instacare/1.webp', 'assets/projects/instacare/2.webp', 'assets/projects/instacare/3.webp'],
    cover: 'assets/projects/instacare/cover.webp',
    icon: 'assets/projects/instacare/icon.png',
    overview: 'The patient side of Instacare, a home radiology service running in Cairo and Giza. Patients choose a scan, compare nearby centres by rating, pick a day and time slot and pin their address on the map. From there they follow the radiographer on the way to them, get notified at each step and receive the report and images in the app, shareable with their doctor. Family members can be added and booked for from the same account.',
    facts: [['Platforms', 'iOS & Android'], ['Category', 'Health · home radiology'], ['Backend', 'Laravel · MySQL'], ['Realtime', 'Live tracking · FCM']],
    features: [
      ['Scan booking', 'Ultrasound, X-ray, CT, Doppler, echo and bone density (DEXA) booked at home.'],
      ['Centre comparison', 'Nearby centres with patient ratings, day and time slots, and an address pinned on the map.'],
      ['Live visit tracking', 'The radiographer on the map with an estimated arrival, plus call and chat from inside the app.'],
      ['Results in-app', 'Reports and images arrive as soon as they are ready, stay saved for later and can be shared with a doctor.'],
      ['Family accounts', 'Family members added and booked for from one account, with saved addresses and favourite centres.'],
      ['Referrals', 'Referring doctors send a patient for a home scan and follow the referral and its result.']
    ],
    stack: {
      'Framework': ['Flutter', 'Dart'],
      'Backend': ['Laravel API', 'MySQL'],
      'Maps': ['Google Maps', 'Live location'],
      'Messaging': ['Firebase Cloud Messaging'],
      'Suite': ['Patient app', 'Radiographer app', 'Admin panel']
    },
    challenge: {
      problem: 'One service, three surfaces: patients booking at home, radiographers executing visits in the field, and centres assigning the work. A visit has to look the same to all three while a patient watches a live position on a map and waits on a report.',
      solution: 'A Flutter patient app and a separate Flutter app for radiographers sit on one Laravel and MySQL backend shared with the centres admin panel, so a booking, its assignment and its status come from a single source. Location updates and Firebase Cloud Messaging events drive the live map, the arrival estimate and the status timeline the patient follows.'
    },
    polish: [
      'Arabic RTL interface',
      'Booking wizard with time slots and a map address picker',
      'Status timeline from booking to result ready',
      'Family members and saved addresses in one account'
    ],
    links: {
      play: 'https://play.google.com/store/apps/details?id=app.expresscare.triple',
      store: 'https://apps.apple.com/eg/app/instacare-egypt/id6827546939',
      repo: '#'
    }
  },
  {
    id: 'instacare-pro', name: 'Instacare Pro', kind: 'Health · Radiographer app', emoji: '🧑‍⚕️', g: 'g8',
    tagline: 'The radiographer side: assigned visits, navigation, verification and reports.',
    summary: 'The field app for Instacare radiographers: assigned home visits, navigation, on-site checks and reporting.',
    highlights: ['Today and upcoming visits with patient details', 'Navigation with the patient following along live', 'Door-step verification, exam images and a one-tap report'],
    chips: ['Flutter', 'Laravel API', 'Google Maps', 'FCM'],
    images: ['assets/projects/instacare-pro/1.webp', 'assets/projects/instacare-pro/2.webp', 'assets/projects/instacare-pro/3.webp'],
    cover: 'assets/projects/instacare-pro/cover.webp',
    icon: 'assets/projects/instacare-pro/icon.png',
    overview: 'The radiographer app in the Instacare suite, for the specialists who carry out the home visits. Visits assigned by the centre arrive organised by day, each with the exam type, address, patient details, preparation instructions and safety questions. The radiographer navigates to the patient, verifies identity at the door, uploads exam images with notes and sends the report back to the centre.',
    facts: [['Platforms', 'iOS & Android'], ['Category', 'Health · field operations'], ['Backend', 'Laravel · MySQL'], ['Users', 'Registered radiographers']],
    features: [
      ['Visit schedule', 'Today and upcoming visits with exam type, address and time, plus a full history.'],
      ['Visit detail', 'Patient data, preparation instructions and safety questions before setting off.'],
      ['Navigation', 'Opens the map and routes to the patient, who follows the position and arrival time from their own app.'],
      ['On-site checks', 'A verification code confirms the patient at the door before the exam starts.'],
      ['Exam upload', 'Exam images and notes uploaded from the visit, with the report sent to the centre in one tap.'],
      ['Availability', 'Working hours set in the app, with instant notifications on every new or changed visit.']
    ],
    stack: {
      'Framework': ['Flutter', 'Dart'],
      'Backend': ['Laravel API', 'MySQL'],
      'Maps': ['Google Maps', 'Route navigation'],
      'Messaging': ['Firebase Cloud Messaging'],
      'Companion': ['Instacare patient app']
    },
    challenge: {
      problem: 'Field work has to stay legible on a phone in someone else\'s hallway: which visit is next, where it is, who the patient is, what preparation they need, and what still has to be uploaded before the report can close.',
      solution: 'The visit is one object moving through explicit states, from assigned to navigated to verified to reported, with the same state the centre sees in its admin panel. Each screen is a step in that sequence, so the radiographer always knows what is done and what is next, and the patient app reads the same status for its live tracking.'
    },
    polish: [
      'Arabic RTL interface',
      'Visit states shared with the patient app and the centre',
      'Notifications for new and changed visits',
      'Visit history kept per radiographer'
    ],
    links: {
      play: 'https://play.google.com/store/apps/details?id=app.expresscarepro.triple',
      store: 'https://apps.apple.com/eg/app/instacare-pro/id6827547457',
      repo: '#'
    }
  },
  {
    id: 'wadi-aamal', name: 'Wadi Aamal', kind: 'Professional network', emoji: '💼', g: 'g9',
    tagline: 'A professional network built on cards, not a CV.',
    summary: 'An Arabic professional network where experts and business owners present themselves as cards and find each other.',
    highlights: ['Profiles as cards: CV, portfolio, expertise, ideas, company, consultation', 'Feed, follows, likes and comments', 'One-to-one and group chat with photos, voice notes and files'],
    chips: ['Flutter', 'Arabic RTL', 'Social feed', 'Chat'],
    images: ['assets/projects/wadi-aamal/1.webp', 'assets/projects/wadi-aamal/2.webp', 'assets/projects/wadi-aamal/3.webp'],
    cover: 'assets/projects/wadi-aamal/cover.webp',
    icon: 'assets/projects/wadi-aamal/icon.png',
    overview: 'Wadi Aamal is an Arabic professional network that replaces the flat CV with a set of cards: experience and courses, portfolio projects with photos and video, expertise and consulting services, a venture looking for a partner, a company with its departments, and consultations on offer. People browse a feed of profiles, follow whoever matters to them, and talk directly through chat. Every card and post carries its own visibility setting, and the app runs in Arabic and English.',
    facts: [['Platforms', 'iOS'], ['Category', 'Professional network'], ['Language', 'Arabic & English'], ['Release', 'v1.0 · Dec 2026']],
    features: [
      ['Profile cards', 'CV, portfolio, expert, idea, company and consultation cards make up one profile.'],
      ['Feed', 'Browse professional profiles, move between a person\'s cards, follow, save, like and comment.'],
      ['Ideas', 'A venture posted as a card, with its owner looking for a partner or investment.'],
      ['Consultations', 'Sessions offered as a card, alongside the expert\'s specialisation.'],
      ['Chat', 'Text, photos, voice notes, documents and locations, one to one or in groups.'],
      ['Privacy controls', 'Each card and post set to public, followers only or private, with phone and email hidden at will.']
    ],
    stack: {
      'Framework': ['Flutter', 'Dart'],
      'Localization': ['Arabic', 'English', 'Full RTL'],
      'Product': ['Cards & feed', 'Chat', 'Per-card visibility'],
      'Platforms': ['iOS']
    },
    challenge: {
      problem: 'Six kinds of card have to live in one profile and one feed, each with its own visibility rule, while chat carries mixed media and the whole product reads right in Arabic and in English.',
      solution: 'A card is one model with a type and its own visibility setting, so the profile, the feed and search all read from the same structure instead of six separate screens. Messaging sits in its own conversation layer that handles text, images, voice notes, documents and locations, and the interface flips between RTL Arabic and English from the same widgets.'
    },
    polish: [
      'Arabic and English in one app',
      'Visibility set per card and per post',
      'Chat with voice notes, documents and shared locations',
      'Public content browsable before signing up'
    ],
    links: {
      play: '#',
      store: 'https://apps.apple.com/eg/app/wadi-aamal/id6839602517',
      repo: '#'
    }
  }
];
