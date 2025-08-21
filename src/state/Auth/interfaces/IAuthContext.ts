import type { UserLogin } from "../../../data/Entities/UserLogin";
import type { UserState } from "../../../data/Entities/UserState";

export interface IAuthContext {
    user: UserLogin;
    userState: UserState;
    setUserState: (value: UserState) => void;
    setUser: (value: UserLogin) => void;   
}