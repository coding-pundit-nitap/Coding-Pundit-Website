import { getDiscussionAnchor, getDiscussionCategories, getDiscussions } from '@/features/community';
import { formatContestDate, getPastContests, getUpcomingContests } from '@/features/contests';
import { getCoreTeamMembers } from '@/features/core-team';
import { EVENT_CATEGORIES, formatEventDate, getAllEvents } from '@/features/events';
import { getClubFilm } from '@/features/film';
import { getGalleryPhotos } from '@/features/gallery';
import {
  FACULTY_COORDINATOR_ROLE,
  getCurrentLeadershipTerm,
  getFacultyCoordinator,
  getPastLeadershipTerms,
  LEADERSHIP_ROLES,
} from '@/features/leadership';
import { getLearnResourceGroups, getLearnTracks, getLessonSummaries } from '@/features/learn';
import { formatNewsDateLong, getAllNews } from '@/features/news';
import { DIFFICULTY_LABELS, fetchAllPages, getProblems } from '@/features/problems';

import {
  SEARCH_FILM_DETAIL,
  SEARCH_FILM_HREF,
  SEARCH_LEADERSHIP_HREF,
  SEARCH_PAST_LEADERS_HREF,
  SEARCH_PHOTO_DETAIL,
  SEARCH_PHOTO_HREF,
} from '../constants';
import { searchPages } from '../data/pages.data';
import type { SearchItem } from '../types/search.types';

export async function getPageItems(): Promise<SearchItem[]> {
  return searchPages;
}

export async function getLearnItems(): Promise<SearchItem[]> {
  const [tracks, lessons] = await Promise.all([getLearnTracks(), getLessonSummaries()]);

  return [
    ...tracks.map((track) => ({
      id: track.id,
      title: track.title,
      detail: track.tagline,
      href: track.href,
      keywords: track.modules.flatMap((module) => [module.title, ...module.topics]),
    })),
    ...lessons.map((lesson) => ({
      id: lesson.slug,
      title: lesson.title,
      detail: lesson.description,
      href: lesson.href,
      keywords: ['lesson'],
    })),
    ...lessons.flatMap((lesson) =>
      lesson.topics.map((topic) => ({
        id: `${lesson.slug}-${topic.id}`,
        title: topic.title,
        detail: lesson.title,
        href: `${lesson.href}#${topic.id}`,
        keywords: [],
      })),
    ),
  ];
}

export async function getProblemItems(): Promise<SearchItem[]> {
  const problems = await fetchAllPages((page) => getProblems({ page }));

  return problems.map((problem) => {
    const keywords = [
      DIFFICULTY_LABELS[problem.difficulty],
      ...problem.tags.map(({ tag }) => tag.name),
    ];

    return {
      id: problem.id,
      title: problem.title,
      detail: keywords.join(' · '),
      href: `/practice/${problem.slug}`,
      keywords,
    };
  });
}

export async function getEventItems(): Promise<SearchItem[]> {
  const events = await getAllEvents();

  return events.map((event) => ({
    id: event.id,
    title: event.title,
    detail: `${formatEventDate(event.startsAt)} · ${event.location}`,
    href: `/events/${event.slug}`,
    keywords: [
      event.location,
      EVENT_CATEGORIES.find(({ value }) => value === event.category)?.label ?? event.category,
    ],
  }));
}

export async function getContestItems(): Promise<SearchItem[]> {
  return [...getUpcomingContests(), ...getPastContests()].map((contest) => ({
    id: contest.id,
    title: contest.title,
    detail: `${formatContestDate(contest.startsAt)} · ${contest.difficulty}`,
    href: '/contests',
    keywords: [contest.platform, contest.difficulty],
  }));
}

export async function getDiscussionItems(): Promise<SearchItem[]> {
  const [discussions, categories] = await Promise.all([
    getDiscussions(),
    getDiscussionCategories(),
  ]);

  return discussions.map((discussion) => {
    const category = categories.find(({ id }) => id === discussion.categoryId)?.name;

    return {
      id: discussion.id,
      title: discussion.title,
      detail: [discussion.author, category].filter(Boolean).join(' · '),
      href: `/community/discussions#${getDiscussionAnchor(discussion.id)}`,
      keywords: [discussion.author, ...discussion.tags, ...(category ? [category] : [])],
    };
  });
}

async function getLeaderItems(): Promise<SearchItem[]> {
  const [facultyCoordinator, currentTerm, pastTerms] = await Promise.all([
    getFacultyCoordinator(),
    getCurrentLeadershipTerm(),
    getPastLeadershipTerms(),
  ]);
  const terms = currentTerm ? [currentTerm, ...pastTerms] : pastTerms;

  return [
    {
      id: 'faculty-coordinator',
      title: facultyCoordinator.name,
      detail: FACULTY_COORDINATOR_ROLE.label,
      href: SEARCH_LEADERSHIP_HREF,
      keywords: [FACULTY_COORDINATOR_ROLE.label, 'leader'],
    },
    ...terms.flatMap((term) =>
      LEADERSHIP_ROLES.flatMap(({ key, label }) => {
        const leader = term[key];

        return leader
          ? [
              {
                id: `${term.session}-${key}`,
                title: leader.name,
                detail: `${label} · ${term.session}`,
                href: term === currentTerm ? SEARCH_LEADERSHIP_HREF : SEARCH_PAST_LEADERS_HREF,
                keywords: [label, 'leader'],
              },
            ]
          : [];
      }),
    ),
  ];
}

export async function getTeamItems(): Promise<SearchItem[]> {
  const [leaderItems, members] = await Promise.all([getLeaderItems(), getCoreTeamMembers()]);

  return [
    ...leaderItems,
    ...members.map((member) => ({
      id: member.slug,
      title: member.name,
      detail: member.designation,
      href: `/core-team/${member.slug}`,
      keywords: [member.designation, 'core team', 'member'],
    })),
  ];
}

export async function getNewsItems(): Promise<SearchItem[]> {
  const news = await getAllNews();

  return news.map((article) => ({
    id: article.id,
    title: article.headline,
    detail: `${article.category} · ${formatNewsDateLong(article.publishedAt)}`,
    href: `/news#${article.slug}`,
    keywords: [article.category],
  }));
}

export async function getResourceItems(): Promise<SearchItem[]> {
  const groups = await getLearnResourceGroups();

  return groups.flatMap((group) =>
    group.resources.map((resource) => ({
      id: `${group.id}-${resource.name}`,
      title: resource.name,
      detail: resource.description,
      href: resource.url,
      keywords: [group.title],
    })),
  );
}

export async function getPhotoItems(): Promise<SearchItem[]> {
  const [film, photos] = await Promise.all([getClubFilm(), getGalleryPhotos()]);

  return [
    {
      id: 'club-film',
      title: film.title,
      detail: SEARCH_FILM_DETAIL,
      href: SEARCH_FILM_HREF,
      keywords: ['video', 'movie', 'intro', 'introduction'],
    },
    ...photos.map((photo) => ({
      id: photo.id,
      title: photo.title,
      detail: SEARCH_PHOTO_DETAIL,
      href: SEARCH_PHOTO_HREF,
      keywords: ['gallery', photo.kind],
    })),
  ];
}
