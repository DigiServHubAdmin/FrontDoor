import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { ControlContainer, FormControl, FormGroup, FormGroupDirective, FormsModule,ReactiveFormsModule } from '@angular/forms';
import { ZenIconComponent, PipesModule, LoaderService, PnpService, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';

@Component({
  selector: 'app-action',
  standalone: true,
  imports: [CommonModule,FormsModule,ZenIconComponent,PipesModule,ZenInputComponent,ZenSelectComponent,ZenTextareaComponent,ReactiveFormsModule],
  templateUrl: './action.component.html',
  styles: ``,
})
export class ActionComponent {
  @Input() parentForm!:FormGroup
  public pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  @Output() CompEmitter = new EventEmitter<any>();
  actionForm: FormGroup = this.common.initFormGroup('ConnectDB');
  varGroup:any = {}
  updatedValue:any = {}
  TriageStatus = [
    {value: 'Acknowledged By Triage', icon: 'queue'},
    {value: 'Assigned To SME', icon: 'person'},
    {value: 'On-Hold By Triage', icon: 'onhold'},
    {value: 'Reject By Triage', icon: 'contingentworkforce'}
  ]
  AssignedStatus = [
    {value: 'Acknowledged By SME', icon: 'person'},
    {value: 'Review In Progress', icon: 'inprogress'},
    {value: 'On-Hold By SME', icon: 'onhold'},
    {value: 'Declined By SME', icon: 'contingentworkforce'}
  ]
  InProgressStatus = [
    {value: 'Review In Progress', icon: 'inprogress'},
    {value: 'Pending With', icon: 'person'},
    {value: 'On-Hold By SME', icon: 'onhold'},
    {value: 'Review Completed', icon: 'completed'}
  ]
  QCStatus = [
    {value: 'QC Initiated', icon: 'qualitycheck'},
    {value: 'QC In Progress', icon: 'inprogress'},
    {value: 'QC Completed', icon: 'completed'}
  ]
  async ngOnInit() {
    const userFilter_Connect = "Status eq 'Assigned' or Status eq 'In Progress'";
    await this.pnp.allListItems(this.pnp.moduleIndex.ConnectDB,this.common.qSelect('ConnectDB'),this.common.qExpand('ConnectDB'),[userFilter_Connect]).then((response:any) =>{
      this.varGroup.allOpenRequests = response; 
    })
    const userFilter_Profiles = `Workstream eq '${this.parentForm.value.Category}'`;
    await this.pnp.allListItems(this.pnp.moduleIndex.Profiles, this.common.qSelect('Profiles'),this.common.qExpand('Profiles'), [userFilter_Profiles]).then(async(res:any) =>{
      this.varGroup.allSMEs = res;
    });    
  }


  getOpenRequests(userId:any){
    const openRequests = this.varGroup.allOpenRequests.filter((i:any)=>(i.AssigneeId === userId)).length;
    return openRequests
  }
  TriageSValue(){
    console.log(this.parentForm.value); 
    console.log(this.actionForm.value); 
    this.emitUpdatedValue();
  }
  TriageSValue1(){
    this.updatedValue = {
      ...this.updatedValue,
      SubStatus: this.varGroup.SubStatus,
      Queue: this.varGroup.Queue,
      ActivityLevel: this.varGroup.ActivityLevel,
      AssigneeId: this.varGroup.AssigneeId,
      AcknowledgedById: this.pnp.currentUser.Id ,
      AcknowledgedBy: this.pnp.currentUser.Title ,
      AcknowledgedDate : new Date()
    }
    if (this.varGroup.AssigneeId) {
      this.updatedValue.AssigneeId = this.varGroup.AssigneeId;
    }
    this.emitUpdatedValue();
  }

  selectedSME(item:any){
    // console.log(this.parentForm.value);
    this.parentForm.patchValue({
      // AssignedById : this.pnp.currentUser.Id ,
      // AssignedBy : this.pnp.currentUser.Title ,
      AssigneeId : item?.UserNameId,
      Assignee : item?.UserName.Title
    })
    this.parentForm.get('AssigneeId')?.markAsDirty();
    // this.updatedValue = {
    //   ...this.updatedValue,
    //   AssignedById : this.pnp.currentUser.Id ,
    //   AssignedBy : this.pnp.currentUser.Title ,
    //   AssigneeId : item?.UserNameId,
    //   Assignee : item?.UserName.Title
    // }  
    this.emitUpdatedValue();
  }
  AssignedSValue(){
    this.emitUpdatedValue();
  }
  InProgressSValue(){
    this.emitUpdatedValue();
  }
  QCSValue(){
    this.emitUpdatedValue();
  }
 

  async emitUpdatedValue() {
    let updatedValues:any = {}
    // if(this.parentForm.value.Status === 'Created' && this.parentForm.value.SubStatus === 'Draft' && !this.parentForm.value.Id){
    //   updatedValues.Status = "Triage";
    //   updatedValues.SubStatus = "Assigned To Triage";
    // }
    if(this.parentForm.value.Status === 'Triage' && this.parentForm.value.SubStatus === 'Acknowledged By Triage'){
      console.log(this.pnp.currentUser.Title);
      updatedValues.AcknowledgedDate = new Date();
      updatedValues.AcknowledgedById = this.pnp.currentUser.Id;
      updatedValues.AcknowledgedBy = this.pnp.currentUser.Title;
      // if(this.parentForm.value.Category === 'Contract Management') this.createTasks('Tasks_Triage');      
    }
    if(this.parentForm.value.Status === 'Triage' && this.parentForm.value.SubStatus === 'Assigned To SME'){
      if(!updatedValues.AcknowledgedDate){
        updatedValues.AcknowledgedDate = new Date();
        updatedValues.AcknowledgedById = this.pnp.currentUser.Id;
        updatedValues.AcknowledgedBy = this.pnp.currentUser.Title;
      }
      updatedValues.AssignedDate = new Date();
      updatedValues.AssignedById = this.pnp.currentUser.Id;
      updatedValues.AssignedBy = this.pnp.currentUser.Title;
      // updatedValues.Status = "Assigned";
      // updatedValues.SubStatus = "Assigned To SME";
    }
    if(this.parentForm.value.Status === 'Assigned' && this.parentForm.value.SubStatus === 'Acknowledged By SME'){
      updatedValues.AAcknowledgedDate = new Date();
    }
    if(this.parentForm.value.Status === 'Assigned' && this.parentForm.value.SubStatus === 'Review In Progress'){
      // updatedValues.Status = "In Progress";
      // updatedValues.SubStatus = "Review In Progress";
      updatedValues.InProgressDate = new Date();
      // this.createTasks('Tasks_InProgress');
    }
    if(this.parentForm.value.Status === 'In Progress' && this.parentForm.value.SubStatus === 'Review Completed'){
      // updatedValues.Status = "Quality Check";
      // updatedValues.SubStatus = "QC Initiated";
      updatedValues.QualityCheckDate = new Date();
    }
    if(this.parentForm.value.Status === 'Quality Check' && this.parentForm.value.SubStatus === 'QC Completed'){
      // updatedValues.Status = "Completed";
      // updatedValues.SubStatus = "Completed";
      updatedValues.CompletedDate = new Date();
    }
    await this.parentForm.patchValue(updatedValues);
    await this.common.markDirty(this.parentForm,Object.keys(updatedValues));
    const dirtyvalues = await this.getDirtyValues(this.parentForm)
    console.log(dirtyvalues);
    
    this.CompEmitter.emit(dirtyvalues);
  }



  getDirtyValues(formGroup: FormGroup): any {
    let dirtyValues: any = {};
  
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
  
      if (control instanceof FormGroup) {
        const childDirtyValues = this.getDirtyValues(control);
        if (Object.keys(childDirtyValues).length > 0) {
          dirtyValues[key] = childDirtyValues;
        }
      } else if (control instanceof FormControl && control.dirty) {
        dirtyValues[key] = control.value;
      }
    });
  
    return dirtyValues;
  }
  



  async emitUpdatedValue1() {
    let updatedValues:any = {}

    
    // if(this.parentForm.value.Status === 'Created' && this.parentForm.value.SubStatus === 'Draft' && !this.parentForm.value.Id){
    //   updatedValues.Status = "Triage";
    //   updatedValues.SubStatus = "Assigned To Triage";
    // }
    if(this.actionForm.value.SubStatus === 'Acknowledged By Triage'){
      console.log(this.pnp.currentUser.Title);
      updatedValues.AcknowledgedDate = new Date();
      updatedValues.AcknowledgedById = this.pnp.currentUser.Id;
      updatedValues.AcknowledgedBy = this.pnp.currentUser.Title;
      // if(this.parentForm.value.Category === 'Contract Management') this.createTasks('Tasks_Triage');      
    }
    if(this.actionForm.value.Status === 'Triage' && this.actionForm.value.SubStatus === 'Assigned To SME'){
      if(!updatedValues.AcknowledgedDate){
        updatedValues.AcknowledgedDate = new Date();
        updatedValues.AcknowledgedById = this.pnp.currentUser.Id;
        updatedValues.AcknowledgedBy = this.pnp.currentUser.Title;
      }
      updatedValues.AssignedDate = new Date();
      updatedValues.AssignedById = this.pnp.currentUser.Id;
      updatedValues.AssignedBy = this.pnp.currentUser.Title;
      updatedValues.Status = "Assigned";
      updatedValues.SubStatus = "Assigned To SME";
    }
    if(this.actionForm.value.Status === 'Assigned' && this.actionForm.value.SubStatus === 'Acknowledged By SME'){
      updatedValues.AAcknowledgedDate = new Date();
    }
    if(this.actionForm.value.Status === 'Assigned' && this.actionForm.value.SubStatus === 'Review In Progress'){
      updatedValues.Status = "In Progress";
      updatedValues.SubStatus = "Review In Progress";
      updatedValues.InProgressDate = new Date();
      // this.createTasks('Tasks_InProgress');
    }
    if(this.actionForm.value.Status === 'In Progress' && this.actionForm.value.SubStatus === 'Review Completed'){
      updatedValues.Status = "Quality Check";
      updatedValues.SubStatus = "QC Initiated";
      updatedValues.QualityCheckDate = new Date();
    }
    if(this.actionForm.value.Status === 'Quality Check' && this.actionForm.value.SubStatus === 'QC Completed'){
      updatedValues.Status = "Completed";
      updatedValues.SubStatus = "Completed";
      updatedValues.CompletedDate = new Date();
    }
    console.log(updatedValues);
    
    await this.actionForm.patchValue(updatedValues);
    await this.common.markDirty(this.actionForm,Object.keys(updatedValues));
    const dirtyvalues = await this.getDirtyValues(this.actionForm)
    console.log(dirtyvalues);
    
    this.CompEmitter.emit(dirtyvalues);
  }
}