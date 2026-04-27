import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';
@Pipe({
  name: 'healthRAG'
})
export class healthRAGPipe implements PipeTransform {
  transform(value: any, RAGField: string) {
    if(!value) return [];
    if(!RAGField) return value;
    // const transformedData = value.map((item:any) => ({
    //     ...item,
    //     [dateField]: new DatePipe('en-US').transform(item[dateField], 'MMMM y'),
    // }));
    return `<span class="custom-date">${RAGField}</span>`
  }
}