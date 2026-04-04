import { Injectable, UnauthorizedException } from '@nestjs/common';
import { SignInDTO, SignUpDTO } from './dto/auth';
import { log } from 'console';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AuthService {

    constructor(private prismaService: PrismaService)
    {}

    async signin(data: SignInDTO)
    {
        console.log(data);

        return "sigin";
    }

    async signup(data: SignUpDTO)
    {
        const userExist = await this.prismaService.user.findUnique({
            where:{ 
                email: data.email
            }
        });

        if (userExist) throw new UnauthorizedException("User already exist");


        const user = await this.prismaService.user.create({data});

        return ({
            id: user.id,
            name: user.name,
            email: user.email
        });
    }
}
