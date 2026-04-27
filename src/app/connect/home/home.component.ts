import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LoaderService, PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent } from 'zenith-suite';
import { SharedModule } from '../../shared/shared.module';
import { CommonService } from '../../core/services/common.service';
import { ZenChatComponent } from '../../shared/chat/chat.component';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
declare var $: any;

@Component({
  selector: 'connect-home',
  standalone: true,
  imports: [RouterLink,ZenIconComponent,CommonModule,SharedModule,PipesModule,ZenChatComponent,ZenContentcardComponent,FormsModule,ZenIconComponent,ReactiveFormsModule],
  templateUrl: './home.component.html',
  styles: 
  `
  .bts {
  display: flex;              /* Use flexbox layout */
  justify-content: center;    /* Center horizontally */
  align-items: center;        /* Center vertically */
  // height: 100vh;              /* Full viewport height, adjust as needed */
  // width: 100%;                /* Full width, adjust as needed */
  }
  .container img {
  max-width: 100%;            /* Ensure the image fits within the div */
  max-height: 100%;           /* Ensure the image fits within the div */
  }

  `
})
export class HomeComponent {
  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader = inject(LoaderService);
  private router = inject(Router);
  ItemDetails:any=[];
  varGroup:any = {};
  FeedbackForm: FormGroup = this.common.initFormGroup('Feedback');
  isExpanded: boolean = false;
  ve: any = [];
  ngOnInit(){
    this.varGroup.FeedbackRequired = []
    this.loader.show();
    const userFilter = "RequestorId eq " + this.pnp.currentUser.Id;
    this.pnp.allListItems(this.pnp.moduleIndex.ConnectDB,this.common.qSelect('ConnectDB'),this.common.qExpand('ConnectDB'),[userFilter]).then((res:any) =>{
      this.varGroup.ConnectItemsActive = res.filter((i:any) => i.Status !== "Completed");
      this.varGroup.FeedbackRequired = res.filter((i:any) => (i.Status == "Completed" && i.SubStatus == "Completed" && i.AssigneeId && !i.FeedbackID));
      this.loader.hide();
    })
  }

  toggleWindow() {
    this.isExpanded = !this.isExpanded;
  }
  createRequest(){
    this.router.navigate(['/Connect/MyRequests'],{queryParams:{initReq:true}});
  }
  mapMessages(Items:any) {
    this.ItemDetails = Items;
    // this._commonService.patchFormGroup(this.PortalForm,Items,"Connect");
  }
  clearFeedbackForm() {
    this.ve.Timeliness = null;
    this.ve.Quality = null;
    this.ve.Knowledge = null;
    this.ve.Collaboration = null;
    this.ve.OverallSatisfaction = null;
    this.ve.Comments = null;
  }

  viewFeedbackForm(item:any){
    console.log(item);
    const updatedValues = {
      ParentID: item.Id,
      Title: item.Title,
      RequestorId: item.RequestorId,
      LegalProId: item.AssigneeId,

      // Timeliness: this.ve.Timeliness,
      // Quality: this.ve.Quality,
      // Knowledge: this.ve.Knowledge,
      // Collaboration: this.ve.Collaboration,
      // OverallSatisfaction: this.ve.OverallSatisfaction,
      // Comments: this.ve.Comments,
      // Status: "Completed",
      // SubStatus: "Completed"
    }
    this.FeedbackForm.reset();
    this.common.patchFormGroup(this.FeedbackForm,updatedValues,'Feedback');
    this.common.markDirty(this.FeedbackForm,Object.keys(updatedValues));
  }
  async submitFeedback() {
    if (this.FeedbackForm.invalid) return;
    try {
      this.loader.show();
      let operationPromise: Promise<any>;
      if (!this.FeedbackForm.value.Id) {
        operationPromise = this.common.addListItem(this.pnp.moduleIndex.Feedback, this.FeedbackForm);
      } else {
        operationPromise = this.common.updateListItem(this.pnp.moduleIndex.Feedback, this.FeedbackForm.value.Id, this.FeedbackForm);
      }
      await operationPromise.then((res) => {
        const updateRequest = {
          FeedbackID: res.data.Id,
          SubStatus: 'Closed'
        }
        this.pnp.updateListItem(this.pnp.moduleIndex.ConnectDB,res.data.ParentID,updateRequest);
        this.ngOnInit();
        $('#feedbackFormDialog').modal('hide'); 
      });
      this.loader.hide();
      this.common.createMsg(this.FeedbackForm.value.Id ? 'Record updated successfully' : 'Record created successfully');
    } catch (error) {
      console.log(error);
      this.common.createMsg('Error while creating a record');
      this.loader.hide();
    }
  }
}
