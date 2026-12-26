export const JAVA_STARTER_CODE = `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Write your solution here

    }
}`;

export const EDITOR_HEIGHT = '420px';

export const EDITOR_ACTIONS = [
  { mode: 'run', label: 'Run', pendingLabel: 'Running…', variant: 'outline' },
  { mode: 'test', label: 'Test', pendingLabel: 'Testing…', variant: 'outline' },
  { mode: 'submit', label: 'Submit', pendingLabel: 'Submitting…', variant: 'primary' },
] as const;

export const EDITOR_RESET_LABEL = 'Reset code';

export const EDITOR_RESET_CONFIRMATION = 'Replace your code with the starter code?';

export const EXECUTION_ERROR = 'Execution failed. Please try again.';

export const NEXT_PROBLEM_LABEL = 'Next problem';

export const DAILY_CHALLENGE_LABEL = "Today's Daily Challenge";

export const DAILY_CHALLENGE_DESCRIPTION =
  "Complete today's challenge to maintain your solving streak.";

export const DAILY_CHALLENGE_SUCCESS_TITLE = 'Daily Challenge Completed!';

export const DAILY_CHALLENGE_SUCCESS_DESCRIPTION = 'Great work! Your submission was accepted.';

export const CURRENT_STREAK_LABEL = 'Current Streak';

export const LONGEST_STREAK_LABEL = 'Longest Streak';

export const getDaysText = (days: number) => `${days} ${days === 1 ? 'day' : 'days'}`;
