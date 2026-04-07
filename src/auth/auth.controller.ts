import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { SignInDTO, SignUpDTO } from './dto/auth';
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService)
    {}

    @Get("signin")
    async signin(@Body() body: SignInDTO)
    {
        return await this.authService.signin(body);
    }

    @Post("signup")
    async signup(@Body() body: SignUpDTO)
    {
        return await this.authService.signup(body);
    }

    @UseGuards(AuthGuard)
    @Get("me")
    async me(@Request() request)
    {
        return request.user
    }
}
