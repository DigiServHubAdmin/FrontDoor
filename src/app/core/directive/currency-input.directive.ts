import { Directive, ElementRef, HostListener, Injectable, Input, OnChanges, OnInit, Renderer2, SimpleChanges, forwardRef } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Directive({
  selector: '[currencyInput]',
  standalone: true,
  providers: [
    CurrencyPipe,
  ]
})
export class CurrencyInputDirective implements ControlValueAccessor, OnInit{

  private onChange: any = () => {};
  private onTouched: any = () => {};

  // build the regex based on max pre decimal digits allowed
  private regexString(max?: number) {
    const maxStr = max ? `{0,${max}}` : `+`;
    return `^(\\d${maxStr}(\\.\\d{0,2})?|\\.\\d{0,2})$`;
  }
  private digitRegex!: RegExp;
  private setRegex(maxDigits?: number) {
    this.digitRegex = new RegExp(this.regexString(maxDigits), 'g');
  }
  @Input() set maxDigits(maxDigits: number) {
    this.setRegex(maxDigits);
  }

  @Input() set ngModelValue(value: any) {
    if (value !== undefined) {
      this.writeValue(value);
    }
  }

  private el: HTMLInputElement;

  constructor(
    private elementRef: ElementRef,
    private currencyPipe: CurrencyPipe
  ) {
    this.el = this.elementRef.nativeElement;
    this.setRegex();
  }

  ngOnInit() {
    const value = this.currencyPipe.transform(this.el.value, 'USD');
    if (value) {
      this.el.value = value;
    }
    this.onTouched
  }

  @HostListener('focus', ['$event.target.value'])
  onFocus(value: any) {
    // on focus remove currency formatting
    this.el.value = value.replace(/[^0-9.]+/g, '');
    this.el.select();
  }

  @HostListener('blur', ['$event.target.value'])
  onBlur(value: any) {
    // on blur, add currency formatting
    const formattedValue = this.currencyPipe.transform(value, 'USD', 'symbol', '1.0-0');
    if (formattedValue) {
      this.el.value = formattedValue;
    }
    this.onChange(this.el.value); // Notify Angular forms that the value has changed
    this.onTouched(); // Notify Angular forms that the input has been touched
  }

  @HostListener('keydown.control.z', ['$event.target.value'])
  onUndo(value: any) {
    this.el.value = '';
  }

  // variable to store last valid input
  private lastValid = '';
  @HostListener('input', ['$event'])
  onInput(event: any) {
    // on input, run regex to only allow certain characters and format
    const cleanValue = (event.target.value.match(this.digitRegex) || []).join('');
    if (cleanValue || !event.target.value) {
      this.lastValid = cleanValue;
    }
    this.el.value = cleanValue || this.lastValid;
    this.onChange(this.el.value); // Notify Angular forms that the value has changed
  }

  // Implement ControlValueAccessor interface
  writeValue(value: any): void {
    this.el.value = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  
}
