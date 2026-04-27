import { Component, ElementRef, EventEmitter, Input, OnDestroy, Output, SimpleChanges, inject } from '@angular/core';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PipesModule, PnpService, ZenIconComponent, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent, ZenUserComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { CommonModule } from '@angular/common';
declare var $: any;


@Component({
  selector: 'app-attachmentform',
  standalone: true,
  imports: [CommonModule,FormsModule,ZenIconComponent,PipesModule],
  templateUrl: './attachmentform.component.html',
  styles: ``
})
export class AttachmentformComponent {
  @Input() ItemDetails: any;
  varGroup:any = {};

  @Output() confirmation: EventEmitter<boolean> = new EventEmitter<boolean>();
  public common = inject(CommonService);
  public pnp = inject(PnpService);
  
  constructor(private elementRef: ElementRef) {
    document.addEventListener('keydown', this.handleKeyDown.bind(this));
    // this.common.ItemAttachments = [];
    // this.common.selectedFiles = [];
  }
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
}
