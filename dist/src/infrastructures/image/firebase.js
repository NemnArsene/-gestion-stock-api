"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirebaseCloud = void 0;
const app_1 = require("firebase/app");
const storage_1 = require("firebase/storage");
class FirebaseCloud {
    constructor() {
        const firebaseConfig = {
            apiKey: process.env.FIREBASE_API_KEY || "your-firebase-api-key",
            authDomain: process.env.FIREBASE_AUTH_DOMAIN || "prochezmoi.firebaseapp.com",
            projectId: process.env.FIREBASE_PROJECT_ID || "prochezmoi",
            storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "prochezmoi.appspot.com",
            messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "123456789",
            appId: process.env.FIREBASE_APP_ID || "1:123456789:web:abcdef123456",
            measurementId: process.env.FIREBASE_MEASUREMENT_ID || "G-XXXXXXXXXX"
        };
        if ((0, app_1.getApps)().length === 0) {
            this.app = (0, app_1.initializeApp)(firebaseConfig);
        }
        else {
            this.app = (0, app_1.getApps)()[0];
        }
        this.storage = (0, storage_1.getStorage)(this.app);
    }
    async uploadImage(image, nameRef) {
        try {
            const storeRef = (0, storage_1.ref)(this.storage, `prochezmoi/${nameRef}`);
            await (0, storage_1.uploadString)(storeRef, image, 'data_url');
            return storeRef;
        }
        catch (error) {
            console.error('Error uploading image:', error);
            throw new Error('Failed to upload image');
        }
    }
    async getImageUrl(image, name) {
        try {
            const uploadedRef = await this.uploadImage(image, name);
            return await (0, storage_1.getDownloadURL)(uploadedRef);
        }
        catch (error) {
            console.error('Error getting image URL:', error);
            throw new Error('Failed to get image URL');
        }
    }
    async uploadFile(file, nameRef, contentType) {
        try {
            const storeRef = (0, storage_1.ref)(this.storage, `prochezmoi/files/${nameRef}`);
            return storeRef;
        }
        catch (error) {
            console.error('Error uploading file:', error);
            throw new Error('Failed to upload file');
        }
    }
    async deleteImage(nameRef) {
        try {
            const storeRef = (0, storage_1.ref)(this.storage, `prochezmoi/${nameRef}`);
        }
        catch (error) {
            console.error('Error deleting image:', error);
            throw new Error('Failed to delete image');
        }
    }
}
exports.FirebaseCloud = FirebaseCloud;
//# sourceMappingURL=firebase.js.map