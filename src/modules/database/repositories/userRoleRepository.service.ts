import {Injectable, Inject} from '@nestjs/common';
import {EntityManager, Repository} from "typeorm";
import { UserRole } from '../../../models/userRole.entity';
@Injectable()
export class UserRoleRepository {
    constructor(
        @Inject('USER_ROLE_REPOSITORY')
        private userRolesRepository: Repository<UserRole>
    ) {}


    async saveUserRole(user_id: number, role_id: number): Promise<any>{
        //save user role
        const user_role = await this.userRolesRepository.create({user_id: user_id, role_id: role_id})
        await this.userRolesRepository.save(user_role)

        //return
        return user_role
    }

    async saveUserRoleWithManager(user_id: number, role_id: number, manager: EntityManager): Promise<any> {
        const user_role = manager.create(UserRole, { user_id, role_id });
        return manager.save(user_role);
    }
}