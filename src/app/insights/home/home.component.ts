import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ZenIconComponent } from 'zenith-suite';

@Component({
  selector: 'insights-home',
  standalone: true,
  imports: [RouterLink,ZenIconComponent],
  templateUrl: './home.component.html',
  styles: ``
})
export class HomeComponent {

}
