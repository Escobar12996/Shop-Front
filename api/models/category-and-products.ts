/* tslint:disable */
/* eslint-disable */
export interface CategoryAndProducts {
  category?: {
'id'?: number;
'created_at'?: string;
'updated_at'?: string;
'url'?: string;
'name'?: string;
'image'?: string | null;
'description'?: string;
'category_id'?: number | null;
'inferior'?: Array<string>;
};
  products?: Array<{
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
}
