import { Category } from "api/models"

export interface AllEvents {
  action: 'CLOSE'| 'CLICK'| 'UPDATE'| 'JSON'| 'NEW'| 'EDIT',
  category?: Category,
  JSONdata?: string
}
