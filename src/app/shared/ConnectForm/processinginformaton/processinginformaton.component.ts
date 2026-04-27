import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ControlContainer, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PnpService, ZenFormComponent, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent, ZenUserComponent } from 'zenith-suite';
import { CommonService } from '../../../core/services/common.service';
import { CustomCurrencyPipe } from '../../../core/pipes/currency.pipe';
import { CurrencyInputDirective } from '../../../core/directive/currency-input.directive';
@Component({
  selector: 'app-processinginformaton',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ZenFormComponent,
    ZenUserComponent,
    CommonModule,
    ZenInputComponent,
    ZenSelectComponent,
    ZenTextareaComponent,
    CurrencyInputDirective,
    CustomCurrencyPipe
  ],
  templateUrl: './processinginformaton.component.html',
  styles: ``
})
export class ProcessinginformatonComponent {
  private pnp = inject(PnpService);
  public common = inject(CommonService);
  varGroup: any = {};
  parentForm = inject(ControlContainer);
  get ParentFormGroup() {
    return this.parentForm.control as FormGroup
  }
  PIForm: FormGroup = this.common.initFormGroup('ProcessingInformation');
  ngOnInit(){
      if(this.ParentFormGroup.get('Category')!.value === 'Contract Request' && this.ParentFormGroup.get('Id')!.value){
        this.loadPI();
      }
      // this.PIForm.get('CSGoodsServices')?.valueChanges.subscribe((value) => {
      //   this.calcProposedCA();
      // });
      // this.PIForm.get('CSExpenses')?.valueChanges.subscribe((value) => {
      //   this.calcProposedCA();
      // });
    // this.ParentFormGroup.get('Category')?.valueChanges.subscribe(value => { 
    //   if(value === 'Contract Request' && this.ParentFormGroup.get('Id')!.value){
    //     console.log(true);
    //     this.loadPI();
    //   }
    // });
  }
  loadPI(){
    const userFilter = `ParentID eq ${this.ParentFormGroup.get('Id')!.value}`;
    this.pnp.allListItems(this.pnp.moduleIndex.ProcessingInformation,this.common.qSelect('ProcessingInformation'),this.common.qExpand('ProcessingInformation'),[userFilter])
    .then((res: any) => {
      // console.log(res);
      if(res.length>0) this.common.patchFormGroup(this.PIForm,res[0],'ProcessingInformation');
     });
  }
  calcProposedCA(){
    const goods = Number(this.PIForm.value.CSGoodsServices);
    const expense = Number(this.PIForm.value.CSExpenses);
    console.log(goods);
    console.log(expense);
    const proposedCA = goods + expense;
    console.log(proposedCA);
    const updatedValues = {
      ProposedContractAmount : proposedCA
    }
    this.PIForm.patchValue(updatedValues);
    this.common.markDirty(this.PIForm,Object.keys(updatedValues));
  }
  async onSubmit(data?:any) {
    if (this.PIForm.invalid) return;
    try {
      if(data.Id && data.Category === 'Contract Request'){
        const updatedValues ={
          ParentID: data.Id,
          Title: data.Title
        }
        await this.PIForm.patchValue(updatedValues);
        await this.common.markDirty(this.PIForm,Object.keys(updatedValues));
      }
      let operationPromise: Promise<any>;
      if (!this.PIForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.ProcessingInformation, this.PIForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.ProcessingInformation, this.PIForm.value.Id, this.PIForm);
      }
      await operationPromise
    } catch (error) {
      this.common.createMsg('Error while creating a Processing Information', );
      console.log(error);
    }
  }
}
