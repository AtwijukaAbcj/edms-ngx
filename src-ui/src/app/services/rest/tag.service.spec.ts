import { commonAbstractNameFilterEdmsServiceTests } from './abstract-name-filter-service.spec'
import { TagService } from './tag.service'

commonAbstractNameFilterEdmsServiceTests('tags', TagService)
