import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import config from '../../../../convict-config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: config.get('jwt.secret'),
    });
  }

  async validate(payload: any) {
    return { 
      _id: payload.sub, 
      email: payload.email, 
      phone: payload.phone,
      category: payload.category,
      shop: payload.shop,
      enabled: payload.enabled,
      authorizations: payload.authorizations
    };
  }
}
