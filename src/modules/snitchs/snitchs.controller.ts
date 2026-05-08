import { Controller, Get, Query, UseGuards, Req } from '@nestjs/common';
import { SnitchsService } from './snitchs.service';
import { JwtGuard } from '../auth/guard/jwt.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Permission } from '../../infrastructures/security';
import { SnitchAction } from './actions/snitch.actions';

@ApiTags('Audit Logs')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('snitchs')
export class SnitchsController {
  constructor(private readonly snitchsService: SnitchsService) { }

  @Get()
  findAll(@Req() req: any, @Query() query: any) {
    Permission.snitchAuthorization(req.user, SnitchAction.VIEW);
    return this.snitchsService.findAll(query);
  }
}
