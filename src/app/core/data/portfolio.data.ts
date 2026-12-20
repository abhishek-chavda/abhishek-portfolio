import {
  Award,
  Education,
  Experience,
  NavItem,
  Profile,
  Project,
  ProjectImage,
  SkillGroup,
} from '@models/portfolio.models';

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'About', fragment: 'about' },
  { label: 'Skills', fragment: 'skills' },
  { label: 'Experience', fragment: 'experience' },
  { label: 'Projects', fragment: 'projects' },
  { label: 'Contact', fragment: 'contact' },
];

export const PROFILE: Profile = {
  name: 'Abhishek Chavda',
  firstName: 'Abhishek',
  lastName: 'Chavda',
  title: 'Senior Angular / Frontend Engineer | Full Stack Developer',
  location: 'Surat, Gujarat, India',
  phone: '+91 9624923759',
  phoneHref: 'tel:+919624923759',
  email: 'abhishekchavda14@gmail.com',
  linkedin: 'https://www.linkedin.com/in/iamabhishekchavda',
  linkedinLabel: 'linkedin.com/in/iamabhishekchavda',
  resume: '/resume/Abhishek_Chavda_Full_Stack_Developer.pdf',
  summary:
    'Senior Software Engineer with 6+ years of experience architecting and delivering scalable web and mobile applications, specializing in Angular, TypeScript, JavaScript, and RxJS, with full-stack expertise across Node.js, Express.js, and MongoDB. Proven track record of building multi-portal platforms, real-time applications, payment integrations, and REST API-driven products. Skilled in Angular modernization, performance optimization, lazy loading, standalone components, Angular Signals, server-side rendering (SSR), AWS deployments, and CI/CD pipelines. Collaborative technical leader experienced in mentoring developers, enforcing code quality through code reviews, and partnering with cross-functional Agile teams.',
  heroIntro:
    'Senior Angular & Full Stack Developer with 6+ years of experience delivering scalable, high\u2011performance web and mobile applications',
};

export const ABOUT_TEXT: string =
  'With more than six years of experience, I architect and deliver scalable web and mobile applications with Angular, TypeScript, JavaScript and RxJS, alongside full-stack work in Node.js, Express.js and MongoDB. I build multi-portal platforms, real-time applications, payment integrations and REST API-driven products, and I enjoy mentoring developers and partnering with Agile teams. Let’s build something reliable together!';

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    number: '01',
    name: 'Frontend Development',
    description:
      'Building responsive interfaces and component-based applications with modern Angular, from version 2 through version 22.',
    skills: [
      'Angular (v2–22)',
      'TypeScript',
      'JavaScript (ES6+)',
      'RxJS',
      'NgRx',
      'Ionic',
      'HTML5',
      'CSS3',
      'SCSS',
      'Tailwind CSS',
      'Angular Material',
      'NG-Zorro',
      'Bootstrap',
      'Syncfusion',
      'Chart.js',
    ],
  },
  {
    number: '02',
    name: 'Architecture & Performance',
    description:
      'Structuring applications with standalone components, Signals, lazy loading and server-side rendering, with a focus on performance optimization.',
    skills: [
      'Component-Based Architecture',
      'Standalone Components',
      'Angular Signals',
      'Lazy Loading',
      'Route Guards',
      'Resolvers',
      'Reactive Programming',
      'OOP',
      'Server-Side Rendering (SSR)',
      'Performance Optimization',
    ],
  },
  {
    number: '03',
    name: 'Backend & APIs',
    description:
      'Developing REST APIs, real-time communication and secure authentication for API-driven products.',
    skills: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'MySQL',
      'REST APIs',
      'GraphQL',
      'Socket.IO',
      'WebSockets',
      'JWT Authentication',
      'Third-Party API Integration',
    ],
  },
  {
    number: '04',
    name: 'Cloud & DevOps',
    description: 'Deploying applications on AWS, Firebase and Linux servers, supported by CI/CD pipelines.',
    skills: ['AWS (EC2, ELB, EBS, S3, CloudFront, Route 53)', 'Firebase', 'Linux VPS', 'CI/CD'],
  },
  {
    number: '05',
    name: 'Tools & Practices',
    description:
      'Working with version control, linting and Agile delivery, and maintaining code quality through code reviews.',
    skills: ['Git', 'GitHub', 'GitLab', 'Bitbucket', 'ESLint', 'Agile', 'Scrum', 'Code Reviews'],
  },
];

