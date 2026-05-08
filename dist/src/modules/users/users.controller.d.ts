import { UsersService } from './users.service';
import { CreateUserDto, UpdateUserDto } from './dto';
import { Request } from 'express';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(req: Request, createUserDto: CreateUserDto): Promise<QueryResult>;
    findAll(req: Request, query: any): Promise<getAllResult>;
    findOne(req: Request, id: string): Promise<import("mongodb").WithId<import("bson").Document>>;
    update(req: Request, id: string, updateUserDto: UpdateUserDto): Promise<any>;
    remove(req: Request, id: string): Promise<any>;
}
