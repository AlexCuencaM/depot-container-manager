import { useState, type JSX } from "react";
import type { IExampleContext } from "./Interfaces/IExampleContext";
import { MyExampleContext } from "../Hooks/useExampleContext";

interface ExampleContextProps {
    children: JSX.Element;
}

export const ExampleContext = ({ children }: ExampleContextProps) => {
    const [example, setExample] = useState("");
    const contextValue: IExampleContext = {
        example,
        setExample,
    }
  return <MyExampleContext.Provider value={contextValue}>
        {children}
    </MyExampleContext.Provider>;
};