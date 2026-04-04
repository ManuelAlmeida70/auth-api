import { Injectable } from '@nestjs/common';
import { SignInDTO, SignUpDTO } from './dto/auth';
import { log } from 'console';

@Injectable()
export class AuthService {

    async signin(data: SignInDTO)
    {
        console.log(data);

        return "sigin";
    }

    async signup(data: SignUpDTO)
    {
        console.log(data);

        return "signup";
    }
}
