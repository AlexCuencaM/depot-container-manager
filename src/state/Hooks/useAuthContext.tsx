import { createContext, useContext } from "react";
import type { IAuthContext } from "../Auth/interfaces/IAuthContext";
export const MyAuthContext = createContext<IAuthContext>(null!);
export const useAuthContext = () => useContext(MyAuthContext);