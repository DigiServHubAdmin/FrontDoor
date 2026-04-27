import { Component, inject, Input, SimpleChanges } from '@angular/core';
import { CommonService } from '../../core/services/common.service';
import { PipesModule, PnpService, ZenIconComponent } from 'zenith-suite';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'zen-attachments',
  standalone: true,
  imports: [CommonModule,PipesModule,ZenIconComponent],
  templateUrl: './attachments.component.html',
  styles: 
  `
  
  /* From Uiverse.io by Yaya12085 */ 
.container {
  // height: 300px;
  // width: 300px;
  border-radius: 10px;
  box-shadow: 4px 4px 30px rgba(0, 0, 0, .2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  gap: 5px;
  background-color: rgba(0, 110, 255, 0.041);
}

.header {
  flex: 1;
  width: 100%;
  border: 2px dashed royalblue;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.header svg {
  height: 100px;
}

.header p {
  text-align: center;
  color: black;
}

.footer {
  background-color: rgba(0, 110, 255, 0.075);
  width: 100%;
  height: 40px;
  padding: 8px;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  color: black;
  border: none;
}

.footer svg {
  height: 130%;
  fill: royalblue;
  background-color: rgba(70, 66, 66, 0.103);
  border-radius: 50%;
  padding: 2px;
  cursor: pointer;
  box-shadow: 0 2px 30px rgba(0, 0, 0, 0.205);
}

.footer p {
  flex: 1;
  text-align: left;
  margin-bottom:.1rem;
  padding-left: 1rem
}

#file {
  display: none;
}

  `
})
export class AttachmentsComponent {
  // @Input() form!: FormGroup;
  public common = inject(CommonService);
  public pnp = inject(PnpService);
  private itemAttachmentsSubscription!: Subscription;
  itemAttachments: any;

  ngOnInit(): void {
    this.common.ItemAttachments = [];
    this.common.selectedFiles = [];

    this.itemAttachmentsSubscription = this.common.itemAttachments$.subscribe(
      (attachments) => {
        this.itemAttachments = attachments;
        console.log('Received ItemAttachments:', attachments);
      }
    );
  }
  // async ngOnChanges(changes: SimpleChanges){
  //   if (changes['form']) {
  //     console.log("Get Attachments");
  //   }
  // }
  ngOnDestroy() {
    if (this.itemAttachmentsSubscription) {
      this.itemAttachmentsSubscription.unsubscribe();
    }
  }
}
