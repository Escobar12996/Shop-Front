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
 * ProductInternal
 */
@Injectable({
  providedIn: 'root',
})
export class ProductInternalService extends BaseService {
  constructor(
    config: ApiConfiguration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * Path part for operation getProductsForCategoryId
   */
  static readonly GetProductsForCategoryIdPath = '/v1/administration/getProductsForCategoryId/{id}';

  /**
   * Get Products for Edit.
   *
   * Get Products for Edit
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getProductsForCategoryId()` instead.
   *
   * This method doesn't expect any request body.
   */
  getProductsForCategoryId$Response(params: {

    /**
     * ID of the Category to fetch products for category
     */
    id: number;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<Array<Product>>> {

    const rb = new RequestBuilder(this.rootUrl, ProductInternalService.GetProductsForCategoryIdPath, 'get');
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
   * Get Products for Edit.
   *
   * Get Products for Edit
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getProductsForCategoryId$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getProductsForCategoryId(params: {

    /**
     * ID of the Category to fetch products for category
     */
    id: number;
  },
  context?: HttpContext

): Observable<Array<Product>> {

    return this.getProductsForCategoryId$Response(params,context).pipe(
      map((r: StrictHttpResponse<Array<Product>>) => r.body as Array<Product>)
    );
  }

  /**
   * Path part for operation getEditProduct
   */
  static readonly GetEditProductPath = '/v1/administration/product/{id}';

  /**
   * Get Product for Edit.
   *
   * Get a single product along with its images for editing
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getEditProduct()` instead.
   *
   * This method doesn't expect any request body.
   */
  getEditProduct$Response(params: {

    /**
     * ID of the Product to fetch
     */
    id: number;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<Product>> {

    const rb = new RequestBuilder(this.rootUrl, ProductInternalService.GetEditProductPath, 'get');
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
   * Get a single product along with its images for editing
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getEditProduct$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getEditProduct(params: {

    /**
     * ID of the Product to fetch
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
   * Path part for operation newProduct
   */
  static readonly NewProductPath = '/v1/administration/newProduct';

  /**
   * Product Register.
   *
   * Product Register here
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `newProduct()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  newProduct$Response(params: {
    body: {
'name': string;
'description': string;
'category_id': number;
'image': {

/**
 * Base64 encoded image data
 */
'data'?: string;

/**
 * Type of the image, e.g., image/png or image/jpeg
 */
'type'?: string;
};
}
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'id'?: number;
'name'?: string;
'description'?: string;
'category_id'?: number;
'url'?: string;
'images'?: Array<{
'image'?: string;
'name'?: string;
'number'?: number;
}>;
}>> {

    const rb = new RequestBuilder(this.rootUrl, ProductInternalService.NewProductPath, 'post');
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
        'id'?: number;
        'name'?: string;
        'description'?: string;
        'category_id'?: number;
        'url'?: string;
        'images'?: Array<{
        'image'?: string;
        'name'?: string;
        'number'?: number;
        }>;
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
   * To access the full response (for headers, for example), `newProduct$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  newProduct(params: {
    body: {
'name': string;
'description': string;
'category_id': number;
'image': {

/**
 * Base64 encoded image data
 */
'data'?: string;

/**
 * Type of the image, e.g., image/png or image/jpeg
 */
'type'?: string;
};
}
  },
  context?: HttpContext

): Observable<{
'id'?: number;
'name'?: string;
'description'?: string;
'category_id'?: number;
'url'?: string;
'images'?: Array<{
'image'?: string;
'name'?: string;
'number'?: number;
}>;
}> {

    return this.newProduct$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'id'?: number;
'name'?: string;
'description'?: string;
'category_id'?: number;
'url'?: string;
'images'?: Array<{
'image'?: string;
'name'?: string;
'number'?: number;
}>;
}>) => r.body as {
'id'?: number;
'name'?: string;
'description'?: string;
'category_id'?: number;
'url'?: string;
'images'?: Array<{
'image'?: string;
'name'?: string;
'number'?: number;
}>;
})
    );
  }

  /**
   * Path part for operation editProduct
   */
  static readonly EditProductPath = '/v1/administration/editProduct/{id}';

  /**
   * Product Edit.
   *
   * Product Edit here
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `editProduct()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  editProduct$Response(params: {

    /**
     * ID of the Product to edit
     */
    id: number;
    body: {
'name': string;
'description': string;
'category_id': number;
}
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'id'?: number;
'name'?: string;
'description'?: string;
'category_id'?: number;
'url'?: string;
'images'?: Array<{
'image'?: string;
'name'?: string;
'number'?: number;
}>;
}>> {

    const rb = new RequestBuilder(this.rootUrl, ProductInternalService.EditProductPath, 'post');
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
        'id'?: number;
        'name'?: string;
        'description'?: string;
        'category_id'?: number;
        'url'?: string;
        'images'?: Array<{
        'image'?: string;
        'name'?: string;
        'number'?: number;
        }>;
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
   * To access the full response (for headers, for example), `editProduct$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  editProduct(params: {

    /**
     * ID of the Product to edit
     */
    id: number;
    body: {
'name': string;
'description': string;
'category_id': number;
}
  },
  context?: HttpContext

): Observable<{
'id'?: number;
'name'?: string;
'description'?: string;
'category_id'?: number;
'url'?: string;
'images'?: Array<{
'image'?: string;
'name'?: string;
'number'?: number;
}>;
}> {

    return this.editProduct$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'id'?: number;
'name'?: string;
'description'?: string;
'category_id'?: number;
'url'?: string;
'images'?: Array<{
'image'?: string;
'name'?: string;
'number'?: number;
}>;
}>) => r.body as {
'id'?: number;
'name'?: string;
'description'?: string;
'category_id'?: number;
'url'?: string;
'images'?: Array<{
'image'?: string;
'name'?: string;
'number'?: number;
}>;
})
    );
  }

  /**
   * Path part for operation addImagesToProduct
   */
  static readonly AddImagesToProductPath = '/v1/administration/product/{id}/addImages';

  /**
   * Add Images to Product.
   *
   * Add up to 5 images to a product and return the updated product with all images
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `addImagesToProduct()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  addImagesToProduct$Response(params: {

    /**
     * ID of the Product to add images to
     */
    id: number;
    body: {
'images': Array<{

/**
 * Base64 encoded image data
 */
'data'?: string;

/**
 * Type of the image, e.g., image/png or image/jpeg
 */
'type'?: string;
}>;
}
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'id'?: number;
'name'?: string;
'description'?: string;
'category_id'?: number;
'url'?: string;
'images'?: Array<{
'image'?: string;
'name'?: string;
'number'?: number;
}>;
}>> {

    const rb = new RequestBuilder(this.rootUrl, ProductInternalService.AddImagesToProductPath, 'post');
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
        'id'?: number;
        'name'?: string;
        'description'?: string;
        'category_id'?: number;
        'url'?: string;
        'images'?: Array<{
        'image'?: string;
        'name'?: string;
        'number'?: number;
        }>;
        }>;
      })
    );
  }

  /**
   * Add Images to Product.
   *
   * Add up to 5 images to a product and return the updated product with all images
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `addImagesToProduct$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  addImagesToProduct(params: {

    /**
     * ID of the Product to add images to
     */
    id: number;
    body: {
'images': Array<{

/**
 * Base64 encoded image data
 */
'data'?: string;

/**
 * Type of the image, e.g., image/png or image/jpeg
 */
'type'?: string;
}>;
}
  },
  context?: HttpContext

): Observable<{
'id'?: number;
'name'?: string;
'description'?: string;
'category_id'?: number;
'url'?: string;
'images'?: Array<{
'image'?: string;
'name'?: string;
'number'?: number;
}>;
}> {

    return this.addImagesToProduct$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'id'?: number;
'name'?: string;
'description'?: string;
'category_id'?: number;
'url'?: string;
'images'?: Array<{
'image'?: string;
'name'?: string;
'number'?: number;
}>;
}>) => r.body as {
'id'?: number;
'name'?: string;
'description'?: string;
'category_id'?: number;
'url'?: string;
'images'?: Array<{
'image'?: string;
'name'?: string;
'number'?: number;
}>;
})
    );
  }

}
