import { IUserRepository } from './user.repository';
import { User } from '../models/sql/user.model.sql';
import { IUser } from '../models/user.model'; // We need to map SQL model to IUser interface

export class SqlUserRepository implements IUserRepository {
    // Helper to map SQL result to shared IUser interface
    private toIUser(user: User): IUser {
        // Need to ensure IUser type compatibility.
        // Mongoose _id is string, Sequelize id is uuid (string).
        // roles in Mongo is populated object or ID. In SQL implementation above it's ID array.
        // The Service layer expects populated roles... this is a complexity.
        // For now, let's assume simple ID array for roles to get basic flow working.
        // Adjust IUser to allow Role[] | string[]?

        return user.toJSON() as unknown as IUser; // simplification for phase 8
    }

    async create(data: Partial<IUser>): Promise<IUser> {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const user = await User.create(data as any);
        return this.toIUser(user);
    }

    async findById(id: string): Promise<IUser | null> {
        const user = await User.findByPk(id);
        return user ? this.toIUser(user) : null;
    }

    async findByEmail(email: string): Promise<IUser | null> {
        const user = await User.findOne({ where: { email } });
        return user ? this.toIUser(user) : null;
    }

    async findByEmailWithPassword(email: string): Promise<IUser | null> {
        const user = await User.findOne({ where: { email } });
        // Sequelize returns password by default unless excluded in scopes
        return user ? this.toIUser(user) : null;
    }

    async validatePassword(user: IUser, password: string): Promise<boolean> {
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const bcrypt = require('bcryptjs');
        // user.password should be available if findByEmailWithPassword was used
        // However, IUser definition usually hides password.
        // We assume 'user' passed here has the password hash.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return await bcrypt.compare(password, (user as any).password || '');
    }

    async findAll(): Promise<IUser[]> {
        const users = await User.findAll();
        return users.map(u => this.toIUser(u));
    }

    async update(id: string, data: Partial<IUser>): Promise<IUser | null> {
        const [affectedCount, [updatedUser]] = await User.update(data, {
            where: { id },
            returning: true,
        });
        return affectedCount > 0 ? this.toIUser(updatedUser) : null;
    }

    async delete(id: string): Promise<boolean> {
        const deletedCount = await User.destroy({ where: { id } });
        return deletedCount > 0;
    }

    async assignRoles(userId: string, roleIds: string[]): Promise<IUser | null> {
        // Assuming roles is simple array column in this SQL implementation
        return this.update(userId, { roles: roleIds } as any);
    }
}
