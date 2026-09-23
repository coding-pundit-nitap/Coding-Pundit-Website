import { env } from '../env/env';

import { ApiRequestError } from './api-request.error';
import {
  API_VERSION_PREFIX,
  DEFAULT_ERROR_CODE,
  DEFAULT_ERROR_MESSAGE,
} from './api-client.constants';
import type { ApiEnvelope, ApiErrorPayload } from './api-client.interface';

export async function apiFetch<TData>(path: string, init?: RequestInit): Promise<TData> {
  const response = await fetch(`${env.apiBaseUrl}${API_VERSION_PREFIX}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
    credentials: 'include',
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as ApiErrorPayload | null;

    throw new ApiRequestError(
      response.status,
      body?.error?.code ?? DEFAULT_ERROR_CODE,
      body?.error?.message ?? DEFAULT_ERROR_MESSAGE,
    );
  }

  const body = (await response.json()) as ApiEnvelope<TData>;

  return body.data;
}
