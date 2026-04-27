import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { TriageComponent } from './triage/triage.component';
import { QueuesComponent } from './queues/queues.component';
import { WorkloadComponent } from './workload/workload.component';
import { KnowledgebaseComponent } from '../shared/knowledgebase/knowledgebase.component';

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
        title: 'Home | Hub',
        component: HomeComponent,
      },
      {
        path: 'Triage',
        title: 'Triage | Hub',
        component: TriageComponent,
      },
      {
        path: 'Queues',
        title: 'Queues | Hub',
        component: QueuesComponent,
      },
      {
        path: 'Workload',
        title: 'Workload | Hub',
        component: WorkloadComponent,
      },
      {
        path: 'KnowledgeCenter',
        title: 'KnowledgeCenter | Hub',
        component: KnowledgebaseComponent,
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HubRoutingModule { }
