export interface IStorage{
    SaveData: <T extends unknown>(data: T | T[], key: string) => boolean;
    GetData: <T extends unknown>(key: string) => T;
    RemoveData: (key: string) => void;
}