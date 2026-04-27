import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'Connect',
        pathMatch: 'full'
    },
    {
        path: 'Connect',
        title: 'Connect | FrontDoor',
        loadChildren: () => import ('./connect/connect.module').then(m => m.ConnectModule)
    },
    {
        path: 'Hub',
        title: 'Hub | FrontDoor',
        loadChildren: () => import ('./hub/hub.module').then(m => m.HubModule)
    },
    {
        path: 'Deliver',
        title: 'Deliver | FrontDoor',
        loadChildren: () => import ('./deliver/deliver.module').then(m => m.DeliverModule)
    },
    {
        path: 'Insights',
        title: 'Insights | FrontDoor',
        loadChildren: () => import ('./insights/insights.module').then(m => m.InsightsModule)
    },
    {
        path: 'Admin',
        title: 'Admin | FrontDoor',
        loadChildren: () => import ('./admin/admin.module').then(m => m.AdminModule)
    }
];