export const EXPERIENCE: readonly Experience[] = [
  {
    number: '01',
    role: 'Senior Software Engineer',
    company: 'Conkart Infratech Pvt. Ltd.',
    duration: 'Mar 2025 – Present',
    projects: ['Conkart – B2B2C Construction Procurement Marketplace | Customer & Admin Portals'],
    responsibilities: [
      'Upgraded the customer portal from Angular 15 to Angular 17 and re-architected it on Angular 22 using standalone components, Angular Signals, built-in control flow and lazy loading; reduced homepage JavaScript bundle size by approximately 60% and improved initial page load by 70–80%.',
      'Led development of a multi-portal construction procurement platform connecting buyers, sellers and administrators, using lazy-loaded modules, route guards, resolvers and reusable services.',
      'Architected and delivered Angular & Ionic customer-portal features spanning catalogue, Request for Quotation (RFQ), orders, cart, checkout, order tracking, escrow payments and account management.',
      'Developed and optimized workflows across a 40+ module admin ecosystem, including role-based access control (RBAC), product catalogue creation, quotes, orders, payment verification, commissions, discounts, vehicle and logistics management, CMS and Chart.js dashboards.',
      'Integrated the Easebuzz payment gateway, JWT authentication, two-factor authentication (2FA), Google Maps and PostHog analytics, with application-level error handling.',
      'Collaborated with backend teams to improve Node.js, Express.js and MySQL REST API design, including request/response structures, pagination and filtering for frontend integration.',
    ],
  },
  {
    number: '02',
    role: 'Senior Angular Developer',
    company: 'Tagline Infotech LLP',
    duration: 'Mar 2023 – Feb 2025',
    projects: [
      'Betbuzz – Real-Time Sports Betting Platform',
      'Samson – Construction Workforce and Project Management | Web & Mobile',
    ],
    responsibilities: [
      'Developed a real-time sports platform using Angular 17/18, RxJS and Socket.IO, supporting cricket, soccer, tennis and horse racing, with live in-play betting, real-time odds updates and video streaming without page reloads.',
      'Improved frontend loading through lazy loading, bundle optimization and gzip compression, achieving approximately 80% faster load times; also implemented Node.js clustering to improve backend scalability.',
      'Built a role-based admin panel with a six-level user hierarchy, from Super Admin to User, including permission-based route guards, user management, balance adjustments, password resets and dynamic tables.',
      'Built Angular web application features for Samson covering project, employee and contractor management, timecards, weekly timesheets and dashboards.',
      'Built Angular/Ionic mobile applications for Android and iOS, enabling field employees to manage clock-in/clock-out activities and submit project updates from job sites.',
    ],
  },
  {
    number: '03',
    role: 'MEAN Stack Developer',
    company: 'Bigscal Technologies Pvt. Ltd.',
    duration: 'Oct 2020 – Jan 2023',
    projects: ['TunePays – Music Distribution Platform', 'Healthray – Hospital Management Platform'],
    responsibilities: [
      'Built and maintained full-stack features for a music distribution platform delivering releases, tracks and metadata to major digital service providers (DSPs).',
      'Designed and developed Node.js and Express.js REST APIs for catalogue management, release submissions and user account workflows.',
      'Integrated Spotify Web API and Apple Music API to retrieve artist profiles, discographies, track metadata and streaming data for a unified artist dashboard.',
      'Developed outpatient (OPD) and inpatient (IPD) workflows for Healthray, including appointment booking and remote consultations.',
      'Implemented digital prescription workflows and used Konva.js to map patient and policy information from health records onto insurance form layouts.',
    ],
  },
];

