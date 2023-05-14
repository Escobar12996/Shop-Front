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


@Injectable({
  providedIn: 'root',
})
export class ProductService extends BaseService {
  constructor(
    config: ApiConfiguration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * Path part for operation newProduct
   */
  static readonly NewProductPath = '/administration/newProduct';

  /**
   * Product Register.
   *
   * Product Register here
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `newProduct$FormData()` instead.
   *
   * This method sends `multipart/form-data` and handles request body of type `multipart/form-data`.
   */
  newProduct$FormData$Response(params?: {
    body?: {
'name': text;
'description': text;
'category_id': number;
'images[]': Array<Blob>;
}
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'productID'?: number;
}>> {

    const rb = new RequestBuilder(this.rootUrl, ProductService.NewProductPath, 'post');
    if (params) {
      rb.body(params.body, 'multipart/form-data');
    }

    return this.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context: context
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<{
        'productID'?: number;
        }>;
      })
    );
  }

  /**
   * Product Register.
   *
   * Product Register here
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `newProduct$FormData$Response()` instead.
   *
   * This method sends `multipart/form-data` and handles request body of type `multipart/form-data`.
   */
  newProduct$FormData(params?: {
    body?: {
'name': text;
'description': text;
'category_id': number;
'images[]': Array<Blob>;
}
  },
  context?: HttpContext

): Observable<{
'productID'?: number;
}> {

    return this.newProduct$FormData$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'productID'?: number;
}>) => r.body as {
'productID'?: number;
})
    );
  }

  /**
   * Product Register.
   *
   * Product Register here
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `newProduct$Json()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  newProduct$Json$Response(params?: {
    body?: any
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'productID'?: number;
}>> {

    const rb = new RequestBuilder(this.rootUrl, ProductService.NewProductPath, 'post');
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
        'productID'?: number;
        }>;
      })
    );
  }

  /**
   * Product Register.
   *
   * Product Register here
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `newProduct$Json$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  newProduct$Json(params?: {
    body?: any
  },
  context?: HttpContext

): Observable<{
'productID'?: number;
}> {

    return this.newProduct$Json$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'productID'?: number;
}>) => r.body as {
'productID'?: number;
})
    );
  }

  /**
   * Path part for operation getEditProduct
   */
  static readonly GetEditProductPath = '/administration/product/{id}';

  /**
   * Get Product for Edit.
   *
   * Get Product for Edit
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getEditProduct()` instead.
   *
   * This method doesn't expect any request body.
   */
  getEditProduct$Response(params: {

    /**
     * ID of the Product to edit
     */
    id: number;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number;
'images'?: Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'product_id'?: number;
'name'?: string;
'image'?: string;
'number'?: string;
}>;
}>> {

    const rb = new RequestBuilder(this.rootUrl, ProductService.GetEditProductPath, 'get');
    if (params) {
      rb.path('id', params.id, {});
    }

    return this.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context: context
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<{
        'id'?: number;
        'created_at'?: string;
        'updated_at'?: string;
        'url'?: string;
        'name'?: string;
        'description'?: string;
        'category_id'?: number;
        'images'?: Array<{
        'id'?: number;
        'created_at'?: string;
        'updated_at'?: string;
        'product_id'?: number;
        'name'?: string;
        'image'?: string;
        'number'?: string;
        }>;
        }>;
      })
    );
  }

  /**
   * Get Product for Edit.
   *
   * Get Product for Edit
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getEditProduct$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getEditProduct(params: {

    /**
     * ID of the Product to edit
     */
    id: number;
  },
  context?: HttpContext

): Observable<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number;
'images'?: Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'product_id'?: number;
'name'?: string;
'image'?: string;
'number'?: string;
}>;
}> {

    return this.getEditProduct$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number;
'images'?: Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'product_id'?: number;
'name'?: string;
'image'?: string;
'number'?: string;
}>;
}>) => r.body as {
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number;
'images'?: Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'product_id'?: number;
'name'?: string;
'image'?: string;
'number'?: string;
}>;
})
    );
  }

  /**
   * Path part for operation getNewsProduct
   */
  static readonly GetNewsProductPath = '/newsProducts';

  /**
   * Get News Products.
   *
   * Get News Products
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getNewsProduct()` instead.
   *
   * This method doesn't expect any request body.
   */
  getNewsProduct$Response(params?: {
  },
  context?: HttpContext

): Observable<StrictHttpResponse<Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number;
'images'?: Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'product_id'?: number;
'name'?: string;
'image'?: string;
'number'?: string;
}>;
}>>> {

    const rb = new RequestBuilder(this.rootUrl, ProductService.GetNewsProductPath, 'get');
    if (params) {
    }

    return this.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      context: context
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<Array<{
        'id'?: number;
        'created_at'?: string;
        'updated_at'?: string;
        'url'?: string;
        'name'?: string;
        'description'?: string;
        'category_id'?: number;
        'images'?: Array<{
        'id'?: number;
        'created_at'?: string;
        'updated_at'?: string;
        'product_id'?: number;
        'name'?: string;
        'image'?: string;
        'number'?: string;
        }>;
        }>>;
      })
    );
  }

  /**
   * Get News Products.
   *
   * Get News Products
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getNewsProduct$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getNewsProduct(params?: {
  },
  context?: HttpContext

): Observable<Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number;
'images'?: Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'product_id'?: number;
'name'?: string;
'image'?: string;
'number'?: string;
}>;
}>> {

    return this.getNewsProduct$Response(params,context).pipe(
      map((r: StrictHttpResponse<Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number;
'images'?: Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'product_id'?: number;
'name'?: string;
'image'?: string;
'number'?: string;
}>;
}>>) => r.body as Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number;
'images'?: Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'product_id'?: number;
'name'?: string;
'image'?: string;
'number'?: string;
}>;
}>)
    );
  }

  /**
   * Path part for operation externalProduct
   */
  static readonly ExternalProductPath = '/product/{url}';

  /**
   * Product for View.
   *
   * Product for View
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `externalProduct()` instead.
   *
   * This method doesn't expect any request body.
   */
  externalProduct$Response(params: {

    /**
     * URL of the Product to edit
     */
    url: string;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number;
'images'?: Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'product_id'?: number;
'name'?: string;
'image'?: string;
'number'?: string;
}>;
}>> {

    const rb = new RequestBuilder(this.rootUrl, ProductService.ExternalProductPath, 'get');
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
        return r as StrictHttpResponse<{
        'id'?: number;
        'created_at'?: string;
        'updated_at'?: string;
        'url'?: string;
        'name'?: string;
        'description'?: string;
        'category_id'?: number;
        'images'?: Array<{
        'id'?: number;
        'created_at'?: string;
        'updated_at'?: string;
        'product_id'?: number;
        'name'?: string;
        'image'?: string;
        'number'?: string;
        }>;
        }>;
      })
    );
  }

  /**
   * Product for View.
   *
   * Product for View
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `externalProduct$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  externalProduct(params: {

    /**
     * URL of the Product to edit
     */
    url: string;
  },
  context?: HttpContext

): Observable<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number;
'images'?: Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'product_id'?: number;
'name'?: string;
'image'?: string;
'number'?: string;
}>;
}> {

    return this.externalProduct$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number;
'images'?: Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'product_id'?: number;
'name'?: string;
'image'?: string;
'number'?: string;
}>;
}>) => r.body as {
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number;
'images'?: Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'product_id'?: number;
'name'?: string;
'image'?: string;
'number'?: string;
}>;
})
    );
  }

}
