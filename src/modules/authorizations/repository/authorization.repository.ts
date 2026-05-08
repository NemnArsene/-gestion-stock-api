import { BaseRepository } from "src/common";
import { Injectable } from "@nestjs/common";

@Injectable()
export class AuthorizationRepository extends BaseRepository {
    constructor() {
        super();
        this.collectionName = 'authorizations';
    }
}