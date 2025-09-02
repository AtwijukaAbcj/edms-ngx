import { Injectable } from '@angular/core'
import { CustomField } from 'src/app/data/custom-field'
import { AbstractEdmsService } from './abstract-edms-service'

@Injectable({
  providedIn: 'root',
})
export class CustomFieldsService extends AbstractEdmsService<CustomField> {
  constructor() {
    super()
    this.resourceName = 'custom_fields'
  }
}
