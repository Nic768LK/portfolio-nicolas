import { Component } from '@angular/core';
import { MenuService } from '../services/menu.service';
import { Menu } from '../models/menu';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class MenuComponent {
  
  
  constructor(private MenuService: MenuService) {
}

menuStatus = 'closed';

menuItems?: Array<Menu>;

ngOnInit() {
  const menu = this.MenuService.getItems();

  this.menuItems = menu;

}

menuClick() {
  this.menuStatus = (this.menuStatus === 'open') ? 'closed' : 'open';

}

}
