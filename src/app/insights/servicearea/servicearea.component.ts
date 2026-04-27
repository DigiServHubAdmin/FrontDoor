import { CommonModule } from '@angular/common';
import { Component, ElementRef, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenSelectComponent, ZenUserComponent, ZenTextareaComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-servicearea',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule,
    ZenInputComponent,ZenSelectComponent,ZenUserComponent,ZenTextareaComponent],
  templateUrl: './servicearea.component.html',
  styles: ``
})
export class ServiceareaComponent {
  @ViewChild('container', {read: ViewContainerRef, static: true}) container!:ViewContainerRef;
  @ViewChild('defaultContent', {read: TemplateRef, static: true}) defaultContent!:TemplateRef<any>;
  @ViewChild('formContent', {read: TemplateRef, static: true}) formContent!:TemplateRef<any>;

  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  public dialog = inject(ZenConfirmDialog);
  varGroup:any = {}
  actionLogForm: FormGroup = this.common.initFormGroup('ActionLog');

  ngOnInit() {
    let today = new Date();
    let last =  new Date(today);
    last.setDate(today.getDate() - 90);
    this.varGroup.StartDate = last.toISOString().split('T')[0];
    this.varGroup.EndDate = today.toISOString().split('T')[0];

    this.loader.show();
    const userFilter_Connect = "Status eq 'Completed'";
    this.pnp.allListItems(this.pnp.moduleIndex.ConnectDB, this.common.qSelect('ConnectDB'),this.common.qExpand('ConnectDB'), [userFilter_Connect]).then(async(res:any) =>{
      this.varGroup.ConnectItemsCompleted = res;
      this.RequestsBenchmarking();
      this.cycleTimecal();
      // console.log(res);
      // this.common.CapacityCal(res).then(response =>{
      //   console.log(response);
      // })
      await this.loadDefaultContent();
      this.loader.hide();
    });
  }
  initDashboard(response:any) {
    const categories = ['Announcement', 'Communication','Event'];
    this.varGroup.summaryItems = categories.map(category => ({
      title: category,
      value: response.filter((i:any) => i.AnnouncementType === category).length,
    }));
  }
  loadDefaultContent(){
    this.container.clear();
    this.container.createEmbeddedView(this.defaultContent);
  }
  createRequest(){
    const newReqValues = {
      Status: "Not Started",
    }
    // this.loadRequestForm(newReqValues);
  }
  loadRequestForm(){
    // this.actionLogForm.reset();
    // this.varGroup.Tags = [];
    this.container.clear();
    this.container.createEmbeddedView(this.formContent);
    // this.mapFormValues(values);
  }
  mapFormValues(Items: any) {
    this.varGroup.NewsCastItemDetails = Items;
    // if (Items.Id) {
    //   this.pnp.getListItem(this.pnp.moduleIndex.ActionLog,Items.Id,this.common.qSelect('ActionLog'),this.common.qExpand('ActionLog'))
    //     .then((res: any) => {
    //       this.common.patchFormGroup(this.actionLogForm,res,'ActionLog');
    //     });
    // } else {
    //   this.actionLogForm.patchValue(Items);
    //   this.common.markDirty(this.actionLogForm, Object.keys(Items));
    // }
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
  async onSubmit() {
    if (this.actionLogForm.invalid) return;
    try {
      this.loader.show();
      let operationPromise: Promise<any>;
      if (!this.actionLogForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.ActionLog, this.actionLogForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.ActionLog, this.actionLogForm.value.Id, this.actionLogForm);
      }
      await operationPromise;
      this.ngOnInit();
      this.loader.hide();
      this.common.createMsg(this.actionLogForm.value.Id ? 'Record updated successfully' : 'Record created successfully');
    } catch (error) {
      this.common.createMsg('Error while creating a record');
      this.loader.hide();
    }
  }
  async onClose() {
    if (this.actionLogForm.dirty) {
      const confirmed = await this.dialog.openConfirmDialog();
      if (!confirmed) return;
    }
    this.ngOnInit()
  }
  RequestsBenchmarking1() {
    const response = this.varGroup.ConnectItemsCompleted;
    const avgByReq = [];
    const uniqueReqTypes = [...new Set(response.map((item:any) => item.Category))];
  
    const startDate = this.varGroup.StartDate;
    const endDate = this.varGroup.EndDate;
  
    const responseLength = response.length;
    const uniqueReqTypesLength = uniqueReqTypes.length;
  
    for (let i = 0; i < uniqueReqTypesLength; i++) {
      const reqType = uniqueReqTypes[i];
      let rangeCount = 0;
      let rangeSum = 0;
      let rangeDuration = 0;
      let overallCount = 0;
      let overallSum = 0;
      let overallDuration = 0;
  
      for (let j = 0; j < responseLength; j++) {
        const currentResponse = response[j];
  
        if (currentResponse.Category === reqType) {
          overallCount++;
          overallSum += currentResponse.EffortsInHours;
          overallDuration += currentResponse.Duration;
          console.log(currentResponse.Duration);
          
        }
  
        if (startDate === undefined || endDate === undefined || 
            (currentResponse.Category === reqType && 
             new Date(currentResponse.CompletedDate) >= new Date(startDate) && 
             new Date(currentResponse.CompletedDate) <= new Date(endDate))) {
          rangeCount++;
          rangeSum += currentResponse.EffortsInHours;
          rangeDuration += currentResponse.Duration;
        }
      }
  
      avgByReq.push({
        RequestType: reqType,
        rangeCount,
        rangeSum,
        rangeAvgEfforts: rangeCount ? rangeSum / rangeCount : 0,
        rangeAvgDuration: rangeCount ? rangeDuration / rangeCount : 0,
        overallAvgEfforts: overallCount ? overallSum / overallCount : 0,
        overallAvgCycleTime: overallCount ? overallDuration / overallCount : 0
      });
    }
  
    this.varGroup.RequestsBenchmarking = avgByReq;
    return avgByReq;
  }