const img = (src: string, alt: string): ProjectImage => ({ src, alt });

export const PROJECTS: readonly Project[] = [
  {
    slug: 'conkart',
    aliases: ['conkart-customer', 'conkart-admin'],
    number: '01',
    group: 'CONKART',
    category: 'Customer & Admin Portals',
    name: 'Conkart',
    summary:
      'B2B2C construction procurement marketplace connecting buyers, sellers and administrators through customer and admin portals.',
    description:
      'Conkart is a B2B2C construction procurement marketplace. The customer portal, built with Angular and Ionic, lets buyers browse the catalogue, request quotations, manage carts and orders, complete checkout, track orders, use escrow payments and manage their accounts. The admin portal is a 40+ module ecosystem. It includes user management for buyers and sellers, guest users, user requests, roles and sub-admins. Product management covers adding and editing products. Creating a product depends on categories, subcategories, attributes, brands, packaging and units, which are all closely related to one another. This keeps the catalogue dynamic and easy to maintain. It also includes quotes, orders, commissions, discounts, product comparison, product price follow-up and vehicle management.',
    contributions: [
      'Upgraded the customer portal from Angular 15 to Angular 17 and re-architected it on Angular 22 using standalone components, Angular Signals, built-in control flow and lazy loading.',
      'Reduced homepage JavaScript bundle size by approximately 60% and improved initial page load by 70–80%.',
      'Architected and delivered customer-portal features spanning catalogue, Request for Quotation (RFQ), orders, cart, checkout, order tracking, escrow payments and account management.',
      'Led development of the multi-portal platform using lazy-loaded modules, route guards, resolvers and reusable services.',
      'Integrated the Easebuzz payment gateway, JWT authentication, two-factor authentication (2FA), Google Maps and PostHog analytics.',
      'Developed and optimized workflows across a 40+ module admin ecosystem.',
      'Worked on role-based access control (RBAC), product catalogue creation, quotes and orders.',
      'Built payment verification, commissions and discounts workflows.',
      'Implemented vehicle and logistics management, CMS and Chart.js dashboards.',
      'Collaborated with backend teams on Node.js, Express.js and MySQL REST API design, including pagination and filtering.',
    ],
    portals: [
      {
        title: 'Customer Portal',
        description:
          'The customer-facing application lets buyers browse the catalogue, request quotations, manage carts and orders, complete checkout, track orders, use escrow payments and manage their accounts.',
        contributions: [
          'Upgraded the customer portal from Angular 15 to Angular 17 and re-architected it on Angular 22 using standalone components, Angular Signals, built-in control flow and lazy loading.',
          'Reduced homepage JavaScript bundle size by approximately 60% and improved initial page load by 70–80%.',
          'Architected and delivered customer-portal features spanning catalogue, Request for Quotation (RFQ), orders, cart, checkout, order tracking, escrow payments and account management.',
          'Integrated the Easebuzz payment gateway, JWT authentication, two-factor authentication (2FA), Google Maps and PostHog analytics.',
        ],
      },
      {
        title: 'Admin Portal',
        description:
          'The administration portal is a 40+ module ecosystem. Manage Users covers buyers and sellers, alongside guest users, user requests, role management and sub-admin management. Product management includes adding and editing products. Creating a product depends on category, subcategory, attribute, brand, packaging and unit management, and these parts are all closely related to one another. This keeps the catalogue dynamic and easy to maintain. The portal also covers quotes management, order management, commission management, discount management, product comparison, product price follow-up and vehicle management, together with payment verification, seller capacity, CMS and dashboards.',
        contributions: [
          'Developed and optimized workflows across a 40+ module admin ecosystem.',
          'Worked on role-based access control (RBAC), product catalogue creation, quotes and orders.',
          'Built payment verification, commissions and discounts workflows.',
          'Implemented vehicle and logistics management, CMS and Chart.js dashboards.',
          'Collaborated with backend teams on Node.js, Express.js and MySQL REST API design, including pagination and filtering.',
        ],
      },
    ],
    technologies: [
      'Angular (13, 15, 17, 22)',
      'TypeScript',
      'RxJS',
      'Ionic',
      'Capacitor',
      'Angular Signals',
      'Standalone Components',
      'NG-Zorro',
      'Tailwind CSS',
      'Bootstrap',
      'Chart.js',
      'TinyMCE',
      'CryptoJS',
      'PDF.js',
      'XLSX',
      'Easebuzz',
      'Google Maps API',
      'PostHog',
      'JWT',
      'Node.js',
      'Express.js',
      'MySQL',
      'RBAC',
      'GitLab CI/CD',
      'AWS S3',
      'CloudFront',
    ],
    images: [
      img('/images/projects/conkart/product-listing.webp', 'Conkart customer portal product listing with category, brand and attribute filters'),
      img('/images/projects/conkart/home.jpg', 'Conkart customer portal home page with shop by category and recently added products'),
      img('/images/projects/conkart/product-details.webp', 'Conkart customer portal product details page for Wonder Plus cement'),
    ],
    gallery: [
      img('/images/projects/conkart/join-conkart.jpg', 'Conkart customer portal Join Conkart dialog with options to sign up as a buyer or a seller'),
      img('/images/projects/conkart/home.jpg', 'Conkart customer portal home page with shop by category and recently added products'),
      img('/images/projects/conkart/category-menu.jpg', 'Conkart customer portal category menu showing Cement and RMC products and subcategories'),
      img('/images/projects/conkart/product-listing.webp', 'Conkart customer portal product listing'),
      img('/images/projects/conkart/product-details.webp', 'Conkart customer portal product details page'),
      img('/images/projects/conkart/product-price-analytics.jpg', 'Conkart customer portal product price analytics comparing RFQ and standard prices over one year'),
    ],
    liveUrl: 'https://www.conkart.com/',
  },
  {
    slug: 'betbuzz',
    aliases: ['betbuzz-application', 'betbuzz-admin'],
    number: '02',
    group: 'BETBUZZ',
    category: 'Application & Admin Panel',
    name: 'BetBuzz',
    summary:
      'Real-time sports platform with live in-play betting, together with a role-based administration panel.',
    description:
      'BetBuzz is a real-time sports platform built with Angular 17/18, RxJS and Socket.IO. The user application supports cricket, soccer, tennis and horse racing, with live in-play betting, real-time odds updates and video streaming. The admin panel provides a six-level user hierarchy from Super Admin to User, with permission-based route guards, user management, balance adjustments, password resets, deposit and withdrawal requests, event and sport blocking, bet and settlement history, and XLSX, PDF and CSV exports.',
    contributions: [
      'Developed the real-time sports platform using Angular 17/18, RxJS and Socket.IO.',
      'Supported live in-play betting, real-time odds updates and video streaming without page reloads.',
      'Improved frontend loading through lazy loading, bundle optimization and gzip compression, achieving approximately 80% faster load times.',
      'Implemented multi-language support, OTP verification, encrypted data handling and geo-based access restrictions.',
      'Developed deposit and withdrawal requests and bet, transaction and settlement history.',
      'Built a role-based admin panel with a six-level user hierarchy, from Super Admin to User.',
      'Implemented permission-based route guards, user management, balance adjustments, password resets and dynamic tables.',
      'Developed a banking module for deposit and withdrawal requests.',
      'Added event and sport blocking controls and bet, transaction and settlement history.',
      'Enabled XLSX, PDF and CSV exports.',
      'Supported content management through dynamic logo, banners and social media details.',
    ],
    portals: [
      {
        title: 'BetBuzz Application',
        description:
          'The user application supports live in-play betting, real-time odds updates and video streaming without page reloads, along with multi-language support, OTP verification and account features.',
        contributions: [
          'Developed the real-time sports platform using Angular 17/18, RxJS and Socket.IO.',
          'Supported live in-play betting, real-time odds updates and video streaming without page reloads.',
          'Improved frontend loading through lazy loading, bundle optimization and gzip compression, achieving approximately 80% faster load times.',
          'Implemented multi-language support, OTP verification, encrypted data handling and geo-based access restrictions.',
          'Developed deposit and withdrawal requests and bet, transaction and settlement history.',
        ],
      },
      {
        title: 'BetBuzz Admin Panel',
        description:
          'The administration platform provides a six-level user hierarchy from Super Admin to User, with permission-based route guards, user management, balance adjustments and password resets. It includes a banking module for deposit and withdrawal requests, event and sport blocking, and bet, transaction and settlement history. History can be exported as XLSX, PDF and CSV, and content management supports a dynamic logo, banners and social media details.',
        contributions: [
          'Built a role-based admin panel with a six-level user hierarchy, from Super Admin to User.',
          'Implemented permission-based route guards, user management, balance adjustments, password resets and dynamic tables.',
          'Developed a banking module for deposit and withdrawal requests.',
          'Added event and sport blocking controls and bet, transaction and settlement history.',
          'Enabled XLSX, PDF and CSV exports.',
          'Supported content management through dynamic logo, banners and social media details.',
        ],
      },
    ],
    technologies: [
      'Angular 17/18',
      'TypeScript',
      'RxJS',
      'Socket.IO',
      'Bootstrap',
      'ng-select',
      'ngx-translate',
      'SweetAlert2',
      'CryptoJS',
      'jsPDF',
      'XLSX',
      'CSV',
      'Route Guards',
    ],
    images: [
      img('/images/projects/betbuzz/inplay.webp', 'BetBuzz in-play events screen'),
      img('/images/projects/betbuzz/odds.webp', 'BetBuzz odds screen'),
      img('/images/projects/betbuzz/home.webp', 'BetBuzz application home screen'),
    ],
    gallery: [
      img('/images/projects/betbuzz/home.webp', 'BetBuzz home'),
      img('/images/projects/betbuzz/inplay.webp', 'BetBuzz in-play'),
      img('/images/projects/betbuzz/odds.webp', 'BetBuzz odds'),
      img('/images/projects/betbuzz/cricket-list.webp', 'BetBuzz cricket list'),
      img('/images/projects/betbuzz/my-bets.webp', 'BetBuzz my bets'),
      img('/images/projects/betbuzz/balance-overview.webp', 'BetBuzz balance overview and withdrawal request'),
      img('/images/projects/betbuzz/signup.webp', 'BetBuzz sign up'),
    ],
    liveUrl: 'https://1ten365.com/',
  },
  {
    slug: 'samson',
    number: '03',
    group: 'SAMSON',
    category: 'Web & Mobile',
    name: 'Samson',
    summary: 'Construction workforce and project management application for web, Android and iOS.',
    description:
      'Samson is a construction workforce and project management platform. The web application helps manage projects, employees and contractors, while the Angular/Ionic mobile applications let field employees record clock-in and clock-out activity and submit project updates from job sites.',
    contributions: [
      'Built Angular web application features for project, employee and contractor management, including company overviews with man-days, hours, cost and live check-ins.',
      'Developed project management, timecard, weekly timesheet and dashboard screens for site management, employee attendance and labour-progress tracking.',
      'Built Angular/Ionic mobile applications for Android and iOS for clock-in/clock-out activities and project updates.',
      'Integrated the web and mobile applications with backend REST APIs for attendance, timesheets and project reporting.',
      'Deployed the web application and mobile apps.',
      'Designed and implemented user interfaces for project management, employee and contractor management, and reporting tools, collaborating with backend developers.',
    ],
    technologies: [
      'Angular 7',
      'Angular 12',
      'TypeScript',
      'RxJS',
      'NgRx',
      'Ionic',
      'Android',
      'iOS',
      'Angular Material',
      'Bootstrap',
      'Firebase',
      'PDFTron',
      'AG Grid',
      'angular-datatables',
      'Chart.js',
      'Highcharts',
      'Quill',
      'Google Maps',
      'ngx-infinite-scroll',
      'REST APIs',
    ],
    images: [
      img('/images/projects/samson/projects-list.webp', 'Samson project list'),
      img('/images/projects/samson/weekly-timesheet.webp', 'Samson weekly time and production report'),
      img('/images/projects/samson/home.webp', 'Samson company overview dashboard'),
    ],
    gallery: [
      img('/images/projects/samson/home.webp', 'Samson company overview'),
      img('/images/projects/samson/projects-list.webp', 'Samson project list'),
      img('/images/projects/samson/project-details.webp', 'Samson project details'),
      img('/images/projects/samson/weekly-timesheet.webp', 'Samson weekly timesheet'),
      img('/images/projects/samson/time-dashboard.webp', 'Samson time dashboard'),
      img('/images/projects/samson/timecard-details.webp', 'Samson timecard details'),
      img('/images/projects/samson/login.webp', 'Samson login with mobile application preview'),
    ],
    liveUrl: 'https://app.samson-manage.com/',
  },
  {
    slug: 'tunepays',
    number: '04',
    group: 'TUNEPAYS',
    category: 'Music Distribution',
    name: 'TunePays',
    summary:
      'Music distribution platform delivering releases, tracks and metadata to major digital service providers.',
    description:
      'TunePays is a music distribution platform that delivers releases, tracks and metadata to major digital service providers. I built and maintained full-stack features across the Angular frontend and the Node.js and Express.js backend.',
    contributions: [
      'Built and maintained full-stack features for delivering releases, tracks and metadata to major digital service providers.',
      'Designed and developed Node.js and Express.js REST APIs for catalogue management, release submissions and user account workflows.',
      'Integrated Spotify Web API and Apple Music API to retrieve artist profiles, discographies, track metadata and streaming data for a unified artist dashboard.',
      'Implemented asynchronous background processing with Bull queues.',
      'Implemented XLSX-based bulk catalogue import and export for large metadata operations.',
    ],
    technologies: [
      'Angular 11',
      'TypeScript',
      'RxJS',
      'Bootstrap',
      'ngx-translate',
      'Chart.js',
      'jsPDF',
      'reCAPTCHA',
      'Firebase',
      'Socket.IO',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Redis',
      'Bull',
      'JWT',
      'XLSX',
      'Spotify Web API',
      'Apple Music API',
      'AWS (EC2, ELB, S3, Route 53)',
    ],
    images: [
      img('/images/projects/tunepays/music-distribution.webp', 'TunePays music distribution page'),
      img('/images/projects/tunepays/services.webp', 'TunePays services page'),
      img('/images/projects/tunepays/home.webp', 'TunePays home page'),
    ],
    gallery: [
      img('/images/projects/tunepays/home.webp', 'TunePays home'),
      img('/images/projects/tunepays/music-distribution.webp', 'TunePays music distribution'),
      img('/images/projects/tunepays/services.webp', 'TunePays services'),
      img('/images/projects/tunepays/aboutus.webp', 'TunePays about us'),
      img('/images/projects/tunepays/login.webp', 'TunePays login'),
      img('/images/projects/tunepays/signup.webp', 'TunePays registration'),
    ],
    liveUrl: 'https://tunepays.com/',
  },
  {
    slug: 'w2ms',
    number: '05',
    group: 'World Winner Management Service',
    category: 'Management and Workmen Service',
    name: 'W2MS',
    summary:
      'Professional, responsive website for World Winner Management Service, presenting the company and its services in the management and workmen service industry.',
    description:
      'W2MS (World Winner Management Service) is a professional website in the management and workmen service industry. The project involved designing and developing a visually appealing, user-friendly and fully responsive website that represents the company and its services. It includes a homepage, About Us, Services, Teams and Contact pages, with a structured navigation bar for easy access. Styling is handled with CSS, and interactive elements are integrated using JavaScript and third-party libraries. The site is optimized for search engines, with a focus on performance and accessibility across all devices. The deliverables include a fully functional, tested website and documentation for future updates and maintenance.',
    contributions: [
      'Designed and developed a professional website that represents the company and its services.',
      'Built the homepage, About Us, Services, Teams and Contact pages, connected through a structured navigation bar.',
      'Created a fully responsive layout, with styling handled through CSS.',
      'Integrated interactive elements using JavaScript and third-party libraries.',
      'Optimized the site for search engines, performance and accessibility across devices.',
      'Delivered a fully functional, tested website along with documentation for future updates and maintenance.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    images: [
      img('/images/projects/w2ms/aboutus.webp', 'W2MS about us section'),
      img('/images/projects/w2ms/services.webp', 'W2MS services section'),
      img('/images/projects/w2ms/hero.webp', 'W2MS home page hero section'),
    ],
    gallery: [
      img('/images/projects/w2ms/hero.webp', 'W2MS hero section'),
      img('/images/projects/w2ms/aboutus.webp', 'W2MS about us'),
      img('/images/projects/w2ms/services.webp', 'W2MS services'),
      img('/images/projects/w2ms/clients.webp', 'W2MS clients'),
      img('/images/projects/w2ms/teams.webp', 'W2MS team'),
      img('/images/projects/w2ms/menu.webp', 'W2MS mobile navigation'),
    ],
  },
];

