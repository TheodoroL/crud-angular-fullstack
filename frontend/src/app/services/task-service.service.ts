import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task } from '../models/Task';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment'; 
@Injectable({
  providedIn: 'root',
  
})
export class TaskServiceService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  buscarTasks():Observable<Task[]> {
    return this.http.get<Task[]>(this.baseUrl);    
  }

  buscarTaskPorId(id: string):Observable<Task> {
    return this.http.get<Task>(`${this.baseUrl}/${id}`);
  }

  criarTask(task: Partial<Task>):Observable<Task> {
    return this.http.post<Task>(this.baseUrl, task)
  }

  deletarTask(id: string):Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
  atualizarTask(id: string, task: Partial<Task>):Observable<Task> {
    return this.http.put<Task>(`${this.baseUrl}/${id}`, task);
  }
  atualizarStatusTask(id: string):Observable<Task> {
    return this.http.patch<Task>(`${this.baseUrl}/${id}/status`, {});
  }
}
