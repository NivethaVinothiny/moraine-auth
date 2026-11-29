export const PROJECT_STATUSES = [
  { value: 'pending', label: 'Pending' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

export const STATUS_LABEL = Object.fromEntries(PROJECT_STATUSES.map((s) => [s.value, s.label]));

export const ENQUIRY_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'replied', label: 'Replied' },
];

// One accent per craft, used for the small dot beside each category
export const CATEGORY_TONES = {
  'Wedding Invitation': 'gold',
  'Welcome Board': 'lavender',
  Mural: 'violet',
  'Personalised Gift': 'rose',
  'Custom Artwork': 'sage',
  'Event Art': 'plum',
};

export const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: 'home', end: true },
  { to: '/dashboard/projects', label: 'Projects', icon: 'brush' },
  { to: '/dashboard/requests', label: 'Client Requests', icon: 'mail' },
  { to: '/dashboard/settings', label: 'Settings', icon: 'settings' },
];
