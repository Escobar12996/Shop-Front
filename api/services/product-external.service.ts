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

import { Product } from '../models/product';


/**
 * ProductExternal
 */
@Injectable({
  providedIn: 'root',
})
export class ProductExternalService extends BaseService {
  constructor(
    config: ApiConfiguration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * Path part for operation getNewProducts
   */
  static readonly GetNewProductsPath = '/v1/product/getNewProducts';

  /**
   * Get new Products.
   *
   * Get new Products
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getNewProducts()` instead.
   *
   * This method doesn't expect any request body.
   */
  getNewProducts$Response(params?: {
  },
  context?: HttpContext

): Observable<StrictHttpResponse<Array<Product>>> {

    const rb = new RequestBuilder(this.rootUrl, ProductExternalService.GetNewProductsPath, 'get');
    if (params) {
    }

    return this.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context: context
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<Array<Product>>;
      })
    );
  }

  /**
   * Get new Products.
   *
   * Get new Products
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getNewProducts$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getNewProducts(params?: {
  },
  context?: HttpContext

): Observable<Array<Product>> {

    return this.getNewProducts$Response(params,context).pipe(
      map((r: StrictHttpResponse<Array<Product>>) => r.body as Array<Product>)
    );
  }

  /**
   * Path part for operation getProductByUrl
   */
  static readonly GetProductByUrlPath = '/v1/product/getProductByUrl/{url}';

  /**
   * Get Product by URL.
   *
   * Get Product by URL
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getProductByUrl()` instead.
   *
   * This method doesn't expect any request body.
   */
  getProductByUrl$Response(params: {

    /**
     * The URL slug of the product
     */
    url: string;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<Product>> {

    const rb = new RequestBuilder(this.rootUrl, ProductExternalService.GetProductByUrlPath, 'get');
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
        return r as StrictHttpResponse<Product>;
      })
    );
  }

  /**
   * Get Product by URL.
   *
   * Get Product by URL
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getProductByUrl$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getProductByUrl(params: {

    /**
     * The URL slug of the product
     */
    url: string;
  },
  context?: HttpContext

): Observable<Product> {

    return this.getProductByUrl$Response(params,context).pipe(
      map((r: StrictHttpResponse<Product>) => r.body as Product)
    );
  }

}
