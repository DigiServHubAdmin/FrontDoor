import { CommonModule } from '@angular/common';
import { Component, ElementRef, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenSelectComponent, ZenUserComponent, ZenTextareaComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ZenChatComponent } from '../chat/chat.component';

@Component({
  selector: 'app-forum',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule,
    ZenInputComponent,ZenSelectComponent,ZenUserComponent,ZenTextareaComponent,ZenChatComponent],
  templateUrl: './forum.component.html',
  styles: ``
})
export class ForumComponent {
  @ViewChild('container', {read: ViewContainerRef, static: true}) container!:ViewContainerRef;
  @ViewChild('defaultContent', {read: TemplateRef, static: true}) defaultContent!:TemplateRef<any>;
  @ViewChild('formContent', {read: TemplateRef, static: true}) formContent!:TemplateRef<any>;

  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  public dialog = inject(ZenConfirmDialog);
  varGroup:any = {}
  forumForm: FormGroup = this.common.initFormGroup('Forum');
  // tabs = [
  //   { iconName: 'open', tabButton: 'All Posts'},
  //   { iconName: 'closed', tabButton: 'My Posts'},
  // ]
  ngOnInit() {
    this.loader.show();
    const userFilter = '';
    this.pnp.allListItems(this.pnp.moduleIndex.Forums,this.common.qSelect('Forum'),this.common.qExpand('Forum'),[userFilter]).then((res:any) =>{
      console.log(res);
      
      this.varGroup.ForumItems =  res;
      this.varGroup.MyForumItems =  res;
      if(this.varGroup.ForumItems.length>0){
        for(var i=0; i<this.varGroup.ForumItems.length; i++){
          this.varGroup.ForumItems[i].Tags= JSON.parse(this.varGroup.ForumItems[i].Tags);
        }
      }
      this.loadDefaultContent();
      // this.initDashboard(res);
      this.loader.hide();
    })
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
    this.forumForm.reset();
    this.varGroup.Tags = [];
    this.container.clear();
    this.container.createEmbeddedView(this.formContent);
    this.mapFormValues(values);
  }
  mapFormValues(Items: any) {
    // this.varGroup.ForumItemDetails = Items;
    if (Items.Id) {
      this.pnp.getListItem(this.pnp.moduleIndex.Forums,Items.Id,this.common.qSelect('Forum'),this.common.qExpand('Forum'))
        .then((res: any) => {
          this.common.patchFormGroup(this.forumForm,res,'Forum');
        });
    } else {
      this.forumForm.patchValue(Items);
      this.common.markDirty(this.forumForm, Object.keys(Items));
    }
  }

  async onSubmit() {
    if (this.forumForm.invalid) return;
    try {
      this.loader.show();
      let operationPromise: Promise<any>;
      if (!this.forumForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.Forums, this.forumForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.Forums, this.forumForm.value.Id, this.forumForm);
      }
      await operationPromise;
      this.ngOnInit();
      this.loader.hide();
      this.common.createMsg(this.forumForm.value.Id ? 'Record updated successfully' : 'Record created successfully');
    } catch (error) {
      this.common.createMsg('Error while creating a record');
      this.loader.hide();
    }
  }
  async onClose() {
    if (this.forumForm.dirty) {
      const confirmed = await this.dialog.openConfirmDialog();
      if (!confirmed) return;
    }
    this.ngOnInit()
  }
}
