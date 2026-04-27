import { Injectable, inject } from '@angular/core';
import { DatabaseService } from '../models/db';
import { AbstractControl, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { spFields } from '../models/interface';
import { BASE_URL_TOKEN, LoaderService, PnpService, SharedService, ToasterService } from 'zenith-suite';
import { CurrencyPipe } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { Subject } from 'rxjs';
declare var $: any;
import { Convert,CommentData } from '../models/commentdata.model';

@Injectable({
  providedIn: 'root',
})

export class CommonService {
  private pnp = inject(PnpService);
  private shared = inject(SharedService);
  private db = inject(DatabaseService);
  public toaster = inject(ToasterService);
  private loader =inject(LoaderService);
  private _FormBuilder = inject(FormBuilder);
  private currencyPipe = inject(CurrencyPipe);
  private router = inject(Router);
  public dd: any = [];
  public moduleName!:string;
  // public accountList : any;
  // public contractList : any;
  public ItemAttachments : any;
  public selectedFiles : any;
  public attachmentError: boolean = false;
  public userInfo: any = {};
  statusArray:string[] = ['','Created','Triage','Assigned','In Progress','Quality Check','Completed'];

  private docGenSubject = new Subject<boolean>();
  private itemAttachmentsSubject = new Subject<any>();

  // Observable to listen for method call requests
  docGen$ = this.docGenSubject.asObservable();
  itemAttachments$ = this.itemAttachmentsSubject.asObservable();
  
  // Emit value from the child component
  initDocGen(value:boolean) {
    this.docGenSubject.next(value);
  }

  constructor() {
    // this.accountList = [];
    this.dd.collection = [];
    this.ItemAttachments = [];
    this.selectedFiles = [];
    // this.suggestResource1();

    this.router.events.subscribe((event) =>{
      if(event instanceof NavigationEnd) {
        this.moduleName = event.url.split('/')[1];
        // console.log(this.moduleName);
      }
    })
  }

  async getComments(listId:string, itemId: number){
    try {
      const url = `http://localhost:8080/sites/FrontDoor/_api/web/lists/getbyid('${listId}')/GetItemById(${itemId})/Comments()`;
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json;odata=verbose',
          'Content-Type':'application/json;odata=verbose',
        },
      });
      if(response.ok){
        const comments: CommentData = await response.json();

        comments.d?.result?.forEach(comment => {
          if(comment.mentions?.results && comment.text){
            comment.mentions.results.forEach((mention,index) => {
              const mentionPlaceholder = `@mention&#123;${index}&#125;`;
              const mentionReplaceent = `@${mention.name}`;
              comment.text = comment.text?.replace(mentionPlaceholder, mentionReplaceent);
            });
          }
        });
        return comments;
      } else {
        return undefined;
      }
    } catch(error){
      return undefined
    }
  }

  async addComment(listId:string, itemId:number, newMessage:string, mentions: string[]){
    const commentsEndpoint = `http://localhost:8080/sites/FrontDoor/_api/web/lists/getbyid('${listId}')/items(${itemId})/Comments()`;

    //create the comment text by replacing placeholders with user names
    let commentText = newMessage;
    mentions.forEach((mention,index) =>{
      commentText = commentText.replace(`@mention{${index}}`,`@${mention}`);
    });

    // Build the payload with mentions
    const commentProperties ={
      "__metadata": {
        "type":"Microsoft.SharePoint.Comments.comment"
      },
      "text":commentText,
      "mentions":{
        "__metadata":{
          "type":"Collection(Microsoft.SharePoint.Comments.Client.Identity)"
        },
        "results":mentions.map(email => ({email}))
      }
    };

    try {
      //Retrieve FormDigestValue for CSRF protection
      const contextInfoResponse = await fetch(`http://localhost:8080/sites/FrontDoor/_api/contextinfo`,{
        method: 'POST',
        headers: {
          "Accept":"application/json;odata=verbose"
        }
      });
      if(!contextInfoResponse.ok){
        throw new Error(`Error retrieving context info: ${contextInfoResponse.statusText}`);
      }
      const contextInfoData = await contextInfoResponse.json();
      const requestDigest = contextInfoData.d.GetContextWebInformation.FormDigestValue;

      //Use the FormDigestValue in the headers for the next request
      const response = await fetch(commentsEndpoint, {
        method: 'POST',
        headers: {
          "Accept": "application/json;odata=verbose",
          "Content-Type":"application/json;odata=verbose",
          "X-RequestDigest": requestDigest
        },
        body: JSON.stringify(commentProperties)
      });

      if(!response.ok){
        throw new Error(`Error adding comment" ${response.statusText}`);
      }
      const data =await response.json();
      console.log('Comment added successfully:',data)

    } catch (error) {
      console.error('Error adding comments:', error)
    }
  }
















  qSelect(listName:string) {
    let qSelect = ["*", "Author/Title", "Editor/Title","AttachmentFiles"];
    const formUserGroup:spFields[] = this.db.getDbData(listName, 20);
    formUserGroup.forEach(i => {
      qSelect.push(`${i.InternalName}/Title`),
      qSelect.push(`${i.InternalName}/EMail`)
    })
    return qSelect
  }

  qExpand(listName:string) {
    let qExpand = ["Author", "Editor","AttachmentFiles"];
    const formUserGroup = this.db.getDbData(listName, 20);
    formUserGroup.forEach(i => {
      qExpand.push(i.InternalName)
    })
    return qExpand;
  }
  async dropdownvalues() {
    try {
      if (this.pnp.moduleIndex.DDCollection && this.dd.collection.length === 0) {
        const response = await this.pnp.allListItems(this.pnp.moduleIndex.DDCollection, ["Title", "Collection"], [], []);
        this.dd.collection = response;
        this.dd.collection.forEach((i: any) => {
          const item = response.find((item: any) => item.Title === i.Title);
          if (item) {
            this.dd[i.Title] = this.sortArray(JSON.parse(item.Collection),'value');
          }
        });
      }
    } catch (error) {
      console.error("Error fetching dropdown values:", error);
    }
  }
  sortArray(items:any,value:string) {
    return items.sort((a:any, b:any) => {
      return a[value]?.localeCompare(b[value]);
    });
  }

  // async fetchUserInfo(){
  //   try {
  //     if(Object.keys(this.userInfo).length === 0){
  //      await this.pnp.allListItems(this.pnp.moduleIndex.Profiles, [], [], [`UserNameId eq '${this.pnp.currentUser.Id}'`]).then((res:any) => {
  //         this.userInfo = res[0];
  //       });
  //     }
  //   } catch (error) { 
  //     console.error("Error fetching user details:", error);
  //   }
  // }

  initFormGroup(listName: string): FormGroup {
    let group: any = { 
      Id: new FormControl(''), 
      Title: new FormControl('')
    };
    const formGroup:spFields[] = this.db.getDbData(listName);
    const formUserGroup:spFields[] = this.db.getDbData(listName, 20);
    formUserGroup.forEach((item:any) => {
      group[`${item.InternalName}Id`] = new FormControl('');
      group[`${item.InternalName}EMail`] = new FormControl('');
    })
    formGroup.forEach(item => {
      group[item.InternalName] = new FormControl('');
    });
    return this._FormBuilder.group(group);
  }

  async patchFormGroup(patchForm: FormGroup, listItem: any, listName: string): Promise<void> {
    this.loader.show();
    return new Promise<void>(async (resolve, reject) => {
      patchForm.reset();
      this.ItemAttachments = [];
      this.selectedFiles = [];
 
      if (listItem.Attachments) {
        await this.pnp.getlistAttachments(this.pnp.moduleIndex[listName], listItem.Id).then((response:any) => {
          this.ItemAttachments = response;
        });
      }
      if (listItem.Attachments) {
        this.getAttachments(listItem.Id,listName);
      }
 
      let group:any = {};
      const formUserGroup:spFields[] = this.db.getDbData(listName, 20).map((item:any) => item.InternalName)
      .filter((value:string, index:number, self:any) => self.indexOf(value) === index);
      const formDateGroup:spFields[] = this.db.getDbData(listName, 4).filter((i:any)=>(i.Exception != true)).map((item:any) => item.InternalName)
      .filter((value:string, index:number, self:any) => self.indexOf(value) === index);
      const formCurrencyGroup:spFields[] = this.db.getDbData(listName, 10).map((item:any) => item.InternalName)
      .filter((value:string, index:number, self:any) => self.indexOf(value) === index);
      // console.log(this.db.getDbData(listName, 4).filter((i:any)=>(i.Exception != true)));
      
      Object.keys(patchForm.controls).forEach((key:any) => {
        group[key] = listItem[key];

        if (formUserGroup.includes(key)) {
          group[key] = listItem[key]?.Title;
          group[`${key}EMail`] = listItem[key]?.EMail;
        }

        if (formDateGroup.includes(key)) {
          group[key] = listItem[key] ? new Date(listItem[key]).toISOString().split('T')[0]: listItem[key];
        }

        if (formCurrencyGroup.includes(key)) {
          group[key] = listItem[key] ? this.currencyPipe.transform(listItem[key], 'USD', 'symbol', '1.0-0') : listItem[key];
        }
      });
      patchForm.patchValue(group);
      resolve();
      this.loader.hide();
    });
  }
  async patchChildFormGroup(patchForm: FormGroup, listItem: any, listName: string): Promise<void> {
    this.loader.show();
    return new Promise<void>(async (resolve, reject) => {
      patchForm.reset();
 
      let group:any = {};
      const formUserGroup:spFields[] = this.db.getDbData(listName, 20).map((item:any) => item.InternalName)
      .filter((value:string, index:number, self:any) => self.indexOf(value) === index);
      const formDateGroup:spFields[] = this.db.getDbData(listName, 4).filter((i:any)=>(i.Exception != true)).map((item:any) => item.InternalName)
      .filter((value:string, index:number, self:any) => self.indexOf(value) === index);
      const formCurrencyGroup:spFields[] = this.db.getDbData(listName, 10).map((item:any) => item.InternalName)
      .filter((value:string, index:number, self:any) => self.indexOf(value) === index);
      
      Object.keys(patchForm.controls).forEach((key:any) => {
        group[key] = listItem[key];

        if (formUserGroup.includes(key)) {
          group[key] = listItem[key]?.Title;
          group[`${key}EMail`] = listItem[key]?.EMail;
        }

        if (formDateGroup.includes(key)) {
          group[key] = listItem[key] ? new Date(listItem[key]).toISOString().split('T')[0]: listItem[key];
        }

        if (formCurrencyGroup.includes(key)) {
          group[key] = listItem[key] ? this.currencyPipe.transform(listItem[key], 'USD', 'symbol', '1.0-0') : listItem[key];
        }
      });
      patchForm.patchValue(group);
      resolve();
      this.loader.hide();
    });
  }

  addListItem(listGUID:string, formGroup: FormGroup) {
    return this.pnp.addListItem(listGUID, this.getDirtyValues(this.getListNameByID(listGUID),formGroup)).then((res:any) =>{
      if (this.selectedFiles.length > 0) {
        this.pnp.addListAttachments(listGUID, res.data.Id, this.selectedFiles).then(
          response => {
            this.selectedFiles.length = 0;
          }
        );
      }
      return res;
    })
  }
  getAttachments(listItemId: any, listName: string){
    console.log(listItemId);
    this.pnp.getlistAttachments(this.pnp.moduleIndex[listName], listItemId).then((response:any) => {
      this.itemAttachmentsSubject.next(response);
    });

  }
  async updateListItem(listGUID:string, itemId: number, formGroup: FormGroup) {
    return this.pnp.updateListItem(listGUID, itemId, await this.getDirtyValues(this.getListNameByID(listGUID),formGroup))
      .then(
        (response:any) => {
          if (this.selectedFiles.length > 0) {
            this.pnp.addListAttachments(listGUID, itemId, this.selectedFiles).then(
              response => {
                this.selectedFiles.length = 0;
              }
            );
          }
          return response
        },
        (error:any) => {
          console.error("Error!", error);
        }
    );
  }

  getListNameByID(listId:string){
    const IList = this.pnp.moduleInfo.find((item: any) =>{return item.Id == listId});
    if (IList) {
      return IList.Title;
    } else {
      return "List not found";
    }
  }

  getDirtyValues(listName: string, form: any) {
    const formUserGroup:spFields[] = this.db.getDbData(listName, 20);
    const formDateGroup:spFields[] = this.db.getDbData(listName, 4);

    formDateGroup.forEach((item:any) => {
      if(form.value[item.InternalName]){
        form.get(item.InternalName).setValue(this.offsetTimeZone(form.value[item.InternalName]));
      }
    })
    let dirtyValues:any = {};
    Object.keys(form.controls)
      .forEach(key => {
        const currentControl = form.controls[key];
        if (currentControl.dirty) {
          if (currentControl.controls)
            dirtyValues[key] = this.getDirtyValues(listName,currentControl);
          else
            dirtyValues[key] = currentControl.value;
        }
      });
      formUserGroup.forEach((item:any) => {
      delete dirtyValues[item.InternalName]
      delete dirtyValues[`${item.InternalName}EMail`]
    })
    return dirtyValues;
  }
  offsetTimeZone(value:string){  
    const date = new Date(value);  
    const timezoneOffset = date.getTimezoneOffset();
    if(timezoneOffset>=0){
      date.setMinutes(date.getMinutes() + timezoneOffset);
    }else {
      date.setMinutes(date.getMinutes() - timezoneOffset);
    }
    const isoDate = date.toISOString();
    return isoDate
  }
  markDirty(form:FormGroup,formcontrols:string[]){
    formcontrols.forEach((item) =>{
      form.get(item)!.markAsDirty();
    })
  }
  markAllDirty(form:FormGroup){
    Object.values(form.controls).forEach(control => {
      control.markAsTouched();
    })
  }


  onFileSelected(event:any) {
    for (var i = 0; i < event.target.files.length; i++) {
      if (
        this.ItemAttachments.find(
          (x:any) => x.FileName == event.target.files[i].name
        )
      ) {
        this.attachmentError = true;
      } else {
        this.attachmentError = false;
      }
      this.selectedFiles.push(event.target.files[i]);
    }
  }

  createMsg(text:string){
    this.toaster.create({
      text: text,
      position: 'top-right',
      pauseOnHover: true,
      pauseOnFocusLoss: true,
      showProgress: true,
    })
  }


  parse(items:any){
    const converted = items ? JSON.parse(items) : []
    return  converted
  }

  
  async createFields(pColumns:string, listName:string, newFieldList:any){
    const _connectFields:spFields[] = this.db.getDbData(pColumns);
    const list = this.pnp.batchedSP.web.lists.getById(listName);
    _connectFields.forEach(async (element:any) => {
      const isAvailable = await newFieldList.some((item:any) => {
        return item.InternalName == _connectFields[element].InternalName
      });
      if(!isAvailable){
        list.fields.add(_connectFields[element].InternalName, _connectFields[element].FieldTypeKind, _connectFields[element].fieldProps)
      }
    })
    await this.pnp.execute();
  }
  
  async CapacityCal(Items:any) {
    var _LegalProSummary = [];
    const _AvgByReq = [];
    const _LegalPro = Items.map((item:any) => item.Assignee.Title).filter((value:any, index:number, self:any) => self.indexOf(value) === index);
    const _LegalProEmail = Items.map((item:any) => item.Assignee.EMail).filter((value:any, index:number, self:any) => self.indexOf(value) === index);
    const _ReqType = Items.map((item:any) => item.Category).filter((value:any, index:number, self:any) => self.indexOf(value) === index);
    for (var i = 0; i < _ReqType.length; i++) {
      var Count = 0;
      var Sum = 0;
      for (var j = 0; j < Items.length; j++) {
        if (Items[j].Category == _ReqType[i]) {
          Count++;
          Sum += Items[j].EffortsInHours;
        }
      }
      _AvgByReq.push({ RType: _ReqType[i], Count: Count, Sum: Sum, avg: Sum / Count })
    }
    for (var i = 0; i < _LegalPro.length; i++) {
      var Count = 0;
      var Total = 0;
      const reqtype = []
      const reqtype1 = []
      for (var j = 0; j < Items.length; j++) {
        if (Items[j].Assignee.Title == _LegalPro[i]) {
          Count++;
          Total += Items[j].EffortsInHours;
          reqtype.push({ Category: Items[j].Category, EffortsinHrs: Items[j].EffortsInHours })
        }
      }
      const uniqueRT = reqtype.map(item => item.Category).filter((value, index, self) => self.indexOf(value) === index);
      for (var k = 0; k < uniqueRT.length; k++) {
        var cnt = 0;
        var sum = 0;
        for (var l = 0; l < reqtype.length; l++) {
          if (reqtype[l].Category == uniqueRT[k]) {
            cnt++;
            sum += reqtype[l].EffortsinHrs;
          }
        }
        for (var m = 0; m < _AvgByReq.length; m++) {
          if (_AvgByReq[m].RType == uniqueRT[k]) {
            reqtype1.push({ RequestType: uniqueRT[k], Count: cnt, EffortsinHrs: sum, avg: sum / cnt, Bmark: _AvgByReq[m].avg })
          }
        }
      }
      _LegalProSummary.push({ Name: _LegalPro[i], Email: _LegalProEmail[i], Count: Count, TotalHours: Total, Utilization: (Total / 40), RequestType: reqtype1 })
    }
    return _LegalProSummary
  }
  setDefaultValue(form: FormGroup, event: any ): FormGroup {
    const input = event.target;
    if (!input.value) {
      input.value = 0;
      form.get(input.getAttribute('formControlName'))?.setValue(0);
    }
    return form
  }
}


