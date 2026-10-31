export type CoreTeamMember = {
  name: string;
  slug: string;
  designation: 'Lead' | 'Developer';
  systemRole: 'Super Admin' | 'Admin';
  initials: string;
  bio: string;
  branch: string | null;
  avatarUrl: string | null;
  github: string | null;
  linkedin: string | null;
};

const adminMembers: CoreTeamMember[] = [
  {
    name: 'Piyush Ojha',
    slug: 'piyush-ojha',
    designation: 'Developer',
    systemRole: 'Admin',
    initials: 'PO',
    bio: 'Developer at Coding Pundit, NIT Arunachal Pradesh.',
    branch: null,
    avatarUrl: null,
    github: null,
    linkedin: null,
  },
  {
    name: 'Ayushi',
    slug: 'ayushi',
    designation: 'Developer',
    systemRole: 'Admin',
    initials: 'A',
    bio: 'Developer at Coding Pundit, NIT Arunachal Pradesh.',
    branch: null,
    avatarUrl: null,
    github: null,
    linkedin: null,
  },
  {
    name: 'Golam Mansur Habib',
    slug: 'golam-mansur-habib',
    designation: 'Developer',
    systemRole: 'Admin',
    initials: 'GMH',
    bio: 'Developer at Coding Pundit, NIT Arunachal Pradesh.',
    branch: null,
    avatarUrl: null,
    github: null,
    linkedin: null,
  },
  {
    name: 'Payal Kumari',
    slug: 'payal-kumari',
    designation: 'Developer',
    systemRole: 'Admin',
    initials: 'PK',
    bio: 'Developer at Coding Pundit, NIT Arunachal Pradesh.',
    branch: null,
    avatarUrl: null,
    github: null,
    linkedin: null,
  },
  {
    name: 'Shashank Upadhyay',
    slug: 'shashank-upadhyay',
    designation: 'Developer',
    systemRole: 'Admin',
    initials: 'SU',
    bio: 'Developer at Coding Pundit, NIT Arunachal Pradesh.',
    branch: null,
    avatarUrl: null,
    github: null,
    linkedin: null,
  },
  {
    name: 'Shashikant Kumar',
    slug: 'shashikant-kumar',
    designation: 'Developer',
    systemRole: 'Admin',
    initials: 'SK',
    bio: 'Developer at Coding Pundit, NIT Arunachal Pradesh.',
    branch: null,
    avatarUrl: null,
    github: null,
    linkedin: null,
  },
];

export const coreTeamMembers: CoreTeamMember[] = [
  {
    name: 'Vinay Pal',
    slug: 'vinay-pal',
    designation: 'Lead',
    systemRole: 'Super Admin',
    initials: 'VP',
    bio: 'Core team lead at Coding Pundit, NIT Arunachal Pradesh.',
    branch: null,
    avatarUrl: null,
    github: null,
    linkedin: null,
  },
  {
    name: 'Abhay',
    slug: 'abhay',
    designation: 'Lead',
    systemRole: 'Super Admin',
    initials: 'A',
    bio: 'Core team lead at Coding Pundit, NIT Arunachal Pradesh.',
    branch: null,
    avatarUrl: null,
    github: null,
    linkedin: null,
  },
  {
    name: 'Aditya Singh',
    slug: 'aditya-singh',
    designation: 'Developer',
    systemRole: 'Super Admin',
    initials: 'AS',
    bio: 'Developer at Coding Pundit, NIT Arunachal Pradesh.',
    branch: null,
    avatarUrl: null,
    github: null,
    linkedin: null,
  },
  {
    name: 'Nitin Raghvan',
    slug: 'nitin-raghvan',
    designation: 'Developer',
    systemRole: 'Super Admin',
    initials: 'NR',
    bio: 'Developer at Coding Pundit, NIT Arunachal Pradesh.',
    branch: null,
    avatarUrl: null,
    github: null,
    linkedin: null,
  },
  ...adminMembers,
];
