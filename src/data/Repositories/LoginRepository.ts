import type { JWTRequest } from "../DTOs/JWTRequest";
import type { JWTResponse } from "../DTOs/JWTResponse";
import type { UserLoginRequest } from "../DTOs/UserLoginRequest";
import type { UserLogin } from "../Entities/UserLogin";
import type { UserState } from "../Entities/UserState";
import { AuthHttpClient } from "../domain/HttpInstances";
import type { ILoginRepository } from "../Interfaces/ILoginRepository";
import { JwtDecoderInstance } from "../domain/DecodeInstance";
export const LoginRepository: ILoginRepository = {
    loginAsync: async function (user: UserLogin): Promise<UserState> {
        try{
            const res = await AuthHttpClient.Post<JWTRequest>("Login/login", user as UserLoginRequest, false);
            const tokenDecoded = JwtDecoderInstance<JWTResponse>(res.token);
            const userLogged: UserState = {
                Name: tokenDecoded.username,
                Role: 
                tokenDecoded.rol,
                Token: res.token,
                IsLogged: true
            };
            return userLogged;
        }
        catch(e){
            throw e;
        }
    },
}