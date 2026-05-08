import { BaseRepository } from "@gestion-stock/common";



export class ResetPasswordRepository extends BaseRepository {
  async delete(filter: QueryFilter) {
    return (await this.getCollection()).deleteOne(filter);
  }
}