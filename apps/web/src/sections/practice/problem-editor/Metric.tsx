import type { MetricProps } from './ProblemEditor.interface';

export function Metric({ label, value }: MetricProps) {
  return (
    <div className="bg-muted rounded-lg p-3">
      <p className="text-muted-foreground text-xs">{label}</p>
      <p className="text-foreground mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}
