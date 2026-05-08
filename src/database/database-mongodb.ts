import { MongoClient, Db, MongoClientOptions } from 'mongodb';
import config from '../../convict-config';
import { ensureIndexes } from './indexes';

export class MongoDatabase {
  private static instance: MongoDatabase;
  private options!: MongoClientOptions;
  private db!: Db;

  // Singleton Pattern
  public static getInstance = (): MongoDatabase => 
    MongoDatabase.instance ??= new MongoDatabase();

  // Connexion lazy loading
  public getDatabase = async (): Promise<Db> => 
    this.db ??= await this.setDatabase();

  private async setDatabase(): Promise<Db> {
    // Configuration d'authentification si nécessaire
    if (config.get('db.auth.user') && config.get('db.auth.password')) {
      this.options = {
        auth: {
          username: config.get('db.auth.user'),
          password: config.get('db.auth.password')
        },
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        retryWrites: true,
        w: 'majority'
      };
    } else {
      this.options = {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        retryWrites: true,
        w: 'majority'
      };
    }

    // Connexion MongoDB
    const connection = await MongoClient.connect(this.connectionUrl, this.options);
    const db = connection.db(config.get('db.name'));

    // Créer les index MongoDB au démarrage — §3.3 de l'audit
    await ensureIndexes(db);

    return db;
  }

  private get connectionUrl(): string {
    return (config.get('db.auth.user') && config.get('db.auth.password'))
      ? `mongodb://${config.get('db.auth.user')}:${config.get('db.auth.password')}@${config.get('db.host')}/${config.get('db.name')}?retryWrites=true&w=majority`
      : `mongodb://${config.get('db.host')}/${config.get('db.name')}?retryWrites=true&w=majority`;
  }

  // Méthode pour fermer la connexion
  public async closeConnection(): Promise<void> {
    if (this.db) {
      await this.db.client.close();
      this.db = null as any;
    }
  }

  // Méthode pour vérifier la santé de la connexion
  public async healthCheck(): Promise<boolean> {
    try {
      if (!this.db) {
        await this.getDatabase();
      }
      await this.db.admin().ping();
      return true;
    } catch (error) {
      console.error('Database health check failed:', error);
      return false;
    }
  }
}
