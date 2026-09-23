export interface WithStatusCode {
  statusCode: number;
}

export function hasStatusCode(error: unknown): error is WithStatusCode {
  return typeof error === 'object' && error !== null && 'statusCode' in error;
}
