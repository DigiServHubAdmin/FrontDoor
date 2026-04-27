import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnDestroy, OnInit, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenSelectComponent, ZenUserComponent, ZenTextareaComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RequestformComponent } from '../../shared/ConnectForm/requestform/requestform.component';
import { ChartService } from '../../core/services/chart.service';

@Component({
  selector: 'app-queues',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule,
    ZenInputComponent,ZenSelectComponent,ZenUserComponent,ZenTextareaComponent,RequestformComponent],
  templateUrl: './queues.component.html',
  styles: ``
})
export class QueuesComponent implements OnInit, OnDestroy  {
  @ViewChild('container', {read: ViewContainerRef, static: true}) container!:ViewContainerRef;
  @ViewChild('defaultContentQueue', {read: TemplateRef, static: true}) defaultContentQueue!:TemplateRef<any>;
  @ViewChild('formContent', {read: TemplateRef, static: true}) formContent!:TemplateRef<any>;
  // @ViewChild('requestform', {read: TemplateRef, static: true}) requestform!:TemplateRef<any>;

  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  public dialog = inject(ZenConfirmDialog);
  public chart = inject(ChartService);
  varGroup:any = {}

  ngOnInit() {
    this.loader.show();
    const userFilter = '';
    this.pnp.allListItems(this.pnp.moduleIndex.ConnectDB,this.common.qSelect('ConnectDB'),this.common.qExpand('ConnectDB'),[userFilter]).then(async (res:any) =>{
      this.varGroup.ConnectItems = res;
      this.varGroup.SubStatus = res.map((item:any) => item.SubStatus).filter((value:any, index:number, self:any) => self.indexOf(value) === index);
      this.varGroup.Queues = res.map((item:any) => item.Queue).filter((value:any, index:number, self:any) => self.indexOf(value) === index);
      this.loadDefaultContent();
      // this.chart.hubQueueCharts(this.varGroup.ConnectItems);
      this.loader.hide();
    })
  }
  ngOnDestroy() {
    this.container.clear();
  }
  loadDefaultContent(){
    this.container.clear();
    this.container.createEmbeddedView(this.defaultContentQueue);
    
  }
  viewRequestDetails(Items:any){
    this.container.clear();
    const reqForm = this.container.createComponent(RequestformComponent);
    reqForm.instance.mapFormValues(Items);
    reqForm.instance.requestForm.disable();
    reqForm.instance.showSubmitBtn = false;
    reqForm.instance.cancel.subscribe(()=>{
      reqForm?.destroy();
      this.ngOnInit();
    });    
  }
  loadRequestForm(values:any){
    this.container.clear();
    this.container.createEmbeddedView(this.formContent);

  }
 
  getQueueDetails(QueuesItems:any) {
    this.varGroup.QueueName = QueuesItems;
    // this.varGroup.Grid.legnth = 0;
    this.varGroup.Grid = this.varGroup.ConnectItems.filter(function (item:any) { return item.Queue == QueuesItems });
    this.loadRequestForm(this.varGroup.Grid)
  }
  getCount(QueuesItems:any, SSItem:any) {
    if (QueuesItems && SSItem) {
      return this.varGroup.ConnectItems.filter(function (item:any) {
        return item.Queue == QueuesItems && item.SubStatus == SSItem
      }).length;
    }
    if (!QueuesItems) {
      return this.varGroup.ConnectItems.filter(function (item:any) {
        return item.SubStatus == SSItem
      }).length;
    }
    if (SSItem) {
      return this.varGroup.ConnectItems.filter(function (item:any) {
        return item.Queue == QueuesItems
      }).length;
    }
  }
}
