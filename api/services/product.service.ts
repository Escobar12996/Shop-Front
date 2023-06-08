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

): Observable<StrictHttpResponse<Array<Product>>> {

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
        return r as StrictHttpResponse<Array<Product>>;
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

): Observable<Array<Product>> {

    return this.getNewsProduct$Response(params,context).pipe(
      map((r: StrictHttpResponse<Array<Product>>) => r.body as Array<Product>)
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
     * URL of the Product to view
     */
    url: string;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'product'?: Product;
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
        'product'?: Product;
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
     * URL of the Product to view
     */
    url: string;
  },
  context?: HttpContext

): Observable<{
'product'?: Product;
}> {

    return this.externalProduct$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'product'?: Product;
}>) => r.body as {
'product'?: Product;
})
    );
  }

  /**
   * Path part for operation getProductsForEdit
   */
  static readonly GetProductsForEditPath = '/administration/getProductsForEdit/{id}';

  /**
   * Get All Products for Category to Edit.
   *
   * Get All Products for Category to Edit
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getProductsForEdit()` instead.
   *
   * This method doesn't expect any request body.
   */
  getProductsForEdit$Response(params: {

    /**
     * ID of the Category to edit
     */
    id: number;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<Array<Product>>> {

    const rb = new RequestBuilder(this.rootUrl, ProductService.GetProductsForEditPath, 'get');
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
        return r as StrictHttpResponse<Array<Product>>;
      })
    );
  }

  /**
   * Get All Products for Category to Edit.
   *
   * Get All Products for Category to Edit
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getProductsForEdit$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getProductsForEdit(params: {

    /**
     * ID of the Category to edit
     */
    id: number;
  },
  context?: HttpContext

): Observable<Array<Product>> {

    return this.getProductsForEdit$Response(params,context).pipe(
      map((r: StrictHttpResponse<Array<Product>>) => r.body as Array<Product>)
    );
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
'name': string;
'description': string;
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
'name': string;
'description': string;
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

): Observable<StrictHttpResponse<Product>> {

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
        return r as StrictHttpResponse<Product>;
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

): Observable<Product> {

    return this.getEditProduct$Response(params,context).pipe(
      map((r: StrictHttpResponse<Product>) => r.body as Product)
    );
  }

  /**
   * Path part for operation editProduct
   */
  static readonly EditProductPath = '/administration/editProduct/{id}';

  /**
   * Product Edit.
   *
   * Product Edit here
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `editProduct$FormData()` instead.
   *
   * This method sends `multipart/form-data` and handles request body of type `multipart/form-data`.
   */
  editProduct$FormData$Response(params: {

    /**
     * ID of the Product to edit
     */
    id: number;
    body?: {
'name': string;
'description': string;
'category_id': number;
'images[]': Array<Blob>;
}
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'productID'?: number;
}>> {

    const rb = new RequestBuilder(this.rootUrl, ProductService.EditProductPath, 'post');
    if (params) {
      rb.path('id', params.id, {});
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
   * Product Edit.
   *
   * Product Edit here
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `editProduct$FormData$Response()` instead.
   *
   * This method sends `multipart/form-data` and handles request body of type `multipart/form-data`.
   */
  editProduct$FormData(params: {

    /**
     * ID of the Product to edit
     */
    id: number;
    body?: {
'name': string;
'description': string;
'category_id': number;
'images[]': Array<Blob>;
}
  },
  context?: HttpContext

): Observable<{
'productID'?: number;
}> {

    return this.editProduct$FormData$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'productID'?: number;
}>) => r.body as {
'productID'?: number;
})
    );
  }

  /**
   * Product Edit.
   *
   * Product Edit here
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `editProduct$Json()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  editProduct$Json$Response(params: {

    /**
     * ID of the Product to edit
     */
    id: number;
    body?: any
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'productID'?: number;
}>> {

    const rb = new RequestBuilder(this.rootUrl, ProductService.EditProductPath, 'post');
    if (params) {
      rb.path('id', params.id, {});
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
   * Product Edit.
   *
   * Product Edit here
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `editProduct$Json$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  editProduct$Json(params: {

    /**
     * ID of the Product to edit
     */
    id: number;
    body?: any
  },
  context?: HttpContext

): Observable<{
'productID'?: number;
}> {

    return this.editProduct$Json$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'productID'?: number;
}>) => r.body as {
'productID'?: number;
})
    );
  }

}
