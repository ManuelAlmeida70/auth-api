import { Injectable, UnauthorizedException } from '@nestjs/common';
import { SignInDTO, SignUpDTO } from './dto/auth';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

    constructor(private prismaService: PrismaService, private jwtService: JwtService)
    {}

    async signin(data: SignInDTO)
    {
        const user = await this.prismaService.user.findUnique({
            where: {
                email: data.email
            }
        });

        if (!user) throw new UnauthorizedException("Invalid credentials");

        const passwordHash = bcrypt.compare(data.password, user.password);

        if (!passwordHash) throw new UnauthorizedException("Invalid credentials");

        const accessToken = await this.jwtService.signAsync({
            id: user.id,
            name: user.name,
            email: user.email
        });

        return ({accessToken});
    }

    async signup(data: SignUpDTO)
    {
        const userExist = await this.prismaService.user.findUnique({
            where:{ 
                email: data.email
            }
        });

        if (userExist) throw new UnauthorizedException("User already exist");

        const hashPassword = await bcrypt.hash(data.password, 10);

        const user = await this.prismaService.user.create({
            data: {
                name: data.name,
                password: hashPassword,
                email: data.email
            }
        });

        return ({
            id: user.id,
            name: user.name,
            email: user.email
        });
    }
}
