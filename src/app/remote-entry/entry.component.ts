import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'dashboard-entry',
  imports: [RouterOutlet],
  template: `<router-outlet/>`,
})
export class RemoteEntryComponent { }
