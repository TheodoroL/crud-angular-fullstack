import { Component, Input } from '@angular/core';

type ButtonType = 'btn-primary' | 'btn-error' | 'btn-success' | 'btn-warning' | 'btn-secondary'

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css'
})
export class ButtonComponent {
  @Input({alias: 'title', required: true})
  title!: string

  @Input({alias: 'typeBtn', required: false})
  type: ButtonType = 'btn-primary'

  @Input({alias: 'size', required: false})
  size: 'sm' | 'md' | 'lg' = 'md'

  @Input({alias: 'loading', required: false})
  loading: boolean = false

  @Input({alias: 'disabled', required: false})
  disabled: boolean = false

  getButtonClasses(): string {
    const classes = ['btn', this.type];
    
    if (this.size !== 'md') {
      classes.push(`btn-${this.size}`);
    }
    
    if (this.loading) {
      classes.push('btn-loading');
    }
    
    return classes.join(' ');
  }
}
