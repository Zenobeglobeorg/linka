export interface ApiResponse<T> {
    message: string;
    status: number;
    perpage: number;
    page: number;
    data: T[];
}