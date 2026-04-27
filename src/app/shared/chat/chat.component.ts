import { CommonModule } from '@angular/common';
import { Component, inject , Input, OnChanges, QueryList, SimpleChanges, ViewChildren} from '@angular/core';
import { ControlContainer, ReactiveFormsModule, FormGroup, AbstractControl, Validators, FormsModule } from '@angular/forms';
import { MyOrderByPipe, PipesModule, PnpService, ZenIconComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';

@Component({
  selector: 'zen-chat',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule,ZenIconComponent,PipesModule,FormsModule],
  templateUrl: './chat.component.html',
  styles: 
  `
    .img-width {
      max-width: 60px !important;
    }
  `,
})
export class ZenChatComponent implements OnChanges{
  @Input() ItemDetails: any;
  varGroup:any = {};
  public pnp = inject(PnpService);
  public common = inject(CommonService);

  ngOnInit() {
    
  }
  async ngOnChanges(changes: SimpleChanges){
    if (changes['ItemDetails']) {
      await this.loadMessages(this.ItemDetails);
      // await this.loadComments(this.ItemDetails);
    }
  }
  // loadComments(Items:any) {
  //   if(Items.Id){
  //     this.varGroup.messageId = Items.Id;
  //     this.varGroup.messageTitle = Items.Title;
  //     this.pnp.getItemComments(this.pnp.moduleIndex.ConnectDB, Items.Id).then((res:any)=>{
  //       console.log(res);
  //     });
  //   }  
  // }
  loadMessages(Items:any) {
    if(Items.Id){
      this.varGroup.messageId = Items.Id;
      this.varGroup.messageTitle = Items.Title;
      this.pnp.getItemComments(this.pnp.moduleIndex.ConnectDB, Items.Id).then((response:any) => {
        // console.log(response);
        this.varGroup.ConnectItemVersions = response;
      });
      // this.pnp.itemVersion(this.pnp.moduleIndex.ConnectDB, Items.Id).then((response:any) => {
      //   this.varGroup.ConnectItemVersions = response;
      // });
    }    
  }
  sendMessage() {
    // this.pnp.updateListItem(this.pnp.moduleIndex.ConnectDB, this.varGroup.messageId, { Comments: this.varGroup.newMessage })
    //   .then((response:any) => {
    //     this.pnp.itemVersion(this.pnp.moduleIndex.ConnectDB, this.varGroup.messageId).then((response:any) => {
    //       this.varGroup.ConnectItemVersions = response;
    //     });
    //     this.varGroup.newMessage = null;
    //   })

      this.pnp.addItemComments(this.pnp.moduleIndex.ConnectDB, this.varGroup.messageId, this.varGroup.newMessage)
      .then((response:any) => {
        this.pnp.getItemComments(this.pnp.moduleIndex.ConnectDB, this.varGroup.messageId).then((response:any) => {
          this.varGroup.ConnectItemVersions = response;
          // this.confirmation.emit(true);
        });
        this.varGroup.newMessage = null;
      })
  }

  async convertDate(date:Date){
    const newDate = new Date(date)
    const timezoneOffset = newDate.getTimezoneOffset();
    if(timezoneOffset>=0){
      newDate.setMinutes(newDate.getMinutes() + timezoneOffset);
    }else {
      newDate.setMinutes(newDate.getMinutes() - timezoneOffset);
    }
    const isoDate = newDate.toISOString();
    // console.log(isoDate);
    
    return date
  }
}
