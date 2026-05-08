import { User } from "src/modules/users/entities";

export class Snitch {
    action: string;
    user: Partial<User>;
    shop: string;
    newData: any;
    collectionName: string;
    oldData?: any;
    created_at: number;
    description: string;
}
