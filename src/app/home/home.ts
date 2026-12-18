import { Component } from '@angular/core';
import { ProfileService } from '../services/profile.service';
import { Profile } from '../models/profile';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  constructor(private profileService: ProfileService) {}

    profile?: Profile

    ngOnInit() {
      this.profile = this.profileService.getProfile();
    }

}
