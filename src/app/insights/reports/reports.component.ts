import { CommonModule } from '@angular/common';
import { Component, ElementRef, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenSelectComponent, ZenUserComponent, ZenTextareaComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule,
    ZenInputComponent,ZenSelectComponent,ZenUserComponent,ZenTextareaComponent],
  templateUrl: './reports.component.html',
  styles: ``
})
export class ReportsComponent {
  @ViewChild('container', {read: ViewContainerRef, static: true}) container!:ViewContainerRef;
  @ViewChild('defaultContent', {read: TemplateRef, static: true}) defaultContent!:TemplateRef<any>;
  @ViewChild('formContent', {read: TemplateRef, static: true}) formContent!:TemplateRef<any>;

  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  public dialog = inject(ZenConfirmDialog);
  varGroup:any = {};
  tabs = [
    { iconName: 'open', tabButton: 'By Strategic Matters'},
    { iconName: 'open', tabButton: 'By Monthend Matters'},
    { iconName: 'closed', tabButton: 'By Suppliers Having Access To PI'},
    { iconName: 'closed', tabButton: 'By Third-Party Paper'},
  ];
  actionLogForm: FormGroup = this.common.initFormGroup('ActionLog');
  async ngOnInit() {
    this.loader.show();
    const userFilter_Connect = "Status ne 'Completed'";
    await this.pnp.allListItems(this.pnp.moduleIndex.ConnectDB, this.common.qSelect('ConnectDB'),this.common.qExpand('ConnectDB'), [userFilter_Connect]).then(async(res:any) =>{
      this.varGroup.strategicMatter = res.filter((i:any)=>(i.StrategicMatter === "Yes"));
      this.varGroup.monthEndMatters = res.filter((i:any)=>(i.MonthEndMatter === "Yes"));
      this.varGroup.supplierAccessToPI = res.filter((i:any)=>(i.WillSupplierHaveAccessToPI === "Yes"));
      this.varGroup.thirdPartyPaper = res.filter((i:any)=>(i.ThirdPartyPaper === "Yes"));
    });
    await this.loadDefaultContent();
    await this.initDashboard()
    this.loader.hide();
  }
  loadDefaultContent(){
    this.container.clear();
    this.container.createEmbeddedView(this.defaultContent);
  }
  tableColumns = [
    { header: 'Id', field: 'Id' },
    { header: 'Title', field: 'Title' },
    { header: 'Category', field: 'Category' },
    { header: 'Requestor', field: 'Requestor' },
    { header: 'Due Date', field: 'DueDate' },
    { header: 'Supplier Name', field: 'SupplierName' },
    { header: 'Submitted Date', field: 'SubmittedDate' },
    { header: 'Status', field: 'Status' },
  ];

  initDashboard() {
    this.varGroup.summaryItems = [
      {
        title: 'Strategic Matter',
        value: this.varGroup.strategicMatter?.length
      },
      {
        title: 'Month End Matters',
        value: this.varGroup.monthEndMatters?.length
      },
      {
        title: 'Supplier Access To PI',
        value: this.varGroup.supplierAccessToPI?.length
      },  
      {
        title: 'Third-Party Paper',
        value: this.varGroup.thirdPartyPaper?.length
      }
    ];
  }
}
