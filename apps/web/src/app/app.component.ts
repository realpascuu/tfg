import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'croom-root',
  imports: [],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  protected readonly title = signal('web');
}
