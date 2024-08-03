import { Category, Product } from "api/models"

export interface AllEvents {
  action: 'CLOSE'| 'CLICK'| 'UPDATE'| 'JSON'| 'NEW'| 'EDIT',
  category?: Category,
  product?: Product,
  JSONdata?: string
}
