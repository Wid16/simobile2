import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  isDark: boolean = false;
  constructor() {
    this.isDark = document.documentElement.classList.contains('ion-palette-dark');
  }
  toggleTheme(event: any) {
    const isChecked = event.detail.checked;
    document.documentElement.classList.toggle('ion-palette-dark', isChecked);
    this.isDark = isChecked;
  }
}
