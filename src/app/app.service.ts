import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AppService {
  constructor(private readonly http: HttpClient) {}

  sayHello(): Observable<string> {
    return this.http.get('api/hello', { responseType: 'text' });
  }
}
