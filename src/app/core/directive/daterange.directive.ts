import { Directive, HostListener, Input, OnInit } from '@angular/core';
import { ControlValueAccessor, NgControl } from '@angular/forms';


@Directive({
  selector: '[appDaterange]',
  standalone: true
})
export class DaterangeDirective{


  @Input() appDisableDates!: string[];

  constructor(private ngControl: NgControl) { }

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    event.preventDefault();
  }

  // ngOnInit() {
  //   const nativeInput = this.ngControl?.control?.valueAccessor?.writeValue;

  //   this.ngControl.control.valueChanges.subscribe(value => {
  //     if (nativeInput) {
  //       nativeInput.call(this.ngControl.control.valueAccessor, value);
  //     }
  //   });
  // }

}
