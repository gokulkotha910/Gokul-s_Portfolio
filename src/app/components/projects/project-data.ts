export interface PortfolioProject {
  name: string;
  type: string;
  overview: string;
  techStack: string[];
  color: 'blue' | 'emerald' | 'amber' | 'purple' | 'red';
  contributions: string[];
}

export const MEES_CLIENTS = ['CEAT', 'JK Tyre', 'PIX', 'Ascenso', 'TVS', 'BKT', 'Ralson'];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    name: 'TRST01 Chain EUDR Hub',
    type: 'EUDR Compliance & Traceability',
    overview: 'A centralized enterprise platform for EU Deforestation Regulation (EUDR) compliance, geolocation traceability, and supply-chain risk reporting.',
    techStack: ['Angular', 'TypeScript', 'NgRx', 'RxJS', 'REST APIs', 'FastAPI', 'Cashfree'],
    color: 'blue',
    contributions: [
      'Developed reusable Angular components for compliance dashboards, supplier onboarding, and multi-step due-diligence workflows.',
      'Integrated REST and FastAPI services to display real-time compliance status, geolocation data, and due-diligence statement (DDS) progress.',
      'Implemented NgRx and RxJS state management for complex workflows and asynchronous data streams.',
      'Built a shared UI component library aligned with a common design system to reduce duplicate frontend work.',
      'Integrated Cashfree subscription billing: plan selection, checkout, backend payment sessions, and success, failure, and pending payment feedback for subscriptions and renewals.',
      'Optimized initial load and navigation using lazy-loaded feature modules and route-level code splitting.'
    ]
  },
  {
    name: 'TRST01 Chain EUDR Polygon Validator',
    type: 'GIS & Polygon Validation',
    overview: 'A GIS-based web application that validates farm and land-plot polygons against EUDR deforestation-risk and boundary-accuracy requirements.',
    techStack: ['Angular', 'TypeScript', 'GIS APIs', 'Geospatial Visualization', 'API Integration', 'Payload Encryption'],
    color: 'emerald',
    contributions: [
      'Built interactive map-driven Angular components to upload, visualize, and edit GPS polygon boundaries.',
      'Integrated mapping and GIS APIs to overlay satellite imagery and deforestation-risk layers.',
      'Implemented client-side validation and inline error handling to flag invalid or non-compliant polygons in real time.',
      'Optimized rendering for large geospatial datasets and bulk polygon validation.',
      'Encrypted request payloads before sending them to the backend and decrypted encrypted API responses in the frontend to display validated polygon data.',
      'Applied modern Angular practices to create an intuitive validation-to-results workflow.'
    ]
  },
  {
    name: 'TRST01 Chain Mees',
    type: 'Enterprise Traceability MIS',
    overview: 'A configurable Angular-based Management Information System for supply-chain traceability, adapted to client-specific workflows and branding for ' + MEES_CLIENTS.join(', ') + '.',
    techStack: ['Angular', 'Angular Material', 'TypeScript', 'Dynamic Forms', 'Charting', 'Config-based Theming'],
    color: 'purple',
    contributions: [
      'Architected shared components and modular frontend code so the same Angular repository could be cloned and re-themed for each client deployment.',
      'Built configuration-driven, multi-step dynamic forms and validation flows for client-specific business rules.',
      'Developed dashboards and reporting views using Angular Material and charting components for sourcing and compliance data.',
      'Implemented token- and configuration-based theming to standardize UI updates and reduce redundant work across client instances.',
      'Diagnosed and resolved production UI issues across live client environments while maintaining consistent UI/UX standards.'
    ]
  },
  {
    name: 'Kissan Samrudhi Carbon Credit Yojana',
    type: 'Digital Carbon Credit MRV',
    overview: 'A digital Measurement, Reporting & Verification (MRV) platform developed in association with the Uttar Pradesh Government and IIT Roorkee, supporting farmers adopting Alternate Wetting & Drying (AWD) paddy cultivation for verified carbon credits.',
    techStack: ['Angular', 'TypeScript', 'Role-based Workflows', 'Data Validation', 'Dashboards'],
    color: 'emerald',
    contributions: [
      'Built Angular modules for field-executive assignment, tracking, and monitoring.',
      'Developed data-validator screens to review and validate field-collected data before recording it in the system.',
      'Implemented organization and user onboarding with role-based registration, approval, and management interfaces.',
      'Built structured data-management and log-book screens to record and track field activity history.',
      'Designed interactive dashboards to visualize data-management metrics and log-book insights.'
    ]
  },
  {
    name: 'TRST01 Chain Coffee MIS',
    type: 'Coffee Supply-Chain MIS',
    overview: 'An Angular-based Management Information System supporting end-to-end traceability and supply-chain visibility for coffee sourcing operations.',
    techStack: ['Angular', 'TypeScript', 'API Integration', 'Data Binding', 'Dashboards'],
    color: 'amber',
    contributions: [
      'Designed responsive dashboards and visualizations for farmer-, batch-, and shipment-level traceability metrics.',
      'Connected Angular modules to backend services to synchronize sourcing and supply-chain data in near real time.',
      'Improved page load time and perceived performance using component optimization and efficient data binding.',
      'Streamlined multi-step data-entry workflows for supply-chain operations teams.',
      'Provided ongoing frontend support and resolved production issues across live client deployments.'
    ]
  },
  {
    name: 'Movement Mortgage',
    type: 'Mortgage Lending Platform',
    overview: 'A U.S.-based mortgage lending platform supporting end-to-end loan applications, processing, and account management through a web interface.',
    techStack: ['Angular', 'TypeScript', 'API Integration', 'Forms', 'Routing', 'State Management'],
    color: 'purple',
    contributions: [
      'Built responsive and interactive Angular UI components for the full loan-application journey.',
      'Implemented multi-step forms and field-level validation for loan applications.',
      'Consumed APIs to handle customer and loan-related data transactions.',
      'Developed reusable modules, services, and components to improve maintainability and frontend performance.',
      'Implemented client-side routing, two-way data binding, and state-management features.'
    ]
  },
  {
    name: 'Bank of America',
    type: 'Retail Banking Platform',
    overview: 'A secure web-based retail banking platform supporting customer login, account management, and dashboard functionality.',
    techStack: ['Angular', 'TypeScript', 'API Integration', 'Forms', 'Routing'],
    color: 'red',
    contributions: [
      'Designed responsive banking interfaces and reusable Angular components for core banking operations.',
      'Built login, dashboard, and account-management UI flows following banking security guidelines.',
      'Connected frontend components to backend services to securely retrieve and update customer information.',
      'Implemented forms, field validations, and routing for an end-to-end user journey.',
      'Improved frontend performance through targeted bug fixes, refactoring, and rendering optimizations.'
    ]
  }
];
