import { Component } from '@angular/core';
import { ProfileService } from '../services/profile.service';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  constructor(private profileService: ProfileService) {
}
}
