import { jwtDecode } from "jwt-decode";
import type { IDecoder } from "../../Interfaces/IDecoder";

export const Decode: IDecoder = <T>(token: string): T => {
    try {
        return jwtDecode<T>(token);
    } catch (error) {
        throw new Error("Invalid token format");
    }
};