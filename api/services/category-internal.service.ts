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


/**
 * CategoryInternal
 */
@Injectable({
  providedIn: 'root',
})
export class CategoryInternalService extends BaseService {
  constructor(
    config: ApiConfiguration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * Path part for operation getAllCategoriesMin
   */
  static readonly GetAllCategoriesMinPath = '/v1/administration/getAllCategoriesMin';

  /**
   * Category mins for selects.
   *
   * Category mins for selects
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getAllCategoriesMin()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllCategoriesMin$Response(params?: {
  },
  context?: HttpContext

): Observable<StrictHttpResponse<Array<Category>>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryInternalService.GetAllCategoriesMinPath, 'get');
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
   * Category mins for selects.
   *
   * Category mins for selects
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getAllCategoriesMin$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getAllCategoriesMin(params?: {
  },
  context?: HttpContext

): Observable<Array<Category>> {

    return this.getAllCategoriesMin$Response(params,context).pipe(
      map((r: StrictHttpResponse<Array<Category>>) => r.body as Array<Category>)
    );
  }

  /**
   * Path part for operation getCategory
   */
  static readonly GetCategoryPath = '/v1/administration/getCategory/{id}';

  /**
   * Get category all data.
   *
   * Get category all data
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getCategory()` instead.
   *
   * This method doesn't expect any request body.
   */
  getCategory$Response(params: {

    /**
     * The category id for the category
     */
    id: number;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'category'?: Category;
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryInternalService.GetCategoryPath, 'get');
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
        'category'?: Category;
        }>;
      })
    );
  }

  /**
   * Get category all data.
   *
   * Get category all data
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getCategory$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getCategory(params: {

    /**
     * The category id for the category
     */
    id: number;
  },
  context?: HttpContext

): Observable<{
'category'?: Category;
}> {

    return this.getCategory$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'category'?: Category;
}>) => r.body as {
'category'?: Category;
})
    );
  }

  /**
   * Path part for operation registerCategory
   */
  static readonly RegisterCategoryPath = '/v1/administration/newCategory';

  /**
   * Category Register.
   *
   * Category Register here
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `registerCategory()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  registerCategory$Response(params: {
    body: {

/**
 * Name of Category
 */
'name': string;

/**
 * Description of Category
 */
'description': string;

/**
 * Image object of Category containing data and type
 */
'image'?: {

/**
 * Image data of Category in base64 format
 */
'data'?: string | null;

/**
 * Type of the image. Can be png or jpeg
 */
'type'?: string | null;
};

/**
 * Parent category ID
 */
'category_id'?: number | null;
}
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'category'?: Category;
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryInternalService.RegisterCategoryPath, 'post');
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
        'category'?: Category;
        }>;
      })
    );
  }

  /**
   * Category Register.
   *
   * Category Register here
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `registerCategory$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  registerCategory(params: {
    body: {

/**
 * Name of Category
 */
'name': string;

/**
 * Description of Category
 */
'description': string;

/**
 * Image object of Category containing data and type
 */
'image'?: {

/**
 * Image data of Category in base64 format
 */
'data'?: string | null;

/**
 * Type of the image. Can be png or jpeg
 */
'type'?: string | null;
};

/**
 * Parent category ID
 */
'category_id'?: number | null;
}
  },
  context?: HttpContext

): Observable<{
'category'?: Category;
}> {

    return this.registerCategory$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'category'?: Category;
}>) => r.body as {
'category'?: Category;
})
    );
  }

  /**
   * Path part for operation updateCategory
   */
  static readonly UpdateCategoryPath = '/v1/administration/updateCategory';

  /**
   * Category Update.
   *
   * Category Update here
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `updateCategory()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateCategory$Response(params: {
    body: {

/**
 * ID of the category
 */
'id': number;

/**
 * Name of Category
 */
'name': string;

/**
 * Description of Category
 */
'description': string;

/**
 * Image object of Category containing data and type
 */
'image'?: {

/**
 * Image data of Category in base64 format
 */
'data'?: string | null;

/**
 * Type of the image. Can be png or jpeg
 */
'type'?: string | null;
};
}
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'category'?: Category;
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryInternalService.UpdateCategoryPath, 'put');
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
        'category'?: Category;
        }>;
      })
    );
  }

  /**
   * Category Update.
   *
   * Category Update here
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `updateCategory$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  updateCategory(params: {
    body: {

/**
 * ID of the category
 */
'id': number;

/**
 * Name of Category
 */
'name': string;

/**
 * Description of Category
 */
'description': string;

/**
 * Image object of Category containing data and type
 */
'image'?: {

/**
 * Image data of Category in base64 format
 */
'data'?: string | null;

/**
 * Type of the image. Can be png or jpeg
 */
'type'?: string | null;
};
}
  },
  context?: HttpContext

): Observable<{
'category'?: Category;
}> {

    return this.updateCategory$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'category'?: Category;
}>) => r.body as {
'category'?: Category;
})
    );
  }

  /**
   * Path part for operation deleteCategoryImage
   */
  static readonly DeleteCategoryImagePath = '/v1/administration/categoryDeleteImage/{id}';

  /**
   * Delete Image for Category.
   *
   * Delete Image for category
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `deleteCategoryImage()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteCategoryImage$Response(params: {

    /**
     * ID of the category to delete image from
     */
    id: number;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'update'?: boolean;
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryInternalService.DeleteCategoryImagePath, 'post');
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
        'update'?: boolean;
        }>;
      })
    );
  }

  /**
   * Delete Image for Category.
   *
   * Delete Image for category
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `deleteCategoryImage$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  deleteCategoryImage(params: {

    /**
     * ID of the category to delete image from
     */
    id: number;
  },
  context?: HttpContext

): Observable<{
'update'?: boolean;
}> {

    return this.deleteCategoryImage$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'update'?: boolean;
}>) => r.body as {
'update'?: boolean;
})
    );
  }

}
