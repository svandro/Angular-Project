import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  constructor(private http: HttpClient) {}

  login(phoneNumber: string, password: string) {
    return this.http
      .post('https://rentcar.stepprojects.ge/api/Users/login', {
        phoneNumber: phoneNumber,
        password: password,
      })
      .pipe(
        tap((response: any) => {
          const token = response?.token || response;
          localStorage.setItem('authToken', token);
          localStorage.setItem('phoneNumber', phoneNumber);
        }),
      );
  }

  register(userData: any) {
    return this.http.post('https://rentcar.stepprojects.ge/api/Users/register', userData);
  }

  logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('phoneNumber');
  }

  isLoggedIn() {
    return !!localStorage.getItem('authToken');
  }
}
