import { MongoDatabase } from '@gestion-stock/database';
import { UserCategory } from '@gestion-stock-module/users';
import { 
  CategoryAction, ProductAction, SaleAction, StockAction, 
  SupplierAction, InventoryAction, MovementAction, ReportingAction, UserAction 
} from '@gestion-stock-module/authorizations/actions';
import { ShopAction } from '../../src/modules/shops/actions';
import { SnitchAction } from '../../src/modules/snitchs/actions/snitch.actions';
import { dropCollection, setLoader, stopLoader } from 'scripts/common';

const database = MongoDatabase.getInstance();
const collectionName = 'profiles';

interface Profile {
  _id?: string;
  label: string;
  authorizations: string[];
}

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

const profiles: Omit<Profile, '_id'>[] = [
  {
    label: UserCategory[UserCategory.CLIENT_PARTICULAR].toLowerCase(),
    authorizations: [
      UserAction.VIEW,
      UserAction.UPDATE,
      UserAction.CHANGE_PASSWORD,
    ]
  },
  {
    label: UserCategory[UserCategory.CLIENT_COMPANY].toLowerCase(),
    authorizations: [
      UserAction.VIEW,
      UserAction.UPDATE,
      UserAction.CHANGE_PASSWORD,
    ]
  },
  {
    label: UserCategory[UserCategory.TECHNICIAN].toLowerCase(),
    authorizations: [
      CategoryAction.VIEW,
      ProductAction.VIEW,
      ProductAction.VIEW_ALERTS,
      StockAction.VIEW_LEVELS,
      StockAction.CREATE_ENTRY,
      MovementAction.VIEW,
      UserAction.VIEW,
      UserAction.UPDATE,
      UserAction.CHANGE_PASSWORD,
    ]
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
      ReportingAction.VIEW_FORECAST,
      UserAction.VIEW,
      UserAction.UPDATE,
      UserAction.CHANGE_PASSWORD,
      UserAction.CREATE,
      ShopAction.VIEW,
    ]
  },
  {
    label: UserCategory[UserCategory.ADMIN].toLowerCase(),
    authorizations: allActions,
  },
];

export async function insertProfiles() {
  try {
    await dropCollection(collectionName);

    setLoader('Insertion des profils d\'autorisation\n');
    const insertedProfiles = await (await database.getDatabase()).collection(collectionName).insertMany(profiles);
    stopLoader(insertedProfiles);
  } catch (error) {
    console.error(error);
  }
}

export async function getProfileAuthorization(category: UserCategory) {
  try {
    const labelCategory = UserCategory[category]?.toLowerCase();
    const profile = await (await database.getDatabase()).collection(collectionName).findOne({
      label: labelCategory
    }) as unknown as Profile;

    if (profile) {
      return profile.authorizations;
    }
  } catch (error) {
    console.error(error);
  }
}
