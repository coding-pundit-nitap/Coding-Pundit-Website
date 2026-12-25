export interface BookmarkButtonProps {
  problemTitle: string;
  isSaved: boolean;
  onToggle: () => Promise<void>;
}
