import { Component } from '@angular/core';
import { ProfileService } from '../services/profile.service';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  constructor(private profileService: ProfileService) {
}
}
