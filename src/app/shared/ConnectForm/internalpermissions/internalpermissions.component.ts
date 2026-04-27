import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { ControlContainer, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PnpService, ZenConfirmDialog, ZenFormComponent, ZenIconComponent, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent, ZenUserComponent } from 'zenith-suite';
import { CommonService } from '../../../core/services/common.service';
import { TriageComponent } from '../triage/triage.component';
import { ZenTasksComponent } from '../../tasks/tasks.component';
import { WordTemplateService } from '../../../core/services/docx.service';
import { InprogressComponent } from '../inprogress/inprogress.component';
import { SmeComponent } from '../sme/sme.component';
import { QualitycheckComponent } from '../qualitycheck/qualitycheck.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-internalpermissions',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ZenFormComponent,
    ZenUserComponent,
    CommonModule,
    ZenInputComponent,
    ZenSelectComponent,
    ZenTextareaComponent,
    ZenIconComponent
  ],
  templateUrl: './internalpermissions.component.html',
  styles: 
  `
  
  `,
  viewProviders:[
    {
      provide:ControlContainer,
      useFactory: () => inject(ControlContainer, {skipSelf: true})
    }
  ]
})
export class InternalpermissionsComponent {
  @Output() cancel = new EventEmitter<any>();
  @ViewChild('additionalInfo',{read:ViewContainerRef, static:true}) additionalInfo!: ViewContainerRef
  @ViewChild('OutcomeSection', {read: TemplateRef, static: true}) OutcomeSection!:TemplateRef<any>;
  private docGenSubscription: Subscription | undefined;
  private pnp = inject(PnpService);
  public common = inject(CommonService);
  varGroup: any = {};
  parentForm = inject(ControlContainer);
  private dialog = inject(ZenConfirmDialog);
  private docGen = inject(WordTemplateService);
  
  get ParentFormGroup() {
    return this.parentForm.control as FormGroup
  }
  InternalPermissionsForm: FormGroup = this.common.initFormGroup('InternalPermissions');
  ngOnInit(){
    this.mapSections();
    if(this.ParentFormGroup.get('Category')!.value === 'Internal Permissions' && this.ParentFormGroup.get('Id')!.value){
      this.loadTDCR();
    }
    if(this.ParentFormGroup.get('Category')!.value === 'Internal Permissions' && !this.ParentFormGroup.get('Id')!.value){
      this.showGuidelines();
    }
    this.docGenSubscription = this.common.docGen$.subscribe((value) =>{
      this.loadOutCome();
    })
  }
  ngOnDestroy() {
    // Unsubscribe to avoid memory leaks
    if (this.docGenSubscription) {
      this.docGenSubscription.unsubscribe();
    }
  }
  async showGuidelines(){

    const welcomeMsg = `
    <p>Welcome to FrontDoor.</p>
    <p>Before you get started, please keep the following in mind to ensure the best experience.</p>
    <p>Requests for up to three PDF chapters (or a reasonable equivalent) may be expedited by Digital Archives, without a permissions license, to assist customers awaiting backorders.</p>
    <ul>
      <li>For expedited requests, complete the blue section only below.</li>
    </ul>
    <p>If more than three chapters of content are required to assist customers, Digital Archives will work with Permissions to obtain an electronic license agreement. Once the license agreement has been fully executed, Digital Archives will release the requested files.</p>
    <ul>
      <li>For special requests, the blue and green sections below must be completed</li>
    </ul>
    <p>Email the  Content Release Form to DBQ_Archive@digiservhub.com for processing. Copy permissions@digiservhub.com and the Learning Solutions Program Manager (if applicable).</p>
    <p>Thank you, and have a great day. </p>  
    `
    const confirmed = await this.dialog.openConfirmDialog(true,welcomeMsg);
    this.cancel.emit();
  }
  loadTDCR(){
    const userFilter = `ParentID eq ${this.ParentFormGroup.get('Id')!.value}`;
    this.pnp.allListItems(this.pnp.moduleIndex.InternalPermissions,this.common.qSelect('InternalPermissions'),this.common.qExpand('InternalPermissions'),[userFilter])
    .then((res: any) => {
      if(res.length>0) this.common.patchChildFormGroup(this.InternalPermissionsForm,res[0],'InternalPermissions');
     });
  }
  async onSubmit(data?:any) {
    if (this.InternalPermissionsForm.invalid) return;
    try {
      if(data.Id && data.Category === 'Internal Permissions'){
        const updatedValues ={
          ParentID: data.Id,
          Title: data.Title,
          DueDate: data.DueDate,
        }
        await this.InternalPermissionsForm.patchValue(updatedValues);
        await this.common.markDirty(this.InternalPermissionsForm,Object.keys(updatedValues));
      }
      let operationPromise: Promise<any>;
      if (!this.InternalPermissionsForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.InternalPermissions, this.InternalPermissionsForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.InternalPermissions, this.InternalPermissionsForm.value.Id, this.InternalPermissionsForm);
      }
      await operationPromise
    } catch (error) {
      this.common.createMsg('Error while creating a InternalPermissionsForm', );
      console.log(error);
    }
  }

  mapSections(){
    this.additionalInfo.clear();


    // if(this.requestForm.get('Status')!.value === 'Triage' && this.requestForm.get('SubStatus')!.value === 'Acknowledged By Triage' && this.requestForm.value.Category === 'Contract Management'){
    //   this.varGroup.tasks = this.additionalInfo.createComponent(ZenTasksComponent);
    // }


    if(this.common.statusArray.indexOf(this.ParentFormGroup.get('Status')!.value)>=4){
      this.varGroup.tasks1 = this.additionalInfo.createComponent(ZenTasksComponent);
    }

    // if(this.ParentFormGroup.get('Status')!.value === 'In Progress' && this.ParentFormGroup.get('SubStatus')!.value === 'Review In Progress'){
    //   console.log('Created');
    //   this.varGroup.tasks1 = this.additionalInfo.createComponent(ZenTasksComponent);
    // }
    // if(this.common.statusArray.indexOf(this.ParentFormGroup.get('Status')!.value)>=4){
    //   this.varGroup.qualitycheck = this.additionalInfo.createComponent(QualitycheckComponent);
    // }
  }
  loadOutCome(){
    if(this.common.statusArray.indexOf(this.ParentFormGroup.get('Status')!.value)>=4){
      this.varGroup.outcome = this.additionalInfo.createEmbeddedView(this.OutcomeSection);
    }
  }
  generateDoc(){
    let url = ''
    const url_ElectronicUse = "https://digiservhub.sharepoint.com/sites/FrontDoor/Shared%20Documents/Accepted%20-%20Educational%20Electronic%20License%20-%20No%20Fee%202024.docx" 
    const url_Photocopy = "https://digiservhub.sharepoint.com/sites/FrontDoor/Shared%20Documents/Educational%20Photocopy%20print%20no%20fee%202024.docx"
    if (this.InternalPermissionsForm.value.Template === 'Educational Electronic Use - No Fee') {
      url = url_ElectronicUse
    }
    if (this.InternalPermissionsForm.value.Template === 'Photocopy Duplication Use') {
      url = url_Photocopy
    }
    
    const data = this.InternalPermissionsForm.value;
    this.docGen.generateDocument("ConnectDB",data,url).then((res:any)=>{

      
    });
  }
}
