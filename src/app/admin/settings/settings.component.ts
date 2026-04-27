import { CommonModule } from '@angular/common';
import { Component, ElementRef, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenSelectComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule,ZenInputComponent,ZenSelectComponent],
  templateUrl: './settings.component.html',
  styles: ``
})
export class SettingsComponent {
  @ViewChild('container', {read: ViewContainerRef, static: true}) container!:ViewContainerRef;
  @ViewChild('defaultContent', {read: TemplateRef, static: true}) defaultContent!:TemplateRef<any>;
  @ViewChild('formContent', {read: TemplateRef, static: true}) formContent!:TemplateRef<any>;

  @ViewChild('DependencyField') DependencyField!: ElementRef;
  @ViewChild('DependencyFieldValue') DependencyFieldValue!: ElementRef;
  @ViewChild('Value') Value!: ElementRef;

  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  public dialog = inject(ZenConfirmDialog);
  varGroup:any = {}
  dropdownForm: FormGroup = this.common.initFormGroup('DDCollection');
  // tabs = [
  //   { iconName: 'open', tabButton: 'Active Users'},
  //   { iconName: 'closed', tabButton: 'Inactive Users'},
  // ]
  ngOnInit() {
    this.loader.show();
    const userFilter = '';
    this.pnp.allListItems(this.pnp.moduleIndex.DDCollection,[],[],[userFilter]).then((res:any) =>{
      this.varGroup.DropdownItems = res;
      this.varGroup.DependencyFieldList = res.map((item:any) => item.Title).filter((value:any, index:number, self:any) => self.indexOf(value) === index);
      this.loadDefaultContent();
      this.loader.hide();
    })
  }
  loadDefaultContent(){
    this.container.clear();
    this.container.createEmbeddedView(this.defaultContent);
  }
  createRequest(){
    const newReqValues = {
      Title: "",
    }
    this.loadRequestForm(newReqValues);
  }
  loadRequestForm(values:any){
    this.dropdownForm.reset();
    this.varGroup.Tags = [];
    this.container.clear();
    this.container.createEmbeddedView(this.formContent);
    this.mapFormValues(values);
  }
  mapFormValues(Items: any) {
    if (Items.Id) {
      this.pnp.getListItem(this.pnp.moduleIndex.DDCollection,Items.Id,this.common.qSelect('DDCollection'),this.common.qExpand('DDCollection'))
        .then((res: any) => {
          this.common.patchFormGroup(this.dropdownForm,res,'DDCollection');
          this.varGroup.Tags = res.Collection ? JSON.parse(res.Collection) : []; 
        });
    } else {
      this.dropdownForm.patchValue(Items);
      this.common.markDirty(this.dropdownForm, Object.keys(Items));
    }
  }
  // tableColumns = [
  //   { header: 'User Name', field: 'UserName' },
  //   { header: 'ReportingManager', field: 'ReportingManager' },
  //   { header: 'IsSuperUser', field: 'IsSuperUser' },
  //   { header: 'IsDeliveryLeadership', field: 'IsDeliveryLeadership' },
  //   { header: 'Contracting Party', field: 'IsIndustryLead' },
  //   { header: 'Lead CCM', field: 'IsEngagementLead' },
  //   { header: 'Lead CCM', field: 'IsEngagementCollaborator' },
  // ];
  async onSubmit() {
    if (this.dropdownForm.invalid) return;
    try {
      this.loader.show();
      let operationPromise: Promise<any>;
      if (!this.dropdownForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.DDCollection, this.dropdownForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.DDCollection, this.dropdownForm.value.Id, this.dropdownForm);
      }
      await operationPromise;
      this.ngOnInit();
      this.loader.hide();
      this.common.createMsg(this.dropdownForm.value.Id ? 'Record updated successfully' : 'Record created successfully');
    } catch (error) {
      this.common.createMsg('Error while creating a record');
      this.loader.hide();
    }
  }
  async onClose() {
    if (this.dropdownForm.dirty) {
      const confirmed = await this.dialog.openConfirmDialog();
      if (!confirmed) return;
    }
    this.ngOnInit()
  }

  addTag() {
    console.log(this.Value);
    
    this.varGroup.Tags.push({ value: this.Value.nativeElement.value, condition: this.DependencyFieldValue.nativeElement.value })
    this.Value.nativeElement.value = ''
    // this.dropdownForm.patchValue({
    //   Value: null,
    // });
    this.dropdownForm.get('Collection')!.setValue(JSON.stringify(this.varGroup.Tags));
    this.common.markDirty(this.dropdownForm,['Collection'])
  }
  deleteTag(Items:any) {
    this.varGroup.Tags.splice(this.varGroup.Tags.indexOf(Items), 1);
    this.dropdownForm.get('Collection')!.setValue(JSON.stringify(this.varGroup.Tags));
    this.common.markDirty(this.dropdownForm,['Collection'])
  }
  getDependencyFieldValue(value:any) {
    this.varGroup.DependencyFieldValueList = JSON.parse(this.varGroup.DropdownItems.find((i:any) => i.Title == value).Collection);
  }
}
