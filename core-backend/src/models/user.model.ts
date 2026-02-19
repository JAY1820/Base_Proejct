import mongoose, { Schema, Document, CallbackError } from 'mongoose';
import bcrypt from 'bcryptjs';
import { IRole } from './role.model';

export interface IUser extends Document {
    firstName: string;
    lastName: string;
    email: string;
    password?: string;
    roles: IRole['_id'][];
    createdAt: Date;
    updatedAt: Date;
    comparePassword(password: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>(
    {
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true, select: false },
        roles: [{ type: Schema.Types.ObjectId, ref: 'Role' }],
    },
    { timestamps: true }
);

// Hash password before saving
// Hash password before saving
// eslint-disable-next-line @typescript-eslint/no-explicit-any
UserSchema.pre('save', async function (next: any) {
    if (!this.isModified('password')) return next();

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password as string, salt);
        next();
    } catch (err) {
        next(err);
    }
});

// Compare password method
UserSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password || '');
};

export default mongoose.model<IUser>('User', UserSchema);