export const MARQUEE_ROW_ONE: readonly ProjectImage[] = [
  img('/images/projects/betbuzz/home.webp', ''),
  img('/images/projects/conkart/product-listing.webp', ''),
  img('/images/projects/samson/home.webp', ''),
  img('/images/projects/tunepays/music-distribution.webp', ''),
  img('/images/projects/w2ms/hero.webp', ''),
  img('/images/projects/betbuzz/inplay.webp', ''),
  img('/images/projects/samson/login.webp', ''),
  img('/images/projects/tunepays/services.webp', ''),
  img('/images/projects/w2ms/services.webp', ''),
  img('/images/projects/conkart/product-details.webp', ''),
  img('/images/projects/betbuzz/odds.webp', ''),
];

export const MARQUEE_ROW_TWO: readonly ProjectImage[] = [
  img('/images/projects/samson/projects-list.webp', ''),
  img('/images/projects/tunepays/home.webp', ''),
  img('/images/projects/w2ms/aboutus.webp', ''),
  img('/images/projects/conkart/home.jpg', ''),
  img('/images/projects/betbuzz/cricket-list.webp', ''),
  img('/images/projects/samson/weekly-timesheet.webp', ''),
  img('/images/projects/tunepays/aboutus.webp', ''),
  img('/images/projects/w2ms/clients.webp', ''),
  img('/images/projects/conkart/product-listing.webp', ''),
  img('/images/projects/betbuzz/my-bets.webp', ''),
];

export const EDUCATION: Education = {
  degree: 'Bachelor of Engineering in Computer Engineering',
  institution: 'Sarvajanik College of Engineering & Technology, Surat',
  duration: '2016 – 2020',
};

export const AWARDS: readonly Award[] = [
  { title: 'Best Team Player', organization: 'Tagline Infotech LLP', year: '2023' },
  {
    title: 'Angular Developer of the Year (Junior)',
    organization: 'Bigscal Technologies Pvt. Ltd.',
    year: '2021',
  },
];

export const LANGUAGES: readonly string[] = [
  'Gujarati: Native',
  'Hindi: Native',
  'English: Professional Proficiency',
];
