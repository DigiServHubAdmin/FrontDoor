import { Injectable, ComponentFactoryResolver, ApplicationRef, Injector, Input, ComponentRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { CompdialogComponent } from './compdialog.component';
import { Type } from '@angular/core'; // Needed for passing component type
declare var $: any;

@Injectable({
  providedIn: 'root'
})
export class ZenComponentDialog {
    constructor(
        private resolver: ComponentFactoryResolver,
        private appRef: ApplicationRef,
        private injector: Injector
      ) { }
    
      openConfirmDialog(displayComponent: Type<any>,formGroup:FormGroup): Promise<any> {
        return new Promise<any>((resolve, reject) => {
          const componentFactory = this.resolver.resolveComponentFactory(CompdialogComponent);
          const componentRef = componentFactory.create(this.injector);
          
          // Inject the dynamic component into WorkstreamComponent's input
          componentRef.instance.dynamicComponent = displayComponent;
          componentRef.instance.parentForm = formGroup; // Pass the form group

          // Subscribe to the modal component's output event
          componentRef.instance.compResponse.subscribe((response: any) => {
            resolve(response);
            this.appRef.detachView(componentRef.hostView);
            componentRef.destroy();
          });
    
          // Attach the component to the DOM
          this.appRef.attachView(componentRef.hostView);
          const domElement = (componentRef.hostView as any).rootNodes[0] as HTMLElement;
            
            // const container = document.getElementById('actionContainer') as HTMLElement
            // console.log(container);            
            // // Append to the specified container
            // container.appendChild(domElement);
            
            document.body.appendChild(domElement);
           
            // Manually trigger Bootstrap modal initialization
            $('#zenChatFormDialog').modal('show');
        });
      }
}
