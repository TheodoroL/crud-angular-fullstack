import { Component, Input, OnInit } from '@angular/core';
import { TaskServiceService } from '../../services/task-service.service';
import { FormGroup, FormControl, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from "../button/button.component";

@Component({
  selector: 'app-modal-form',
  imports: [FormsModule, ReactiveFormsModule, ButtonComponent],
  templateUrl: './modal-form.component.html',
  styleUrl: './modal-form.component.css'
})
export class ModalFormComponent implements OnInit {
  @Input({alias: "taskId", required: true}) taskId! : string;
  formData = new FormGroup({
    title: new FormControl('', Validators.required),
    description: new FormControl('', Validators.required)
  })

  constructor( private taskService : TaskServiceService){}
  
  fecharModal(event: HTMLDialogElement){
    event.close();
  }
  abrirModal(event: HTMLDialogElement){
    event.showModal();
  }
  formSubmit(){
    if(this.formData.valid){
      const value = this.formData.value;
      const taskPayload: Partial<{title: string; description: string;}> = {
        title: value.title ?? '',
        description: value.description ?? '' 
      };
      this.taskService.atualizarTask(this.taskId, taskPayload)
      .subscribe({
        next : (data)=>{
          console.log('Task atualizada com sucesso', data);
          window.location.reload();
        },
        error : (err)=>{
          alert('Erro ao atualizar a task');
        }
      })
    }
  }
  
  ngOnInit(): void {
    
    this.taskService.buscarTaskPorId(this.taskId)
    .subscribe({
      next : (data)=>{
        this.formData.setValue({
          title: data.title,
          description: data.description
        })
      },
      error : (err)=>{
        console.log(err);
      }
    })
  }
}
