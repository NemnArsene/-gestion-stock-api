import { initializeApp, getApps } from 'firebase/app';
import { getStorage, ref, uploadString, getDownloadURL } from 'firebase/storage';

export class FirebaseCloud {
  private app: any;
  private storage: any;

  constructor() {
    // Configuration Firebase pour ProcheZMoi
    const firebaseConfig = {
      apiKey: process.env.FIREBASE_API_KEY || "your-firebase-api-key",
      authDomain: process.env.FIREBASE_AUTH_DOMAIN || "prochezmoi.firebaseapp.com",
      projectId: process.env.FIREBASE_PROJECT_ID || "prochezmoi",
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "prochezmoi.appspot.com",
      messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "123456789",
      appId: process.env.FIREBASE_APP_ID || "1:123456789:web:abcdef123456",
      measurementId: process.env.FIREBASE_MEASUREMENT_ID || "G-XXXXXXXXXX"
    };

    // Initialiser Firebase seulement si pas déjà initialisé
    if (getApps().length === 0) {
      this.app = initializeApp(firebaseConfig);
    } else {
      this.app = getApps()[0];
    }

    this.storage = getStorage(this.app);
  }

  async uploadImage(image: string, nameRef: string): Promise<any> {
    try {
      const storeRef = ref(this.storage, `prochezmoi/${nameRef}`);
      await uploadString(storeRef, image, 'data_url');
      return storeRef;
    } catch (error) {
      console.error('Error uploading image:', error);
      throw new Error('Failed to upload image');
    }
  }

  async getImageUrl(image: string, name: string): Promise<string> {
    try {
      const uploadedRef = await this.uploadImage(image, name);
      return await getDownloadURL(uploadedRef);
    } catch (error) {
      console.error('Error getting image URL:', error);
      throw new Error('Failed to get image URL');
    }
  }

  async uploadFile(file: Buffer, nameRef: string, contentType: string): Promise<any> {
    try {
      const storeRef = ref(this.storage, `prochezmoi/files/${nameRef}`);
      // Note: Pour les fichiers binaires, vous devriez utiliser uploadBytes
      // import { uploadBytes } from 'firebase/storage';
      // await uploadBytes(storeRef, file);
      return storeRef;
    } catch (error) {
      console.error('Error uploading file:', error);
      throw new Error('Failed to upload file');
    }
  }

  async deleteImage(nameRef: string): Promise<void> {
    try {
      const storeRef = ref(this.storage, `prochezmoi/${nameRef}`);
      // Note: Pour supprimer, vous devriez utiliser deleteObject
      // import { deleteObject } from 'firebase/storage';
      // await deleteObject(storeRef);
    } catch (error) {
      console.error('Error deleting image:', error);
      throw new Error('Failed to delete image');
    }
  }
}
