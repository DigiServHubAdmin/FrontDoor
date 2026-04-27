import { Component, ElementRef, EventEmitter, Input, OnDestroy, Output, inject } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PnpService, ZenIconComponent, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent, ZenUserComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { CommonModule } from '@angular/common';
declare var $: any;

@Component({
  selector: 'app-taskform',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule,ZenIconComponent,ZenInputComponent,ZenSelectComponent,ZenUserComponent,ZenTextareaComponent],
  templateUrl: './taskform.component.html',
  styles: ``
})
export class TaskformComponent implements OnDestroy{
  @Input() dialogMessage: string = "Are you sure you want to proceed without saving?";
  @Input() _taskForm!: FormGroup;
  @Output() confirmation: EventEmitter<boolean> = new EventEmitter<boolean>();
  public common = inject(CommonService);
  public pnp = inject(PnpService);
  
  constructor(private elementRef: ElementRef) {
    document.addEventListener('keydown', this.handleKeyDown.bind(this));
    this._taskForm = this.common.initFormGroup('Tasks');
  }
  ngOnInit(){ }
  ngOnDestroy() {
     // Remove event listener when component is destroyed
     document.removeEventListener('keydown', this.handleKeyDown.bind(this));
    this.removeModalBackdrop();
  }
  confirm(confirmed: boolean) {
    this.confirmation.emit(confirmed);
    this.removeModalBackdrop();
  }

  private removeModalBackdrop() {
    const modalBackdrop = document.getElementsByClassName('modal-backdrop')[0];
    if (modalBackdrop) {
      modalBackdrop.parentNode!.removeChild(modalBackdrop);
    }
  }

  onCloseModal() {
    $(this.elementRef.nativeElement).modal('hide');
    $(this.elementRef.nativeElement).on('hidden.bs.modal', () => {
      $(this.elementRef.nativeElement).modal('dispose');
    });
  }

  private handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape' ) {
      this.confirmation.emit(false);
    }
  }
  mapFormValues(Items: any) {
    if (Items.Id) {
      this.pnp.getListItem(this.pnp.moduleIndex.Tasks,Items.Id,this.common.qSelect('Tasks'),this.common.qExpand('Tasks'))
        .then((res: any) => {
          this.common.patchFormGroup(this._taskForm,res,'Tasks');
        });
    } else {
      this._taskForm.patchValue(Items);
      this.common.markDirty(this._taskForm, Object.keys(Items));
    }
  }
  onSubmit(){
    if (!this._taskForm.value.Id) {
      this.common.addListItem(this.pnp.moduleIndex.Tasks,this._taskForm).then((res:any)=>{
        this.confirmation.emit(true);
      })
    } else {
      this.common.updateListItem(this.pnp.moduleIndex.Tasks, this._taskForm.value.Id, this._taskForm).then((res:any)=>{
        this.confirmation.emit(true);
      })
    }
  }

  deleteTask(){
    this.pnp.deleteListItem(this.pnp.moduleIndex.Tasks, this._taskForm.value.Id).then(() => this.confirmation.emit(true))
  }
  onChangeTaskStatus() {
    // const currentDate = new Date().toISOString().substring(0, 10);
    const currentDate = new Date();
    if (this._taskForm.get('Status')!.value == "In Progress") {
      this._taskForm.patchValue({
        StartDate: currentDate,
      });
    }
    if (this._taskForm.get('Status')!.value == "Completed") {
      this._taskForm.patchValue({
        StartDate: this._taskForm.get('StartDate')!.value ? this._taskForm.get('StartDate')!.value : currentDate,
        CompletedDate: currentDate,
      });
    }
    this.common.markDirty(this._taskForm,['StartDate','CompletedDate']);
  }
}
