export interface ApiEnvelope<TData> {
  data: TData;
  meta?: unknown;
}

export interface ApiErrorPayload {
  error?: {
    code?: string;
    message?: string;
  };
}
