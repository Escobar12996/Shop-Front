/* tslint:disable */
/* eslint-disable */
import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpContext } from '@angular/common/http';
import { BaseService } from '../base-service';
import { ApiConfiguration } from '../api-configuration';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder } from '../request-builder';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';



/**
 * User
 */
@Injectable({
  providedIn: 'root',
})
export class UserService extends BaseService {
  constructor(
    config: ApiConfiguration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * Path part for operation getInfoUser
   */
  static readonly GetInfoUserPath = '/user';

  /**
   * Get Info User.
   *
   * Get Info User
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getInfoUser()` instead.
   *
   * This method doesn't expect any request body.
   */
  getInfoUser$Response(params?: {
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'token'?: string;
'user'?: {
'user'?: string;
'name'?: string;
'email'?: string;
};
}>> {

    const rb = new RequestBuilder(this.rootUrl, UserService.GetInfoUserPath, 'get');
    if (params) {
    }

    return this.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context: context
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<{
        'token'?: string;
        'user'?: {
        'user'?: string;
        'name'?: string;
        'email'?: string;
        };
        }>;
      })
    );
  }

  /**
   * Get Info User.
   *
   * Get Info User
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getInfoUser$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getInfoUser(params?: {
  },
  context?: HttpContext

): Observable<{
'token'?: string;
'user'?: {
'user'?: string;
'name'?: string;
'email'?: string;
};
}> {

    return this.getInfoUser$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'token'?: string;
'user'?: {
'user'?: string;
'name'?: string;
'email'?: string;
};
}>) => r.body as {
'token'?: string;
'user'?: {
'user'?: string;
'name'?: string;
'email'?: string;
};
})
    );
  }

  /**
   * Path part for operation loginUser
   */
  static readonly LoginUserPath = '/login';

  /**
   * Login User.
   *
   * Login User
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `loginUser()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  loginUser$Response(params: {

    /**
     * Email and password
     */
    body: {
'email': string;
'password': string;
}
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'token'?: string;
'user'?: {
'user'?: string;
'name'?: string;
'email'?: string;
};
}>> {

    const rb = new RequestBuilder(this.rootUrl, UserService.LoginUserPath, 'post');
    if (params) {
      rb.body(params.body, 'application/json');
    }

    return this.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context: context
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<{
        'token'?: string;
        'user'?: {
        'user'?: string;
        'name'?: string;
        'email'?: string;
        };
        }>;
      })
    );
  }

  /**
   * Login User.
   *
   * Login User
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `loginUser$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  loginUser(params: {

    /**
     * Email and password
     */
    body: {
'email': string;
'password': string;
}
  },
  context?: HttpContext

): Observable<{
'token'?: string;
'user'?: {
'user'?: string;
'name'?: string;
'email'?: string;
};
}> {

    return this.loginUser$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'token'?: string;
'user'?: {
'user'?: string;
'name'?: string;
'email'?: string;
};
}>) => r.body as {
'token'?: string;
'user'?: {
'user'?: string;
'name'?: string;
'email'?: string;
};
})
    );
  }

  /**
   * Path part for operation logoutUser
   */
  static readonly LogoutUserPath = '/logout';

  /**
   * Logout User.
   *
   * Logout User
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `logoutUser()` instead.
   *
   * This method doesn't expect any request body.
   */
  logoutUser$Response(params?: {
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'token'?: string;
'user'?: {
'user'?: string;
'name'?: string;
'email'?: string;
};
}>> {

    const rb = new RequestBuilder(this.rootUrl, UserService.LogoutUserPath, 'post');
    if (params) {
    }

    return this.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context: context
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<{
        'token'?: string;
        'user'?: {
        'user'?: string;
        'name'?: string;
        'email'?: string;
        };
        }>;
      })
    );
  }

  /**
   * Logout User.
   *
   * Logout User
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `logoutUser$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  logoutUser(params?: {
  },
  context?: HttpContext

): Observable<{
'token'?: string;
'user'?: {
'user'?: string;
'name'?: string;
'email'?: string;
};
}> {

    return this.logoutUser$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'token'?: string;
'user'?: {
'user'?: string;
'name'?: string;
'email'?: string;
};
}>) => r.body as {
'token'?: string;
'user'?: {
'user'?: string;
'name'?: string;
'email'?: string;
};
})
    );
  }

}
