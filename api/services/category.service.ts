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

@Injectable({
  providedIn: 'root',
})
export class CategoryService extends BaseService {
  constructor(
    config: ApiConfiguration,
    http: HttpClient
  ) {
    super(config, http);
  }

  /**
   * Path part for operation getCategoriesMenu
   */
  static readonly GetCategoriesMenuPath = '/getCategoriesMenu';

  /**
   * Category for Menu.
   *
   * Category for Menu
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getCategoriesMenu()` instead.
   *
   * This method doesn't expect any request body.
   */
  getCategoriesMenu$Response(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<Array<Category>>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.GetCategoriesMenuPath, 'get');
    if (params) {
      rb.header('Accept', params.Accept, {});
      rb.header('Content-Type', params['Content-Type'], {});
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
   * Category for Menu.
   *
   * Category for Menu
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getCategoriesMenu$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getCategoriesMenu(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;
  },
  context?: HttpContext

): Observable<Array<Category>> {

    return this.getCategoriesMenu$Response(params,context).pipe(
      map((r: StrictHttpResponse<Array<Category>>) => r.body as Array<Category>)
    );
  }

  /**
   * Path part for operation externalCategory
   */
  static readonly ExternalCategoryPath = '/category/{url}';

  /**
   * Category for View.
   *
   * Category for View
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `externalCategory()` instead.
   *
   * This method doesn't expect any request body.
   */
  externalCategory$Response(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;

    /**
     * URL of the category to edit
     */
    url: string;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'category'?: Category;
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.ExternalCategoryPath, 'get');
    if (params) {
      rb.header('Accept', params.Accept, {});
      rb.header('Content-Type', params['Content-Type'], {});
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
        'category'?: Category;
        }>;
      })
    );
  }

  /**
   * Category for View.
   *
   * Category for View
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `externalCategory$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  externalCategory(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;

    /**
     * URL of the category to edit
     */
    url: string;
  },
  context?: HttpContext

): Observable<{
'category'?: Category;
}> {

    return this.externalCategory$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'category'?: Category;
}>) => r.body as {
'category'?: Category;
})
    );
  }

  /**
   * Path part for operation newCategoryGetCategories
   */
  static readonly NewCategoryGetCategoriesPath = '/administration/newCategory/getCategories';

  /**
   * Category for new Category.
   *
   * Category for new Category
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `newCategoryGetCategories()` instead.
   *
   * This method doesn't expect any request body.
   */
  newCategoryGetCategories$Response(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'category'?: Category;
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.NewCategoryGetCategoriesPath, 'get');
    if (params) {
      rb.header('Accept', params.Accept, {});
      rb.header('Content-Type', params['Content-Type'], {});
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
   * Category for new Category.
   *
   * Category for new Category
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `newCategoryGetCategories$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  newCategoryGetCategories(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;
  },
  context?: HttpContext

): Observable<{
'category'?: Category;
}> {

    return this.newCategoryGetCategories$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'category'?: Category;
}>) => r.body as {
'category'?: Category;
})
    );
  }

  /**
   * Path part for operation newProductGetCategories
   */
  static readonly NewProductGetCategoriesPath = '/administration/newProduct/getCategories';

  /**
   * Category for new Product.
   *
   * Category for new Product
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `newProductGetCategories()` instead.
   *
   * This method doesn't expect any request body.
   */
  newProductGetCategories$Response(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'category'?: Category;
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.NewProductGetCategoriesPath, 'get');
    if (params) {
      rb.header('Accept', params.Accept, {});
      rb.header('Content-Type', params['Content-Type'], {});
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
   * Category for new Product.
   *
   * Category for new Product
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `newProductGetCategories$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  newProductGetCategories(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;
  },
  context?: HttpContext

): Observable<{
'category'?: Category;
}> {

    return this.newProductGetCategories$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'category'?: Category;
}>) => r.body as {
'category'?: Category;
})
    );
  }

  /**
   * Path part for operation getEditCategory
   */
  static readonly GetEditCategoryPath = '/administration/categoryEdit/{id}';

  /**
   * Get category for Edit.
   *
   * Get category for Edit
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `getEditCategory()` instead.
   *
   * This method doesn't expect any request body.
   */
  getEditCategory$Response(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;

    /**
     * ID of the category to edit
     */
    id: number;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'category'?: Category;
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.GetEditCategoryPath, 'get');
    if (params) {
      rb.header('Accept', params.Accept, {});
      rb.header('Content-Type', params['Content-Type'], {});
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
   * Get category for Edit.
   *
   * Get category for Edit
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `getEditCategory$Response()` instead.
   *
   * This method doesn't expect any request body.
   */
  getEditCategory(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;

    /**
     * ID of the category to edit
     */
    id: number;
  },
  context?: HttpContext

): Observable<{
'category'?: Category;
}> {

    return this.getEditCategory$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'category'?: Category;
}>) => r.body as {
'category'?: Category;
})
    );
  }

  /**
   * Path part for operation editCategory
   */
  static readonly EditCategoryPath = '/administration/categoryEdit/{id}';

  /**
   * Edit Category.
   *
   * Edit a category
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `editCategory$FormData()` instead.
   *
   * This method sends `multipart/form-data` and handles request body of type `multipart/form-data`.
   */
  editCategory$FormData$Response(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;

    /**
     * ID of the category to edit
     */
    id: number;
    body?: {

/**
 * Name of Category
 */
'name': string;

/**
 * Update URL (true or false)
 */
'updateUrl': string;

/**
 * Image of category (png, jpg)
 */
'image'?: Blob;

/**
 * Description of Category
 */
'description': string;

/**
 * If category depend of another category
 */
'category_id'?: number;
}
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'update'?: {
'url'?: string;
'name'?: string;
'image'?: string;
'description'?: string;
'category_id'?: string;
'updated_at'?: string;
'created_at'?: string;
'id'?: number;
};
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.EditCategoryPath, 'post');
    if (params) {
      rb.header('Accept', params.Accept, {});
      rb.header('Content-Type', params['Content-Type'], {});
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
        'update'?: {
        'url'?: string;
        'name'?: string;
        'image'?: string;
        'description'?: string;
        'category_id'?: string;
        'updated_at'?: string;
        'created_at'?: string;
        'id'?: number;
        };
        }>;
      })
    );
  }

  /**
   * Edit Category.
   *
   * Edit a category
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `editCategory$FormData$Response()` instead.
   *
   * This method sends `multipart/form-data` and handles request body of type `multipart/form-data`.
   */
  editCategory$FormData(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;

    /**
     * ID of the category to edit
     */
    id: number;
    body?: {

/**
 * Name of Category
 */
'name': string;

/**
 * Update URL (true or false)
 */
'updateUrl': string;

/**
 * Image of category (png, jpg)
 */
'image'?: Blob;

/**
 * Description of Category
 */
'description': string;

/**
 * If category depend of another category
 */
'category_id'?: number;
}
  },
  context?: HttpContext

): Observable<{
'update'?: {
'url'?: string;
'name'?: string;
'image'?: string;
'description'?: string;
'category_id'?: string;
'updated_at'?: string;
'created_at'?: string;
'id'?: number;
};
}> {

    return this.editCategory$FormData$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'update'?: {
'url'?: string;
'name'?: string;
'image'?: string;
'description'?: string;
'category_id'?: string;
'updated_at'?: string;
'created_at'?: string;
'id'?: number;
};
}>) => r.body as {
'update'?: {
'url'?: string;
'name'?: string;
'image'?: string;
'description'?: string;
'category_id'?: string;
'updated_at'?: string;
'created_at'?: string;
'id'?: number;
};
})
    );
  }

  /**
   * Edit Category.
   *
   * Edit a category
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `editCategory$Json()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  editCategory$Json$Response(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;

    /**
     * ID of the category to edit
     */
    id: number;
    body?: any
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'update'?: {
'url'?: string;
'name'?: string;
'image'?: string;
'description'?: string;
'category_id'?: string;
'updated_at'?: string;
'created_at'?: string;
'id'?: number;
};
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.EditCategoryPath, 'post');
    if (params) {
      rb.header('Accept', params.Accept, {});
      rb.header('Content-Type', params['Content-Type'], {});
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
        'update'?: {
        'url'?: string;
        'name'?: string;
        'image'?: string;
        'description'?: string;
        'category_id'?: string;
        'updated_at'?: string;
        'created_at'?: string;
        'id'?: number;
        };
        }>;
      })
    );
  }

  /**
   * Edit Category.
   *
   * Edit a category
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `editCategory$Json$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  editCategory$Json(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;

    /**
     * ID of the category to edit
     */
    id: number;
    body?: any
  },
  context?: HttpContext

): Observable<{
'update'?: {
'url'?: string;
'name'?: string;
'image'?: string;
'description'?: string;
'category_id'?: string;
'updated_at'?: string;
'created_at'?: string;
'id'?: number;
};
}> {

    return this.editCategory$Json$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'update'?: {
'url'?: string;
'name'?: string;
'image'?: string;
'description'?: string;
'category_id'?: string;
'updated_at'?: string;
'created_at'?: string;
'id'?: number;
};
}>) => r.body as {
'update'?: {
'url'?: string;
'name'?: string;
'image'?: string;
'description'?: string;
'category_id'?: string;
'updated_at'?: string;
'created_at'?: string;
'id'?: number;
};
})
    );
  }

  /**
   * Path part for operation registerCategory
   */
  static readonly RegisterCategoryPath = '/administration/newCategory';

  /**
   * Category Register.
   *
   * Category Register here
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `registerCategory$FormData()` instead.
   *
   * This method sends `multipart/form-data` and handles request body of type `multipart/form-data`.
   */
  registerCategory$FormData$Response(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;
    body?: {

/**
 * Name of Category
 */
'name': string;

/**
 * Description of Category
 */
'description': string;

/**
 * If category depend of another category
 */
'category_id'?: number;

/**
 * Image of category (png, jpg)
 */
'image'?: Blob;
}
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'category'?: Category;
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.RegisterCategoryPath, 'post');
    if (params) {
      rb.header('Accept', params.Accept, {});
      rb.header('Content-Type', params['Content-Type'], {});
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
   * To access the full response (for headers, for example), `registerCategory$FormData$Response()` instead.
   *
   * This method sends `multipart/form-data` and handles request body of type `multipart/form-data`.
   */
  registerCategory$FormData(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;
    body?: {

/**
 * Name of Category
 */
'name': string;

/**
 * Description of Category
 */
'description': string;

/**
 * If category depend of another category
 */
'category_id'?: number;

/**
 * Image of category (png, jpg)
 */
'image'?: Blob;
}
  },
  context?: HttpContext

): Observable<{
'category'?: Category;
}> {

    return this.registerCategory$FormData$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'category'?: Category;
}>) => r.body as {
'category'?: Category;
})
    );
  }

  /**
   * Category Register.
   *
   * Category Register here
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `registerCategory$Json()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  registerCategory$Json$Response(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;
    body?: any
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'category'?: Category;
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.RegisterCategoryPath, 'post');
    if (params) {
      rb.header('Accept', params.Accept, {});
      rb.header('Content-Type', params['Content-Type'], {});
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
   * To access the full response (for headers, for example), `registerCategory$Json$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  registerCategory$Json(params: {

    /**
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;
    body?: any
  },
  context?: HttpContext

): Observable<{
'category'?: Category;
}> {

    return this.registerCategory$Json$Response(params,context).pipe(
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
  static readonly DeleteCategoryImagePath = '/administration/categoryDeleteImage/{id}';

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
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;

    /**
     * ID of the category to edit
     */
    id: number;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'update'?: boolean;
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.DeleteCategoryImagePath, 'post');
    if (params) {
      rb.header('Accept', params.Accept, {});
      rb.header('Content-Type', params['Content-Type'], {});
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
     * Accept Header
     */
    Accept: string;

    /**
     * Content Type Header
     */
    'Content-Type': string;

    /**
     * ID of the category to edit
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
