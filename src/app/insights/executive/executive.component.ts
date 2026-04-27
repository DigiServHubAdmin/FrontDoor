import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, TemplateRef, ViewChild, ViewContainerRef, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenSelectComponent, ZenUserComponent, ZenTextareaComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ZenStarratingComponent } from '../../shared/starrating/starrating.component';
import { BulletinComponent } from "../../shared/bulletin/bulletin.component";
import JSZip from 'jszip';
import {saveAs} from 'file-saver'
@Component({
  selector: 'app-executive',
  standalone: true,
  imports: [CommonModule, RouterLink, ZenSummarycardComponent, ZenContentcardComponent,
    ZenIconComponent, ZenTableComponent, PipesModule, ZenTabComponent, FormsModule, ZenFormComponent, ReactiveFormsModule,
    ZenInputComponent, ZenSelectComponent, ZenUserComponent, ZenTextareaComponent, ZenStarratingComponent, BulletinComponent],
  templateUrl: './executive.component.html',
  styles: ``
})
export class ExecutiveComponent {
  @ViewChild('container', {read: ViewContainerRef, static: true}) container!:ViewContainerRef;
  @ViewChild('defaultContent', {read: TemplateRef, static: true}) defaultContent!:TemplateRef<any>;
  @ViewChild('formContent', {read: TemplateRef, static: true}) formContent!:TemplateRef<any>;

  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  public dialog = inject(ZenConfirmDialog);
  varGroup:any = {}
  actionLogForm: FormGroup = this.common.initFormGroup('ActionLog');
  public showPeopleSuggestions:boolean = false;
  public suggestedPeopleList: any =[];
  private debounceTimeout: any = null;
  private throttleTimeout: any = null;
  private mentions: string[] = []; // store emails for mentions
  remainingCharacters: number = 500;
  @Input() ItemDetails:any;
  ngOnInit() {
    this.loader.show();
    const userFilter_Connect = "Status eq 'Completed'";
    // this.pnp.allListItems(this.pnp.moduleIndex.ConnectDB, this.common.qSelect('ConnectDB'),this.common.qExpand('ConnectDB'), [userFilter_Connect]).then(async(res:any) =>{
    //   this.varGroup.ConnectItemsCompleted = res;
    //   this.RequestsBenchmarking();
    //   this.cycleTimecal();
    // });
    this.loadDefaultContent();
    this.loader.hide();
    this.updateRemainingCharacters();
  }
  async loadMessages(Items:any){
     if(Items.Id){
      this.varGroup.messageId = Items.Id;
      this.varGroup.messageTitle = Items.Title;

      const thecomments = await this.common.getComments(this.pnp.moduleIndex.ConnectDB,31)
      this.varGroup.comments = thecomments;
     }
  }
  async sendMessage(){
    const listId = this.pnp.moduleIndex.ConnectDB;
    // const itemId = this.varGroup.messageId;
    const itemId = 31;
    const newMessage = this.varGroup.newMessage;

    //create the message with placeholders for mentions
    const processedMessage = this.processMentions(newMessage);

    await this.common.addComment(listId, itemId, processedMessage, this.mentions);
    this.varGroup.newMessage = null;
    this.mentions = []; //clear mentions after sending the message
    await this.loadMessages(this.ItemDetails)
  }
  processMentions(message:string):string{
    return message.replace(/@mention\{(\d+)\}/g, (match, index) => {
      return `@${this.mentions[index]}`
    })
  }

  async applyFilter(event: Event){
    const filterValue = (event.target as HTMLInputElement).value;

    //Debounce
    if(this.debounceTimeout){
      clearTimeout(this.debounceTimeout);
    }
    this.debounceTimeout = setTimeout(() =>{
      this.searchPeople(filterValue);
    },300); //300ms debounce delay

    //Throttle
    if(this.throttleTimeout){
      return
    }
    this.throttleTimeout = setTimeout(() =>{
      this.throttleTimeout = null;
    },1000); // 1000ms throttle delay
  }

  async searchPeople(inputValue: string){
    const lastIndex = inputValue.lastIndexOf('@');
    if(lastIndex !== -1 && lastIndex  < inputValue.length -1 && inputValue[lastIndex + 1] !== ' ' && inputValue.length >= 4){
      this.showPeopleSuggestions = true;
      const searchTerm = inputValue.substring(lastIndex + 1);
      this.suggestedPeopleList = await this.pnp.searchUser(searchTerm)
    } else {
      this.showPeopleSuggestions = false;
    }
  }

  async getUserID(item:any){
    //Ensure the user exists and retrieve user details
    const w1 = await this.pnp.ensureUser(item);
    const selectedUser = `${w1.data.Title}`;
    const selectedUserMail = `${w1.data.Email}`; //Get the user's email without '@'

    //Update the input field
    const inputElement = document.querySelector('#msgInput') as HTMLInputElement;
    const inputValue = inputElement.value;
    const lastIndex = inputValue.lastIndexOf('@');

    //If there's an '@' symbol, replace everthing after it with the selected user's name
    if(lastIndex !== -1){
      inputElement.value = inputValue.substring(0, lastIndex);
    }
    inputElement.value += `${selectedUser}`; //Append the selected user's name
    inputElement.focus();

    //update mentions array with the selected user's email
    this.mentions.push(selectedUserMail);

    this.showPeopleSuggestions = false;
  }

  isMessageValid(): boolean {
    return this.varGroup.newMessage && this.varGroup.newMessage.trim().length > 0;
  }

  updateRemainingCharacters():void {
    this.remainingCharacters = 500 - (this.varGroup.newMessage?.length || 0)
  }


  async downloadFiles(){
    const item= 31
    try{
      const files = await this.pnp.getlistAttachments(this.pnp.moduleIndex.ConnectDB,item);
      const zip = new JSZip();
      
      for (const file of files){
        const fileContent = await this.pnp.getFileContent(file.ServerRelativeUrl);
        zip.file(file.FileName, fileContent, {binary: true});
      }

      const zipBlob = await zip.generateAsync({type: 'blob'});
      saveAs(zipBlob, `Files_${item}.zip`);
    } catch (error){
      console.error('Error downloading files:', error)
    }
  }
  sendEmail(){
    this.pnp.sendEmail(['ashoka.ganji@factor.law'],[],'Test','test body')
  }




















  loadDefaultContent(){
    this.container.clear();
    this.container.createEmbeddedView(this.defaultContent);
    this.getComments();
  }
  getComments(){
    this.common.getComments(this.pnp.moduleIndex.ConnectDB,31).then(res => {
      console.log(res);
    })
  }
}
