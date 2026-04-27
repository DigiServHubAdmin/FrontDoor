import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ControlContainer, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PnpService, ZenFormComponent, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent, ZenUserComponent } from 'zenith-suite';
import { CommonService } from '../../../core/services/common.service';

@Component({
  selector: 'app-changerequest',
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
  templateUrl: './changerequest.component.html',
  styles: ``
})
export class ChangerequestComponent {
  private pnp = inject(PnpService);
  public common = inject(CommonService);
  varGroup: any = {};
  parentForm = inject(ControlContainer);
  get ParentFormGroup() {
    return this.parentForm.control as FormGroup
  }
  TDCRForm: FormGroup = this.common.initFormGroup('TDChangeRequest');
  ngOnInit(){
    if(this.ParentFormGroup.get('Category')!.value === 'Transaction Document Change Request' && this.ParentFormGroup.get('Id')!.value){
      this.loadTDCR();
    }
  }
  loadTDCR(){
    const userFilter = `ParentID eq ${this.ParentFormGroup.get('Id')!.value}`;
    this.pnp.allListItems(this.pnp.moduleIndex.TDChangeRequest,this.common.qSelect('TDChangeRequest'),this.common.qExpand('TDChangeRequest'),[userFilter])
    .then((res: any) => {
      console.log(res);
      if(res.length>0) this.common.patchFormGroup(this.TDCRForm,res[0],'TDChangeRequest');
     });
  }
  async onSubmit(data?:any) {
    if (this.TDCRForm.invalid) return;
    try {
      if(data.Id && data.Category === 'Transaction Document Change Request'){
        const updatedValues ={
          ParentID: data.Id,
          Title: data.Title
        }
        await this.TDCRForm.patchValue(updatedValues);
        await this.common.markDirty(this.TDCRForm,Object.keys(updatedValues));
      }
      let operationPromise: Promise<any>;
      if (!this.TDCRForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.TDChangeRequest, this.TDCRForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.TDChangeRequest, this.TDCRForm.value.Id, this.TDCRForm);
      }
      await operationPromise
    } catch (error) {
      this.common.createMsg('Error while creating a Processing Information', );
      console.log(error);
    }
  }
}