  RequestsBenchmarking() {
    const response = this.varGroup.ConnectItemsCompleted
    const _AvgByReq = [];
    const _ReqType = response.map((item:any) => item.Category).filter((value:any, index:number, self:any) => self.indexOf(value) === index);
    for (var i = 0; i < _ReqType.length; i++) {
      var rangeCount = 0;
      var rangeSum = 0;
      var rangeDuration = 0;
      var overallCount = 0;
      var overallSum = 0;
      var overallDuration = 0;

      for (var j = 0; j < response.length; j++) {
        if (response[j].Category == _ReqType[i]) {
          overallCount++;
          overallSum += Number(response[j].EffortsInHours);
          overallDuration += Number(response[j].Duration);
        }
        if (this.varGroup.StartDate == undefined || this.varGroup.EndDate == undefined) {
          rangeCount++;
          rangeSum += Number(response[j].EffortsInHours);
          rangeDuration += Number(response[j].Duration);

        } else {
          if (response[j].Category == _ReqType[i] && (new Date(response[j].CompletedDate) >= new Date(this.varGroup.StartDate) && new Date(response[j].CompletedDate) <= new Date(this.varGroup.EndDate))) {
            rangeCount++;
            rangeSum += Number(response[j].EffortsInHours);
            rangeDuration += Number(response[j].Duration);
          }
        }
      }
      _AvgByReq.push({ 
        RequestType: _ReqType[i], 
        rangeCount: rangeCount, 
        rangeSum: rangeSum, rangeAvgEfforts: rangeSum / rangeCount, 
        rangeAvgDuration: (rangeDuration/24) / rangeCount, 
        overallAvgEfforts: overallSum / overallCount, 
        overallAvgCycleTime: Number((overallDuration/24) / overallCount ).toFixed(2)
      })
    }
    return this.varGroup.RequestsBenchmarking = _AvgByReq;
  }

  cycleTimecal() {
    const response = this.varGroup.ConnectItemsCompleted
    const _AvgByQueue = [];
    const _Queue = response.map((item:any) => item.Queue).filter((value:any, index:number, self:any) => self.indexOf(value) === index);
    for (var i = 0; i < _Queue.length; i++) {
      var overallCount = 0;
      var overallSum = 0;
      var overallDuration = 0;

      var rangeCount = 0;
      var rangeTimeToAssign = 0;
      var rangeTimeToAcknowledge = 0;
      var rangeTimeToComplete = 0;
      var rangeTotalTimeToComplete = 0;
      var rangeDuration = 0;

      for (var j = 0; j < response.length; j++) {
        if (this.varGroup.StartDate == undefined || this.varGroup.EndDate == undefined) {
          rangeCount++;
          rangeTimeToAssign += Math.floor((+new Date(response[j].AssignedDate) - +new Date(response[j].SubmittedDate)) / (1000 * 60 * 60 * 24))
          rangeTimeToAcknowledge += Math.floor((+new Date(response[j].InProgressDate) - +new Date(response[j].AssignedDate)) / (1000 * 60 * 60 * 24))
          rangeTimeToComplete += Math.floor((+new Date(response[j].CompletedDate) - +new Date(response[j].InProgressDate)) / (1000 * 60 * 60 * 24))
          rangeTotalTimeToComplete += Math.floor((+new Date(response[j].CompletedDate) - +new Date(response[j].SubmittedDate)) / (1000 * 60 * 60 * 24))

        } else {
          if (response[j].Queue == _Queue[i] && (new Date(response[j].CompletedDate) >= new Date(this.varGroup.StartDate) && new Date(response[j].CompletedDate) <= new Date(this.varGroup.EndDate))) {
            rangeCount++;
            rangeTimeToAssign += Math.floor((+new Date(response[j].AssignedDate) - +new Date(response[j].SubmittedDate)) / (1000 * 60 * 60 * 24))
            rangeTimeToAcknowledge += Math.floor((+new Date(response[j].InProgressDate) - +new Date(response[j].AssignedDate)) / (1000 * 60 * 60 * 24))
            rangeTimeToComplete += Math.floor((+new Date(response[j].CompletedDate) - +new Date(response[j].InProgressDate)) / (1000 * 60 * 60 * 24))
            rangeTotalTimeToComplete += Math.floor((+new Date(response[j].CompletedDate) - +new Date(response[j].SubmittedDate)) / (1000 * 60 * 60 * 24))
          }
        }
      }
      _AvgByQueue.push({
        Queue: _Queue[i],
        rangeCount: rangeCount,
        rangeAvgTimeToAssign: rangeTimeToAssign / rangeCount,
        rangeAvgTimeToAcknowledge: rangeTimeToAcknowledge / rangeCount,
        rangeAvgTimeToComplete: rangeTimeToComplete / rangeCount,
        rangeAvgTotalTimeToComplete: rangeTotalTimeToComplete / rangeCount,
      })
    }
    return this.varGroup.AvgTimeBenchmarking = _AvgByQueue;
  }
}
