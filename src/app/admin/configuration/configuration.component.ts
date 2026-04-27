import { CommonModule } from '@angular/common';
import { Component, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppConfig } from '../../core/config'
import { DatabaseService } from '../../core/models/db';

@Component({
  selector: 'app-configuration',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule,ZenInputComponent,ZenSelectComponent,ZenTextareaComponent],
  templateUrl: './configuration.component.html',
  styles: ``
})
export class ConfigurationComponent {
  @ViewChild('container', {read: ViewContainerRef, static: true}) container!:ViewContainerRef;
  @ViewChild('defaultContent', {read: TemplateRef, static: true}) defaultContent!:TemplateRef<any>;
  @ViewChild('formContent', {read: TemplateRef, static: true}) formContent!:TemplateRef<any>;
  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  public dialog = inject(ZenConfirmDialog);
  private db = inject(DatabaseService);
  varGroup:any = {}
  moduleForm: FormGroup = this.common.initFormGroup('IListTemplate');
  constructor(){
    this.varGroup.SPLists = [];
    this.varGroup.NFLists = [];
  }
  tabs = [
    { iconName: 'open', tabButton: 'Modules'},
    { iconName: 'closed', tabButton: 'Groups'},
  ]
  ngOnInit() {
    this.loader.show();
    AppConfig.listNames.forEach(async (item) => {
      const isAvailable = await this.pnp.moduleInfo.find(i => {return i.Title == item});
      if(isAvailable){
        this.varGroup.SPLists.push(isAvailable)
      } else {
        this.varGroup.NFLists.push(item)
      }
      this.loadDefaultContent();
      this.loader.hide();
    });
  }
  loadDefaultContent(){
    this.container.clear();
    this.container.createEmbeddedView(this.defaultContent);
  }

  loadRequestForm(values:any){
    this.container.clear();
    this.container.createEmbeddedView(this.formContent);
    this.mapFormValues(values);
  }
  async mapFormValues(Items: any) {
    this.moduleForm.reset();
    this.varGroup.SPListFields = [];
    this.varGroup.DBListFields = [];
    this.common.patchFormGroup(this.moduleForm,Items,'IListTemplate');
    this.varGroup.SPListAllFields = await this.pnp.getListFields(Items.Id);
    const _DBListFields = this.db.getDbData(Items.Title);
    _DBListFields?.forEach(async (item) => {
      const isAvailable = await this.varGroup.SPListAllFields.find((i:any) => {return i.InternalName == item.InternalName});
      if(isAvailable){
        this.varGroup.SPListFields.push(isAvailable)
      } else {
        this.varGroup.DBListFields.push(item)
      }
    }) 
  }
  createListFields(){
    this.common.createFields(this.moduleForm.value.Title,this.moduleForm.value.Id,this.varGroup.SPListAllFields)
  }
  createSPList(listName:any){
    this.loader.show();
    this.pnp.createList(listName).then(async (res:any) => {
      await this.pnp.spLists();
      await this.ngOnInit();
    })
    this.loader.hide();
  }
  tableColumns = [
    { header: 'Module Name', field: 'Title' },
    { header: 'Is Hidden', field: 'Hidden' },
    { header: 'Is Private', field: 'IsPrivate' },
    { header: 'Item Count', field: 'ItemCount' },
    { header: 'ID', field: 'Id' },
  ];
  tableColumns1 = [
    { header: 'Name', field: 'Title' },
    { header: 'Internal Name', field: 'InternalName' },
    { header: 'Field Type', field: 'TypeDisplayName' },
  ];
  async onSubmit() {
    if (this.moduleForm.invalid) return;
    try {
      this.loader.show();
      let operationPromise: Promise<any>;
      if (!this.moduleForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.Profiles, this.moduleForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.Profiles, this.moduleForm.value.Id, this.moduleForm);
      }
      await operationPromise;
      this.ngOnInit();
      this.loader.hide();
      this.common.createMsg(this.moduleForm.value.Id ? 'Record updated successfully' : 'Record created successfully');
    } catch (error) {
      this.common.createMsg('Error while creating a record');
      this.loader.hide();
    }
  }
  async onClose() {
    if (this.moduleForm.dirty) {
      const confirmed = await this.dialog.openConfirmDialog();
      if (!confirmed) return;
    }
    this.ngOnInit()
  }
}
