import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-page1',
  template: '<p>page1 works!</p>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Page1 {}
