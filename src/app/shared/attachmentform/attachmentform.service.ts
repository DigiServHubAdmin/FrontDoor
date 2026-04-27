import { Injectable, ComponentFactoryResolver, ApplicationRef, Injector, Input, inject } from '@angular/core';
import { AttachmentformComponent } from './attachmentform.component';
import { CommonService } from '../../core/services/common.service';
import { PnpService } from 'zenith-suite';



declare var $: any;

@Injectable({
  providedIn: 'root'
})
export class ZenAttachmentFormDialog {
    public common = inject(CommonService);
    public pnp = inject(PnpService);
    // @Input() _taskForm!: FormGroup;
    constructor(
        private resolver: ComponentFactoryResolver,
        private appRef: ApplicationRef,
        private injector: Injector
        
      ) { }
    
      openConfirmDialog(): Promise<boolean> {
        return new Promise<boolean>((resolve, reject) => {
          const componentFactory = this.resolver.resolveComponentFactory(AttachmentformComponent);
          const componentRef = componentFactory.create(this.injector);
            
          // Subscribe to the modal component's output event
          componentRef.instance.confirmation.subscribe((confirmed: boolean) => {
            resolve(confirmed);
            this.appRef.detachView(componentRef.hostView);
            componentRef.destroy();
          });
    
          // Attach the component to the DOM
          this.appRef.attachView(componentRef.hostView);
          const domElement = (componentRef.hostView as any).rootNodes[0] as HTMLElement;
          document.body.appendChild(domElement);

           // Manually trigger Bootstrap modal initialization
            $('#zenAttachmentFormDialog').modal('show');
        });
      }
      pathTaskFormDialog(data:any): Promise<boolean> {
        return new Promise<boolean>((resolve, reject) => {
          const componentFactory = this.resolver.resolveComponentFactory(AttachmentformComponent);
          const componentRef = componentFactory.create(this.injector);
          // Subscribe to the modal component's output event
          componentRef.instance.confirmation.subscribe((confirmed: boolean) => {
            resolve(confirmed);
            this.appRef.detachView(componentRef.hostView);
            componentRef.destroy();
          });
    
          // Attach the component to the DOM
          this.appRef.attachView(componentRef.hostView);
          const domElement = (componentRef.hostView as any).rootNodes[0] as HTMLElement;
          document.body.appendChild(domElement);

           // Manually trigger Bootstrap modal initialization
            $('#zenAttachmentFormDialog').modal('show');
        });
      }
}
