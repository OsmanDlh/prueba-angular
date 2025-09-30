import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Post } from '../../models/post';
import { PostService } from '../../services/post.service';
import { PostModalComponent } from '../post-modal/post-modal.component';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PostModalComponent],
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.scss']
})
export class PostsComponent implements OnInit {
  posts: Post[] = [];
  form!: FormGroup;
  selectedPost: Post | null = null;
  loading = false;
  error: string | null = null;
  
  // Modal properties
  isModalOpen = false;
  modalPost: Post | null = null;
  modalLoading = false;
  modalError: string | null = null;

  constructor(private postService: PostService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.loadPosts();
  }

  initForm(): void {
    this.form = this.fb.group({
      userId: [1, [Validators.required, Validators.min(1)]],
      title: ['', [Validators.required, Validators.minLength(3)]],
      body: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  loadPosts(): void {
    this.loading = true;
    this.error = null;
    this.postService.getPosts().subscribe({
      next: (data) => {
        this.posts = data;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Error al cargar las publicaciones';
        this.loading = false;
        console.error('Error loading posts:', error);
      }
    });
  }

  selectPost(post: Post): void {
    this.selectedPost = { ...post };
    this.form.patchValue(post);
  }

  save(): void {
    if (this.form.invalid) {
      this.markFormGroupTouched();
      return;
    }

    this.loading = true;
    this.error = null;
    
    const post: Post = { ...this.form.value, id: this.selectedPost?.id };
    const request = this.selectedPost
      ? this.postService.updatePost(post)
      : this.postService.createPost(post);

    request.subscribe({
      next: () => {
        this.loadPosts();
        this.cancel();
        this.loading = false;
      },
      error: (error) => {
        this.error = this.selectedPost ? 'Error al actualizar la publicación' : 'Error al crear la publicación';
        this.loading = false;
        console.error('Error saving post:', error);
      }
    });
  }

  delete(id: number): void {
    if (confirm('¿Estás seguro de que quieres eliminar esta publicación?')) {
      this.loading = true;
      this.error = null;
      
      this.postService.deletePost(id).subscribe({
        next: () => {
          this.loadPosts();
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Error al eliminar la publicación';
          this.loading = false;
          console.error('Error deleting post:', error);
        }
      });
    }
  }

  cancel(): void {
    this.selectedPost = null;
    this.form.reset({
      userId: 1,
      title: '',
      body: ''
    });
  }

  viewPostDetails(id: number): void {
    this.modalLoading = true;
    this.modalError = null;
    this.modalPost = null;
    this.isModalOpen = true;

    this.postService.getPost(id).subscribe({
      next: (post) => {
        this.modalPost = post;
        this.modalLoading = false;
      },
      error: (error) => {
        this.modalError = 'Error al cargar los detalles de la publicación';
        this.modalLoading = false;
        console.error('Error loading post details:', error);
      }
    });
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.modalPost = null;
    this.modalError = null;
    this.modalLoading = false;
  }

  private markFormGroupTouched(): void {
    Object.keys(this.form.controls).forEach(key => {
      this.form.get(key)?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string | null {
    const field = this.form.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${fieldName} es requerido`;
      }
      if (field.errors['minlength']) {
        return `${fieldName} debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      }
      if (field.errors['min']) {
        return `${fieldName} debe ser mayor a ${field.errors['min'].min}`;
      }
    }
    return null;
  }
}
