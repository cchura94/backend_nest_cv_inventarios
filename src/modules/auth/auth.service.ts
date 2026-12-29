import { HttpException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../admin/users/users.service.js';
import { compare } from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

    constructor(private usersService: UsersService, private jwtService: JwtService){}

    async funLogin(email: string, password: string) {
        const user = await this.usersService.findOneByEmail(email);

        if(!user){
            return new HttpException('Usuario no encontrado', 404);
        }

        // verificar la constraseña
        const verificarPass = await compare(password, user.password);

        if(!verificarPass) throw new HttpException('Contraseña Incorrecta', 401);

        // JWT (Json web token)
        const payload = {
            sub: user.id,
            email: user.email
        }

        const access_token = await this.jwtService.signAsync(payload);
        
        return {
            access_token
        };
    }
}
