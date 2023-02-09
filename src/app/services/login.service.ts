import { Injectable, OnInit } from '@angular/core';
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
  providedIn: 'root',
})
export class LoginServices{
  private profile: LoginProfile | undefined;
  private apiUrl: string = 'http://localhost:8000';

  constructor(private http: HttpClient) {
      this.profile = JSON.parse('' + localStorage.getItem('profile'));
  }

  getProfile() {
    if (this.profile){
      this.profile = JSON.parse('' + localStorage.getItem('profile'));
    }
    return this.profile;
  }

  public login(user: InitLogin): Observable<any> {
    const url = `${this.apiUrl}/api/login`;

    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });

    return this.http.post(url, user, { headers: headers }).pipe(
      tap((res) => {
        localStorage.setItem('profile', JSON.stringify(res));
        this.profile = JSON.parse('' + localStorage.getItem('profile'));
      })
    );
  }

  public getUser(): Observable<any> {
    const url = `${this.apiUrl}/api/user`;

    let headers = new HttpHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + this.profile?.token,
    });
    return this.http.get(url, { headers: headers }).pipe(
      tap((res) => {
        localStorage.setItem('profile', JSON.stringify(res));
        this.profile = JSON.parse('' + localStorage.getItem('profile'));
        console.log("res")
      })
    );
  }

  removeProfile() {
    this.profile = undefined;
    localStorage.removeItem('profile');
  }
}
