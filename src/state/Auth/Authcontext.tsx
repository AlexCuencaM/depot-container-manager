import { useState, type JSX } from "react";
import type { IAuthContext } from "./interfaces/IAuthContext";
import { MyAuthContext } from "../Hooks/useAuthContext";
import type { UserState } from "../../data/Entities/UserState";
import type { UserLogin } from "../../data/Entities/UserLogin";
import { initialUserLogin, initialUserState } from "./initialStates";

interface AuthContextProps {
    children: JSX.Element;
}

export const AuthContext = ({ children }: AuthContextProps) => {
    const [user, setUser] = useState<UserLogin>(initialUserLogin);
    const [userState, setUserState] = useState<UserState>(initialUserState);
    const contextValue: IAuthContext = {
        user,
        userState,
        setUser,
        setUserState,
    }
  return <MyAuthContext.Provider value={contextValue}>
        {children}
    </MyAuthContext.Provider>;
};