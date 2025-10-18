import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { HttpClient} from '@angular/common/http';
import {FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Task } from '../../models/Task';
import { TaskServiceService } from '../../services/task-service.service';
import { RouterLink } from "@angular/router";
import { ModalFormComponent } from "../../components/modal-form/modal-form.component";
import { ButtonComponent } from "../../components/button/button.component";
@Component({
  selector: 'app-home-task',
  imports: [ReactiveFormsModule, RouterLink, ModalFormComponent, ButtonComponent],
  templateUrl: './home-task.component.html',
  styleUrl: './home-task.component.css'
})
export class HomeTaskComponent implements OnInit {
  listTasks : Task[] = [];
  formTask = new FormGroup({
    title: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required])
  });
  @Output() taskDeleted = new EventEmitter<string>();

  constructor(private http: HttpClient, private taskService: TaskServiceService) { }
  
  onSubmit(){
    if(this.formTask.valid){
      const value = this.formTask.value;
      const taskPayload: Partial<Task> = {
        title: value.title ?? '',
        description: value.description ?? ''
      };
      this.taskService.criarTask(taskPayload)
      .subscribe({
        next : (data)=>{
          console.log(data);
          this.listTasks.push(data);
          this.formTask.reset();
        },
        error : (err)=>{
          console.log(err);
        }
      })
    }
  }
    removerTask(id: string) {
    this.listTasks = this.listTasks.filter(task => task.id !== id);
  }
  
  atualizarListaTask(id: string) {
  const index = this.listTasks.findIndex(task => task.id === id);

  if (index !== -1) {
    this.taskService.buscarTaskPorId(id).subscribe({
      next: (updatedTask) => this.listTasks[index] = updatedTask,
      error: (err) => console.log(err)
    });
  }
}
  ngOnInit(): void {
    this.taskService.buscarTasks()
    .subscribe({
      next : (data)=>{
        this.listTasks = data;
        console.log(this.listTasks);
      },
      error : (err)=>{
        console.log(err);
      }
     })
  }
  deletarTask(id : string){
    this.taskService.deletarTask(id)
    .subscribe({
      next : ()=>{
        console.log('Task deletada com sucesso');
        this.removerTask(id);
      },
      error : (err)=>{
        console.log(err);
      }
    })
  } 
  atualizarStatusTask(id : string){
    this.taskService.atualizarStatusTask(id)
    .subscribe({
      next : (data)=>{
        console.log('Status da task atualizado com sucesso', data);
        this.atualizarListaTask(id);
      },
      error : (err)=>{
        console.log(err);
      }
    })
  }
}
