import { Component, ElementRef, EventEmitter, Input, Type, OnDestroy, Output, SimpleChanges, ViewChild, ViewContainerRef, inject, ComponentFactoryResolver } from '@angular/core';
import { ControlContainer, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PipesModule, PnpService, ZenIconComponent, ZenInputComponent, ZenSelectComponent, ZenTextareaComponent, ZenUserComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { CommonModule } from '@angular/common';
declare var $: any;

@Component({
  selector: 'app-compdialog',
  standalone: true,
  imports: [CommonModule,FormsModule,ZenIconComponent,PipesModule],
  templateUrl: './compdialog.component.html',
  styles: ``,
  // viewProviders:[
  //   {
  //     provide:ControlContainer,
  //     useFactory: () => inject(ControlContainer, {skipSelf: true})
  //   }
  // ]
})
export class CompdialogComponent {
  @ViewChild('dynamicContainer', { read: ViewContainerRef, static: true }) dynamicContainer!: ViewContainerRef;
  @Input() dynamicComponent!: Type<any>;
  @Input() parentForm!: FormGroup;
  // parentForm1 = inject(ControlContainer);
  response:any;
  @Output() compResponse: EventEmitter<string> = new EventEmitter<string>();

   constructor(private elementRef: ElementRef, private resolver: ComponentFactoryResolver) {
     document.addEventListener('keydown', this.handleKeyDown.bind(this));
   }
   ngOnInit() {
    if (this.dynamicComponent) {
      const componentFactory = this.resolver.resolveComponentFactory(this.dynamicComponent);
      this.dynamicContainer.clear(); // Clear any existing components
      const componentRef = this.dynamicContainer.createComponent(componentFactory); // Dynamically add the component
      componentRef.instance.parentForm = this.parentForm;

      // Subscribe to the selected value from the dynamic component
      if (componentRef.instance.CompEmitter) {
          componentRef.instance.CompEmitter.subscribe((value: string) => {
          this.response = value;
        });
      }
      if (componentRef.instance.parentForm) {

      }
    }
    // console.log(this.parentForm1);
    
  }
   // async ngOnChanges(changes: SimpleChanges){
 
   // }
   ngOnDestroy() {
      // Remove event listener when component is destroyed
      document.removeEventListener('keydown', this.handleKeyDown.bind(this));
     this.removeModalBackdrop();
   }
   confirm(confirmed: string) {
     this.compResponse.emit(this.response);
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
       this.compResponse.emit('false');
     }
   }
   sendMessage(){
    this.compResponse.emit(this.response);
    this.removeModalBackdrop();
   }
}
