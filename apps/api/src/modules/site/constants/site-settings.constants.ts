export const DEFAULT_SITE_SETTINGS = {
  projects: 0,
  film: {
    title: 'Coding Pundit, the film',
    duration: '0:54',
    videoUrl: '/videos/coding-pundit-film.mp4',
    loopUrl: '/videos/coding-pundit-loop.mp4',
    posterUrl: '/images/film/coding-pundit-film.jpg',
    posterAlt: 'Prayer flags in front of a snowy mountain at Sela Pass, Arunachal Pradesh',
    credits: [
      {
        label: 'Sela Pass by Mike Prince, CC BY 2.0',
        url: 'https://www.flickr.com/photos/70804987@N00/29594581647',
      },
      {
        label: 'Tawang Monastery by Dibyendu Ash, CC BY 4.0',
        url: 'https://commons.wikimedia.org/w/index.php?curid=82349685',
      },
    ],
  },
  social: {
    github: 'https://github.com/coding-pundit-nitap',
    discord: null,
    whatsapp: 'https://chat.whatsapp.com/ChkSeglqe9HL5boCcyUyDL',
  },
  contactEmail: 'codingclub@nitap.ac.in',
  contributorOfMonth: null,
} as const;
