export const FACULTY_COORDINATOR_ROLE = {
  label: 'Faculty Coordinator',
  duty: 'Guides the club and connects it with the institute.',
} as const;

export const LEADERSHIP_ROLES = [
  {
    key: 'president',
    label: 'President',
    duty: 'Leads the club and sets the plan for the year.',
  },
  {
    key: 'vicePresident',
    label: 'Vice President',
    duty: 'Works with the president to run sessions and events.',
  },
  {
    key: 'secretary',
    label: 'Secretary',
    duty: 'Looks after notices, records and coordination.',
  },
] as const;
