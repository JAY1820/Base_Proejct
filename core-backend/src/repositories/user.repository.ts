import { IUser } from '../models/user.model';

export interface IUserRepository {
    create(data: Partial<IUser>): Promise<IUser>;
    findById(id: string): Promise<IUser | null>;
    findByEmail(email: string): Promise<IUser | null>;
    findByEmailWithPassword(email: string): Promise<IUser | null>;
    validatePassword(user: IUser, password: string): Promise<boolean>;
    findAll(): Promise<IUser[]>;
    update(id: string, data: Partial<IUser>): Promise<IUser | null>;
    delete(id: string): Promise<boolean>;
    assignRoles(userId: string, roleIds: string[]): Promise<IUser | null>;
}
