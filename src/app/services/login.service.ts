import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';


interface LoginProfile {
  token: string;
  user: User;
}

interface User {
  email: string;
  name: string;
  user: string;
}

interface InitLogin {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class LoginServices {

  private profile: LoginProfile | undefined;
  private apiUrl: string = "http://localhost:8000";

  constructor(private http: HttpClient) {
    if (localStorage.getItem('profile') !== null) {
      this.profile = JSON.parse("" + localStorage.getItem('profile'));
    }
  }

  getProfile() {
    return this.profile;
  }

  public login(user: InitLogin): Observable<any> {
    const url = `${this.apiUrl}/api/login`;

    let headers = new HttpHeaders({
      Accept: 'application/json', //////////editaaaaaaaaaaaaaaaaaaaaaaaaaaaaarrr
      'Content-Type': 'application/json',
    });

    return this.http.post(url, user, {headers: headers}).pipe(
      tap(res => {
        localStorage.setItem('profile', JSON.stringify(res));
        this.profile = JSON.parse("" + localStorage.getItem('profile'));
      })
    );
  }

  removeProfile() {
    this.profile = undefined;
    localStorage.removeItem('profile');
  }
}
