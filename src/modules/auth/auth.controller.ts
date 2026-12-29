import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginAuthDto } from './dto/login-auth.dto.js';

@Controller('')
export class AuthController {

    constructor(private authService: AuthService){}

    @Post("/v1/auth/login")
    ingresar(@Body() datos: LoginAuthDto){
        return this.authService.funLogin(datos.email, datos.password);
    }
}
