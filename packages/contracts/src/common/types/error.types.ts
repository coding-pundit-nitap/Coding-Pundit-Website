import type { ERROR_CODES } from '../constants/error-code.constants';

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];

export interface ErrorDetail {
  field: string;
  message: string;
}

export interface ApiErrorBody {
  code: ErrorCode;
  message: string;
  details?: ErrorDetail[];
}

export interface ApiErrorResponse {
  error: ApiErrorBody;
  requestId: string;
}

export interface ApiSuccessResponse<TData> {
  data: TData;
}
