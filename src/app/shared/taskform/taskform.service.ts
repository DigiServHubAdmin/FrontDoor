import { Injectable, ComponentFactoryResolver, ApplicationRef, Injector, Input } from '@angular/core';
import { TaskformComponent } from './taskform.component';
import { FormGroup } from '@angular/forms';



declare var $: any;

@Injectable({
  providedIn: 'root'
})
export class ZenTaskFormDialog {
    // @Input() _taskForm!: FormGroup;
    constructor(
        private resolver: ComponentFactoryResolver,
        private appRef: ApplicationRef,
        private injector: Injector
      ) { }
    
      openConfirmDialog(): Promise<boolean> {
        return new Promise<boolean>((resolve, reject) => {
          const componentFactory = this.resolver.resolveComponentFactory(TaskformComponent);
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
            $('#zenTaskFormDialog').modal('show');
        });
      }
      pathTaskFormDialog(data:any): Promise<boolean> {
        return new Promise<boolean>((resolve, reject) => {
          const componentFactory = this.resolver.resolveComponentFactory(TaskformComponent);
          const componentRef = componentFactory.create(this.injector);
          componentRef.instance.mapFormValues(data);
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
            $('#zenTaskFormDialog').modal('show');
        });
      }
}
