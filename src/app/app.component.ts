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
    // read darkmode preference from local storage
    this.isDark = localStorage.getItem('app_darkmode')==='true';
    // implement theme based on preference
    document.documentElement.classList.toggle('ion-palette-dark', this.isDark);
  }
  toggleTheme(event: any) {
    const isChecked = event.detail.checked;
    document.documentElement.classList.toggle('ion-palette-dark', isChecked);
    this.isDark = isChecked;
    // simpan preferensi dark mode
    localStorage.setItem('app_darkmode', String(this.isDark));
  }
}
