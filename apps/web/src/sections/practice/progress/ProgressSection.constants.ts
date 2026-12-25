export const PROGRESS_TITLE = 'My progress';

export const PROGRESS_DESCRIPTION = 'Problems you have solved, and the ones left to finish.';

export const PROGRESS_SOLVED_LABEL = 'Solved';

export const PROGRESS_ATTEMPTED_LABEL = 'Still to finish';

export const PROGRESS_GUEST_TITLE = 'Log in to see your progress';

export const PROGRESS_GUEST_DESCRIPTION = 'Every problem you try is saved here for you.';

export const PROGRESS_EMPTY_TITLE = 'Nothing solved yet';

export const PROGRESS_EMPTY_DESCRIPTION = 'Solve your first problem and it will show up here.';

export const PROGRESS_START_LABEL = 'Start solving';

export const PROGRESS_LOAD_ERROR = 'Your progress could not be loaded.';

export const PROGRESS_RETRY_LABEL = 'Try again';

export const getAttemptsText = (count: number) =>
  `${count} ${count === 1 ? 'attempt' : 'attempts'}`;
