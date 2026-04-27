import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ZenIconComponent, PipesModule, LoaderService, PnpService } from 'zenith-suite';
import { CommonService } from '../../core/services/common.service';

@Component({
  selector: 'app-suggestion',
  standalone: true,
  imports: [CommonModule,FormsModule,ZenIconComponent,PipesModule],
  templateUrl: './suggestion.component.html',
  styles: ``
})
export class SuggestionComponent {
  private pnp = inject(PnpService);
  public common = inject(CommonService);
  private loader =inject(LoaderService);
  @Output() CompEmitter = new EventEmitter<any>();
  varGroup:any = {}
  async ngOnInit() {
    const userFilter_Connect = "Status eq 'Assigned' or Status eq 'In Progress'";
    await this.pnp.allListItems(this.pnp.moduleIndex.ConnectDB,this.common.qSelect('ConnectDB'),this.common.qExpand('ConnectDB'),[userFilter_Connect]).then((response:any) =>{
      this.varGroup.allOpenRequests = response; 
    })
    const userFilter_Profiles = 'IsSME eq 1';
    await this.pnp.allListItems(this.pnp.moduleIndex.Profiles, this.common.qSelect('Profiles'),this.common.qExpand('Profiles'), [userFilter_Profiles]).then(async(res:any) =>{
      this.varGroup.allSMEs = res;
    });
  }
  selectedValue(value:any){
    this.CompEmitter.emit(value)
  }
  getOpenRequests(userId:any){
    const openRequests = this.varGroup.allOpenRequests.filter((i:any)=>(i.AssigneeId === userId)).length;
    return openRequests
  }
}
