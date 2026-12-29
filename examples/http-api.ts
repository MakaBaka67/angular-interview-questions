import { HttpClient, HttpInterceptorFn, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';
import { parseProduct } from './domain.js';
import { EndpointBuilder } from './providers.js';

@Injectable()
export class ProductApi {
  private readonly http = inject(HttpClient);
  private readonly endpoints = inject(EndpointBuilder);
  get(id: string) {
    return this.http
      .get<unknown>(this.endpoints.product(id), {
        params: new HttpParams().set('format', 'json'),
      })
      .pipe(map(parseProduct));
  }
}

/** Educational interceptor, no auth token or hidden external call. */
export const correlationInterceptor: HttpInterceptorFn = (req, next) =>
  next(req.clone({ setHeaders: { 'X-Client': 'angular-interview-lab' } }));
