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

import { Category } from '../models/category';
import { CategoryAndProducts } from '../models/category-and-products';


/**
 * CategoryExternal
 */
@Injectable({
  providedIn: 'root',
})
export class CategoryExternalService extends BaseService {
  constructor(
    config: ApiConfiguration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * Path part for operation getCategoryMenu
   */
  static readonly GetCategoryMenuPath = '/v1/category/getCategoryMenu';

  /**
   * Get Category menu.
   *
   * Get Category menu
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getCategoryMenu()` instead.
   *
   * This method doesn't expect any request body.
   */
  getCategoryMenu$Response(params?: {
  },
  context?: HttpContext

): Observable<StrictHttpResponse<Array<Category>>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryExternalService.GetCategoryMenuPath, 'get');
    if (params) {
    }

    return this.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context: context
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<Array<Category>>;
      })
    );
  }

  /**
   * Get Category menu.
   *
   * Get Category menu
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getCategoryMenu$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getCategoryMenu(params?: {
  },
  context?: HttpContext

): Observable<Array<Category>> {

    return this.getCategoryMenu$Response(params,context).pipe(
      map((r: StrictHttpResponse<Array<Category>>) => r.body as Array<Category>)
    );
  }

  /**
   * Path part for operation getCategoryByUrl
   */
  static readonly GetCategoryByUrlPath = '/v1/category/getCategoryAndProductsByUrl/{url}';

  /**
   * Get Category by Url.
   *
   * Get Category by Url
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getCategoryByUrl()` instead.
   *
   * This method doesn't expect any request body.
   */
  getCategoryByUrl$Response(params: {

    /**
     * The URL slug of the category
     */
    url: string;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<CategoryAndProducts>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryExternalService.GetCategoryByUrlPath, 'get');
    if (params) {
      rb.path('url', params.url, {});
    }

    return this.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context: context
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<CategoryAndProducts>;
      })
    );
  }

  /**
   * Get Category by Url.
   *
   * Get Category by Url
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getCategoryByUrl$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getCategoryByUrl(params: {

    /**
     * The URL slug of the category
     */
    url: string;
  },
  context?: HttpContext

): Observable<CategoryAndProducts> {

    return this.getCategoryByUrl$Response(params,context).pipe(
      map((r: StrictHttpResponse<CategoryAndProducts>) => r.body as CategoryAndProducts)
    );
  }

}
