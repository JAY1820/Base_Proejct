import { getUserRepository } from '../repositories';
import { IUser } from '../models/user.model';

export class UserService {
    private userRepository = getUserRepository();

    async create(data: Partial<IUser>): Promise<IUser> {
        // Business logic validation could go here
        return await this.userRepository.create(data);
    }

    async findById(id: string): Promise<IUser | null> {
        return await this.userRepository.findById(id);
    }

    async findByEmail(email: string): Promise<IUser | null> {
        return await this.userRepository.findByEmail(email);
    }

    // Specific for auth to get password
    async findByEmailWithPassword(email: string): Promise<IUser | null> {
        return await this.userRepository.findByEmailWithPassword(email);
    }

    async validatePassword(user: IUser, password: string): Promise<boolean> {
        return await this.userRepository.validatePassword(user, password);
    }

    async findAll(): Promise<IUser[]> {
        return await this.userRepository.findAll();
    }

    async update(id: string, data: Partial<IUser>): Promise<IUser | null> {
        return await this.userRepository.update(id, data);
    }

    async delete(id: string): Promise<boolean> {
        return await this.userRepository.delete(id);
    }

    async assignRoles(userId: string, roleIds: string[]): Promise<IUser | null> {
        return await this.userRepository.assignRoles(userId, roleIds);
    }
}

export const userService = new UserService();
