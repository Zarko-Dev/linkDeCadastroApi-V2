export type PaginationQueryDto = {
  page?: string;
  pageSize?: string;
  search?: string;
};

export type PaginationMetaDto = {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};
