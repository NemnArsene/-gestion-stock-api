import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { autoInsertAuthorizations } from '../../../scripts/authorizations/auto-insert-authorizations';
import { autoInsertProfiles } from '../../../scripts/authorizations/auto-insert-profiles';
import { MongoDatabase } from '@gestion-stock/database';
import { ObjectId } from 'mongodb';

@Injectable()
export class InitializationService implements OnModuleInit {
  private readonly logger = new Logger(InitializationService.name);

  async onModuleInit() {
    this.logger.log('--- Démarrage de l\'initialisation automatique ---');
    
    try {
      // 1. Autorisations
      await autoInsertAuthorizations();
      
      // 2. Profils
      await autoInsertProfiles();
      
      // 3. Boutiques par défaut
      await this.initializeShops();

      // 4. Rafraîchir les autorisations de l'admin
      await this.refreshAdminAuthorizations();
      
      this.logger.log('✅ Initialisation terminée avec succès.');
    } catch (error) {
      this.logger.error('❌ Erreur lors de l\'initialisation :', error.message);
    }
  }

  private async initializeShops() {
    const db = await MongoDatabase.getInstance().getDatabase();
    const shopsCollection = db.collection('shops');
    
    // Vérifier si des boutiques existent déjà
    const count = await shopsCollection.countDocuments();
    if (count === 0) {
      this.logger.log('Insertion des boutiques par défaut...');
      const shops = [
        { _id: new ObjectId(), id: 'TRADEX', name: 'Tradex PK14', location: 'Douala, PK14', description: 'Station Tradex PK14', active: true, created_at: Date.now() },
        { _id: new ObjectId(), id: 'SHELL', name: 'Shell Akwa', location: 'Douala, Akwa', description: 'Station Shell Akwa', active: true, created_at: Date.now() },
      ];
      await shopsCollection.insertMany(shops);
    } else {
      this.logger.log('Des boutiques existent déjà, saut de l\'étape.');
    }
  }

  private async refreshAdminAuthorizations() {
    const db = await MongoDatabase.getInstance().getDatabase();
    const profilesCollection = db.collection('profiles');
    const usersCollection = db.collection('users');

    // Récupérer les autorisations du profil admin
    const adminProfile = await profilesCollection.findOne({ label: 'admin' });
    if (adminProfile && adminProfile.authorizations) {
      this.logger.log('Mise à jour des autorisations des administrateurs...');
      await usersCollection.updateMany(
        { category: 300 },
        { $set: { authorizations: adminProfile.authorizations } }
      );
    }
  }
}
