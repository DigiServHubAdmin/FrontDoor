import { Component, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ZenIconComponent } from 'zenith-suite';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink,ZenIconComponent],
  templateUrl: './home.component.html',
  styles: ``
})
export class HomeComponent {

}
