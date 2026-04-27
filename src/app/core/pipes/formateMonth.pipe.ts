import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';
@Pipe({
  name: 'formatMonth'
})
export class MonthFormatPipe implements PipeTransform {
  transform(value: any, dateField: string) {
    if(!value) return [];
    if(!dateField) return value;
    const transformedData = value.map((item:any) => ({
        ...item,
        [dateField]: new DatePipe('en-US').transform(item[dateField], 'MMMM y'),
    }));
    return transformedData
  }
}