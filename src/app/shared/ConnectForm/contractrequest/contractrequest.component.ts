import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ControlContainer, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PnpService, ZenFormComponent, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent, ZenUserComponent } from 'zenith-suite';
import { CommonService } from '../../../core/services/common.service';

@Component({
  selector: 'app-contractrequest',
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
  templateUrl: './contractrequest.component.html',
  styles: ``,
  viewProviders:[
    {
      provide:ControlContainer,
      useFactory: () => inject(ControlContainer, {skipSelf: true})
    }
  ]
})
export class ContractrequestComponent {
  private pnp = inject(PnpService);
  public common = inject(CommonService);
  varGroup: any = {};
  parentForm = inject(ControlContainer);
  get ParentFormGroup() {
    return this.parentForm.control as FormGroup
  }
  ContractRequestForm: FormGroup = this.common.initFormGroup('ContractManagement');
  get MasterAgreementForm() {
    return this.ContractRequestForm as FormGroup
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
    this.pnp.allListItems(this.pnp.moduleIndex.ContractManagement,this.common.qSelect('ContractManagement'),this.common.qExpand('ContractManagement'),[userFilter])
    .then((res: any) => {
      if(res.length>0) this.common.patchFormGroup(this.ContractRequestForm,res[0],'ContractManagement');
     });
  }
  async onSubmit(data?:any) {
    if (this.ContractRequestForm.invalid) return;
    try {
      if(data.Id && data.Category === 'Contract Request'){
        const updatedValues ={
          ParentID: data.Id,
          Title: data.Title
        }
        await this.ContractRequestForm.patchValue(updatedValues);
        await this.common.markDirty(this.ContractRequestForm,Object.keys(updatedValues));
      }
      let operationPromise: Promise<any>;
      if (!this.ContractRequestForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.ContractManagement, this.ContractRequestForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.ContractManagement, this.ContractRequestForm.value.Id, this.ContractRequestForm);
      }
      await operationPromise
    } catch (error) {
      this.common.createMsg('Error while creating a Master Agreement');
      console.log(error);
    }
  }
}
