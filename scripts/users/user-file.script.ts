import { MongoDatabase } from '@gestion-stock/database';
import { User, UserCategory } from '@gestion-stock-module/users';
import { UserRole } from '@gestion-stock/common/enums';
import * as bcrypt from 'bcrypt';
import moment from 'moment';
import { setLoader, stopLoader, dropCollection } from 'scripts/common';
import { getProfileAuthorization, insertProfiles } from 'scripts/profiles';

const database = MongoDatabase.getInstance();
const collectionName = 'users';

const createSampleUsers = async (): Promise<User[]> => {
    const adminPassword = await bcrypt.hash("Admin123!", 10);
    const commonPassword = await bcrypt.hash("123456", 10);

    return [
        {
            category: UserCategory.ADMIN,
            firstName: "Admin",
            lastName: "Edifice",
            email: "admin@edifice.com",
            phone: 620000000,
            password: adminPassword,
            role: UserRole.ADMIN,
            enabled: true,
            authorizations: await getProfileAuthorization(UserCategory.ADMIN) || [],
            created_at: moment().valueOf(),
            updated_at: moment().valueOf()
        },
        {
            category: UserCategory.MANAGER,
            firstName: "Gerant",
            lastName: "Tradex",
            email: "tradex@edifice.com",
            shop: "TRADEX" as any,
            phone: 610000001,
            password: commonPassword,
            role: UserRole.MANAGER,
            enabled: true,
            authorizations: await getProfileAuthorization(UserCategory.MANAGER) || [],
            created_at: moment().valueOf(),
            updated_at: moment().valueOf()
        },
        {
            category: UserCategory.MANAGER,
            firstName: "Gerant",
            lastName: "Shell",
            email: "shell@edifice.com",
            shop: "SHELL" as any,
            phone: 610000002,
            password: commonPassword,
            role: UserRole.MANAGER,
            enabled: true,
            authorizations: await getProfileAuthorization(UserCategory.MANAGER) || [],
            created_at: moment().valueOf(),
            updated_at: moment().valueOf()
        }
    ];
};

export async function insertUsers() {
    try {
        console.log('--- Démarrage de l\'insertion des utilisateurs ---');
        
        // 1. S'assurer que les profils et autorisations sont en place
        await insertProfiles();

        setLoader('Nettoyage et insertion des utilisateurs\n');
        const db = await database.getDatabase();
        const usersCollection = db.collection(collectionName);

        // Nettoyage complet pour repartir de zéro
        await usersCollection.deleteMany({});

        const sampleUsers = await createSampleUsers();
        const result = await usersCollection.insertMany(sampleUsers as any[]);
        
        stopLoader(result);
        console.log(`✅ ${result.insertedCount} utilisateurs insérés avec succès.`);
    } catch (error) {
        console.error('❌ Erreur lors de l\'insertion des utilisateurs :', error);
    }
}

// Exécuter le script
insertUsers().then(() => process.exit(0));


