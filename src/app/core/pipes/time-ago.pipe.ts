import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeAgo',
  standalone: true
})
export class TimeAgoPipe implements PipeTransform {

  transform(value: any): string {
    if (!value) return '';

    const timeDifference = Math.abs(Math.floor((+new Date().getTime() - +new Date(value).getTime()) / 1000)); // in seconds
    console.log(timeDifference);
    
    let result: string;

    const minutes = Math.floor(timeDifference / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (timeDifference < 60) {
      result = 'a few seconds ago';
    } else if (minutes < 60) {
      result = `${minutes} mins ago`;
    } else if (hours < 24) {
      result = `${hours} hr${hours > 1 ? 's' : ''} ago`;
    } else {
      // Display the full date and time if more than 24 hours
      const date = new Date(value);
      const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      };
      result = date.toLocaleDateString(undefined, options); // uses local format
    }

    return result;
  }
}
