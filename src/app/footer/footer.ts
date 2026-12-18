import { Component } from '@angular/core';
import { ProfileService } from '../services/profile.service';
import { Profile } from '../models/profile';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  constructor(private profileService: ProfileService) {
}

profile?: Profile;
date: Date = new Date();

ngOnInit() {
  this.profile = this.profileService.getProfile();
}

}
