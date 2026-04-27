import { CommonModule } from '@angular/common';
import { Component, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-permissions',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule],
  templateUrl: './permissions.component.html',
  styles: ``
})
export class PermissionsComponent {
  @ViewChild('container', {read: ViewContainerRef, static: true}) container!:ViewContainerRef;
  @ViewChild('defaultContent', {read: TemplateRef, static: true}) defaultContent!:TemplateRef<any>;
  @ViewChild('formContent', {read: TemplateRef, static: true}) formContent!:TemplateRef<any>;
  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  public dialog = inject(ZenConfirmDialog);
  varGroup:any = {}
  // permissionsForm: FormGroup = this.common.initFormGroup('Profiles');

  public ShowSuggestedList: boolean = false;
  public suggestedList: any = [];

  async searchUser($event:any) {
    if (($event) && $event.length >= 3) {
      this.suggestedList = await this.pnp.searchUser($event)
      console.log(this.suggestedList);
    }
  }

  async getUserID(item:any) {
    const ensure = await this.pnp.ensureUser(item);
    this.varGroup.newUserId = ensure.data.Id;
    this.varGroup.newUserName = ensure.data.Title;
    this.varGroup.newUser = ensure.data.Title;
    this.varGroup.newUserLoginName = ensure.data.LoginName;
    this.suggestedList.length = 0;
  }

  showSuggestions(){
    this.ShowSuggestedList = true;
  }
  hideSuggestions(){
    setTimeout(() => {
      this.ShowSuggestedList = false;
    }, 2000);
  }
  ngOnInit() {
    this.loader.show();
    const userFilter = '';
    this.pnp.allSiteGroups().then((groups:any) => {
      this.varGroup.userGroups = groups.filter((item:any) =>{return item.Id });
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
  mapFormValues(Items: any) {
    this.varGroup.newUser = null
    this.varGroup.selectedUserGroups = Items;
    this.userGroupMembers(Items.Id);
  }
  adduser(){
    this.pnp.addUsertoGroup(this.varGroup.selectedUserGroups.Id,this.varGroup.newUserLoginName).then((response:any) =>{
      this.userGroupMembers(this.varGroup.selectedUserGroups.Id);
      this.ngOnInit();
      this.varGroup.newUser = null
    })
  }
  deleteUser(Id:number){
    this.pnp.deleteUserfromGroup(this.varGroup.selectedUserGroups.Id,Id).then((response:any) =>{
      this.userGroupMembers(this.varGroup.selectedUserGroups.Id);
      this.ngOnInit();
    })
  }
  userGroupMembers(Id:number){
    this.pnp.siteGroupUsers(Id).then((response:any) => {
      this.varGroup.userGroupMembers = response;
    })
  }
  tableColumns = [
    { header: 'User Name', field: 'UserName' },
    { header: 'ReportingManager', field: 'ReportingManager' },
    { header: 'IsSuperUser', field: 'IsSuperUser' },
    { header: 'IsDeliveryLeadership', field: 'IsDeliveryLeadership' },
    { header: 'Contracting Party', field: 'IsIndustryLead' },
    { header: 'Lead CCM', field: 'IsEngagementLead' },
    { header: 'Lead CCM', field: 'IsEngagementCollaborator' },
  ];
  async onSubmit() {
    // if (this.profilesForm.invalid) return;
    // try {
    //   this.loader.show();
    //   let operationPromise: Promise<any>;
    //   if (!this.profilesForm.value.Id) {
    //     operationPromise = this.common.addListItem(this.pnp.moduleIndex.Profiles, this.profilesForm);
    //   } else {
    //     operationPromise = this.common.updateListItem(this.pnp.moduleIndex.Profiles, this.profilesForm.value.Id, this.profilesForm);
    //   }
    //   await operationPromise;
    //   this.onClose();
    //   this.loader.hide();
    //   this.common.createMsg(this.profilesForm.value.Id ? 'Record updated successfully' : 'Record created successfully');
    // } catch (error) {
    //   this.common.createMsg('Error while creating a record');
    //   this.loader.hide();
    // }
  }
  async onClose() {
    this.ngOnInit()
  }
}
