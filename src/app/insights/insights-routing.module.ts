import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReportsComponent } from './reports/reports.component';
import { TeammanagementComponent } from './teammanagement/teammanagement.component';
import { ServiceareaComponent } from './servicearea/servicearea.component';
import { KpiComponent } from './kpi/kpi.component';
import { ExecutiveComponent } from './executive/executive.component';
import { HomeComponent } from './home/home.component';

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
        title: 'Home | Insights',
        component: HomeComponent,
      },
      {
        path: 'Executive',
        title: 'Executive | Insights',
        component: ExecutiveComponent,
      },
      {
        path: 'KPIs',
        title: 'KPIs | Insights',
        component: KpiComponent,
      },
      {
        path: 'ServiceArea',
        title: 'Workload | Insights',
        component: ServiceareaComponent,
      },
      {
        path: 'TeamManagement',
        title: 'Team Management | Insights',
        component: TeammanagementComponent,
      },
      {
        path: 'Reports',
        title: 'Reports | Insights',
        component: ReportsComponent,
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InsightsRoutingModule { }
