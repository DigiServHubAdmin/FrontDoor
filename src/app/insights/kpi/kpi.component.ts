import { CommonModule } from '@angular/common';
import { Component, ElementRef, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenSelectComponent, ZenUserComponent, ZenTextareaComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
// import * as PizZip from 'pizzip';
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';
// import { saveAs } from 'file-saver';

@Component({
  selector: 'app-kpi',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule,
    ZenInputComponent,ZenSelectComponent,ZenUserComponent,ZenTextareaComponent],
  templateUrl: './kpi.component.html',
  styles: ``
})
export class KpiComponent {
  @ViewChild('container', {read: ViewContainerRef, static: true}) container!:ViewContainerRef;
  @ViewChild('defaultContent', {read: TemplateRef, static: true}) defaultContent!:TemplateRef<any>;
  @ViewChild('formContent', {read: TemplateRef, static: true}) formContent!:TemplateRef<any>;

  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  public dialog = inject(ZenConfirmDialog);
  varGroup:any = {}
  actionLogForm: FormGroup = this.common.initFormGroup('ActionLog');
  ngOnInit() {
    this.loader.show();
    const userFilter_Connect = "Status eq 'Completed'";
    // this.pnp.allListItems(this.pnp.moduleIndex.ConnectDB, this.common.qSelect('ConnectDB'),this.common.qExpand('ConnectDB'), [userFilter_Connect]).then(async(res:any) =>{
    //   this.varGroup.ConnectItemsCompleted = res;
    //   this.RequestsBenchmarking();
    //   this.cycleTimecal();
    // });
    this.loadDefaultContent();
    this.loader.hide();
  }
  loadDefaultContent(){
    this.container.clear();
    this.container.createEmbeddedView(this.defaultContent);
  }
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file && file.name.endsWith('.docx')) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        const arrayBuffer = e.target.result;
        this.extractDataFromWordDocument(arrayBuffer);
      };
      reader.readAsArrayBuffer(file);
    } else {
      console.error('Please upload a .docx file.');
    }
  }

  extractDataFromWordDocument(arrayBuffer: ArrayBuffer): void {
    try {
      const zip = new PizZip(arrayBuffer);  // Load the docx content
      const doc = new Docxtemplater(zip, {
        paragraphLoop: true,
        linebreaks: true,
      });

      // Get the full text content from the docx
      const text = doc.getFullText();
      console.log('Extracted Text:', text);

      // Now, parse the text to extract key fields from the form
      const extractedFields = this.extractFields(text);
      console.log('Extracted Fields:', extractedFields);
    } catch (error) {
      console.error('Error processing the Word document:', error);
    }
  }

  // Function to extract key fields from the document
  extractFields(text: string): { [key: string]: string } {
    const fields: { [key: string]: string } = {};

    // Example: extract values based on specific keywords in the template
    fields['Contract Owner'] = this.extractFieldValue(text, 'Contract Owner');
    fields['Supplier Name'] = this.extractFieldValue(text, 'Supplier Name');
    fields['Start Date'] = this.extractFieldValue(text, 'Start Date');
    fields['End Date'] = this.extractFieldValue(text, 'End Date');
    fields['Contract Title'] = this.extractFieldValue(text, 'Contract Title');
    fields['Description of Services'] = this.extractFieldValue(text, 'Description of Services');
    fields['Deliverables'] = this.extractFieldValue(text, 'Deliverable or Milestone');

    // Add more field extractions as needed based on the form's structure

    return fields;
  }

  // Helper function to extract the field value based on the label
  extractFieldValue(text: string, label: string): string {
    const regex = new RegExp(`${label}\\s*([^\\n]+)`);
    const match = text.match(regex);
    return match ? match[1].trim() : 'Not Found';
  }
}
