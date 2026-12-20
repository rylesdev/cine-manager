import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'appreciation',
})
export class AppreciationPipe implements PipeTransform {
  transform(note:number): string {
    if (note < 5) {
      return "A revoir";
    } else if (note >=5 && note <=8) {
      return "Correct";
    } else {
      return "Excellent";
    }
  }
}
