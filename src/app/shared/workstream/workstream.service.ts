import { Injectable, ComponentFactoryResolver, ApplicationRef, Injector, Input, ComponentRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { WorkstreamComponent } from './workstream.component';

declare var $: any;

@Injectable({
  providedIn: 'root'
})
export class ZenWorkstreamFormDialog {
    constructor(
        private resolver: ComponentFactoryResolver,
        private appRef: ApplicationRef,
        private injector: Injector
      ) { }
    
      openConfirmDialog(): Promise<string> {
        return new Promise<string>((resolve, reject) => {
          const componentFactory = this.resolver.resolveComponentFactory(WorkstreamComponent);
          const componentRef = componentFactory.create(this.injector);
    
          // Subscribe to the modal component's output event
          componentRef.instance.confirmation.subscribe((confirmed: string) => {
            resolve(confirmed);
            this.appRef.detachView(componentRef.hostView);
            componentRef.destroy();
          });
    
          // Attach the component to the DOM
          this.appRef.attachView(componentRef.hostView);
          const domElement = (componentRef.hostView as any).rootNodes[0] as HTMLElement;
          document.body.appendChild(domElement);
           // Manually trigger Bootstrap modal initialization
            $('#zenChatFormDialog').modal('show');
        });
      }
}
