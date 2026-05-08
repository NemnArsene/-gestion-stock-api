export interface QueryFilter {
    [key: string]: any;
    page?: number;
    limit?: number;
    sort?: string;
    filter?: any;
    projection?: any;
    keyForFilters?: string;
}
export interface PaginationOptions {
    page: number;
    limit: number;
    total: number;
}
export interface ResponseData<T = any> {
    status: number;
    data: T;
    message?: string;
    total?: number;
    page?: number;
    limit?: number;
    error?: any;
}
