import { IUserRepository } from './user.repository';
import { MongoUserRepository } from './mongo.user.repository';
import { SqlUserRepository } from './sql.user.repository';
import { config } from '../config';

let userRepository: IUserRepository;

export const getUserRepository = (): IUserRepository => {
    if (!userRepository) {
        if (config.dbType === 'postgres') {
            userRepository = new SqlUserRepository();
        } else {
            userRepository = new MongoUserRepository();
        }
    }
    return userRepository;
};
