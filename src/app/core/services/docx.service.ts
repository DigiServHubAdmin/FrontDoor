import { inject, Injectable } from '@angular/core';
import PizZip from 'pizzip';
//import PizZipUtils from 'pizzip/utils/index.js';
// import { saveAs } from 'file-saver';
import Docxtemplater from 'docxtemplater';
import { PnpService} from 'zenith-suite';
import { CommonService } from './common.service';
 
@Injectable({
  providedIn: 'root'
})
export class WordTemplateService {
    private pnp = inject(PnpService);
    private common = inject(CommonService);

  generateDocument(listname:string, data: any,path:string){
      const url = path
      return this.pnp.getFileByUrl(url).getBuffer().then((res:any)=>{
        const zip = new PizZip(res);
        const doc = new Docxtemplater(zip, {
          paragraphLoop: true,
          linebreaks: true,
        });
        doc.setData(data);
        try {
          // render the document (replace all occurences of {first_name} by John, {last_name} by Doe, ...)
          doc.render();
        } catch (error: any) {
            // The error thrown here contains additional information when logged with JSON.stringify (it contains a properties object containing all suberrors).
            function replaceErrors(key: string, value: any) {
              if (value instanceof Error) {
                return Object.getOwnPropertyNames(value).reduce(function (error: any, key: string) {
                  error[key] = (value as any)[key]; // Use type assertion for 'value'
                  return error;
                }, {});
              }
              return value;
            }
            console.log(JSON.stringify({ error: error }, replaceErrors));
 
          if (error.properties && error.properties.errors instanceof Array) {
            const errorMessages = error.properties.errors
              .map(function (error:any) {
                return error.properties.explanation;
              })
              .join('\n');
            console.log('errorMessages', errorMessages);
            // errorMessages is a humanly readable message looking like this :
            // 'The tag beginning with "foobar" is unopened'
          }
          throw error;
        }
        const fileContent = doc.getZip().generate({
          type: 'blob',
          mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        });
        const path = `/sites/FrontDoor/Lists/${listname}/Attachments/${data.ParentID}`;
        this.pnp.addFiles(path,fileContent,`${data.ParentID}_${data.Template}`).then(res=>{
          this.common.getAttachments(data.ParentID,listname)
          const url = `https://digiservhub.sharepoint.com/:w:/r/sites/FrontDoor/_layouts/15/Doc.aspx?sourcedoc={${res.data.UniqueId}}&action=view`
          const settings = "directories=0,titlebar=0,toolbar=0,location=0,status=0,menubar=0,scrollbars=no,resizable=no"
          window.open(url,`${data.ParentID}_${data.ISBN}`,settings);
        });
        
        // Output the document using Data-URI
        // saveAs(fileContent, 'output.docx');
      })   
    }
}