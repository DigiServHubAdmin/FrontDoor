import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { SettingsComponent } from './settings/settings.component';
import { ConfigurationComponent } from './configuration/configuration.component';
import { ProfilesComponent } from './profiles/profiles.component';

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
        title: 'Home | Admin',
        component: HomeComponent,
      },
      {
        path: 'Settings',
        title: 'Settings | Admin',
        component: SettingsComponent,
      },
      {
        path: 'Configuration',
        title: 'Configuration | Admin',
        component: ConfigurationComponent,
      },
      {
        path: 'Profiles',
        title: 'Profiles | Admin',
        component: ProfilesComponent,
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
