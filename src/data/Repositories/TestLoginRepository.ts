import type { UserLogin } from "../Entities/UserLogin";
import type { UserState } from "../Entities/UserState";
import type { ILoginRepository } from "../Interfaces/ILoginRepository";
export const TestLoginRepository: ILoginRepository = {
    loginAsync: function (user: UserLogin): Promise<UserState> {
        try{
            const userLogged: UserState = {
                Name: user.Username,
                Role: "Admin",
                Token: "test",
                IsLogged: true
            };
            return Promise.resolve(userLogged);
        }
        catch(e){
            throw e;
        }
    },
}