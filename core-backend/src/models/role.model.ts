import mongoose, { Schema, Document } from 'mongoose';
import { IPermission } from './permission.model';

export interface IRole extends Document {
    name: string;
    permissions: IPermission['_id'][];
}

const RoleSchema: Schema = new Schema({
    name: { type: String, required: true, unique: true },
    permissions: [{ type: Schema.Types.ObjectId, ref: 'Permission' }],
});

export default mongoose.model<IRole>('Role', RoleSchema);
