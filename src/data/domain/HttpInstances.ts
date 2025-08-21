import type { IClientBuilder } from "../Interfaces/IClientBuilder";
import AxiosRequestsBuilder from "../Infraestructure/HttpClient/AxiosRequestsBuilder";
export const AuthHttpClient: IClientBuilder = new AxiosRequestsBuilder();