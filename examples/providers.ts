import { inject, Injectable, InjectionToken } from '@angular/core';

export const API_ORIGIN = new InjectionToken<string>('API_ORIGIN');
@Injectable()
export class EndpointBuilder {
  private readonly origin=inject(API_ORIGIN);
  product(id:string):string {
    return new URL('/api/products/'+encodeURIComponent(id),this.origin).toString();
  }
}
export const API_DEPENDENCIES = [
  {provide:API_ORIGIN,useValue:'https://api.example.invalid'},
  EndpointBuilder,
];
