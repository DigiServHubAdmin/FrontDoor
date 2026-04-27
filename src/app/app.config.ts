import { APP_INITIALIZER, ApplicationConfig, ErrorHandler, importProvidersFrom } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';

import { routes } from './app.routes';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { BASE_URL_TOKEN, CustomErrorHandlerService, GlobalHttpErrorHandlerInterceptor, PnpService } from 'zenith-suite';
import { environment } from '../environments/environment';
import { AppConfig } from './core/config';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonService } from './core/services/common.service';
import { CurrencyInputDirective } from './core/directive/currency-input.directive';
import { CurrencyPipe } from '@angular/common';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes,withHashLocation()),
    importProvidersFrom(BrowserAnimationsModule,HttpClientModule),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: GlobalHttpErrorHandlerInterceptor,
      multi: true
    },
    {
      provide: ErrorHandler,
      useClass: CustomErrorHandlerService
    },
    {
      provide: BASE_URL_TOKEN,
      useValue: `${environment.Origin}/sites/${AppConfig.appName}`
    },
    {
      provide: APP_INITIALIZER,
      useFactory: (pnp:PnpService,cs:CommonService) => () =>pnp.ngOnInit().then(res=>{
        cs.dropdownvalues();
      }),
      deps: [PnpService,CommonService],
      multi: true
    },
    CurrencyPipe,
    CurrencyInputDirective
  ]
};
