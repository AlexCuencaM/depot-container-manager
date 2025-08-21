import { createContext, useContext } from "react";
import type { IExampleContext } from "../Example/Interfaces/IExampleContext";
export const MyExampleContext = createContext<IExampleContext>(null!);
export const useExampleContext = () => useContext(MyExampleContext);