import { CommonModule } from '@angular/common';
import { Component, ElementRef, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenSelectComponent, ZenUserComponent, ZenTextareaComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ZenAttachmentFormDialog } from '../attachmentform/attachmentform.service';
import { ClauselibraryComponent } from '../clauselibrary/clauselibrary.component';

@Component({
  selector: 'app-templates',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule,
    ZenInputComponent,ZenSelectComponent,ZenUserComponent,ZenTextareaComponent,ClauselibraryComponent],
  templateUrl: './templates.component.html',
  styles: ``
})
export class TemplatesComponent {
  @ViewChild('container', {read: ViewContainerRef, static: true}) container!:ViewContainerRef;
  @ViewChild('defaultContent', {read: TemplateRef, static: true}) defaultContent!:TemplateRef<any>;
  @ViewChild('formContent', {read: TemplateRef, static: true}) formContent!:TemplateRef<any>;

  // isExpanded: boolean = false;
  
  public pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  public dialog = inject(ZenConfirmDialog);
  public attachmentDetails = inject(ZenAttachmentFormDialog);
  varGroup:any = {}
  CTLibraryForm: FormGroup = this.common.initFormGroup('CTLibrary');
  tabs = [
    { iconName: 'open', tabButton: 'Template Library'},
    { iconName: 'closed', tabButton: 'Clause Library'},
  ]
  ngOnInit() {
    this.loader.show();
    const userFilter = '';
    this.pnp.allListItems(this.pnp.moduleIndex.CTLibrary,this.common.qSelect('CTLibrary'),this.common.qExpand('CTLibrary'),[userFilter]).then((res:any) =>{
      this.varGroup.allRequests = res;
      this.varGroup.ClauseLibrary = res.filter((i:any) => i.Category == "Clause");
      this.varGroup.TemplateLibrary = res.filter((i:any) => i.Category == "Template");
      this.loadDefaultContent();
      this.initDashboard(res);
      this.loader.hide();
    })
  }
  initDashboard(response:any) {
    const categories = ['Clause', 'Template'];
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
      Category: "Clause",
      OwnerId: this.pnp.currentUser.Id,
      Owner: this.pnp.currentUser.Title
    }
    this.loadRequestForm(newReqValues);
  }
  loadRequestForm(values:any){
    this.CTLibraryForm.reset();
    this.container.clear();
    this.container.createEmbeddedView(this.formContent);
    this.mapFormValues(values);
  }
  mapFormValues(Items: any) {
    if (Items.Id) {
      this.pnp.getListItem(this.pnp.moduleIndex.CTLibrary,Items.Id,this.common.qSelect('CTLibrary'),this.common.qExpand('CTLibrary'))
        .then((res: any) => {
          this.common.patchFormGroup(this.CTLibraryForm,res,'CTLibrary');
        });
    } else {
      this.CTLibraryForm.patchValue(Items);
      this.common.markDirty(this.CTLibraryForm, Object.keys(Items));
    }
  }
  async onSubmit() {
    if (this.CTLibraryForm.invalid) return;
    try {
      this.loader.show();
      let operationPromise: Promise<any>;
      if (!this.CTLibraryForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.CTLibrary, this.CTLibraryForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.CTLibrary, this.CTLibraryForm.value.Id, this.CTLibraryForm);
      }
      await operationPromise;
      this.ngOnInit();
      this.loader.hide();
      this.common.createMsg(this.CTLibraryForm.value.Id ? 'Record updated successfully' : 'Record created successfully');
    } catch (error) {
      this.common.createMsg('Error while creating a record');
      this.loader.hide();
    }
  }
  async onClose() {
    if (this.CTLibraryForm.dirty) {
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
