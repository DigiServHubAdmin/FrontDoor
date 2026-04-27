import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ControlContainer, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PnpService, ZenFormComponent, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent, ZenUserComponent } from 'zenith-suite';
import { CommonService } from '../../../core/services/common.service';

@Component({
  selector: 'app-masteragreement',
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
  templateUrl: './masteragreement.component.html',
  styles: ``,
  viewProviders:[
    {
      provide:ControlContainer,
      useFactory: () => inject(ControlContainer, {skipSelf: true})
    }
  ]
})
export class MasteragreementComponent {
  private pnp = inject(PnpService);
  public common = inject(CommonService);
  varGroup: any = {};
  parentForm = inject(ControlContainer);
  get ParentFormGroup() {
    return this.parentForm.control as FormGroup
  }
  masterAgreementForm: FormGroup = this.common.initFormGroup('MasterAgreement');
  get MasterAgreementForm() {
    return this.masterAgreementForm as FormGroup
  }
  ngOnInit(){
    if(this.ParentFormGroup.get('Category')!.value === 'Contract Request' && this.ParentFormGroup.get('Id')!.value){
      this.loadMA();
    }
    // this.ParentFormGroup.get('Category')?.valueChanges.subscribe(value => { 
    //   if(value === 'Contract Request' && this.ParentFormGroup.get('Id')!.value) this.loadMA();
    // });
  }
  loadMA(){
    const userFilter = `ParentID eq ${this.ParentFormGroup.get('Id')!.value}`;
    this.pnp.allListItems(this.pnp.moduleIndex.MasterAgreement,this.common.qSelect('MasterAgreement'),this.common.qExpand('MasterAgreement'),[userFilter])
    .then((res: any) => {
      // console.log(res);
      if(res.length>0) this.common.patchFormGroup(this.masterAgreementForm,res[0],'MasterAgreement');
     });
  }
  async onSubmit(data?:any) {
    if (this.masterAgreementForm.invalid) return;
    try {
      if(data.Id && data.Category === 'Contract Request'){
        const updatedValues ={
          ParentID: data.Id,
          Title: data.Title
        }
        await this.masterAgreementForm.patchValue(updatedValues);
        await this.common.markDirty(this.masterAgreementForm,Object.keys(updatedValues));
      }
      let operationPromise: Promise<any>;
      if (!this.masterAgreementForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.MasterAgreement, this.masterAgreementForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.MasterAgreement, this.masterAgreementForm.value.Id, this.masterAgreementForm);
      }
      await operationPromise
    } catch (error) {
      this.common.createMsg('Error while creating a Master Agreement');
      console.log(error);
    }
  }
}
