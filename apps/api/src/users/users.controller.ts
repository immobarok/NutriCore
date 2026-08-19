import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  UseInterceptors,
  UploadedFile,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UsersService } from './users.service';
import {
  CreateUserDto,
  UpdateUserDto,
  UserQueryDto,
  CreateAddressDto,
  UpdateAddressDto,
} from './dto';
import { Public } from '../common/decorators/public.decorator';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Public()
  @Get()
  async index(@Query() query: UserQueryDto) {
    return this.usersService.findAll(query);
  }

  @Public()
  @Get('stats')
  async getStats() {
    return this.usersService.getStats();
  }

  @Public()
  @Get(':id')
  async show(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Public()
  @Post()
  async create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  @Public()
  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.usersService.update(id, dto);
  }

  @Public()
  @Delete(':id')
  async destroy(@Param('id') id: string) {
    return this.usersService.remove(id);
  }

  @Public()
  @Post(':id/avatar')
  @UseInterceptors(FileInterceptor('avatar'))
  async uploadAvatar(
    @Param('id') id: string,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }),
          new FileTypeValidator({ fileType: /(jpg|jpeg|png|webp)$/ }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    return this.usersService.uploadAvatar(id, file);
  }

  // ── Address Sub-Resource ────────────────────────────────────

  @Public()
  @Get(':id/addresses')
  async getAddresses(@Param('id') userId: string) {
    return this.usersService.getAddresses(userId);
  }

  @Public()
  @Post(':id/addresses')
  async addAddress(
    @Param('id') userId: string,
    @Body() dto: CreateAddressDto,
  ) {
    return this.usersService.addAddress(userId, dto);
  }

  @Public()
  @Patch(':id/addresses/:addressId')
  async updateAddress(
    @Param('id') userId: string,
    @Param('addressId') addressId: string,
    @Body() dto: UpdateAddressDto,
  ) {
    return this.usersService.updateAddress(userId, addressId, dto);
  }

  @Public()
  @Delete(':id/addresses/:addressId')
  async deleteAddress(
    @Param('id') userId: string,
    @Param('addressId') addressId: string,
  ) {
    return this.usersService.deleteAddress(userId, addressId);
  }
}
