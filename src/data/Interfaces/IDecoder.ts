export type IDecoder = {
    <T>(token: any): T;
}