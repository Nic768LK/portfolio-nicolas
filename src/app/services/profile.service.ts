import { Service } from '@angular/core';
import { Profile } from '../models/profile';

@Service()
export class ProfileService {
    constructor() {
    };

    getProfile(): Profile {
        var profile: Profile = {
            name: 'Nicolas Santos',
            whatsApp: '+55 11 9 9999-9999',
            email: 'contatonicolas@gmail.com'
        };
        return profile;
    }
}
