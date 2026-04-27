import { CommonModule } from '@angular/common';
import { Component, ComponentRef, EventEmitter, Input, Output, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { ControlContainer, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PnpService, ZenFormComponent, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent, ZenUserComponent } from 'zenith-suite';
import { CommonService } from '../../../core/services/common.service'
import { WordTemplateService } from '../../../core/services/docx.service';
import { RequestformComponent } from '../requestform/requestform.component';
import { MasteragreementComponent } from '../masteragreement/masteragreement.component';

@Component({
  selector: 'app-inprogress',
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
  templateUrl: './inprogress.component.html',
  styles: ``
})
export class InprogressComponent {
  @Input() maComponent!: RequestformComponent;

  private pnp = inject(PnpService);
  public common = inject(CommonService);
  parentForm = inject(ControlContainer);
  private docGen = inject(WordTemplateService);
  varGroup: any = {};

  get ParentFormGroup() {
    return this.parentForm.control as FormGroup
  }
  ngOnInit(){}

  // generateDoc(){
  //   this.common.initDocGen()
  // }
}
