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
  static readonly GetCategoriesMenuPath = '/administration/getCategories';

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
  getCategoriesMenu$Response(params?: {
  },
  context?: HttpContext

): Observable<StrictHttpResponse<Array<{
'id'?: number;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number | null;
}>>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.GetCategoriesMenuPath, 'get');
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
        'url'?: string;
        'name'?: string;
        'description'?: string;
        'category_id'?: number | null;
        }>>;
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
  getCategoriesMenu(params?: {
  },
  context?: HttpContext

): Observable<Array<{
'id'?: number;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number | null;
}>> {

    return this.getCategoriesMenu$Response(params,context).pipe(
      map((r: StrictHttpResponse<Array<{
'id'?: number;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number | null;
}>>) => r.body as Array<{
'id'?: number;
'url'?: string;
'name'?: string;
'description'?: string;
'category_id'?: number | null;
}>)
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
     * URL of the category to edit
     */
    url: string;
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'category'?: {
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
'inferior'?: Array<{
}>;
};
'products'?: Array<{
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
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.ExternalCategoryPath, 'get');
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
        'category'?: {
        'id'?: number;
        'created_at'?: string;
        'updated_at'?: string;
        'url'?: string;
        'name'?: string;
        'image'?: string | null;
        'description'?: string;
        'category_id'?: number | null;
        'inferior'?: Array<{
        }>;
        };
        'products'?: Array<{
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
     * URL of the category to edit
     */
    url: string;
  },
  context?: HttpContext

): Observable<{
'category'?: {
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
'inferior'?: Array<{
}>;
};
'products'?: Array<{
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
}> {

    return this.externalCategory$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'category'?: {
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
'inferior'?: Array<{
}>;
};
'products'?: Array<{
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
}>) => r.body as {
'category'?: {
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
'inferior'?: Array<{
}>;
};
'products'?: Array<{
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
  newCategoryGetCategories$Response(params?: {
  },
  context?: HttpContext

): Observable<StrictHttpResponse<Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
}>>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.NewCategoryGetCategoriesPath, 'get');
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
        'image'?: string | null;
        'description'?: string;
        'category_id'?: number | null;
        }>>;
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
  newCategoryGetCategories(params?: {
  },
  context?: HttpContext

): Observable<Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
}>> {

    return this.newCategoryGetCategories$Response(params,context).pipe(
      map((r: StrictHttpResponse<Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
}>>) => r.body as Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
}>)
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
  newProductGetCategories$Response(params?: {
  },
  context?: HttpContext

): Observable<StrictHttpResponse<Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
}>>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.NewProductGetCategoriesPath, 'get');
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
        'image'?: string | null;
        'description'?: string;
        'category_id'?: number | null;
        }>>;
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
  newProductGetCategories(params?: {
  },
  context?: HttpContext

): Observable<Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
}>> {

    return this.newProductGetCategories$Response(params,context).pipe(
      map((r: StrictHttpResponse<Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
}>>) => r.body as Array<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
}>)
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
     * ID of the category to edit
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
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
}>> {

    const rb = new RequestBuilder(this.rootUrl, CategoryService.GetEditCategoryPath, 'get');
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
        'image'?: string | null;
        'description'?: string;
        'category_id'?: number | null;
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
     * ID of the category to edit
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
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
}> {

    return this.getEditCategory$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
}>) => r.body as {
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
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
  registerCategory$FormData$Response(params?: {
    body?: {

/**
 * Name of Category
 */
'name': text;

/**
 * Description of Category
 */
'description': text;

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
'created'?: {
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

    const rb = new RequestBuilder(this.rootUrl, CategoryService.RegisterCategoryPath, 'post');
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
        'created'?: {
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
   * Category Register.
   *
   * Category Register here
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `registerCategory$FormData$Response()` instead.
   *
   * This method sends `multipart/form-data` and handles request body of type `multipart/form-data`.
   */
  registerCategory$FormData(params?: {
    body?: {

/**
 * Name of Category
 */
'name': text;

/**
 * Description of Category
 */
'description': text;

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
'created'?: {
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

    return this.registerCategory$FormData$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'created'?: {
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
'created'?: {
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
   * Category Register.
   *
   * Category Register here
   *
   * This method provides access to the full `HttpResponse`, allowing access to response headers.
   * To access only the response body, use `registerCategory$Json()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  registerCategory$Json$Response(params?: {
    body?: any
  },
  context?: HttpContext

): Observable<StrictHttpResponse<{
'created'?: {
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

    const rb = new RequestBuilder(this.rootUrl, CategoryService.RegisterCategoryPath, 'post');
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
        'created'?: {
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
   * Category Register.
   *
   * Category Register here
   *
   * This method provides access only to the response body.
   * To access the full response (for headers, for example), `registerCategory$Json$Response()` instead.
   *
   * This method sends `application/json` and handles request body of type `application/json`.
   */
  registerCategory$Json(params?: {
    body?: any
  },
  context?: HttpContext

): Observable<{
'created'?: {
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

    return this.registerCategory$Json$Response(params,context).pipe(
      map((r: StrictHttpResponse<{
'created'?: {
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
'created'?: {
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
