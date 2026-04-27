import { Component, EventEmitter, OnDestroy, OnInit, Output, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PnpService, ZenFormComponent, ZenUserComponent, ZenConfirmDialog, ZenInputComponent,ZenSelectComponent,ZenTextareaComponent, LoaderService, ZenIconComponent } from 'zenith-suite';
import { CommonService } from '../../../core/services/common.service';
import { CommonModule } from '@angular/common';
import { ZenTimelinesComponent } from '../../timelines/timelines.component';
import { ZenChatComponent } from '../../chat/chat.component';
import { ZenTasksComponent } from '../../tasks/tasks.component';
import { ZenChatFormDialog } from '../../chatform/chatform.service';
import { AttachmentsComponent } from '../../attachments/attachments.component';
import { ZenAttachmentFormDialog } from '../../attachmentform/attachmentform.service';
import { MasteragreementComponent } from '../masteragreement/masteragreement.component';
import { ProcessinginformatonComponent } from '../processinginformaton/processinginformaton.component';
import { ChangerequestComponent } from '../changerequest/changerequest.component';
import { TriageComponent } from '../triage/triage.component';
import { SmeComponent } from '../sme/sme.component';
import { InprogressComponent } from '../inprogress/inprogress.component';
import { ActivatedRoute, Router } from '@angular/router';
import { QualitycheckComponent } from '../qualitycheck/qualitycheck.component';
import { WordTemplateService } from '../../../core/services/docx.service';
import { Subscription } from 'rxjs';
import { InternalpermissionsComponent } from '../internalpermissions/internalpermissions.component';
import { ContractrequestComponent } from '../contractrequest/contractrequest.component';
import { ActionComponent } from '../../action/action.component';
import { ZenComponentDialog } from '../../compdialog/compodialog.service';
import { ClauselibraryComponent } from "../../clauselibrary/clauselibrary.component";
import { ProgressComponent } from '../progress/progress.component';


@Component({
  selector: 'app-requestform',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ZenFormComponent,
    ZenUserComponent,
    CommonModule,
    ZenInputComponent,
    ZenSelectComponent,
    ZenTextareaComponent,
    ZenTimelinesComponent,
    ZenChatComponent,
    ZenTasksComponent,
    ZenIconComponent,
    AttachmentsComponent,
    ClauselibraryComponent,
    ProgressComponent
],
  templateUrl: './requestform.component.html',
  styles: 
  `
  /* From Uiverse.io by zanina-yassine */ 
// .card {
//   width: 450px;
//   background: #FFFFFF;
//   box-shadow: 0px 187px 75px rgba(0, 0, 0, 0.01), 0px 105px 63px rgba(0, 0, 0, 0.05), 0px 47px 47px rgba(0, 0, 0, 0.09), 0px 12px 26px rgba(0, 0, 0, 0.1), 0px 0px 0px rgba(0, 0, 0, 0.1);
//   border-radius: 11px;
// }

// .search-container {
//   display: flex;
//   align-items: center;
//   justify-content: flex-start;
//   gap: 10px;
//   padding: 0 20px;
// }

// .search-container input {
//   width: 100%;
//   height: 50px;
//   border: 0;
//   outline: none;
//   font-size: 13px;
// }

// .categories {
//   display: flex;
//   align-items: center;
//   justify-content: flex-start;
//   gap: 5px;
//   padding: 0px 20px 20px 20px;
// }

// .categories button {
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   padding: 8px 15px;
//   background: #FFFFFF;
//   border: 1px solid #E5E5E5;
//   box-shadow: 0px 0.5px 0.5px #EFEFEF, 0px 1px 0.5px rgba(239, 239, 239, 0.5);
//   border-radius: 20px;
//   font-weight: 600;
//   color: #171718;
//   transition: all 0.6s cubic-bezier(0.15, 0.83, 0.66, 1);
// }

// .categories button:hover {
//   transform: scale(1.05) translateY(-3px);
// }

.results {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.results hr {
  width: 100%;
  height: 1px;
  border: 0;
  background-color: #ECECEC;
}

.results p {
  padding: 0 20px;
}

p.label {
  font-weight: 600;
  font-size: 11px;
  line-height: 13px;
  color: #5F6368;
}

.results .entry {
  display: flex;
  grid-template-columns: 40px 1fr 40px;
  gap: 12px;
  padding: 5px 20px;
  transition: all 0.2s cubic-bezier(0.15, 0.83, 0.66, 1);
}

.results .entry:hover {
  background-color: #F5F8FE;
}

.results .results-list .entry:hover .icon {
  background-color: #1763fa;
}

.results .results-list .entry:hover .icon svg path,
.results .results-list .entry:hover .icon svg circle {
  stroke: #ffffff;
}

.results .results-list .entry:hover label {
  color: #1763fa;
}

.results .results-list .entry:hover span {
  color: #7ba0eb;
}

.results .results-list {
  display: flex;
  flex-direction: column;
}

.icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: white;
  border-radius: 7px;
  transition: all 0.2s cubic-bezier(0.15, 0.83, 0.66, 1);
}

.results .entry .desc {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
}

.results .entry .desc label {
  display: block;
  font-weight: 600;
  font-size: 12px;
  line-height: 15px;
  color: #171718;
}

.results .entry .desc span {
  font-weight: 600;
  font-size: 10px;
  line-height: 12px;
  color: #72767c;
}

.results .entry .badge {
  width: 40px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: auto;
  background: #DDFFDE;
  border: 1px solid #08581d0e;
  border-radius: 7px;
  font-weight: 700;
  font-size: 11px;
  line-height: 13px;
  text-align: center;
  color: #08581D;
}

// .card-footer {
//   height: 40px;
//   display: flex;
//   align-items: center;
//   gap: 25px;
//   margin-top: 10px;
//   padding: 0 7px;
//   background: #F8F8F8;
// }

// .card .action {
//   display: flex;
//   align-items: center;
//   gap: 5px;
// }

// .card .action p {
//   padding-left: 5px;
// }

// .card-footer button {
//   width: 24px;
//   height: 24px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   border-radius: 6px;
//   border: 0;
//   background: #ECECEC;
//   outline: none;
// }

// .edit-actions {
//   width: 100%;
//   text-align: right;
//   padding-right: 10px;
//   opacity: 0.6;
// }

  `
})
export class RequestformComponent implements OnInit, OnDestroy {
  @Output() cancel = new EventEmitter<any>();
  @ViewChild(MasteragreementComponent) maComponent!: MasteragreementComponent;
  @ViewChild(ProcessinginformatonComponent) piComponent!: ProcessinginformatonComponent;

