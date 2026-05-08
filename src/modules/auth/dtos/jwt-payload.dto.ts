import { ApiProperty } from "@nestjs/swagger";

export class JwtPayload {
  @ApiProperty()
  sub: string;

  email?: string;
  iat?: number;
  exp?: number;
  phone?: number;
  category?: any;
  shop?: any;
  enabled?: boolean;
  authorizations?: string[];
}