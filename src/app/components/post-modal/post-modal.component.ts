import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Post } from '../../models/post';

@Component({
  selector: 'app-post-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-overlay" *ngIf="isOpen" (click)="onOverlayClick($event)">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>Detalle de la Publicación</h2>
          <button class="close-button" (click)="close()" aria-label="Cerrar modal">
            <span>&times;</span>
          </button>
        </div>
        
        <div class="modal-body" *ngIf="post">
          <div *ngIf="loading" class="loading">Cargando detalles...</div>
          <div *ngIf="error" class="error">{{ error }}</div>
          
          <div *ngIf="!loading && !error" class="post-details">
            <div class="detail-item">
              <label>ID:</label>
              <span class="detail-value">{{ post.id }}</span>
            </div>
            
            <div class="detail-item">
              <label>Usuario ID:</label>
              <span class="detail-value">{{ post.userId }}</span>
            </div>
            
            <div class="detail-item">
              <label>Título:</label>
              <span class="detail-value">{{ post.title }}</span>
            </div>
            
            <div class="detail-item">
              <label>Contenido:</label>
              <div class="detail-value content">{{ post.body }}</div>
            </div>
          </div>
        </div>
        
        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="close()">Cerrar</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
      padding: 20px;
    }

    .modal-content {
      background: white;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      max-width: 600px;
      width: 100%;
      max-height: 80vh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px;
      border-bottom: 1px solid #e0e0e0;
      background-color: #f8f9fa;
    }

    .modal-header h2 {
      margin: 0;
      color: #333;
      font-size: 1.5rem;
    }

    .close-button {
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: #666;
      padding: 5px;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      transition: all 0.2s ease;
    }

    .close-button:hover {
      background-color: #e9ecef;
      color: #333;
    }

    .modal-body {
      padding: 20px;
      flex: 1;
      overflow-y: auto;
    }

    .loading {
      text-align: center;
      padding: 20px;
      color: #666;
      font-style: italic;
    }

    .error {
      background-color: #f8d7da;
      color: #721c24;
      padding: 10px;
      border-radius: 4px;
      margin-bottom: 15px;
      border: 1px solid #f5c6cb;
    }

    .post-details {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .detail-item {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .detail-item label {
      font-weight: 600;
      color: #495057;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .detail-value {
      color: #333;
      font-size: 1rem;
      line-height: 1.4;
    }

    .detail-value.content {
      background-color: #f8f9fa;
      padding: 15px;
      border-radius: 6px;
      border-left: 4px solid #007bff;
      white-space: pre-wrap;
      word-wrap: break-word;
    }

    .modal-footer {
      padding: 20px;
      border-top: 1px solid #e0e0e0;
      background-color: #f8f9fa;
      display: flex;
      justify-content: flex-end;
      gap: 10px;
    }

    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.9rem;
      font-weight: 500;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 80px;
    }

    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }

    .btn-secondary:hover {
      background-color: #5a6268;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    @media (max-width: 768px) {
      .modal-overlay {
        padding: 10px;
      }

      .modal-content {
        max-height: 90vh;
      }

      .modal-header,
      .modal-body,
      .modal-footer {
        padding: 15px;
      }

      .modal-header h2 {
        font-size: 1.3rem;
      }
    }
  `]
})
export class PostModalComponent {
  @Input() isOpen = false;
  @Input() post: Post | null = null;
  @Input() loading = false;
  @Input() error: string | null = null;
  
  @Output() closeModal = new EventEmitter<void>();

  close(): void {
    this.closeModal.emit();
  }

  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }
}