import { LocalStorage } from "../Infraestructure/Storage/LocalStorage";
import type { IStorage } from "../Interfaces/IStorage";
export const StorageInstance: IStorage = LocalStorage();