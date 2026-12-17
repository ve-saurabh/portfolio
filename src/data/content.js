/*
 * Site content, exported from the Django admin database (core + portfolio apps).
 * Edit here to change copy; the structure mirrors the Django models.
 */
import portrait from '../assets/images/about/portrait.jpg';
// Client work is under NDA: covers are illustrative mockups, not real screenshots.
import mealSubscriptionCover from '../assets/images/projects/meal-subscription-cover.svg';
import photobookStoreCover from '../assets/images/projects/photobook-store-cover.svg';
import aromatherapyStoreCover from '../assets/images/projects/aromatherapy-store-cover.svg';

export const site = {
  name: 'Saurabh Verma',
  initials: 'SV',
  role: 'Shopify Developer',
  availability: 'Available for freelance projects',
  // Put a PDF in public/ (e.g. public/resume.pdf) and set '/resume.pdf' to show "Download resume".
  resumeUrl: '',
  metaDescription:
    'Saurabh Verma builds Shopify themes, custom storefronts and integrations in Liquid and JavaScript.',
};

export const navSections = [
  ['work', 'Work'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['process', 'Process'],
  ['services', 'Services'],
  ['contact', 'Contact'],
];

/* ContactMessage.ProjectType */
export const projectTypes = [
  ['theme', 'Theme development'],
  ['storefront', 'Custom storefront'],
  ['integrations', 'Integrations and APIs'],
  ['support', 'Ongoing support'],
  ['unsure', 'Not sure yet'],
];

export const hero = {
  headlineLines: ['Shopify stores', 'your team can', 'actually run.'],
  lead: 'I build themes, custom storefronts and integrations in Liquid and JavaScript, then set them up so merchants can change content and layout without calling a developer.',
  primaryButton: 'See the work',
  secondaryButton: 'Start a project',
};

/* Skills marked "featured" in the admin. */
export const marqueeSkills = [
  'Shopify Liquid',
  'JavaScript (ES6+)',
  'HTML5',
  'CSS3',
  'REST APIs',
  'Shopify APIs',
  'jQuery',
  'Git and GitHub',
  'Responsive design',
  'Performance optimisation',
];

export const work = {
  title: 'Stores I’ve built for real merchants',
  intro: 'Hover a project to scroll through the page. Each one is live and built on Shopify.',
  ctaTitle: 'Got a store to build or fix?',
  ctaText: 'Tell me what’s stuck or what you’re launching. Pick the closest fit to see how I’d start.',
  ctaButton: 'Describe your project',
  options: [
    { label: 'New store', type: 'theme', steps: ['Map your catalogue and page types', 'Build reusable, editable sections', 'Hand over with clear editing notes'] },
    { label: 'Fix something', type: 'support', steps: ['Reproduce the issue on your store', 'Trace it through Liquid and JavaScript', 'Fix it and re-test the key flows'] },
    { label: 'Speed it up', type: 'support', steps: ['Audit the theme and installed apps', 'Trim heavy and render-blocking scripts', 'Re-test and compare the results'] },
    { label: 'Add a feature', type: 'storefront', steps: ['Scope how it should behave', 'Build it as a section or snippet', 'Make it editable in the theme editor'] },
    { label: 'Connect an API', type: 'integrations', steps: ['Define what data moves where', 'Build the integration with Shopify APIs', 'Handle errors and edge cases'] },
  ],
};

/* Published projects, in admin order. `featured` ones appear on the home page. */
export const projects = [
  {
    slug: 'meal-subscription-platform',
    title: 'Childcare Meal Subscription Platform',
    summary: 'A meal subscription platform for childcare providers in Germany. Includes a custom customer dashboard for weekly meal selection and delivery management, with backend API integrations.',
    description: '',
    cover: mealSubscriptionCover,
    highlights: [
      { title: 'End-to-end subscription workflow', text: 'Built the complete flow: meal selection, delivery scheduling, checkout integration and customer account management.' },
      { title: 'API-driven meal plans', text: 'Integrated backend APIs to render 6-week meal plans, delivery schedules and product listings dynamically inside the Shopify storefront.' },
      { title: 'Delivery cut-off logic', text: 'Calculated cut-offs from order and delivery dates, so ordering opens and closes automatically for each delivery.' },
      { title: 'Customer self-service', text: 'Customers can update billing details and billing address, manage their email and track future deliveries without contacting support.' },
      { title: '“Change meal” system', text: 'API-powered interfaces let customers swap meals for current and upcoming deliveries.' },
    ],
    skills: ['CSS', 'JavaScript', 'Shopify Liquid', 'REST APIs', 'jQuery'],
    role: 'Shopify Developer',
    repositoryUrl: '',
    liveUrl: '',
    startedOn: null,
    completedOn: null,
    featured: true,
  },
  {
    slug: 'digital-photobook-store',
    title: 'Digital Photobook Store',
    summary: 'A Japan-based store for browsing and buying digital photobooks, with categorised collections and product discovery.',
    description: '',
    cover: photobookStoreCover,
    highlights: [
      { title: 'Premium membership and authentication', text: 'Implemented premium membership and authentication features for a digital photobook platform.' },
      { title: 'Custom sign-in and sign-up', text: 'Built custom sign-in and sign-up pages for premium users, integrated with the main Next.js site for a seamless flow between the two.' },
      { title: 'Membership validation', text: 'Checked each customer’s Premium Pass access and sent non-members straight to checkout with the right membership product and variant preselected.' },
      { title: 'Conditional email content', text: 'Added premium-access buttons to Shopify email notifications that appear only when line-item properties call for them.' },
    ],
    skills: ['CSS', 'JavaScript', 'Shopify Liquid'],
    role: '',
    repositoryUrl: '',
    liveUrl: '',
    startedOn: null,
    completedOn: null,
    featured: true,
  },
  {
    slug: 'aromatherapy-store',
    title: 'Aromatherapy & Fragrance Store',
    summary: 'A UK-based store for essential oils, fragrance and aromatherapy products, with custom shopping features and content discovery.',
    description: '',
    cover: aromatherapyStoreCover,
    highlights: [
      { title: 'Custom design and Shopify migration', text: 'Built the complete custom design, then migrated the store to Shopify.' },
      { title: 'Bundle offers with a Cart Transform Function', text: 'Built an offers page with deals like “buy 20 for the price of 10”, priced in the cart by a Shopify Cart Transform Function.' },
      { title: 'Automatic free gift', text: 'Customers who buy 10 items get a free gift added to their order automatically.' },
      { title: 'Custom cart with upsells', text: 'Built custom cart functionality, with upsell products customers can add to the cart in one click.' },
      { title: 'Variant handling', text: 'Handled product variants across product pages, offers and the cart, so customers always add the right size and scent.' },
      { title: 'Blog pages', text: 'Built blog pages for guides and content that support product discovery.' },
    ],
    skills: ['CSS', 'JavaScript', 'Shopify Liquid', 'Shopify APIs', 'Shopify Functions'],
    role: '',
    repositoryUrl: '',
    liveUrl: '',
    startedOn: null,
    completedOn: null,
    featured: true,
  },
];

export const about = {
  title: 'I build Shopify stores merchants can run.',
  // Paragraphs separated by a blank line.
  body: 'I work across Shopify themes, JavaScript and commerce integrations. I start by understanding how a merchant manages their catalogue, fulfils orders and publishes changes. Those decisions shape the storefront as much as the design does.\n\nI enjoy working where eCommerce and modern web development meet. I build reusable Liquid sections and keep custom logic focused, so teams can make routine changes without a developer.',
  portrait, // Set to '' to show the initials placeholder instead.
  tags: ['Liquid', 'JavaScript', 'Shopify APIs'],
};

export const experienceSection = {
  title: 'Where I’ve been building',
  intro: 'My professional experience, and the work behind the projects above.',
};

export const experiences = [
  {
    role: 'Shopify Developer',
    organization: 'eQuest Solutions Pvt. Ltd.',
    organizationUrl: '',
    start: '2025-02-01',
    end: null, // null = present
    description: [
      'Develop and maintain Shopify storefronts in Liquid, JavaScript, HTML and CSS.',
      'Build reusable theme sections and responsive interfaces.',
      'Integrate storefront and customer account features with Shopify and backend APIs.',
    ],
    highlights: [
      'Predictive search for storefronts.',
      'Wholesale pages for business customers.',
      'A customer dashboard for managing weekly meal selections and delivery preferences.',
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'Liquid', 'Shopify APIs'],
  },
];

export const processSection = {
  title: 'From idea to live store',
  intro: 'Eight stages, one storefront. Scroll to watch a Shopify build come together, so you always know what happens next.',
  /* `label` is the short name in the progress strip; `file` titles the preview window. */
  steps: [
    { icon: 'compass', label: 'Idea', file: 'project-brief.md', title: 'Discovery & Strategy', description: 'Understand the idea, business goals and requirements, then turn them into a clear project plan.', tags: ['Goals', 'Requirements', 'Scope'] },
    { icon: 'layout', label: 'Design', file: 'home — wireframe', title: 'UI/UX Design', description: 'Wireframes, layout planning and visual design, checked on desktop, tablet and mobile.', tags: ['Wireframes', 'Visual design', 'Responsive'] },
    { icon: 'code', label: 'Code', file: 'index.html', title: 'Design to Code', description: 'Approved designs become clean, semantic HTML, CSS and JavaScript.', tags: ['HTML', 'CSS', 'JavaScript'] },
    { icon: 'layers', label: 'Theme', file: 'sections/featured-product.liquid', title: 'Shopify Theme Development', description: 'The build moves into Shopify’s architecture: Liquid, JSON templates, sections, snippets and blocks.', tags: ['Liquid', 'JSON templates', 'Sections'] },
    { icon: 'plug', label: 'Features', file: 'product-form.js', title: 'Feature Development', description: 'Custom functionality, dynamic sections, interactions and API integrations.', tags: ['Dynamic sections', 'Cart API', 'Integrations'] },
    { icon: 'check', label: 'Testing', file: 'audit — lighthouse', title: 'Testing & Optimization', description: 'Responsive testing, debugging, performance tuning and QA across the key shopping flows.', tags: ['QA', 'Performance', 'Debugging'] },
    { icon: 'rocket', label: 'Deploy', file: 'terminal — shopify cli', title: 'Deployment', description: 'Prepare the production theme, publish it and verify everything on the live store.', tags: ['Shopify CLI', 'Publish', 'Verify'] },
    { icon: 'store', label: 'Live', file: 'yourstore.com', title: 'Final Delivery', description: 'A fully working, optimised storefront, handed over with notes so your team can run it.', tags: ['Live store', 'Handover', 'Support'] },
  ],
};

export const servicesSection = {
  title: 'What I can build for you',
  intro: 'Pick the closest fit. The contact form below will be pre-filled for you.',
  items: [
    { icon: 'layout', title: 'Shopify theme development', description: 'Reusable sections and flexible templates, so your team can edit the store in the theme editor.', bestFor: 'a new store, or a theme that’s hard to edit.', type: 'theme' },
    { icon: 'layers', title: 'Custom storefront features', description: 'Features built around your catalogue, merchandising and customer journey.', bestFor: 'something the theme can’t do yet.', type: 'storefront' },
    { icon: 'plug', title: 'Integrations and APIs', description: 'Connect your store to the systems behind it, using Shopify APIs and your own backend.', bestFor: 'data that lives outside Shopify.', type: 'integrations' },
    { icon: 'support', title: 'Ongoing support', description: 'Fixes, performance checks and small improvements, handled as they come up.', bestFor: 'a live store that needs a developer on call.', type: 'support' },
  ],
};

export const contactSection = {
  title: 'Have a project in mind?',
  intro: 'Share what you’re building, where you’re stuck, or what you’d like to improve.',
  successMessage: 'Thanks. I’ll get back to you soon.',
};

/* Public contact details shown beside the form: { label, href }. Empty in the admin today. */
export const contactDetails = [];
