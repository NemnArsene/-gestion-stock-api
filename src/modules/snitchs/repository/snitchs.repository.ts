import { BaseRepository } from "src/common";
import { Injectable } from "@nestjs/common";

@Injectable()
export class SnitchRepository extends BaseRepository {
    constructor() {
        super();
        this.collectionName = 'snitchs'
    }
}