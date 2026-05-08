import { UserCategory } from 'src/modules/users/entities/user.entity';
import { MongoDatabase } from 'src/database/database-mongodb';
import readline from 'readline';
import { dropCollection, setLoader, stopLoader } from 'scripts/common';
import { 
  CategoryAction, ProductAction, SaleAction, StockAction, 
  SupplierAction, InventoryAction, MovementAction, ReportingAction, UserAction 
} from 'src/modules/authorizations/actions';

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
    ],
  },
  {
    label: UserCategory[UserCategory.ADMIN].toLowerCase(),
    authorizations: allActions,
  },
];

(async () => {
  // console.log('* Les autorisations suivantes seront insérer dans la collection profile:')

  // console.table(authorizations.map(authorization => {
  //   return {
  //     profile: authorization.label,
  //     authorizations: authorization.authorizations.join(', ')
  //   }
  // }));

  const prompt = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  prompt.question(
    "Voulez-vous procéder à l'insertion des profiles (y/n) ? : ",
    async (answer) => {
      if (answer == 'y') {
        await dropCollection(collectionName);

        setLoader('Insertion des profiles\n');
        const insertedProfiles = await (await database.getDatabase())
          .collection(collectionName)
          .insertMany(authorizations);
        stopLoader(insertedProfiles);
      }

      prompt.close();
    },
  );

  prompt.on('close', () => {
    process.exit();
  });
})();
