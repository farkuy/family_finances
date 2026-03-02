export type ApiResponse<T> = {
    status: 'success';
    data: T;
    error: null;
} | {
    status: 'error';
    data: null;
    error: string;
};