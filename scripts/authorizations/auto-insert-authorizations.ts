import { MongoDatabase } from '@gestion-stock/database';
import { fetchAuthorizations } from './fetch-authorizations';
import { dropCollection, setLoader, stopLoader } from '../common';

const database = MongoDatabase.getInstance();
const collectionName = 'authorizations';

export async function autoInsertAuthorizations() {
  try {
    const appAuthorizations = await fetchAuthorizations();
    await dropCollection(collectionName);

    setLoader('Insertion automatique des autorisations...\n');

    const insertedAuthorizations = await (await database.getDatabase())
      .collection(collectionName)
      .insertMany(appAuthorizations);

    stopLoader(insertedAuthorizations);
    console.log('✅ Autorisations insérées avec succès.');
  } catch (error) {
    console.error('❌ Erreur lors de l\'insertion des autorisations:', error);
  }
}

if (require.main === module) {
  autoInsertAuthorizations().then(() => process.exit(0));
}
