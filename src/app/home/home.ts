import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { IgxDialogComponent } from '@infragistics/igniteui-angular/dialog';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxDialogComponent],
})
export class Home {
  private readonly dialog = viewChild.required(IgxDialogComponent);

  protected openDialog() {
    // ダイアログを開く
    this.dialog().open();
  }

  protected closeDialog() {
    // ダイアログを閉じる
    this.dialog().close();
  }
}
