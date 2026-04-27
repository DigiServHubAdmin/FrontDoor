import { CommonModule } from '@angular/common';
import { Component, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormsModule } from '@angular/forms';
import { RequestformComponent } from '../../shared/ConnectForm/requestform/requestform.component';
import { ZenTaskFormDialog } from '../../shared/taskform/taskform.service';

@Component({
  selector: 'app-qc',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule],
  templateUrl: './qc.component.html',
  styles: ``
})
export class QcComponent {
  @ViewChild('requestsDefaultContent', {read: ViewContainerRef, static: true}) requestsDefaultContent!:ViewContainerRef;
  @ViewChild('requestsFormContent', {read: TemplateRef, static: true}) requestsFormContent!:TemplateRef<any>;
  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  // public taskDetails = inject(ZenTaskFormDialog);
  
  varGroup:any = {};
  // tabs = [
  //   { iconName: 'open', tabButton: 'Active Requests'},
  //   { iconName: 'open', tabButton: 'Active Tasks'},
  //   { iconName: 'closed', tabButton: 'Completed Requests'},
  //   { iconName: 'closed', tabButton: 'Completed Tasks'},
  // ];
  async ngOnInit() {
    this.loader.show();
    const userFilter = "Status eq 'Quality Check'";
    try { 
      await this.pnp.allListItems(this.pnp.moduleIndex.ConnectDB,this.common.qSelect('ConnectDB'),this.common.qExpand('ConnectDB'),[userFilter]).then((res:any) =>{
        this.varGroup.allMyRequests = res;
        this.varGroup.activeMyRequests = res.filter((i:any)=>(i.Status !== "Completed"));
        this.varGroup.completedMyRequests = res.filter((i:any)=>(i.Status == "Completed"));
        this.loadDefaultContent();
        this.initDashboard(res);
        this.loader.hide();
      })
      // await this.loadTasks();
      this.loader.hide();
    } catch (err) {
      this.loader.hide();
    }
    
    this.varGroup.today = new Date().toISOString();
  }
  // loadTasks(){
  //   const userFilterTasks = "AssignedToId eq " + this.pnp.currentUser.Id;
  //   this.pnp.allListItems(this.pnp.moduleIndex.Tasks,this.common.qSelect('Tasks'),this.common.qExpand('Tasks'),[userFilterTasks]).then((res:any) =>{
  //     this.varGroup.allMyTasks = res;
  //     this.varGroup.activeTasks = res.filter((i:any)=>(i.Status !== "Completed"));
  //     this.varGroup.completedTasks = res.filter((i:any)=>(i.Status == "Completed"));
  //   })
  // }
  loadDefaultContent(){
    this.requestsDefaultContent.clear();
    this.requestsDefaultContent.createEmbeddedView(this.requestsFormContent);
  }
  // createRequest(){
  //   const newReqValues = {
  //     Status: "Created",
  //     SubStatus: "Draft",
  //     Queue: "Default",
  //     SubmittedDate: new Date(),
  //     RequestorId: this.pnp.currentUser.Id,
  //     Requestor: this.pnp.currentUser.Title,
  //     Source: "Connect Portal",
  //   }
  //   this.loadRequestForm(newReqValues);
  // }
  loadRequestForm(values:any){
    this.requestsDefaultContent.clear();
    const reqForm = this.requestsDefaultContent.createComponent(RequestformComponent);
    reqForm.instance.mapFormValues(values);
    reqForm.instance.cancel.subscribe(()=>{
      reqForm?.destroy();
      this.ngOnInit();
    })
  }
  initDashboard(response:any) {
    let summary = response.reduce((acc:any, item:any) => {
      acc.total++;
      switch (item.Status) {
        case "Triage":
        case "Assigned":
        case "In Progress":
          acc.inProgress++;
          break;
        case "Completed":
          acc.completed++;
          acc.totalDuration += item.Duration;
          break;
      }
      switch (item.SubStatus) {
        case "On-Hold By Triaging Team":
        case "On-Hold By LegalPro":
          acc.onHold++;
          break;
      }
      return acc;
    }, {
      total: 0,
      inProgress: 0,
      onHold: 0,
      completed: 0,
      totalDuration: 0
    });
    const _avgduration = Math.round(summary.totalDuration / summary.completed)
    let averageDuration = isNaN(_avgduration) ? 0 : Math.round(summary.totalDuration / summary.completed);
    this.varGroup.summaryItems = [
      {
        title: 'Total',
        value: summary.total
      },
      {
        title: 'In Progress',
        value: summary.inProgress
      },
      {
        title: 'On Hold',
        value: summary.onHold
      },
      {
        title: 'Completed',
        value: summary.completed
      },
      {
        title: 'Average Duration',
        value: averageDuration
      }
    ];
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
  // tableColumnsTasks = [
  //   { header: 'Id', field: 'Id' },
  //   { header: 'Task Title', field: 'Title' },
  //   { header: 'Assigned By', field: 'AssignedBy' },
  //   { header: 'Assigned Date', field: 'AssignedDate' },
  //   { header: 'DueDate', field: 'DueDate' },
  //   { header: 'Status', field: 'Status' },
  // ];

  filterDashboards() {
    let filteredItems = this.varGroup.allMyRequests;
    if (this.varGroup.BusinessUnit) {
        filteredItems = filteredItems.filter((i:any) => i.BusinessUnit === this.varGroup.BusinessUnit);
    }
    if (this.varGroup.Category) {
        filteredItems = filteredItems.filter((i:any) => i.Category === this.varGroup.Category);
    }
    this.initDashboard(filteredItems);
  }

  // async viewTaskDetails(Items:any) {
  //   const isSubmitted = await this.taskDetails.pathTaskFormDialog(Items);
  //   if(isSubmitted) this.loadTasks()
  //   console.log(isSubmitted);
  // }
}
