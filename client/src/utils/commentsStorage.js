const COMMENTS_STORAGE_KEY = 'devflow_comments_v1';

const DEFAULT_COMMENTS = [
  {
    id: 'comment-1',
    author: 'You',
    text: 'Finished setting up the new responsive navbar with Home, Work, About, Comment, Search, and Profile links.',
    createdAt: '2026-12-10T10:30:00.000Z',
    updatedAt: null,
  },
  {
    id: 'comment-2',
    author: 'You',
    text: 'Next step: connect the task board filters and review open student issues for Sprint 1.',
    createdAt: '2026-12-10T10:45:00.000Z',
    updatedAt: null,
  },
];

export function loadComments() {
  try {
    const raw = window.localStorage.getItem(COMMENTS_STORAGE_KEY);
    if (raw === null) {
      window.localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(DEFAULT_COMMENTS));
      return DEFAULT_COMMENTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return DEFAULT_COMMENTS;
  }
}

export function saveComments(comments) {
  try {
    window.localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(comments));
  } catch {
    // Ignore storage quota errors in restricted environments.
  }
}
