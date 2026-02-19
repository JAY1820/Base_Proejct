import { IUserRepository } from './user.repository';
import User, { IUser } from '../models/user.model';
import Role from '../models/role.model';

export class MongoUserRepository implements IUserRepository {
    async create(data: Partial<IUser>): Promise<IUser> {
        const user = new User(data);
        return await user.save();
    }

    async findById(id: string): Promise<IUser | null> {
        return await User.findById(id).populate('roles');
    }

    async findByEmail(email: string): Promise<IUser | null> {
        // We explicitly select password for auth checks, but repository should perhaps be cleaner
        // For now, let's keep it simple. Auth service might need to handle select('+password') equivalent
        // if we want true agnosticism. 
        // Strategy: findByEmail is usually for finding user to check existence or login.
        // Let's return the user document. Mongoose `select` is specific to Mongoose.
        // We might need a separate method `findByEmailWithPassword` for auth.
        return await User.findOne({ email }).populate('roles');
    }

    // extended method for auth
    async findByEmailWithPassword(email: string): Promise<IUser | null> {
        return await User.findOne({ email }).select('+password').populate('roles');
    }

    async validatePassword(user: IUser, password: string): Promise<boolean> {
        // Mongoose document method
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if ((user as any).comparePassword) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return await (user as any).comparePassword(password);
        }
        return false;
    }

    async findAll(): Promise<IUser[]> {
        return await User.find().populate('roles');
    }

    async update(id: string, data: Partial<IUser>): Promise<IUser | null> {
        return await User.findByIdAndUpdate(id, data, { new: true }).populate('roles');
    }

    async delete(id: string): Promise<boolean> {
        const result = await User.findByIdAndDelete(id);
        return !!result;
    }

    async assignRoles(userId: string, roleIds: string[]): Promise<IUser | null> {
        // Validate roles exists logic could be here or in service.
        // For atomic operation:
        return await User.findByIdAndUpdate(userId, { roles: roleIds }, { new: true }).populate('roles');
    }
}
