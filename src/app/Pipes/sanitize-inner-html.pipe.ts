import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'sanitizeInnerHtml'
})
export class SanitizeInnerHtmlPipe implements PipeTransform {

  constructor(private SanitizeHtml : DomSanitizer ){
 
  }

  transform(DomElements: string): SafeHtml{
    return this.SanitizeHtml.bypassSecurityTrustHtml(DomElements)
  }
  

}
