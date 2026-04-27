import { CommonModule } from '@angular/common';
import { Component, inject , Input, QueryList, SimpleChanges, ViewChildren} from '@angular/core';
import { ControlContainer, ReactiveFormsModule, FormGroup, AbstractControl, Validators, FormsModule } from '@angular/forms';
import { PipesModule, PnpService, ZenIconComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { take } from 'rxjs';
import { ZenTaskFormDialog } from '../taskform/taskform.service';

@Component({
  selector: 'zen-tasks',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule,ZenIconComponent,PipesModule,ZenIconComponent],
  templateUrl: './tasks.component.html',
  styles: 
  `
  .align-div {
    text-align: -webkit-center !important;
  }
  .dot {
    height: 20px;
    width: 20px;
  }

  .one{
    // width: 270px;
    background-color: #000;
    justify-content: center;
    align-items: center;
    text-align: center;
    border-radius: 10px;
    box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
    margin-bottom: 1rem
}
.pic1{
    position: relative;
    right: 22px;
    top: 23px;
}
.pic2{
    position: relative;
    left: 25px;
    top: 17px;
}
.pic3{
    position: relative;
    right: 13px;
    bottom: 18px;
}
.pic4{
    position: relative;
    left: 14px;
    bottom: 21px;
}
.project{
    text-align: center;
    font-size: 22px;
    font-weight: 600;
    color: #fd4040;
}
.quote{
    text-align: center;
    font-size: 12px;
    font-weight: 400;
    color: #fff;

}




.two{
    // width: 270px;
    background-color: #fff;
    justify-content: center;
    align-items: center;
    text-align: center;
    border-radius: 10px;
    box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);   
    margin-bottom: 1rem 
}
.star{
    font-size: 20px !important;
    color: #b1b4b7;
}
.dot{
    font-size: 20px !important;
    color: #b1b4b7;
}
.round{
    border-radius: 50%;
    background-color: #eee;
    width: 33px;
    height: 33px;
    margin-bottom: -10px;
    align-items: center;
    justify-content: center;
}
.name{
    font-size: 22px;
    color: #464e56;
    font-weight: 600;
    text-align: left;
}
.quote2{
     font-size: 12px;
     font-weight: 500;
     color: #868e94;
     text-align: left;
}
.img1{
    position: relative;
    left: 20px;
    z-index: 28;
    border: 0.5px solid #6ebde4;
    border-radius: 50%;
    background-color: #bcd8e6;
}
.img2{
    position: relative;
    left: 10px;
    z-index: 29;
    border: 0.5px solid #6ebde4;
    border-radius: 50%;
    background-color: #bcd8e6;
}
.img3{
    z-index: 30;  
    border: 0.5px solid #6ebde4;
    border-radius: 50%; 
    background-color: #bcd8e6;
}
.task{
     color: #727475;
     width: 20px;
     margin-right: 1rem
}
.date{
     color: #727475;
}
.imgfix{
    align-content: center;
    justify-content: center;
    align-items: center;
    text-align: center;
    position: relative;
    top: 2px;
}


  `,
  viewProviders:[
    {
      provide:ControlContainer,
      useFactory: () => inject(ControlContainer, {skipSelf: true})
    }
  ]
})
export class ZenTasksComponent {
  public pnp = inject(PnpService);
  public common = inject(CommonService);
  public taskDetails = inject(ZenTaskFormDialog);
  taskForm: FormGroup = this.common.initFormGroup('Tasks');
  varGroup:any = {};
  parentForm = inject(ControlContainer);
  get ParentFormGroup() {
    return this.parentForm.control as FormGroup
  }

  ngOnInit(){
     if(this.ParentFormGroup.value.Id !== null) this.loadTasks(this.ParentFormGroup.value.Id);
    // this.ParentFormGroup.get('Id')!.valueChanges.pipe(take(2)).subscribe(value =>{
    //   console.log(value);
    //   if(value !== null) this.loadTasks(value)      
    // })
  }
  loadTasks(ParentID:number) {
    // console.log(ParentID);
    this.pnp.allListItems(this.pnp.moduleIndex.Tasks, this.common.qSelect('Tasks'), this.common.qExpand('Tasks'), ["ParentID eq '" + ParentID] + "'").then((response:any) => {
      const isAllCompleted = response.every((item:any) => item.Status === "Completed");
      if(isAllCompleted) this.common.initDocGen(isAllCompleted);
      this.varGroup.associatedTasks = response.length > 0 ? response : [];
    });
  }

  addTask(){
    this.taskForm.reset();
    const taskValues = {
      AssignedDate: new Date().toISOString().substring(0, 10),
      DueDate: this.ParentFormGroup.value.DueDate,
      Status: 'Not Started',
      AssignedById: this.pnp.currentUser.Id,
      AssignedToId: this.pnp.currentUser.Id,
      AssignedTo: this.pnp.currentUser.Title,
      UserType: 'Contract Associate',
      ParentID: this.ParentFormGroup.value.Id,
      ParentTitle: this.ParentFormGroup.value.Title,
    }
    this.viewTaskDetails(taskValues);
  }
  async viewTaskDetails(Items:any) {
    const isSubmitted = await this.taskDetails.pathTaskFormDialog(Items);
    if(isSubmitted) this.loadTasks(Items.ParentID)
    // console.log(isSubmitted);
  }
}
