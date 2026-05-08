import { UserCategory } from '../../src/modules/users/entities/user.entity';
import { MongoDatabase } from '../../src/database/database-mongodb';
import { dropCollection, setLoader, stopLoader } from '../common';
import { 
  CategoryAction, ProductAction, SaleAction, StockAction, 
  SupplierAction, InventoryAction, MovementAction, ReportingAction, UserAction 
} from '../../src/modules/authorizations/actions';
import { ShopAction } from '../../src/modules/shops/actions';
import { SnitchAction } from '../../src/modules/snitchs/actions/snitch.actions';

const database = MongoDatabase.getInstance();
const collectionName = 'profiles';

const allActions = [
  ...Object.values(CategoryAction),
  ...Object.values(ProductAction),
  ...Object.values(SaleAction),
  ...Object.values(StockAction),
  ...Object.values(SupplierAction),
  ...Object.values(InventoryAction),
  ...Object.values(MovementAction),
  ...Object.values(ReportingAction),
  ...Object.values(UserAction),
  ...Object.values(ShopAction),
  ...Object.values(SnitchAction),
];

const authorizations = [
  {
    label: UserCategory[UserCategory.CLIENT_PARTICULAR].toLowerCase(),
    authorizations: [
      UserAction.VIEW,
      UserAction.UPDATE,
      UserAction.CHANGE_PASSWORD,
    ],
  },
  {
    label: UserCategory[UserCategory.CLIENT_COMPANY].toLowerCase(),
    authorizations: [
      UserAction.VIEW,
      UserAction.UPDATE,
      UserAction.CHANGE_PASSWORD,
    ],
  },
  {
    label: UserCategory[UserCategory.TECHNICIAN].toLowerCase(),
    authorizations: [
      CategoryAction.VIEW,
      ProductAction.VIEW,
      StockAction.VIEW_LEVELS,
      UserAction.VIEW,
      UserAction.UPDATE,
    ],
  },
  {
    label: UserCategory[UserCategory.MANAGER].toLowerCase(),
    authorizations: [
      ...Object.values(CategoryAction),
      ...Object.values(ProductAction),
      ...Object.values(SaleAction),
      ...Object.values(StockAction),
      ...Object.values(SupplierAction),
      ...Object.values(InventoryAction),
      ...Object.values(MovementAction),
      ReportingAction.VIEW_DASHBOARD,
      UserAction.VIEW,
      UserAction.UPDATE,
      UserAction.CREATE,
      ShopAction.VIEW,
    ],
  },
  {
    label: UserCategory[UserCategory.ADMIN].toLowerCase(),
    authorizations: allActions,
  },
];

export async function autoInsertProfiles() {
  try {
    await dropCollection(collectionName);
    setLoader('Insertion automatique des profiles...\n');
    const insertedProfiles = await (await database.getDatabase())
      .collection(collectionName)
      .insertMany(authorizations);
    stopLoader(insertedProfiles);
    console.log('✅ Profils insérés avec succès.');
  } catch (error) {
    console.error('❌ Erreur lors de l\'insertion des profils:', error);
  }
}

if (require.main === module) {
  autoInsertProfiles().then(() => process.exit(0));
}
