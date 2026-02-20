import { Injectable, NotFoundException, UseGuards } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User)
    private readonly userModel: typeof User,
  ) {}
  create(createUserDto: CreateUserDto) {
    const { fullName, email, age, role,password } = createUserDto;
    return this.userModel.create({
      fullName: fullName,
      email: email,
      age: age,
      role: role,
      password : password // new 
    });
  }

  findAll() {
    return this.userModel.findAll();
  }

  async findOne({ id, fullName }: { id?: number; fullName?: string }) {
    const user = await this.userModel.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User not found`);
    }
    return user;
  }

  async findOneByEmail(email:string) {
    const user = await this.userModel.findOne({ where: { email } });
    if (!user) {
      throw new NotFoundException(`User not found`);
    }
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.findOne({ id });
    return user?.update(updateUserDto);
  }

  async remove(id: number) {
    const user = await this.findOne({ id });
    return user?.destroy();
  }
}
