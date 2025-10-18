import { Component, OnInit } from '@angular/core';
import { Task } from '../../models/Task';
import { TaskServiceService } from '../../services/task-service.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ModalFormComponent } from "../../components/modal-form/modal-form.component";
import { ButtonComponent } from "../../components/button/button.component";

@Component({
  selector: 'app-task',
  imports: [RouterModule, ModalFormComponent, ButtonComponent],
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent implements OnInit {
  task!: Task | null;
  isLoading = false;
  isDeleting = false;
  isUpdatingStatus = false;

  constructor(
    private taskService: TaskServiceService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id'); 
    if (id) {
      this.loadTask(id);
    }
  }

  loadTask(id: string): void {
    this.isLoading = true;
    this.taskService.buscarTaskPorId(id).subscribe({
      next: (data) => {
        this.task = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.log(err);
        this.isLoading = false;
      }
    });
  }

  atualizarStatusTask(): void {
    if (!this.task || this.isUpdatingStatus) return;
    
    this.isUpdatingStatus = true;
    const novoStatus = !this.task.isCompleted;
    
    this.taskService.atualizarStatusTask(this.task.id).subscribe({
      next: (updatedTask) => {
        this.task = updatedTask;
        this.isUpdatingStatus = false;
        this.showNotification(
          `Tarefa marcada como ${novoStatus ? 'concluída' : 'pendente'}!`,
          'success'
        );
      },
      error: (err) => {
        console.log(err);
        this.isUpdatingStatus = false;
        this.showNotification('Erro ao atualizar status da tarefa', 'error');
      }
    });
  }

  deletarTask(): void {
    if (!this.task || this.isDeleting) return;

    const confirmDelete = confirm(
      `Tem certeza que deseja deletar a tarefa "${this.task.title}"?\n\nEsta ação não pode ser desfeita.`
    );

    if (!confirmDelete) return;

    this.isDeleting = true;
    
    this.taskService.deletarTask(this.task.id).subscribe({
      next: () => {
        this.isDeleting = false;
        this.showNotification('Tarefa deletada com sucesso!', 'success');
        
        // Redirecionar para home após 1 segundo
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1000);
      },
      error: (err) => {
        console.log(err);
        this.isDeleting = false;
        this.showNotification('Erro ao deletar a tarefa', 'error');
      }
    });
  }

  private showNotification(message: string, type: 'success' | 'error'): void {
    // Implementação simples com alert, pode ser melhorada com toast/snackbar
    if (type === 'success') {
      alert(`✅ ${message}`);
    } else {
      alert(`❌ ${message}`);
    }
  }

  // Getter para verificar se alguma operação está em andamento
  get isOperationInProgress(): boolean {
    return this.isLoading || this.isDeleting || this.isUpdatingStatus;
  }
}
