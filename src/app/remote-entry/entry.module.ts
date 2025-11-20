import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { RemoteEntryComponent } from './entry.component';
import { App } from '../app';

@NgModule({
  imports: [
    RemoteEntryComponent,
    App,// ← aquí!
    RouterModule.forChild([
      {
        path: '',
        component: App,
      },
    ]),
  ],
})
export class RemoteEntryModule { }
