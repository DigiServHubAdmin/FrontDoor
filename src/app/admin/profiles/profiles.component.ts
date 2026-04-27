import { CommonModule } from '@angular/common';
import { Component, ElementRef, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenUserComponent, ZenSelectComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-profiles',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule,ZenInputComponent,ZenUserComponent,ZenSelectComponent],
  templateUrl: './profiles.component.html',
  styles: ``
})
export class ProfilesComponent {
  @ViewChild('container', {read: ViewContainerRef, static: true}) container!:ViewContainerRef;
  @ViewChild('defaultContent', {read: TemplateRef, static: true}) defaultContent!:TemplateRef<any>;
  @ViewChild('formContent', {read: TemplateRef, static: true}) formContent!:TemplateRef<any>;

  @ViewChild('IndustriesSupportedValue') IndustriesSupportedValue!: ElementRef;
  @ViewChild('IndustriesSupportedValue1') IndustriesSupportedValue1!: ElementRef;
  @ViewChild('EngagementsSupportedValue') EngagementsSupportedValue!: ElementRef;

  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  public dialog = inject(ZenConfirmDialog);
  varGroup:any = {}
  profilesForm: FormGroup = this.common.initFormGroup('Profiles');
  tabs = [
    { iconName: 'open', tabButton: 'Active Users'},
    { iconName: 'closed', tabButton: 'Inactive Users'},
  ]
  ngOnInit() {
    this.loader.show();
    const userFilter = '';
    this.pnp.allListItems(this.pnp.moduleIndex.Profiles,this.common.qSelect('Profiles'),this.common.qExpand('Profiles'),[userFilter]).then((res:any) =>{
      // this.varGroup.PortfolioItems = res;
      console.log(res);
      
      // const profiles = this.common.sortArray(res,)
      this.varGroup.activeProfiles = res.filter((i:any)=>{return i.Status == 'Active'});
      this.varGroup.InactievProfiles = res.filter((i:any)=>{return i.Status !== 'Active'});
      this.loadDefaultContent();
      this.loader.hide();
    })
    this.varGroup.IndustriesSupported = [];
    this.varGroup.EngagementsSupported = [];
  }
  loadDefaultContent(){
    this.container.clear();
    this.container.createEmbeddedView(this.defaultContent);
  }
  createRequest(){
    const newReqValues = {
      Status: "Discover",
    }
    this.loadRequestForm(newReqValues);
  }
  loadRequestForm(values:any){
    this.container.clear();
    this.container.createEmbeddedView(this.formContent);
    this.profilesForm.reset();
    this.mapFormValues(values);
  }
  mapFormValues(Items: any) {
    if (Items.Id) {
      this.pnp.getListItem(this.pnp.moduleIndex.Profiles,Items.Id,this.common.qSelect('Profiles'),this.common.qExpand('Profiles'))
        .then((res: any) => {
          this.common.patchFormGroup(this.profilesForm,res,'Profiles');
          
          this.varGroup.IndustriesSupported = res.IndustriesSupported ? JSON.parse(res.IndustriesSupported) : [];        
          this.varGroup.EngagementsSupported = res.EngagementsSupported ? JSON.parse(res.EngagementsSupported) : [];        
        });
    } else {
      this.profilesForm.patchValue(Items);
      this.common.markDirty(this.profilesForm, Object.keys(Items));
    }
  }
  tableColumns = [
    { header: 'User Name', field: 'UserName' },
    { header: 'Reporting Manager', field: 'ReportingManager' },
    { header: 'Is Super User', field: 'IsSuperUser' },
    { header: 'Is Delivery Leadership', field: 'IsDeliveryLeadership' },
    { header: 'Contracting Party', field: 'IsIndustryLead' },
    { header: 'Is Engagement Lead', field: 'IsEngagementLead' },
    { header: 'Is Engagement Collaborator', field: 'IsEngagementCollaborator' },
  ];
  async onSubmit() {
    if (this.profilesForm.invalid) return;
    try {
      this.loader.show();
      let operationPromise: Promise<any>;
      if (!this.profilesForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.Profiles, this.profilesForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.Profiles, this.profilesForm.value.Id, this.profilesForm);
      }
      await operationPromise;
      this.ngOnInit();
      this.loader.hide();
      this.common.createMsg(this.profilesForm.value.Id ? 'Record updated successfully' : 'Record created successfully');
    } catch (error) {
      this.common.createMsg('Error while creating a record');
      this.loader.hide();
    }
  }
  async onClose() {
    if (this.profilesForm.dirty) {
      const confirmed = await this.dialog.openConfirmDialog();
      if (!confirmed) return;
    }
    this.ngOnInit()
  }

  addTagValue(field:any,fieldvalue:any) {
    this.varGroup[field].push({ value: fieldvalue });
    this.profilesForm.get(field)!.setValue(JSON.stringify(this.varGroup[field]));
    this.common.markDirty(this.profilesForm,[field])
  }
  deleteTag(field:string,Items:string) {
    this.varGroup[field].splice(this.varGroup[field].indexOf(Items), 1);
    this.profilesForm.get(field)!.setValue(JSON.stringify(this.varGroup[field]));
    this.common.markDirty(this.profilesForm,[field])
  }
}
