import { Injectable, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { UserService } from 'api/services';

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
export class LoginServices {
  private profile: LoginProfile | undefined;

  constructor(private http: HttpClient, private userService: UserService) {
    this.profile = JSON.parse('' + localStorage.getItem('profile'));
  }

  getProfile() {
    if (this.profile) {
      this.profile = JSON.parse('' + localStorage.getItem('profile'));
    }
    return this.profile;
  }

  public login(user: InitLogin): Observable<any> {
    return this.userService.loginUser({ body: { email: user.email, password: user.password } }).pipe(
      tap((res) => {
        localStorage.setItem('profile', JSON.stringify(res));
        this.profile = JSON.parse('' + localStorage.getItem('profile'));
      })
    );
  }

  public getUser(): Observable<any> {
    return this.userService.getInfoUser().pipe(
      tap((res: any) => {
        this.profile = JSON.parse('' + localStorage.getItem('profile'));
        if (this.profile) {
          this.profile.user = res;
          localStorage.setItem('profile', JSON.stringify(this.profile));
        }
      })
    );
  }

  removeProfile() {
    this.profile = undefined;
    localStorage.removeItem('profile');
  }
}
