import { ObjectWithId } from './object-with-id'

export enum EdmsTaskType {
  Auto = 'auto_task',
  ScheduledTask = 'scheduled_task',
  ManualTask = 'manual_task',
}

export enum EdmsTaskName {
  ConsumeFile = 'consume_file',
  TrainClassifier = 'train_classifier',
  SanityCheck = 'check_sanity',
  IndexOptimize = 'index_optimize',
}

export enum EdmsTaskStatus {
  Pending = 'PENDING',
  Started = 'STARTED',
  Complete = 'SUCCESS',
  Failed = 'FAILURE',
}

export interface EdmsTask extends ObjectWithId {
  type: EdmsTaskType

  status: EdmsTaskStatus

  acknowledged: boolean

  task_id: string

  task_file_name: string

  task_name: EdmsTaskName

  date_created: Date

  date_done?: Date

  result?: string

  related_document?: number

  owner?: number
}
