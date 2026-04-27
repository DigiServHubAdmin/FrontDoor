import { CommonModule } from '@angular/common';
import { Component, ElementRef, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenSelectComponent, ZenUserComponent, ZenTextareaComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
declare var $: any;

@Component({
  selector: 'app-bulletin',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule,
    ZenInputComponent,ZenSelectComponent,ZenUserComponent,ZenTextareaComponent],
  templateUrl: './bulletin.component.html',
  styles: 
  `
  .lexCard-title {
    font-weight: 700;
    font-size: 1.3rem;
    color: #117498;
    margin: 0;
    padding-bottom: 0.5rem;
}

.card-body {
    padding: .5rem !important;
    line-height: 1.1 !important;

}
.bulletinBody {
    width: 100%;
    padding-left: 0px;
    word-break: break-word;
    overflow: hidden;
    -webkit-line-clamp: 10;
    -webkit-box-orient: vertical;
    text-overflow: ellipsis;
    line-height: 1.2rem;
    display: -webkit-box;
  }
  .lexCard {
    background: white;
    height: 100%;
    position: relative;
    border: none;
    border-radius: 10px !important;
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.2), 0 3px 10px 0 rgba(0, 0, 0, 0.19) !important;
    border: 2px;
    -webkit-transition: all 0.3s ease-in-out;
    -o-transition: all 0.3s ease-in-out;
    transition: all 0.3s ease-in-out;
    z-index: 10;

    &:hover {
        -webkit-transform: translateY(-5px);
        -ms-transform: translateY(-15px);
        -o-transform: translateY(-15px);
        transform: translateY(-15px);
        box-shadow: 0 1rem 1.5rem rgba(0, 0, 0, .15);
        cursor: pointer;
    }

    .lexCard-icon {
        font-size: xx-large;
        margin-bottom: 8px;
        position: relative;
        top: 0;
    }

    .lexCard-title {
        font-weight: 700;
        font-size: 1.2rem;
        color: #117498;
        margin: 0;
        padding-bottom: 0.5rem;
    }

    p {
        color: #117498;
        font-size: 0.9rem;
    }

}













  `
})
export class BulletinComponent {
  @ViewChild('container', {read: ViewContainerRef, static: true}) container!:ViewContainerRef;
  @ViewChild('defaultContent', {read: TemplateRef, static: true}) defaultContent!:TemplateRef<any>;
  // @ViewChild('formContent', {read: TemplateRef, static: true}) formContent!:TemplateRef<any>;

  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  public dialog = inject(ZenConfirmDialog);
  varGroup:any = {}
  actionLogForm: FormGroup = this.common.initFormGroup('ActionLog');
  tabs = [
    { iconName: 'open', tabButton: 'Action Log'},
    { iconName: 'closed', tabButton: 'Completed Action Log'},
  ]

  // constructor(private elementRef: ElementRef) { }
  ngOnInit() {
    this.loader.show();
    const userFilter = '';
    this.pnp.allListItems(this.pnp.moduleIndex.Bulletin,this.common.qSelect('Bulletin'),this.common.qExpand('Bulletin'),[userFilter]).then((res:any) =>{
      console.log(res);
      this.varGroup.activeBulletins = res;
      this.loadDefaultContent();
      this.initDashboard(res);
      this.loader.hide();
    })
    this.varGroup.NewsCastItemDetails = [];




    
    
    
    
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
    this.loadRequestForm(newReqValues);
  }
  loadRequestForm(values:any){
    this.actionLogForm.reset();
    this.varGroup.Tags = [];
    // this.container.clear();
    // this.container.createEmbeddedView(this.formContent);
    this.mapFormValues(values);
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
    { header: 'AccountName', field: 'AccountName' },
    { header: 'Meeting', field: 'Title' },
    { header: 'Owner', field: 'Owner' },
    { header: 'DateRaised', field: 'DateRaised' },
    { header: 'Status', field: 'Status' }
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
}
