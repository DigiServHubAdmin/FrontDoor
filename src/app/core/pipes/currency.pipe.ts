import { CurrencyPipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'customcurrency',
  standalone: true
})
export class CustomCurrencyPipe implements PipeTransform {
  transform(val: string) {
    if(!val) return null;
    const value = typeof val === 'number' ? val : val.replace(/\$|,/g, '');    
    const transformedCurrency = new CurrencyPipe('en-US').transform(parseFloat(value),'USD','symbol','1.0-0')
    return transformedCurrency;
    // return new Intl.NumberFormat('en-US', {
    //   style: 'currency',
    //   currency: 'USD',
    //   minimumFractionDigits: 0,
    // }).format(Number(val.replace('$', '')));
   
  }
}
