import { AxiosError, type AxiosInstance, type AxiosResponse } from 'axios'
import { type IClientBuilder } from '../../Interfaces/IClientBuilder'
import { initialUserState } from '../../../state/Auth/initialStates';
import { AUTH_AXIOS_INSTANCE } from './AxiosInstances';
class AxiosRequestsBuilder implements IClientBuilder {
    axiosClient: AxiosInstance;
    constructor() {
        this.axiosClient = AUTH_AXIOS_INSTANCE;
    }
    async Get<T extends unknown>(
        endpoint: string,
        authorized: boolean = true,
        params?: object,
    ): Promise<T> {
        const { Token } = initialUserState;
        if (authorized) {
            this.axiosClient.interceptors.request.use(config => {
                config.headers.Authorization = `Bearer ${Token}`;
                return config;
            });
        }
        return await this.axiosClient.get(endpoint, { params })
            .then(({ data }: AxiosResponse<T>) => data)
            .catch((error: AxiosError<any>) => {
                console.error(JSON.stringify(error, null, 3));
                throw error;
            });
    }
    async Post<T extends unknown>(
        endpoint: string,
        data?: object,
        authorized: boolean = true,
        aditionalHeaders?: object,
    ): Promise<T> {
        const { Token } = initialUserState;
        if (authorized) {
            this.axiosClient.interceptors.request.use(config => {
                config.headers.Authorization = `Bearer ${Token}`;
                return config;
            });
        }
        
        return await this.axiosClient.post(endpoint, data, {
            headers: {...aditionalHeaders}
        })
            .then(({ data }: AxiosResponse<T>) => data)
            .catch((error: AxiosError<any>) => {
                console.log(JSON.stringify(error, null, 3));
                throw error;
            });
    }
    async Put<T extends unknown>(
        endpoint: string,
        data?: object,
        authorized: boolean = true,
        params?: object,
    ): Promise<T> {
        const { Token } = initialUserState;
        if (authorized) {
            this.axiosClient.interceptors.request.use(config => {
                config.headers.Authorization = `Bearer ${Token}`;
                return config;
            });
        }
        return await this.axiosClient.put(endpoint, data, { params })
            .then(({ data }: AxiosResponse<T>) => data)
            .catch((error: AxiosError<any>) => {
                console.error(JSON.stringify(error, null, 3));
                throw error;
            });
    }
    async Delete<T extends unknown>(
        endpoint: string,
        id: string | number,
        authorized: boolean = true,
        params?: object,
    ): Promise<T> {
        const { Token } = initialUserState;
        if (authorized) {
            this.axiosClient.interceptors.request.use(config => {
                config.headers.Authorization = `Bearer ${Token}`;
                return config;
            });
        }
        return await this.axiosClient.delete(`${endpoint}/${id}`, { params })
            .then(({ data }: AxiosResponse<T>) => data)
            .catch((error: AxiosError<any>) => {
                console.error(JSON.stringify(error, null, 3));
                throw error;
            });
    }
}
export default AxiosRequestsBuilder;