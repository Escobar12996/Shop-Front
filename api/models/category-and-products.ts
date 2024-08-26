/* tslint:disable */
/* eslint-disable */
import { Product } from './product';
export interface CategoryAndProducts {
  category_id?: number;
  description?: string;
  id?: number;
  image?: string;
  name?: string;
  products?: Array<Product>;
  url?: string;
}
