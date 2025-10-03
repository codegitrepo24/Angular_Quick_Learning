import { Component } from '@angular/core';
import { DataService } from './hello-component/data.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  template: `
  <h2>Frameworks</h2>
  <ul>
   <li *ngFor="let f of frameworks">{{ f }}</li>

  </ul>
  <button (click)="addFramework()">Add Svelte</button>
  `
})
export class AppComponent {
  title = 'angular-basics';
  parentCount = 5;

  frameworks: string[] = [];
  constructor(private dataService: DataService) {


  }
  ngOnInit() {
    this.frameworks = this.dataService.getItems();
  }

  addFramework() {
    this.dataService.addItems('Svelte');
  }
}
