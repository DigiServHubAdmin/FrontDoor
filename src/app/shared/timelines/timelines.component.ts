import { CommonModule } from '@angular/common';
import { Component, inject , Input, QueryList, ViewChildren} from '@angular/core';
import { ControlContainer, ReactiveFormsModule, FormGroup, AbstractControl, Validators } from '@angular/forms';
import { PipesModule, ZenIconComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { TimeAgoPipe } from '../../core/pipes/time-ago.pipe';

@Component({
  selector: 'zen-timelines',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule,ZenIconComponent, TimeAgoPipe],
  templateUrl: './timelines.component.html',
  styles: 
  `
  .steps .step {
    display: block;
    width: 100%;
    text-align: center
}

.steps .step .step-icon-wrap {
    display: block;
    position: relative;
    width: 100%;
    height: 40px;
    text-align: center
}

.steps .step .step-icon-wrap::before,
.steps .step .step-icon-wrap::after {
    display: block;
    position: absolute;
    top: 50%;
    width: 50%;
    height: 3px;
    margin-top: 5px;
    background-color: #e1e7ec;
    content: '';
    z-index: 1
}

.steps .step .step-icon-wrap::before {
    left: 0
}

.steps .step .step-icon-wrap::after {
    right: 0
}

.steps .step .step-icon {
    display: inline-block;
    position: relative;
    width: 50px;
    height: 50px;
    border: 1px solid #e1e7ec;
    border-radius: 50%;
    background-color: #f5f5f5;
    color: #374250;
    font-size: 40px;
    line-height: 40px;
    z-index: 5
}

.steps .step .step-title {
    margin-top: 16px;
    margin-bottom: 0;
    color: #606975;
    font-size: 14px;
    font-weight: 500
}

.steps .step:first-child .step-icon-wrap::before {
    display: none
}

.steps .step:last-child .step-icon-wrap::after {
    display: none
}

.steps .step.completed .step-icon-wrap::before,
.steps .step.completed .step-icon-wrap::after {
    background-color: #117498;
}

.steps .step.completed .step-icon {
    border-color: #117498;
    background-color: #117498;
    color: #fff
}

@media (max-width: 576px) {

    .flex-sm-nowrap .step .step-icon-wrap::before,
    .flex-sm-nowrap .step .step-icon-wrap::after {
        display: none
    }
}

@media (max-width: 768px) {

    .flex-md-nowrap .step .step-icon-wrap::before,
    .flex-md-nowrap .step .step-icon-wrap::after {
        display: none
    }
}

@media (max-width: 991px) {

    .flex-lg-nowrap .step .step-icon-wrap::before,
    .flex-lg-nowrap .step .step-icon-wrap::after {
        display: none
    }
}

@media (max-width: 1200px) {

    .flex-xl-nowrap .step .step-icon-wrap::before,
    .flex-xl-nowrap .step .step-icon-wrap::after {
        display: none
    }
}
  `,
  viewProviders:[
    {
      provide:ControlContainer,
      useFactory: () => inject(ControlContainer, {skipSelf: true})
    }
  ]
})
export class ZenTimelinesComponent {
  @ViewChildren("Progress") ProgressList!: QueryList<any>;
  parentForm = inject(ControlContainer);
  public common = inject(CommonService);
  get ParentFormGroup() {
    return this.parentForm.control as FormGroup
  }

  ngOnInit(): void {
    this.ParentFormGroup.get('Status')?.valueChanges.subscribe(value => { if(value !== null) this.timelineChange(value)});
  }
  timelineChange(Status:string){
    this.ProgressList.forEach(item=>{
      item.nativeElement.classList.remove('completed');
    })
    const statusArray = ['','Created','Triage','Assigned','In Progress','Quality Check','Completed'];
    this.ProgressList.toArray().slice(0,statusArray.indexOf(Status)).forEach(item=>{
      item.nativeElement.classList.add('completed');
    })
  }

  convertDate(date:Date){
    console.log(date);
    
    // const newDate = new Date(date)
    // const timezoneOffset = newDate.getTimezoneOffset();
    // console.log(timezoneOffset);
    
    // if(timezoneOffset>=0){
    //   newDate.setMinutes(newDate.getMinutes() + timezoneOffset);
    // }else {
    //   newDate.setMinutes(newDate.getMinutes() - timezoneOffset);
    // }
    // const isoDate = newDate.toISOString();
    // console.log(isoDate);
    
    return date
  }
}
