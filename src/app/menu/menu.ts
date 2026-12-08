import { Component } from '@angular/core';
import { MenuService } from '../services/menu.service';

@Component({
  imports: [],
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class Menu {
  constructor(private MenuService: MenuService) {
}}
