import type { UserLogin } from "../../data/Entities/UserLogin";
import type { UserState } from "../../data/Entities/UserState";

export const initialUserLogin:UserLogin = {
    Username: '',
    Password: '',
}
export const initialUserState: UserState = {
    Name: '',
    Role: '',
    Token: '',
    IsLogged: false,
}