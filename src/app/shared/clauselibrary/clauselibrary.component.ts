import { CommonModule } from '@angular/common';
import { Component, ElementRef, TemplateRef, ViewChild, ViewContainerRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PipesModule, PnpService, ZenContentcardComponent, ZenIconComponent, ZenSummarycardComponent, ZenTableComponent, ZenTabComponent, LoaderService, ZenFormComponent, ZenConfirmDialog, ZenInputComponent, ZenSelectComponent, ZenUserComponent, ZenTextareaComponent } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'zen-clauselibrary',
  standalone: true,
  imports: [CommonModule,RouterLink,ZenSummarycardComponent,ZenContentcardComponent,
    ZenIconComponent,ZenTableComponent,PipesModule,ZenTabComponent,FormsModule,ZenFormComponent,ReactiveFormsModule,
    ZenInputComponent,ZenSelectComponent,ZenUserComponent,ZenTextareaComponent],
  templateUrl: './clauselibrary.component.html',
  styles: ``
})
export class ClauselibraryComponent {
  public pnp = inject(PnpService);
  public common = inject(CommonService);
  varGroup:any = {}
  isExpanded: boolean = false;
  ngOnInit() {
    const userFilter = '';
    this.pnp.allListItems(this.pnp.moduleIndex.CTLibrary,this.common.qSelect('CTLibrary'),this.common.qExpand('CTLibrary'),[userFilter]).then((res:any) =>{
      this.varGroup.allRequests = res;
    })
  }

  toggleWindow() {
    this.isExpanded = !this.isExpanded;
  }

  viewClauseDetails(Item:any){
    this.varGroup.selectedClause = [];
    this.varGroup.selectedClause = Item;
    console.log(Item);
  }
}