  @ViewChild('additionalInfo',{read:ViewContainerRef, static:true}) additionalInfo!: ViewContainerRef
  
  private docGenSubscription: Subscription | undefined;

  public pnp = inject(PnpService);
  public common = inject(CommonService);
  public dialog = inject(ZenConfirmDialog);
  private loader =inject(LoaderService);
  public chatDetails = inject(ZenChatFormDialog);
  public attachmentDetails = inject(ZenAttachmentFormDialog);
  private router = inject(Router);
  private activatedRouter = inject(ActivatedRoute);
  private docGen = inject(WordTemplateService);
  private ws = inject(ZenComponentDialog);
  
  showSubmitBtn:boolean= true;
  statusArray:string[] = ['','Created','Triage','Assigned','In Progress','Completed'];
  varGroup: any = {};
  requestForm: FormGroup = this.common.initFormGroup('ConnectDB');

  ngOnInit() {
    this.varGroup.viewAttachments = true;
    this.requestForm.get('Category')?.valueChanges.subscribe(value => {
      this.mapSections(value);
    });
    
  }
  ngOnDestroy() {
    // Unsubscribe to avoid memory leaks
    if (this.docGenSubscription) {
      this.docGenSubscription.unsubscribe();
    }
  }
  mapFormValues(Items: any) {
    this.common.ItemAttachments = [];
    if (Items.Id) {
      this.pnp.getListItem(this.pnp.moduleIndex.ConnectDB,Items.Id,this.common.qSelect('ConnectDB'),this.common.qExpand('ConnectDB'))
        .then((res: any) => {
          this.common.patchFormGroup(this.requestForm,res,'ConnectDB'); 
          // this.mapSections(res.Category);
        });
    } else {
      // this.common.patchFormGroup(this.requestForm,Items,'ConnectDB');
      this.requestForm.patchValue(Items);
      this.common.markDirty(this.requestForm, Object.keys(Items));
      this.mapSections(this.requestForm.value.Category);
    }
  }
  updateRequest(){
    let updatedValues:any = {}
    if(this.requestForm.value.Status === 'Created' && this.requestForm.value.SubStatus === 'Draft' && !this.requestForm.value.Id){
      updatedValues.Status = "Triage";
      updatedValues.SubStatus = "Assigned To Triage";
    }
    if(this.requestForm.value.Status === 'Triage' && this.requestForm.value.SubStatus === 'Acknowledged By Triage'){
      // updatedValues.AcknowledgedDate = new Date();
      // updatedValues.AcknowledgedDate = new Date().toISOString().substring(0,10);
      // updatedValues.AcknowledgedById = this.pnp.currentUser.Id;
      // updatedValues.AcknowledgedBy = this.pnp.currentUser.Title;
      if(this.requestForm.value.Category === 'Contract Management') this.createTasks('Tasks_Triage');      
    }
    if(this.requestForm.value.Status === 'Triage' && this.requestForm.value.SubStatus === 'Assigned To SME'){
      // if(!updatedValues.AcknowledgedDate){
      //   updatedValues.AcknowledgedDate = new Date();
      //   updatedValues.AcknowledgedById = this.pnp.currentUser.Id;
      // }
      // updatedValues.AssignedDate = new Date();
      // updatedValues.AssignedById = this.pnp.currentUser.Id;
      updatedValues.Status = "Assigned";
      // updatedValues.SubStatus = "Assigned To SME";
    }
    // if(this.requestForm.value.Status === 'Assigned' && this.requestForm.value.SubStatus === 'Acknowledged By SME'){
    //   updatedValues.AAcknowledgedDate = new Date();
    // }
    if(this.requestForm.value.Status === 'Assigned' && this.requestForm.value.SubStatus === 'Review In Progress'){
      updatedValues.Status = "In Progress";
      // updatedValues.SubStatus = "Review In Progress";
      // updatedValues.InProgressDate = new Date();
      this.createTasks('Tasks_InProgress');
    }
    if(this.requestForm.value.Status === 'In Progress' && this.requestForm.value.SubStatus === 'Review Completed'){
      updatedValues.Status = "Quality Check";
      updatedValues.SubStatus = "QC Initiated";
      // updatedValues.QualityCheckDate = new Date();
    }
    if(this.requestForm.value.Status === 'Quality Check' && this.requestForm.value.SubStatus === 'QC Completed'){
      updatedValues.Status = "Completed";
      updatedValues.SubStatus = "Completed";
      // updatedValues.CompletedDate = new Date();
    }
    this.requestForm.patchValue(updatedValues);
    this.common.markDirty(this.requestForm,Object.keys(updatedValues));
  }
  async onSubmit() {
    if (this.requestForm.invalid) return;
    try {
      this.loader.show();
      await this.updateRequest()
      let operationPromise: Promise<any>;
      if (!this.requestForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.ConnectDB, this.requestForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.ConnectDB, this.requestForm.value.Id, this.requestForm);
      }
      await operationPromise.then(res=>{
        console.log(res?.data);
        this.processChildComponents(res.data);        
        if (res?.data?.Id) {
          console.log("Folder Creation");
          this.pnp.addAttachmentFolder(this.pnp.moduleIndex.ConnectDB,res.data.Id);
        }
      });
      this.cancel.emit();
      this.loader.hide();
      this.common.createMsg(this.requestForm.value.Id ? 'Record updated successfully' : 'Record created successfully');
      this.activatedRouter.queryParams.subscribe((param:any)=>{
        if(param.initReq){
          this.router.navigate(["/Connect/MyRequests"]);
        }
      })
    } catch (error) {
      console.log(error);
      this.common.createMsg('Error while creating a record');
      this.loader.hide();
    }
  }
  processChildComponents(data:any){
    if(this.requestForm.value.Category === 'Contract Management'){
      this.varGroup.cr.instance.onSubmit(data);
      this.varGroup.ma.instance.onSubmit(data);
      this.varGroup.pi.instance.onSubmit(data);
    };
    if(this.requestForm.value.Category === 'Transaction Document Change Request'){
      this.varGroup.tdcr.instance.onSubmit(data);
    };
    if(this.requestForm.value.Category === 'Internal Permissions'){
      this.varGroup.ip.instance.onSubmit(data);
    };
  } 
  async onClose() {
    if (this.requestForm.dirty) {
      const confirmed = await this.dialog.openConfirmDialog();
      if (!confirmed) return;
    }
    this.cancel.emit();
    // this.requestForm.reset();
    this.activatedRouter.queryParams.subscribe((param:any)=>{
      if(param.initReq){
        this.router.navigate(["/Connect/MyRequests"]);
      }
    })
  }

  async viewChatDetails(Items:any) {
    const isSubmitted = await this.chatDetails.pathTaskFormDialog(Items);
    // if(isSubmitted) this.loadTasks(Items.ParentID)
  }
  // async viewAttachmentDetails() {
  //   const isSubmitted = await this.attachmentDetails.openConfirmDialog();
  // }
  async cancelRequest() {
    const confirmed = await this.dialog.openConfirmDialog();
    if (!confirmed) return;
    const updatedValues = {
      CancellationDate: new Date(),
      Status: 'Completed',
      SubStatus:'Cancelled'
    }
    await this.requestForm.patchValue(updatedValues);
    await this.common.markDirty(this.requestForm,Object.keys(updatedValues));
    await this.onSubmit();
  }
  get formvalues(){
    return this.requestForm.controls
  }
  generateDoc(){
    const url = "https://digiservhub.sharepoint.com/sites/FrontDoor/Shared%20Documents/MGH_SOW_July2024.docx"
    const data = this.requestForm.value;
    let ma = this.varGroup.ma.instance.masterAgreementForm.value;
    delete ma.Id;
    const mergedform = {...data,...ma}
    this.docGen.generateDocument("ConnectDB",mergedform,url);
  }
  async createTasks(taskname:string){
    let associatedTasksArray:any[] = [];
    const associatedTasks = this.common.dd[taskname].filter((i:any)=>(i.condition === this.requestForm.value.Category));
    console.log(associatedTasks);
    await associatedTasks.forEach((element:any) => {
      const taskItem = {
        Title: element.value,
        AssignedDate: new Date().toISOString().substring(0,10),
        DueDate: this.requestForm.value.DueDate,
        Status: 'Not Started',
        UserType: 'Contract Associate',
        AssignedById: this.pnp.currentUser.Id,
        AssignedToId: this.pnp.currentUser.Id,
        ParentID: this.requestForm.value.Id,
        ParentTitle: this.requestForm.value.Title,
      }
      associatedTasksArray.push(taskItem);
    });
    this.pnp.batchListItems(this.pnp.moduleIndex.Tasks,associatedTasksArray)    
  }

  mapSections(category:string){
    this.additionalInfo.clear();
    if(category === 'Contract Management'){
      this.varGroup.cr = this.additionalInfo.createComponent(ContractrequestComponent);
      this.varGroup.ma = this.additionalInfo.createComponent(MasteragreementComponent);
      this.varGroup.pi = this.additionalInfo.createComponent(ProcessinginformatonComponent);
    }
    if(category === 'Internal Permissions'){
      this.varGroup.ip = this.additionalInfo.createComponent(InternalpermissionsComponent);
    }
    if(category === 'Transaction Document Change Request'){
      this.varGroup.tdcr = this.additionalInfo.createComponent(ChangerequestComponent);
    }
    // if(this.common.statusArray.indexOf(this.requestForm.get('Status')!.value)>=2){
    //   this.varGroup.triage = this.additionalInfo.createComponent(TriageComponent);
    // }
    // if(this.requestForm.get('Status')!.value === 'Triage' && this.requestForm.get('SubStatus')!.value === 'Acknowledged By Triage' && this.requestForm.value.Category === 'Contract Management'){
    //   this.varGroup.tasks = this.additionalInfo.createComponent(ZenTasksComponent);
    // }
    // if(this.common.statusArray.indexOf(this.requestForm.get('Status')!.value)===3){
    //   this.varGroup.sme = this.additionalInfo.createComponent(SmeComponent);
    // }
    // if(this.common.statusArray.indexOf(this.requestForm.get('Status')!.value)>=4){
    //   this.varGroup.inprogress = this.additionalInfo.createComponent(InprogressComponent);
    // }
    // if(this.common.statusArray.indexOf(this.requestForm.get('Status')!.value)>=4){
    //   this.varGroup.tasks1 = this.additionalInfo.createComponent(ZenTasksComponent);
    // }
    // if(this.common.statusArray.indexOf(this.requestForm.get('Status')!.value)>=4){
    //   this.varGroup.tasks1 = this.additionalInfo.createComponent(OutcomeComponent);
    // }
    // if(this.requestForm.get('Status')!.value === 'In Progress' && this.requestForm.get('SubStatus')!.value === 'Review In Progress'){
    //   console.log('Created');
    //   this.varGroup.tasks1 = this.additionalInfo.createComponent(ZenTasksComponent);
    // }
    // if(this.common.statusArray.indexOf(this.requestForm.get('Status')!.value)>=4){
    //   this.varGroup.qualitycheck = this.additionalInfo.createComponent(QualitycheckComponent);
    // }
  }
  async action(){
    const result = await this.ws.openConfirmDialog(ActionComponent, this.requestForm);
    console.log(result);
    if(result !==null && result !== undefined){
      console.log(result);
      this.requestForm.patchValue(result);
      this.common.markDirty(this.requestForm,Object.keys(result));
    }
  }
}
