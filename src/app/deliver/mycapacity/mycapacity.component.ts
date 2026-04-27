import { CommonModule } from '@angular/common';
import { Component, ElementRef, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenSelectComponent, ZenUserComponent, ZenTextareaComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-mycapacity',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule,
    ZenInputComponent,ZenSelectComponent,ZenUserComponent,ZenTextareaComponent],
  templateUrl: './mycapacity.component.html',
  styles: ``
})
export class MycapacityComponent {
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
    this.loader.show();
    const userFilter_Connect = "Status eq 'Completed'";
    this.pnp.allListItems(this.pnp.moduleIndex.ConnectDB, this.common.qSelect('ConnectDB'),this.common.qExpand('ConnectDB'), [userFilter_Connect]).then(async(res:any) =>{
      this.common.CapacityCal(res).then(response =>{
        this.varGroup.ConnectItems = response.filter((item:any) => (item.Name === this.pnp.currentUser.Title));
      })
      await this.loadDefaultContent();
      this.loader.hide();
    });
    
    const currentDate = new Date(); // Get the current date
    const currentDay = currentDate.getDay(); // Get the current day (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
    const diffMonday = currentDay === 0 ? -6 : 1 - currentDay; // Calculate the difference to Monday
    const diffFriday = currentDay === 5 ? 0 : 5 - currentDay; // Calculate the difference to Friday
    const monday = new Date(currentDate); // Create a new date object
    monday.setDate(currentDate.getDate() + diffMonday); // Set it to Monday of the current week
    const friday = new Date(monday); // Create another new date object based on Monday
    friday.setDate(monday.getDate() + 4); // Set it to Friday of the current week

    this.varGroup.dtRangeFrom = monday.toISOString().substring(0,10);
    this.varGroup.dtRangeTo = friday.toISOString().substring(0,10);

  }
  loadDefaultContent(){
    this.container.clear();
    this.container.createEmbeddedView(this.defaultContent);
  }
  loadRequestForm(){
    this.container.clear();
    this.container.createEmbeddedView(this.formContent);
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

}
