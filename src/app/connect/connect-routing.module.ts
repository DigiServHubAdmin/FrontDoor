import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { MyrequestsComponent } from './myrequests/myrequests.component';
import { TemplatesComponent } from '../shared/templates/templates.component';
import { KnowledgebaseComponent } from '../shared/knowledgebase/knowledgebase.component';
import { ForumComponent } from '../shared/forum/forum.component';
import { BulletinComponent } from '../shared/bulletin/bulletin.component';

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
        title: 'Home | Connect',
        component: HomeComponent,
      },
      {
        path: 'MyRequests',
        title: 'MyRequests | Connect',
        component: MyrequestsComponent,
      },
      {
        path: 'Bulletin',
        title: 'Bulletin | Connect',
        component: BulletinComponent,
      },
      {
        path: 'Forum',
        title: 'Forum | Connect',
        component: ForumComponent,
      },
      {
        path: 'KnowledgeBase',
        title: 'KnowledgeBase | Connect',
        component: KnowledgebaseComponent,
      },
      {
        path: 'Templates',
        title: 'Templates | Connect',
        component: TemplatesComponent,
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConnectRoutingModule { }
