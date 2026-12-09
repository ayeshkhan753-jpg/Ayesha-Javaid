export interface SkillItem {
  name: string;
  category: 'web' | 'ai' | 'additional';
  focusNote: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  detailedScope: string;
  deliverables: string[];
  idealFor: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  statusLabel: string;
  image: string;
  imageAlt: string;
  conceptSummary: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  screenshotNote: string;
  liveDemoStatus: string;
  githubStatus: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface LearningCard {
  id: string;
  area: string;
  focus: string;
  placeholderLabel: string;
  notes: string;
}

export interface TestimonialPlaceholder {
  id: string;
  slotLabel: string;
  status: string;
  guidance: string;
  placeholderFields: {
    clientName: string;
    roleAndCompany: string;
    projectContext: string;
  };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PROFILE = {
  fullName: 'Ayesha Javaid',
  titles: ['Web Developer', 'AI Prompt Engineer', 'AI Tools Expert'],
  location: 'Pakistan',
  workPreference: 'Remote International Projects and Collaborations',
  email: 'ayeshajavaid301@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ayesha-javaid-15b441258/',
  github: 'https://github.com/ayeshkhan753-jpg',
  tagline: 'Building. Learning. Creating. Growing.',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Learning', href: '#learning' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SKILL_CATEGORIES = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'web', label: 'Web Development' },
  { id: 'ai', label: 'AI & Prompt Engineering' },
  { id: 'additional', label: 'Additional Interests' },
] as const;

export const SKILLS: SkillItem[] = [
  // Web Development
  {
    name: 'HTML',
    category: 'web',
    focusNote: 'Semantic document architecture, accessible landmarks, and clean SEO-ready markup.',
  },
  {
    name: 'CSS',
    category: 'web',
    focusNote: 'Modern layout systems, responsive grids, typographic hierarchy, and refined visual styling.',
  },
  {
    name: 'JavaScript',
    category: 'web',
    focusNote: 'Interactive client-side logic, form validation, dynamic UI components, and API integration.',
  },
  {
    name: 'Python',
    category: 'web',
    focusNote: 'Foundational programming, scripting, automation logic, and backend exploration.',
  },
  {
    name: 'Responsive Web Design',
    category: 'web',
    focusNote: 'Mobile-first layouts engineered to adapt cleanly across desktop, tablet, and smartphone screens.',
  },
  {
    name: 'WordPress',
    category: 'web',
    focusNote: 'Content-driven websites, structured page hierarchies, theme customization, and site setup.',
  },
  {
    name: 'Elementor',
    category: 'web',
    focusNote: 'Custom visual page building, reusable section templates, and responsive layout refinement.',
  },
  {
    name: 'Website Development',
    category: 'web',
    focusNote: 'End-to-end site assembly from structure planning and interface layout to launch readiness.',
  },
  {
    name: 'Website Optimization',
    category: 'web',
    focusNote: 'Refining page structure, asset weight, usability, and cross-device consistency.',
  },

  // AI & Prompt Engineering
  {
    name: 'AI Prompt Engineering',
    category: 'ai',
    focusNote: 'Structured, role-constrained prompts designed for reliable, repeatable, high-clarity outputs.',
  },
  {
    name: 'AI Tools',
    category: 'ai',
    focusNote: 'Evaluating and applying modern AI tools to streamline research, drafting, and design workflows.',
  },
  {
    name: 'AI-Powered Applications',
    category: 'ai',
    focusNote: 'Designing practical web interfaces that connect user needs with intelligent model workflows.',
  },
  {
    name: 'AI Chatbot Concepts',
    category: 'ai',
    focusNote: 'Conversational flow mapping, structured assistant personas, and guided customer interactions.',
  },
  {
    name: 'AI Tools Integration',
    category: 'ai',
    focusNote: 'Connecting AI utilities into everyday digital workflows and web experiences.',
  },
  {
    name: 'Workflow Automation Concepts',
    category: 'ai',
    focusNote: 'Mapping repetitive multi-step tasks into streamlined, AI-assisted digital pipelines.',
  },
  {
    name: 'Generative AI',
    category: 'ai',
    focusNote: 'Exploring text, media, and multimodal generation capabilities for real-world digital solutions.',
  },

  // Additional Interests
  {
    name: 'Web Research',
    category: 'additional',
    focusNote: 'Structured competitive analysis, technical documentation review, and solution discovery.',
  },
  {
    name: 'Graphic Design',
    category: 'additional',
    focusNote: 'Visual balance, typography pairing, and cohesive brand presentation across web assets.',
  },
  {
    name: 'Machine Learning',
    category: 'additional',
    focusNote: 'Ongoing exploration of foundational machine learning concepts and model behavior.',
  },
  {
    name: 'UI/UX Design',
    category: 'additional',
    focusNote: 'User-centered navigation, clear content hierarchy, and intuitive digital journeys.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    shortDescription:
      'Modern, responsive, user-friendly websites tailored to business needs.',
    detailedScope:
      'Structured website development focused on clean visual presentation, semantic code, responsive behavior, and intuitive navigation so visitors immediately understand your offer.',
    deliverables: [
      'Responsive multi-device layouts (desktop, tablet, mobile)',
      'Clean semantic HTML, modern CSS, and interactive JavaScript',
      'Clear information hierarchy and accessible navigation',
      'Contact forms and core lead-capture integration',
    ],
    idealFor: 'Founders, small businesses, personal brands, and service providers.',
  },
  {
    id: 'wordpress-development',
    number: '02',
    title: 'WordPress Development',
    shortDescription:
      'WordPress website development, Elementor customization, website improvements, and responsive layouts.',
    detailedScope:
      'Flexible WordPress builds powered by clean Elementor customization and organized content structures so teams can manage pages and updates confidently.',
    deliverables: [
      'Custom Elementor layouts aligned with brand typography and colors',
      'Mobile and tablet responsiveness adjustments',
      'Existing WordPress page cleanup and structural improvements',
      'Essential plugin setup and clean navigation architecture',
    ],
    idealFor: 'Businesses seeking editable websites with modern visual polish.',
  },
  {
    id: 'ai-powered-applications',
    number: '03',
    title: 'AI-Powered Applications',
    shortDescription:
      'Exploring and developing practical AI-powered digital experiences.',
    detailedScope:
      'Designing user-friendly web interfaces built around focused AI capabilities such as guided content workspaces, assistant flows, and interactive utilities.',
    deliverables: [
      'Interface architecture tailored for AI interaction patterns',
      'Prompt-driven feature prototyping and user flow design',
      'Clear input/output controls for non-technical end users',
      'Iterative refinement based on practical usability',
    ],
    idealFor: 'Early-stage concepts, digital products, and productivity experiments.',
  },
  {
    id: 'ai-chatbots-automation',
    number: '04',
    title: 'AI Chatbots & Automation',
    shortDescription:
      'AI chatbot concepts, intelligent workflows, and automation solutions.',
    detailedScope:
      'Planning conversational assistants and automated workflow concepts that reduce repetitive manual coordination—such as guided customer inquiries and structured order flows.',
    deliverables: [
      'Conversational intent mapping and assistant persona design',
      'Structured fallback paths and clear user handoffs',
      'Workflow automation blueprints connecting forms or messaging',
      'Prompt templates tuned for consistent assistant responses',
    ],
    idealFor: 'Hospitality, service businesses, and teams exploring guided automation.',
  },
  {
    id: 'prompt-engineering',
    number: '05',
    title: 'Prompt Engineering',
    shortDescription:
      'Designing structured prompts for better AI outputs, productivity, and creative workflows.',
    detailedScope:
      'Crafting systematic, reusable prompt frameworks with clear constraints, formatting rules, and context structures so AI tools produce consistent, usable results.',
    deliverables: [
      'Reusable prompt libraries for writing, research, or operations',
      'System instructions and persona framing for focused outputs',
      'Iterative prompt testing and clarity refinement',
      'Documentation so teams can apply prompts consistently',
    ],
    idealFor: 'Creators, teams adopting AI workflows, and product builders.',
  },
  {
    id: 'ai-tools-integration',
    number: '06',
    title: 'AI Tools Integration',
    shortDescription:
      'Using modern AI tools to improve digital workflows and applications.',
    detailedScope:
      'Evaluating and combining modern AI tools into cohesive workflows for content creation, research synthesis, and digital project execution.',
    deliverables: [
      'Practical tool selection matched to workflow requirements',
      'Step-by-step AI workflow setup and prompt standardization',
      'Integration planning for web experiences and content pipelines',
      'Clear usage guidelines for consistent team adoption',
    ],
    idealFor: 'Professionals and small teams looking to modernize daily workflows.',
  },
  {
    id: 'website-redesign-optimization',
    number: '07',
    title: 'Website Redesign & Optimization',
    shortDescription:
      'Improving website structure, usability, responsiveness, and performance.',
    detailedScope:
      'Refreshing outdated or cluttered websites with stronger visual hierarchy, cleaner responsive layouts, and streamlined user paths toward key actions.',
    deliverables: [
      'Visual and structural audit of existing pages',
      'Modernized typography, spacing, and color contrast refinement',
      'Mobile usability fixes and layout consistency checks',
      'Cleaner calls-to-action and streamlined navigation',
    ],
    idealFor: 'Existing websites needing a sharper, more trustworthy digital presence.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'maison',
    number: '01',
    title: 'MAISON',
    subtitle: 'Luxury E-commerce Store',
    statusLabel: 'Concept Project · E-Commerce UI & Architecture',
    image: '/src/assets/images/project_maison_luxury_1796810895726.jpg',
    imageAlt: 'MAISON luxury monochrome e-commerce storefront concept preview',
    conceptSummary:
      'A premium e-commerce shopping experience with elegant product displays, modern navigation, and sophisticated user interfaces.',
    overview:
      'MAISON is a luxury e-commerce concept designed to translate editorial fashion aesthetics into an uncluttered, high-contrast digital storefront. The focus is on visual breathing room, crisp product presentation, and intuitive browsing.',
    problem:
      'Many online retail storefronts overwhelm shoppers with crowded banners, inconsistent product framing, and distracting popups that diminish brand value.',
    solution:
      'A restrained architectural layout using a monochrome black, light grey, and crimson accent system that keeps full attention on tailored garments, clear sizing/details, and frictionless navigation.',
    features: [
      'Editorial collection hero and curated seasonal showcase grid',
      'High-contrast product display cards with clean pricing and variants',
      'Streamlined category navigation and product detail view structure',
      'Responsive storefront layout planned across desktop and mobile',
    ],
    technologies: [
      'HTML5 & Modern CSS',
      'JavaScript / React UI Architecture',
      'Responsive Grid System',
      'UI/UX Editorial Design',
    ],
    screenshotNote:
      'Concept interface preview shown above. Full interactive storefront screenshots can be added as build milestones are completed.',
    liveDemoStatus: 'Concept Showcase — Live Demo Link Pending Deployment',
    githubStatus: 'Concept Showcase — Repository Link Pending Publication',
  },
  {
    id: 'mindora-ai',
    number: '02',
    title: 'MINDORA AI',
    subtitle: 'AI Assistant Platform',
    statusLabel: 'Concept Project · AI Workspace & Prompt Engineering',
    image: '/src/assets/images/project_mindora_ai_1796810895959.jpg',
    imageAlt: 'MINDORA AI assistant workspace and prompt library concept preview',
    conceptSummary:
      'An AI-powered productivity platform featuring an AI Chat Assistant, AI Writing Assistant, Prompt Library, AI Content Workspace, and Productivity Tools.',
    overview:
      'MINDORA AI explores how prompt engineering principles can be built directly into an intuitive workspace, helping users move from blank page to structured output without needing to write complex prompts from scratch.',
    problem:
      'Users often struggle to get consistent quality from AI tools because prompts are written ad-hoc without structure, role context, or organized templates.',
    solution:
      'A unified workspace pairing a categorized Prompt Library with a focused writing canvas and chat assistant so structured prompting becomes effortless and repeatable.',
    features: [
      'AI Chat Assistant for conversational ideation and refinement',
      'AI Writing Assistant tailored for structured drafts and clarity',
      'Categorized Prompt Library with reusable, customizable templates',
      'AI Content Workspace uniting input prompts and live draft editing',
      'Integrated Productivity Tools for organizing outputs by workflow',
    ],
    technologies: [
      'Prompt Engineering Frameworks',
      'Modern Web Frontend Concepts',
      'Generative AI API Integration Concepts',
      'Workflow & Workspace UI Design',
    ],
    screenshotNote:
      'Concept workspace visualization shown above. Additional module views will be added during implementation.',
    liveDemoStatus: 'Concept Showcase — Live Demo Link Pending Deployment',
    githubStatus: 'Concept Showcase — Repository Link Pending Publication',
  },
  {
    id: 'voxlingo-ai',
    number: '03',
    title: 'VOXLINGO AI',
    subtitle: 'Language Learning Platform',
    statusLabel: 'Concept Project · Multilingual AI Learning Experience',
    image: '/src/assets/images/project_voxlingo_ai_1796810897101.jpg',
    imageAlt: 'VOXLINGO AI video-based language learning and translation concept preview',
    conceptSummary:
      'An AI-assisted learning experience featuring video integration, automatic subtitles, language translation, AI voice generation, and multilingual learning.',
    overview:
      'VOXLINGO AI is a conceptual platform built around immersive, real-world video comprehension—combining synchronized subtitles, contextual translation notes, and AI voice practice in a focused learning interface.',
    problem:
      'Traditional flashcard-only language apps often leave learners unprepared for natural spoken rhythm, real conversations, and contextual grammar.',
    solution:
      'Pairing curated video segments with automated bilingual subtitles, instant translation notes, and AI voice generation so learners can listen, read, and practice in context.',
    features: [
      'Interactive Video Integration with synchronized playback controls',
      'Automatic Subtitles aligned with spoken dialogue',
      'Contextual Language Translation and grammar breakdown sidebar',
      'AI Voice Generation concepts for pronunciation modeling',
      'Multilingual Learning paths designed for structured progression',
    ],
    technologies: [
      'Web Media & Player UI Concepts',
      'Generative AI & Speech Concepts',
      'Translation & Subtitle Sync Architecture',
      'Responsive EdTech Interface Design',
    ],
    screenshotNote:
      'Concept learning studio preview shown above. Interactive prototypes and lesson captures will be linked upon build.',
    liveDemoStatus: 'Concept Showcase — Live Demo Link Pending Deployment',
    githubStatus: 'Concept Showcase — Repository Link Pending Publication',
  },
  {
    id: 'travel-experience-platform',
    number: '04',
    title: 'TRAVEL EXPERIENCE PLATFORM',
    subtitle: 'Destination Discovery & Trip Planning',
    statusLabel: 'Concept Project · Web Platform & Interactive Discovery',
    image: '/src/assets/images/project_travel_platform_1796810896574.jpg',
    imageAlt: 'Travel Experience Platform destination discovery and map interface concept preview',
    conceptSummary:
      'A modern travel platform featuring destination discovery, search functionality, interactive maps, location information, travel planning, and user accounts.',
    overview:
      'This concept envisions a calm, editorial travel planning platform where travelers can explore curated destinations, inspect geographic context on interactive maps, and organize personal itineraries.',
    problem:
      'Planning a trip often requires jumping across scattered tabs for inspiration, map locations, local context, and saved itinerary notes.',
    solution:
      'Consolidating destination search, curated location briefs, interactive map markers, and personal trip planning under one clean, distraction-free interface.',
    features: [
      'Curated Destination Discovery with editorial photography cards',
      'Fast Search Functionality across regions and experience styles',
      'Interactive Maps paired with numbered location highlights',
      'Detailed Location Information and planning essentials',
      'Personal Travel Planning and User Accounts concept',
    ],
    technologies: [
      'Responsive Web Architecture',
      'Search & Filter Interface Design',
      'Interactive Map Integration Concepts',
      'User Account & Itinerary State Modeling',
    ],
    screenshotNote:
      'Concept discovery layout shown above. Additional itinerary and map views can be attached as development progresses.',
    liveDemoStatus: 'Concept Showcase — Live Demo Link Pending Deployment',
    githubStatus: 'Concept Showcase — Repository Link Pending Publication',
  },
  {
    id: 'restaurant-whatsapp-ai',
    number: '05',
    title: 'RESTAURANT WHATSAPP AI ORDERING SYSTEM',
    subtitle: 'Intelligent Restaurant Ordering Experience',
    statusLabel: 'Concept Project · Conversational AI & Workflow Automation',
    image: '/src/assets/images/project_whatsapp_restaurant_1796810897138.jpg',
    imageAlt: 'Restaurant digital menu and WhatsApp AI ordering workflow concept preview',
    conceptSummary:
      'An intelligent restaurant ordering experience featuring an AI Menu Assistant, restaurant menu, order management, availability validation, WhatsApp integration, and automated order confirmation.',
    overview:
      'Designed for restaurants that rely on direct customer messaging, this concept bridges a clean digital menu with an AI-assisted WhatsApp ordering and validation workflow.',
    problem:
      'Manual WhatsApp food orders frequently suffer from back-and-forth clarifications, unavailable items being requested, and missed order details during busy hours.',
    solution:
      'Combining an intuitive web menu and AI Menu Assistant with structured availability validation and automated WhatsApp order confirmation summaries.',
    features: [
      'AI Menu Assistant to answer dish questions and guide selections',
      'Clean Restaurant Menu with category filtering and item summaries',
      'Order Management flow with clear itemization and totals',
      'Availability Validation checks before order submission',
      'WhatsApp Integration and Automated Order Confirmation concept',
    ],
    technologies: [
      'AI Chatbot & Prompt Workflow Design',
      'Web Menu Interface (Desktop & Mobile)',
      'Order Validation Logic Concepts',
      'Messaging Automation Integration Blueprint',
    ],
    screenshotNote:
      'Concept desktop and mobile ordering preview shown above. End-to-end messaging screenshots will be added once deployed.',
    liveDemoStatus: 'Concept Showcase — Live Demo Link Pending Deployment',
    githubStatus: 'Concept Showcase — Repository Link Pending Publication',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'UNDERSTAND',
    description:
      "Understand the client's goals, business requirements, and project vision.",
  },
  {
    number: '02',
    title: 'PLAN',
    description:
      'Prepare the structure, functionality, and design direction.',
  },
  {
    number: '03',
    title: 'BUILD',
    description:
      'Develop the website or digital solution using suitable technologies.',
  },
  {
    number: '04',
    title: 'REFINE',
    description:
      'Test responsiveness, improve usability, and refine the final experience.',
  },
];

export const LEARNING_CARDS: LearningCard[] = [
  {
    id: 'ai-learning',
    area: 'Artificial Intelligence Learning',
    focus: 'Foundational concepts, practical applications, and modern generative systems',
    placeholderLabel: 'Certificate Image Placeholder',
    notes: 'Ready for official certificate upload once finalized.',
  },
  {
    id: 'prompt-engineering-learning',
    area: 'Prompt Engineering',
    focus: 'Structured prompt architecture, constraint design, and workflow optimization',
    placeholderLabel: 'Certificate Image Placeholder',
    notes: 'Ready for official certificate upload once finalized.',
  },
  {
    id: 'web-development-learning',
    area: 'Web Development',
    focus: 'HTML, CSS, JavaScript, responsive architecture, and modern frontend craft',
    placeholderLabel: 'Certificate Image Placeholder',
    notes: 'Ready for official certificate upload once finalized.',
  },
  {
    id: 'wordpress-learning',
    area: 'WordPress',
    focus: 'CMS architecture, Elementor customization, and responsive layout design',
    placeholderLabel: 'Certificate Image Placeholder',
    notes: 'Ready for official certificate upload once finalized.',
  },
  {
    id: 'machine-learning-exploration',
    area: 'Machine Learning Exploration',
    focus: 'Understanding core concepts, data workflows, and intelligent system behavior',
    placeholderLabel: 'Certificate Image Placeholder',
    notes: 'Ready for official certificate upload once finalized.',
  },
  {
    id: 'digiskills-courses',
    area: 'DigiSkills Courses',
    focus: 'Practical digital skills, web fundamentals, and freelance readiness training',
    placeholderLabel: 'Certificate Image Placeholder',
    notes: 'Ready for official DigiSkills certificate upload.',
  },
];

export const TESTIMONIAL_PLACEHOLDERS: TestimonialPlaceholder[] = [
  {
    id: 'testimonial-slot-1',
    slotLabel: 'Testimonial Placeholder 01',
    status: 'Awaiting Verified Client or Collaborator Review',
    guidance:
      'Reserved exclusively for authentic feedback from a completed web development or AI collaboration. No fabricated quotes or placeholder names are displayed.',
    placeholderFields: {
      clientName: '[Client / Collaborator Name Placeholder]',
      roleAndCompany: '[Role & Organization Placeholder]',
      projectContext: 'Website Development · Remote Collaboration',
    },
  },
  {
    id: 'testimonial-slot-2',
    slotLabel: 'Testimonial Placeholder 02',
    status: 'Awaiting Verified Client or Collaborator Review',
    guidance:
      'This slot will feature real feedback detailing communication, technical execution, and project outcomes once published.',
    placeholderFields: {
      clientName: '[Client / Collaborator Name Placeholder]',
      roleAndCompany: '[Role & Organization Placeholder]',
      projectContext: 'WordPress & Elementor Customization',
    },
  },
  {
    id: 'testimonial-slot-3',
    slotLabel: 'Testimonial Placeholder 03',
    status: 'Awaiting Verified Client or Collaborator Review',
    guidance:
      'Structured to showcase genuine international client perspectives on AI prompt engineering and workflow integration engagements.',
    placeholderFields: {
      clientName: '[Client / Collaborator Name Placeholder]',
      roleAndCompany: '[Role & Organization Placeholder]',
      projectContext: 'Prompt Engineering & AI Tools Integration',
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-services',
    question: 'What services do you offer?',
    answer:
      'I offer Website Development, WordPress & Elementor Development, AI-Powered Application concepts, AI Chatbots & Automation workflows, Prompt Engineering, AI Tools Integration, and Website Redesign & Optimization.',
  },
  {
    id: 'faq-custom-websites',
    question: 'Do you build custom websites?',
    answer:
      'Yes. I build modern, responsive websites using HTML, CSS, JavaScript, and structured UI components tailored to your brand identity, content goals, and target audience.',
  },
  {
    id: 'faq-wordpress',
    question: 'Do you work with WordPress?',
    answer:
      'Yes. I work with WordPress and Elementor to build new websites, customize existing layouts, improve responsiveness across devices, and refine overall site usability.',
  },
  {
    id: 'faq-ai-features',
    question: 'Can you integrate AI features into websites?',
    answer:
      'Yes. I explore and design practical AI-assisted workflows—including structured prompt systems, chatbot concepts, content workspaces, and AI tool integrations tailored to real business use cases.',
  },
  {
    id: 'faq-international',
    question: 'Are you available for international projects?',
    answer:
      'Yes. While based in Pakistan, I am open to working with international clients, founders, agencies, and teams across different time zones.',
  },
  {
    id: 'faq-remote',
    question: 'Do you accept remote collaborations?',
    answer:
      'Yes. Remote international projects and collaborations are my primary focus, with clear written communication, structured milestones, and transparent progress updates.',
  },
  {
    id: 'faq-contact',
    question: 'How can I discuss a project with you?',
    answer:
      'You can reach out directly through the contact form below, send an email to ayeshajavaid301@gmail.com, or connect with me via LinkedIn to share your goals and requirements.',
  },
];
