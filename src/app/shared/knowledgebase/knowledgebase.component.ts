import { CommonModule } from '@angular/common';
import { Component, ElementRef, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenSelectComponent, ZenUserComponent, ZenTextareaComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ZenAttachmentFormDialog } from '../attachmentform/attachmentform.service';

@Component({
  selector: 'app-knowledgebase',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule,
    ZenInputComponent,ZenSelectComponent,ZenUserComponent,ZenTextareaComponent],
  templateUrl: './knowledgebase.component.html',
  styles: 
  `
  .minHeight {
    height:700px !important;
  };
  
  
  
@import url(https://fonts.googleapis.com/css?family=Pacifico);

.style-1 {
  font-family: "Pacifico", sans-serif;
  text-transform: none!important;
  // font-weight: 600;
  // font-size: xxx-large;
}

  

.intro-image {
      position: absolute;
      opacity: .25;
      right: 0;
      top: 0;
      height: 300px;
      z-index: 10;

      @media (min-width: 768px) {
          display: inherit;
          height: 400px;
          opacity: 0.5;
      }

      @media (min-width: 992px) {
          opacity: .8;
      }
}










  `
})
export class KnowledgebaseComponent {
  @ViewChild('container', {read: ViewContainerRef, static: true}) container!:ViewContainerRef;
  @ViewChild('defaultContent', {read: TemplateRef, static: true}) defaultContent!:TemplateRef<any>;
  @ViewChild('formContent', {read: TemplateRef, static: true}) formContent!:TemplateRef<any>;
  @ViewChild('knowledgeArticle', {read: TemplateRef, static: true}) knowledgeArticle!:TemplateRef<any>;

  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  public dialog = inject(ZenConfirmDialog);
  varGroup:any = {};
  viewDetails:any[] = [];
  showCategory: boolean = true ;
  
  public attachmentDetails = inject(ZenAttachmentFormDialog);
  knowledgeHubForm: FormGroup = this.common.initFormGroup('KnowledgeHub');
  tabs = [
    { iconName: 'open', tabButton: 'FAQs'},
    { iconName: 'closed', tabButton: 'QRGs'},
    { iconName: 'closed', tabButton: 'Knolwdge Articles'},
    { iconName: 'closed', tabButton: 'Job Aids'},
    { iconName: 'closed', tabButton: 'How To Videos'},
  ]
  ngOnInit() {
    this.varGroup.allRequests = [];
    this.loader.show();
    const userFilter = '';
    this.pnp.allListItems(this.pnp.moduleIndex.KnowledgeHub,this.common.qSelect('KnowledgeHub'),this.common.qExpand('KnowledgeHub'),[userFilter]).then((response:any) =>{
      console.log(response);
      this.varGroup.allRequests = response;
      this.varGroup.FAQs = response.filter((i:any) => i.Category == "FAQs");
      this.varGroup.QuickReferenceGuide = response.filter((i:any) => i.Category == "QuickReferenceGuide");
      this.varGroup.KnowledgeArticle = response.filter((i:any) => i.Category == "KnowledgeArticle");
      this.varGroup.JobAids = response.filter((i:any) => i.Category == "JobAids");
      this.varGroup.HowToVideos = response.filter((i:any) => i.Category == "HowToVideos");
      this.loadDefaultContent();
      this.initDashboard(response);
      this.loader.hide();
    })

    this.varGroup.AgreementType = "";
  }
  viewSelectedDetails(name:string){
    const details = this.varGroup.allRequests.filter((i:any) => i.Category === name);
    console.log(details);
    this.viewDetails = details;
  }
  inputFocused(){
    this.showCategory = false;
    this.viewDetails = this.varGroup.allRequests;
    console.log('Focused');
  }

  inputBlurred(){
    this.showCategory = true;
    this.viewDetails = [];
    console.log('Blurred');
  }
  initDashboard(response:any) {
    const categories = ['FAQs', 'QuickReferenceGuide','KnowledgeArticle','JobAids','HowToVideos'];
    this.varGroup.summaryItems = categories.map(category => ({
      title: category,
      value: response.filter((i:any) => i.Category === category).length,
    }));
  }
  loadDefaultContent(){
    this.container.clear();
    this.container.createEmbeddedView(this.defaultContent);
  }
  createRequest(){
    const newReqValues = {
      Category: "FAQs",
      OwnerId: this.pnp.currentUser.Id,
      Owner: this.pnp.currentUser.Title
    }
    this.loadRequestForm(newReqValues);
  }
  loadRequestForm(values:any){
    this.knowledgeHubForm.reset();
    this.container.clear();
    this.container.createEmbeddedView(this.formContent);
    this.mapFormValues(values);
  }
  viewKnowledgeArticle(values:any){
    this.container.clear();
    this.container.createEmbeddedView(this.knowledgeArticle);
    this.mapFormValues(values);
  }
  mapFormValues(Items: any) {
    if (Items.Id) {
      this.pnp.getListItem(this.pnp.moduleIndex.KnowledgeHub,Items.Id,this.common.qSelect('KnowledgeHub'),this.common.qExpand('KnowledgeHub'))
        .then((res: any) => {
          this.common.patchFormGroup(this.knowledgeHubForm,res,'KnowledgeHub');
        });
    } else {
      this.knowledgeHubForm.patchValue(Items);
      this.common.markDirty(this.knowledgeHubForm, Object.keys(Items));
    }
  }

  async onSubmit() {
    if (this.knowledgeHubForm.invalid) return;
    try {
      this.loader.show();
      let operationPromise: Promise<any>;
      if (!this.knowledgeHubForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.KnowledgeHub, this.knowledgeHubForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.KnowledgeHub, this.knowledgeHubForm.value.Id, this.knowledgeHubForm);
      }
      await operationPromise;
      this.ngOnInit();
      this.loader.hide();
      this.common.createMsg(this.knowledgeHubForm.value.Id ? 'Record updated successfully' : 'Record created successfully');
    } catch (error) {
      this.common.createMsg('Error while creating a record');
      this.loader.hide();
    }
  }
  async onClose() {
    if (this.knowledgeHubForm.dirty) {
      const confirmed = await this.dialog.openConfirmDialog();
      if (!confirmed) return;
    }
    this.ngOnInit()
  }

  updateViewCount(Items:any) {
    this.pnp.updateListItem(this.pnp.moduleIndex.KnowledgeHub, Items.Id, { ViewCount: Items.ViewCount + 1 })
  }
  async viewAttachmentDetails() {
    const isSubmitted = await this.attachmentDetails.openConfirmDialog();
    // if(isSubmitted) this.loadTasks(Items.ParentID)
  }
}
