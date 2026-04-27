import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ControlContainer, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PnpService, ZenFormComponent, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent, ZenUserComponent } from 'zenith-suite';
import { CommonService } from '../../../core/services/common.service';

@Component({
  selector: 'app-qualitycheck',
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
  templateUrl: './qualitycheck.component.html',
  styles: ``
})
export class QualitycheckComponent {
  private pnp = inject(PnpService);
  public common = inject(CommonService);
  varGroup: any = {};
  parentForm = inject(ControlContainer);
  get ParentFormGroup() {
    return this.parentForm.control as FormGroup
  }
  QCForm: FormGroup = this.common.initFormGroup('QualityCheck');
  ngOnInit(){
    // console.log(this.ParentFormGroup);
    // console.log(this.ParentFormGroup.get("QCStatus")!.value);
    
    // if(this.ParentFormGroup.get('Category')!.value === 'Transaction Document Change Request' && this.ParentFormGroup.get('Id')!.value){
    //   this.loadTDCR();
    // }
  }
  loadTDCR(){
    const userFilter = `ParentID eq ${this.ParentFormGroup.get('Id')!.value}`;
    this.pnp.allListItems(this.pnp.moduleIndex.QualityCheck,this.common.qSelect('QualityCheck'),this.common.qExpand('QualityCheck'),[userFilter])
    .then((res: any) => {
      // console.log(res);
      if(res.length>0) this.common.patchFormGroup(this.QCForm,res[0],'QualityCheck');
     });
  }
  async onSubmit(data?:any) {
    if (this.QCForm.invalid) return;
    try {
      if(data.Id && data.Category === 'Transaction Document Change Request'){
        const updatedValues ={
          ParentID: data.Id,
          Title: data.Title
        }
        await this.QCForm.patchValue(updatedValues);
        await this.common.markDirty(this.QCForm,Object.keys(updatedValues));
      }
      let operationPromise: Promise<any>;
      if (!this.QCForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.QualityCheck, this.QCForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.QualityCheck, this.QCForm.value.Id, this.QCForm);
      }
      await operationPromise
    } catch (error) {
      this.common.createMsg('Error while creating a Processing Information', );
      console.log(error);
    }
  }
}
