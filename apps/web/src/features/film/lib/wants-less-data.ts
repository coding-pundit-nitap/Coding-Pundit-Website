type NetworkNavigator = Navigator & { connection?: { saveData?: boolean } };

export function wantsLessData(): boolean {
  return (navigator as NetworkNavigator).connection?.saveData ?? false;
}
