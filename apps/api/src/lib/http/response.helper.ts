import type { ApiSuccessResponse, PaginatedResponse, PaginationMeta } from '@pundit/contracts';

export function ok<TData>(data: TData): ApiSuccessResponse<TData> {
  return { data };
}

interface PaginationInput {
  page: number;
  limit: number;
  total: number;
}

export function paginated<TItem>(
  data: TItem[],
  { page, limit, total }: PaginationInput,
): PaginatedResponse<TItem> {
  const pagination: PaginationMeta = {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  };

  return { data, meta: { pagination } };
}
