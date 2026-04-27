import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ControlContainer, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PnpService, ZenFormComponent, ZenIconComponent, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent, ZenUserComponent } from 'zenith-suite';
import { CommonService } from '../../../core/services/common.service';
import { ZenComponentDialog } from '../../compdialog/compodialog.service';
import { SuggestionComponent } from '../../suggestion/suggestion.component';
import { ActionComponent } from '../../action/action.component';

@Component({
  selector: 'app-triage',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ZenFormComponent,
    ZenUserComponent,
    CommonModule,
    ZenInputComponent,
    ZenSelectComponent,
    ZenTextareaComponent,
    ZenIconComponent,

  ],
  templateUrl: './triage.component.html',
  styles: ``,
  viewProviders:[
    {
      provide:ControlContainer,
      useFactory: () => inject(ControlContainer, {skipSelf: true})
    }
  ]
})
export class TriageComponent {
  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private ws = inject(ZenComponentDialog);
  varGroup: any = {};
  parentForm = inject(ControlContainer);
  get ParentFormGroup() {
    return this.parentForm.control as FormGroup
  }
  ngOnInit(){}

  async suggest(){
    const result = await this.ws.openConfirmDialog(SuggestionComponent, this.ParentFormGroup);
    console.log(result);
    
  }
  async action(){
    const result = await this.ws.openConfirmDialog(ActionComponent, this.ParentFormGroup);
    console.log(result);
    if(result !==null && result !== undefined){
      console.log(result);
      this.ParentFormGroup.patchValue(result);
      this.common.markDirty(this.ParentFormGroup,Object.keys(result));
    }

  }
}
