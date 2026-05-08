export declare class FirebaseCloud {
    private app;
    private storage;
    constructor();
    uploadImage(image: string, nameRef: string): Promise<any>;
    getImageUrl(image: string, name: string): Promise<string>;
    uploadFile(file: Buffer, nameRef: string, contentType: string): Promise<any>;
    deleteImage(nameRef: string): Promise<void>;
}
