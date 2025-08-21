import { Decode } from "../Infraestructure/JWTDecoder/JwtDecoder";
import type { IDecoder } from "../Interfaces/IDecoder";
export const JwtDecoderInstance: IDecoder = Decode;