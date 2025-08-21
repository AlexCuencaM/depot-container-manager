export interface IClientBuilder {
    Get: <T extends unknown>(endpoint: string, authorized?: boolean, params?: object | undefined) => Promise<T>;
    Post: <T extends unknown>(endpoint: string, data?: object | undefined, authorized?: boolean, params?: object | undefined) => Promise<T>;
    Put: <T extends unknown>(endpoint: string, data?: object | undefined, authorized?: boolean, params?: object | undefined) => Promise<T>;
    Delete: <T extends unknown>(endpoint: string, id: string | number, authorized?: boolean, params?: object | undefined) => Promise<T>;
}