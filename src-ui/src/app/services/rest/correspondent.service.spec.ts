import { commonAbstractNameFilterEdmsServiceTests } from './abstract-name-filter-service.spec'
import { CorrespondentService } from './correspondent.service'

commonAbstractNameFilterEdmsServiceTests(
  'correspondents',
  CorrespondentService
)
