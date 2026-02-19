import { DataTypes, Model } from 'sequelize';
import bcrypt from 'bcryptjs';
import { sequelize } from '../../database/postgres'; // Will create this next

export class User extends Model {
    public id!: string;
    public firstName!: string;
    public lastName!: string;
    public email!: string;
    public password!: string;
    public roles!: string[]; // Array of role IDs or names?
    // In SQL, roles would be a many-to-many. For simplicity in phase 8 first pass, 
    // we might store roles as JSONB array if using Postgres, or simple array string.
    // Or we need a Role model in SQL too.
    // To keep it simple and match Mongo 'roles' array of IDs:
    // Let's assume roles are stored as an array of strings (PG supports ARRAY(TEXT))
}

export const initUserModel = (sequelizeInstance: any) => {
    User.init({
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        firstName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        lastName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        roles: {
            type: DataTypes.ARRAY(DataTypes.STRING), // Postgres specific
            defaultValue: [],
        }
    }, {
        sequelize: sequelizeInstance,
        tableName: 'users',
        hooks: {
            beforeSave: async (user: User) => {
                if (user.changed('password')) {
                    const salt = await bcrypt.genSalt(10);
                    user.password = await bcrypt.hash(user.password, salt);
                }
            }
        }
    });

    // Add comparePassword method prototype?
    // Sequelize models are classes, we can add methods directly.
    (User.prototype as any).comparePassword = async function (password: string) {
        return await bcrypt.compare(password, this.password);
    };
};
