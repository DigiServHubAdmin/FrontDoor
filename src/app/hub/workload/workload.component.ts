import { CommonModule } from '@angular/common';
import { Component, ElementRef, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenSelectComponent, ZenUserComponent, ZenTextareaComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RequestformComponent } from '../../shared/ConnectForm/requestform/requestform.component';

@Component({
  selector: 'app-workload',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule,
    ZenInputComponent,ZenSelectComponent,ZenUserComponent,ZenTextareaComponent],
  templateUrl: './workload.component.html',
  styles: ``
})
export class WorkloadComponent {
  @ViewChild('workloadcontainer', {read: ViewContainerRef, static: true}) workloadcontainer!:ViewContainerRef;
  @ViewChild('defaultContent', {read: TemplateRef, static: true}) defaultContent!:TemplateRef<any>;
  @ViewChild('workloadformContent', {read: TemplateRef, static: true}) workloadformContent!:TemplateRef<any>;
  @ViewChild('workloadrequestform', {read: TemplateRef, static: true}) workloadrequestform!:TemplateRef<any>;

  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  public dialog = inject(ZenConfirmDialog);
  varGroup:any = {}
  // actionLogForm: FormGroup = this.common.initFormGroup('ActionLog');

  ngOnInit() {
    this.loader.show();
    const userFilter_Profiles = 'IsSME eq 1';
    this.pnp.allListItems(this.pnp.moduleIndex.Profiles, this.common.qSelect('Profiles'),this.common.qExpand('Profiles'), [userFilter_Profiles]).then(async(res:any) =>{
      this.varGroup.allSMEs = res;
      console.log(res);
      const userFilter_Connect = "Status eq 'Assigned' or Status eq 'In Progress'";
      await this.pnp.allListItems(this.pnp.moduleIndex.ConnectDB,this.common.qSelect('ConnectDB'),this.common.qExpand('ConnectDB'),[userFilter_Connect]).then((response:any) =>{
        console.log(response);
        this.varGroup.allOpenRequests = response; 
    })
    await this.loadDefaultContent();
      this.loader.hide();
    });
  }
  loadDefaultContent(){
    this.workloadcontainer.clear();
    this.workloadcontainer.createEmbeddedView(this.defaultContent);
  }
  tableColumns = [
    { header: 'Id', field: 'Id' },
    { header: 'Category', field: 'Title' },
    { header: 'Requestor', field: 'Requestor' },
    { header: 'Sourcing Manager', field: 'SourcingManager' },
    { header: 'Supplier Name', field: 'SupplierName' },
    { header: 'Submitted Date', field: 'SubmittedDate' },
    { header: 'Status', field: 'Status' },
  ];
  getOpenRequests(userId:any){
    const openRequests = this.varGroup.allOpenRequests.filter((i:any)=>(i.AssigneeId === userId)).length;
    return openRequests
  }
  viewOpeRequests(item:any){
    this.varGroup.userOpenRequests = [];
    this.workloadcontainer.clear();
    this.workloadcontainer.createEmbeddedView(this.workloadformContent);
    this.varGroup.userName = item.Title;
    this.varGroup.userOpenRequests = this.varGroup.allOpenRequests.filter((i:any)=>(i.AssigneeId === item.UserNameId));
  }
  viewRequestDetails(Items:any){
    this.workloadcontainer.clear();
    const reqForm = this.workloadcontainer.createComponent(RequestformComponent);
    reqForm.instance.mapFormValues(Items);
    reqForm.instance.requestForm.disable();
    reqForm.instance.showSubmitBtn = false;
    reqForm.instance.cancel.subscribe(()=>{
      reqForm?.destroy();
      this.ngOnInit();
    });    
  }
}
