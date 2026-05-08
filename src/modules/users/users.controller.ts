import { Controller, Get, Post, Patch, Param, Body, Query, UseGuards, Delete, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto, UpdateUserDto } from './dto';
import { JwtGuard } from 'src/modules/auth/guard/jwt.guard';
import { Permission } from '../../infrastructures/security';
import { UserAction } from './actions';
import { Request } from 'express';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Post()
  @ApiBody({ type: CreateUserDto })
  async create(@Req() req: Request, @Body() createUserDto: CreateUserDto) {
    Permission.userAuthorization(req.user as any, UserAction.CREATE);
    return await this.usersService.create(createUserDto);
  }

  @Get()
  async findAll(@Req() req: Request, @Query() query: any) {
    Permission.userAuthorization(req.user as any, UserAction.VIEW);
    return await this.usersService.findAll(query);
  }

  @Get(':id')
  async findOne(@Req() req: Request, @Param('id') id: string) {
    Permission.userAuthorization(req.user as any, UserAction.VIEW);
    return await this.usersService.findOne({ filter: { _id: id } });
  }

  @Patch(':id')
  async update(@Req() req: Request, @Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    Permission.userAuthorization(req.user as any, UserAction.UPDATE, { _id: id });
    return await this.usersService.update({ _id: id }, updateUserDto);
  }

  @Delete(':id')
  async remove(@Req() req: Request, @Param('id') id: string) {
    Permission.userAuthorization(req.user as any, UserAction.DELETE, { _id: id });
    return await this.usersService.update({ _id: id }, { enabled: false });
  }
}
