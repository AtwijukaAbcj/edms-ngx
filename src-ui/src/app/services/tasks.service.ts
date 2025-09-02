import { HttpClient } from '@angular/common/http'
import { Injectable, inject } from '@angular/core'
import { Observable, Subject } from 'rxjs'
import { first, takeUntil } from 'rxjs/operators'
import {
  EdmsTask,
  EdmsTaskName,
  EdmsTaskStatus,
} from 'src/app/data/edms-task'
import { environment } from 'src/environments/environment'

@Injectable({
  providedIn: 'root',
})
export class TasksService {
  private http = inject(HttpClient)

  private baseUrl: string = environment.apiBaseUrl
  private endpoint: string = 'tasks'

  public loading: boolean

  private fileTasks: EdmsTask[] = []

  private unsubscribeNotifer: Subject<any> = new Subject()

  public get total(): number {
    return this.fileTasks.length
  }

  public get allFileTasks(): EdmsTask[] {
    return this.fileTasks.slice(0)
  }

  public get queuedFileTasks(): EdmsTask[] {
    return this.fileTasks.filter((t) => t.status == EdmsTaskStatus.Pending)
  }

  public get startedFileTasks(): EdmsTask[] {
    return this.fileTasks.filter((t) => t.status == EdmsTaskStatus.Started)
  }

  public get completedFileTasks(): EdmsTask[] {
    return this.fileTasks.filter(
      (t) => t.status == EdmsTaskStatus.Complete
    )
  }

  public get failedFileTasks(): EdmsTask[] {
    return this.fileTasks.filter((t) => t.status == EdmsTaskStatus.Failed)
  }

  public reload() {
    if (this.loading) return
    this.loading = true

    this.http
      .get<EdmsTask[]>(
        `${this.baseUrl}${this.endpoint}/?task_name=consume_file&acknowledged=false`
      )
      .pipe(takeUntil(this.unsubscribeNotifer), first())
      .subscribe((r) => {
        this.fileTasks = r.filter(
          (t) => t.task_name == EdmsTaskName.ConsumeFile
        )
        this.loading = false
      })
  }

  public dismissTasks(task_ids: Set<number>) {
    this.http
      .post(`${this.baseUrl}tasks/acknowledge/`, {
        tasks: [...task_ids],
      })
      .pipe(first())
      .subscribe((r) => {
        this.reload()
      })
  }

  public cancelPending(): void {
    this.unsubscribeNotifer.next(true)
  }

  public run(taskName: EdmsTaskName): Observable<any> {
    return this.http.post<any>(
      `${environment.apiBaseUrl}${this.endpoint}/run/`,
      {
        task_name: taskName,
      }
    )
  }
}
