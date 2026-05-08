import { PartialType } from '@nestjs/swagger';
import { CreateSnitchDto } from './create-snitch.dto';

export class UpdateSnitchDto extends PartialType(CreateSnitchDto) {}
