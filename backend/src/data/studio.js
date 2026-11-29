// Mock studio data, kept in memory. Changes (status updates, new projects)
// last until the server restarts — there is intentionally no database.

export const PROJECT_STATUSES = ['pending', 'in-progress', 'completed'];
export const ENQUIRY_STATUSES = ['new', 'replied'];

const seedProjects = [
  {
    id: 'prj_101',
    title: 'Lotus & Gold Wedding Invitation Suite',
    client: 'Ananya & Rohan',
    category: 'Wedding Invitation',
    status: 'in-progress',
    dueDate: '2026-12-12',
    budget: 38000,
    notes: 'Hand-painted lotus motif, gold foil, 250 printed sets with RSVP cards.',
  },
  {
    id: 'prj_102',
    title: 'Garden Welcome Board',
    client: 'The Menon Family',
    category: 'Welcome Board',
    status: 'pending',
    dueDate: '2026-12-06',
    budget: 6500,
    notes: '3 × 4 ft acrylic board with floral border for a housewarming.',
  },
  {
    id: 'prj_103',
    title: 'Café Botanica Feature Mural',
    client: 'Café Botanica',
    category: 'Mural',
    status: 'in-progress',
    dueDate: '2026-12-20',
    budget: 85000,
    notes: '18 ft wall, trailing vines and lettering. Primer done; outline in progress.',
  },
  {
    id: 'prj_104',
    title: 'Personalised Anniversary Portrait',
    client: 'Meera Krishnan',
    category: 'Personalised Gift',
    status: 'completed',
    dueDate: '2026-11-22',
    budget: 9000,
    notes: 'Watercolour couple portrait, framed. Delivered and reviewed 5★.',
  },
  {
    id: 'prj_105',
    title: 'Baby Shower Welcome Board',
    client: 'Divya Sundar',
    category: 'Welcome Board',
    status: 'completed',
    dueDate: '2026-11-18',
    budget: 5200,
    notes: 'Pastel clouds and calligraphy name. Picked up by client.',
  },
  {
    id: 'prj_106',
    title: 'Nursery Wall Mural — Starry Forest',
    client: 'Arjun & Leela',
    category: 'Mural',
    status: 'pending',
    dueDate: '2027-01-08',
    budget: 42000,
    notes: 'Awaiting final sketch approval; site visit booked.',
  },
  {
    id: 'prj_107',
    title: 'Corporate Diwali Gift Hampers — Art Cards',
    client: 'Brightleaf Technologies',
    category: 'Personalised Gift',
    status: 'completed',
    dueDate: '2026-11-05',
    budget: 27500,
    notes: '120 hand-lettered greeting cards with custom illustrations.',
  },
  {
    id: 'prj_108',
    title: 'Sangeet Night Stage Backdrop',
    client: 'Priya & Karthik',
    category: 'Event Art',
    status: 'in-progress',
    dueDate: '2026-12-14',
    budget: 54000,
    notes: '12 × 8 ft painted backdrop with marigold arch details.',
  },
  {
    id: 'prj_109',
    title: 'Custom Pet Portrait — Bruno',
    client: 'Sanjay Pillai',
    category: 'Custom Artwork',
    status: 'pending',
    dueDate: '2026-12-10',
    budget: 7500,
    notes: 'Gouache on A3, reference photos received.',
  },
  {
    id: 'prj_110',
    title: 'Minimal Engagement Invitations',
    client: 'Tara & Nikhil',
    category: 'Wedding Invitation',
    status: 'completed',
    dueDate: '2026-10-30',
    budget: 16000,
    notes: 'Letterpress on cotton paper, lavender envelopes with wax seals.',
  },
];

const seedEnquiries = [
  {
    id: 'enq_201',
    name: 'Harini Venkat',
    email: 'harini.v@example.com',
    service: 'Wedding Invitation',
    eventDate: '2027-02-14',
    budget: '₹30,000 – ₹40,000',
    message: 'Looking for a South-Indian temple themed invitation with a digital version for WhatsApp.',
    receivedAt: '2026-11-28T10:20:00+05:30',
    status: 'new',
  },
  {
    id: 'enq_202',
    name: 'Little Sprouts Preschool',
    email: 'admin@littlesprouts.example',
    service: 'Mural',
    eventDate: '2027-01-05',
    budget: '₹60,000+',
    message: 'Two classroom walls with an alphabet jungle theme before the new term.',
    receivedAt: '2026-11-27T16:45:00+05:30',
    status: 'new',
  },
  {
    id: 'enq_203',
    name: 'Fathima Rizwan',
    email: 'fathima.r@example.com',
    service: 'Welcome Board',
    eventDate: '2026-12-21',
    budget: '₹5,000 – ₹8,000',
    message: 'Nikah welcome board in emerald and gold with Arabic calligraphy.',
    receivedAt: '2026-11-26T12:05:00+05:30',
    status: 'replied',
  },
  {
    id: 'enq_204',
    name: 'Vikram Shah',
    email: 'vikram.shah@example.com',
    service: 'Personalised Gift',
    eventDate: '2026-12-25',
    budget: '₹10,000',
    message: 'A family caricature for my parents’ 40th anniversary — five people and a dog.',
    receivedAt: '2026-11-25T09:30:00+05:30',
    status: 'new',
  },
  {
    id: 'enq_205',
    name: 'The Loft Events',
    email: 'hello@theloft.example',
    service: 'Event Art',
    eventDate: '2027-01-18',
    budget: 'To be discussed',
    message: 'Live wedding painting for a reception of 400 guests in Chennai.',
    receivedAt: '2026-11-23T18:10:00+05:30',
    status: 'replied',
  },
  {
    id: 'enq_206',
    name: 'Neha Joseph',
    email: 'neha.joseph@example.com',
    service: 'Custom Artwork',
    eventDate: '2027-01-10',
    budget: '₹15,000 – ₹20,000',
    message: 'Large abstract canvas in lavender tones for a new living room.',
    receivedAt: '2026-11-22T14:00:00+05:30',
    status: 'new',
  },
];

const clone = (value) => JSON.parse(JSON.stringify(value));

let projects = clone(seedProjects);
let enquiries = clone(seedEnquiries);
let nextProjectNumber = 111;

export const listProjects = () => projects;
export const listEnquiries = () =>
  [...enquiries].sort((a, b) => new Date(b.receivedAt) - new Date(a.receivedAt));

export const updateProject = (id, changes) => {
  const project = projects.find((item) => item.id === id);
  if (!project) return null;
  Object.assign(project, changes);
  return project;
};

export const updateEnquiry = (id, changes) => {
  const enquiry = enquiries.find((item) => item.id === id);
  if (!enquiry) return null;
  Object.assign(enquiry, changes);
  return enquiry;
};

export const createProject = (data) => {
  const project = { id: `prj_${nextProjectNumber++}`, status: 'pending', notes: '', ...data };
  projects = [project, ...projects];
  return project;
};

export const resetStudioData = () => {
  projects = clone(seedProjects);
  enquiries = clone(seedEnquiries);
  nextProjectNumber = 111;
};
