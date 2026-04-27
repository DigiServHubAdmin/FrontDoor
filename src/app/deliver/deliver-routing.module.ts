import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { MyworkspaceComponent } from './myworkspace/myworkspace.component';
import { MycapacityComponent } from './mycapacity/mycapacity.component';
import { KnowledgebaseComponent } from '../shared/knowledgebase/knowledgebase.component';
import { QcComponent } from './qc/qc.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        redirectTo: 'Home',
        pathMatch: 'full'
      },
      {
        path: 'Home',
        title: 'Home | Deliver',
        component: HomeComponent,
      },
      {
        path: 'MyWorkspace',
        title: 'MyWorkspace | Deliver',
        component: MyworkspaceComponent,
      },
      {
        path: 'MyCapacity',
        title: 'MyCapacity | Deliver',
        component: MycapacityComponent,
      },
      {
        path: 'QualityCheck',
        title: 'QualityCheck | Deliver',
        component: QcComponent,
      },
      {
        path: 'KnowledgeCenter',
        title: 'KnowledgeCenter | Deliver',
        component: KnowledgebaseComponent,
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeliverRoutingModule { }
