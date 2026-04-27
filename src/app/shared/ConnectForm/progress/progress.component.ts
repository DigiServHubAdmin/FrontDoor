import { Component, ComponentFactoryResolver, ElementRef, inject } from '@angular/core';
import { ControlContainer, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PnpService, ZenConfirmDialog, ZenIconComponent } from 'zenith-suite';
import { CommonService } from '../../../core/services/common.service';
import { ActionComponent } from '../../action/action.component';
import { ZenComponentDialog } from '../../compdialog/compodialog.service';
import { CommonModule } from '@angular/common';
import { AttachmentsComponent } from '../../attachments/attachments.component';
import { ZenChatComponent } from '../../chat/chat.component';
declare var $: any;
// import { Modal } from 'bootstrap';

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [CommonModule,ZenIconComponent,ReactiveFormsModule,AttachmentsComponent,ZenChatComponent],
  templateUrl: './progress.component.html',
  styles: 
  `

  .row-container {
    display: flex;
    flex-direction: column;
    // height: 100vh; /* Make sure the parent takes up full height */
  }
  .push-to-bottom {
    margin-top: auto; /* This will push the third div to the bottom */
  }
  
  `
})
export class ProgressComponent {
  public pnp = inject(PnpService);
  public common = inject(CommonService);
  varGroup: any = {};
  parentForm = inject(ControlContainer);
  private ws = inject(ZenComponentDialog);
  get ParentFormGroup() {
    return this.parentForm.control as FormGroup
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
