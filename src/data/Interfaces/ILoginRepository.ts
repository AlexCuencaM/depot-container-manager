import type { UserLogin } from "../Entities/UserLogin";
import type { UserState } from "../Entities/UserState";

export interface ILoginRepository {
    loginAsync(user:UserLogin): Promise<UserState>;
}