import { Injectable, NotFoundException } from '@nestjs/common';
import {Repository} from 'typeorm';
import {InjectRepository} from '@nestjs/typeorm'
import {User} from './user.entity';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(User) private repo: Repository<User>){}

    async createUser(email: string , password: string){
        const user = await this.repo.create({email , password})
        return this.repo.save(user)
    }


    async findAllUsers(email: string){
        return await this.repo.find({where: {email}})
    }


    async findUser(id: number){
        return await this.repo.findOne({where: {id}})
    }

    async updateUser(id: number , attrs: Partial <User>){
        const user = await this.repo.findOne({where: {id}})
        if(!user) return new NotFoundException('user not found')
        Object.assign(user , attrs)
        return this.repo.save(user)
    }


    async deleteUser(id: number){
        const user = await this.repo.findOne({where: {id}})
        if(!user) return new NotFoundException('user not found')
        return this.repo.remove(user)
    }
}
