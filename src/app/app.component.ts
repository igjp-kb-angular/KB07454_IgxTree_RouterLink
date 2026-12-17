import { Component } from '@angular/core';
import { DATA } from './data';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'igx-tree-routing-demo';
  public data = DATA;
}
