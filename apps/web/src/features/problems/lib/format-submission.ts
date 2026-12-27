import {
  LANGUAGE_LABELS,
  MISSING_METRIC_LABEL,
  SUBMITTED_AT_FORMAT,
} from '../constants/submission.constants';

const KILOBYTES_PER_MEGABYTE = 1000;

export function formatLanguage(language: string): string {
  return (LANGUAGE_LABELS as Record<string, string>)[language.toLowerCase()] ?? language;
}

export function formatExecutionTime(milliseconds: number | null): string {
  return milliseconds === null ? MISSING_METRIC_LABEL : `${milliseconds} ms`;
}

export function formatMemory(kilobytes: number | null): string {
  if (kilobytes === null) return MISSING_METRIC_LABEL;
  if (kilobytes < KILOBYTES_PER_MEGABYTE) return `${kilobytes} KB`;

  return `${Number((kilobytes / KILOBYTES_PER_MEGABYTE).toFixed(1))} MB`;
}

export function formatSubmittedAt(value: string): string {
  return new Date(value).toLocaleString('en-IN', SUBMITTED_AT_FORMAT);
}
