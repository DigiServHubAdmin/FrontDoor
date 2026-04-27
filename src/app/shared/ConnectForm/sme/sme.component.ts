import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ControlContainer, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PnpService, ZenFormComponent, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent, ZenUserComponent } from 'zenith-suite';
import { CommonService } from '../../../core/services/common.service';

@Component({
  selector: 'app-sme',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ZenFormComponent,
    ZenUserComponent,
    CommonModule,
    ZenInputComponent,
    ZenSelectComponent,
    ZenTextareaComponent,
  ],
  templateUrl: './sme.component.html',
  styles: ``
})
export class SmeComponent {
  private pnp = inject(PnpService);
  public common = inject(CommonService);
  varGroup: any = {};
  parentForm = inject(ControlContainer);
  get ParentFormGroup() {
    return this.parentForm.control as FormGroup
  }
  ngOnInit(){}

}
