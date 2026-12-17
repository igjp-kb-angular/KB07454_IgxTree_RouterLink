import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { IGX_TREE_DIRECTIVES } from '@infragistics/igniteui-angular/tree';
import { DATA } from '../data';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IGX_TREE_DIRECTIVES, RouterLink, RouterOutlet],
})
export class Home {
  protected readonly data = DATA;
}
