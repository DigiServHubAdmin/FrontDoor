import { Component, ElementRef, EventEmitter, Input, OnDestroy, Output, SimpleChanges, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PipesModule, PnpService, ZenIconComponent, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent, ZenUserComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { CommonModule } from '@angular/common';
declare var $: any;


@Component({
  selector: 'app-workstream',
  standalone: true,
  imports: [CommonModule,FormsModule,ZenIconComponent,PipesModule],
  templateUrl: './workstream.component.html',
  styles: ``
})
export class WorkstreamComponent {
  // @Input() ItemDetails: any;
  varGroup:any = {};
  selectedWorkstream!: string; // Default selected value
  allWorkstreams = [
    {Name: 'Internal Permissions', Icon: 'internalpermissions'},
    {Name: 'Contract Management', Icon: 'contractmanagement'},
    {Name: 'Sourcing - Global Procurement', Icon: 'sourcinggp'},
    {Name: 'Soucing - Contingent Workforce', Icon: 'contingentworkforce'},
    {Name: 'Author Publishing', Icon: 'authorpublishing'},
    {Name: 'Business Parter', Icon: 'businesspartner'},
    // {Name: 'Business Partner - Submission', Icon: 'submit'},
  ]
  @Output() confirmation: EventEmitter<string> = new EventEmitter<string>();
  // public common = inject(CommonService);
  // public pnp = inject(PnpService);
  
  constructor(private elementRef: ElementRef) {
    document.addEventListener('keydown', this.handleKeyDown.bind(this));
  }
  // async ngOnChanges(changes: SimpleChanges){

  // }
  ngOnDestroy() {
     // Remove event listener when component is destroyed
     document.removeEventListener('keydown', this.handleKeyDown.bind(this));
    this.removeModalBackdrop();
  }
  confirm(confirmed: string) {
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
      this.confirmation.emit('false');
    }
  }
  sendMessage() {
    this.confirmation.emit(this.selectedWorkstream);
  }
}
