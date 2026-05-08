import { BaseRepository } from "@gestion-stock/common";
export declare class ResetPasswordRepository extends BaseRepository {
    delete(filter: QueryFilter): Promise<import("mongodb").DeleteResult>;
}
