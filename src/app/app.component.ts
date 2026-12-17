import { Component } from '@angular/core';
import { IgxDialogComponent } from 'igniteui-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'igx-dialog-window';

  openDialog(dialog: IgxDialogComponent) {
    // ダイアログを開く
    dialog.open();
  }

  closeDialog(dialog: IgxDialogComponent) {
    // ダイアログを閉じる
    dialog.close();
  }
}
