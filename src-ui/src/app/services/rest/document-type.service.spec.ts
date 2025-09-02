import { commonAbstractNameFilterEdmsServiceTests } from './abstract-name-filter-service.spec'
import { DocumentTypeService } from './document-type.service'

commonAbstractNameFilterEdmsServiceTests(
  'document_types',
  DocumentTypeService
)
