import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'app-prac1',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './prac1.html',
  styleUrl: './prac1.css',
})
export class Prac1 implements OnInit {
  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
  ) {}
  selectedId: number = 0;
  commentsList: any[] = [];
  filteredList: any[] = [];
  CommentForm!: FormGroup;
  searchText: string = '';
  currentPage: number = 1;
  itemPerPage: number = 10;

  ngOnInit(): void {
    this.CommentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required]],
      body: ['', [Validators.required]],
    });
    this.getData();
  }

  getData() {
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/comments').subscribe((response) => {
      this.commentsList = response;
      console.log(this.commentsList);
      this.filteredList = response;

      //this.filteredList(...this.commentsList);
    });
  }

  onSearch(event: any) {
    this.searchText = event.target.value.toLowerCase();
    console.log(this.searchText);
    this.filteredList = this.commentsList.filter(
      (x) =>
        x.name.toLowerCase().includes(this.searchText) ||
        x.email.toLowerCase().includes(this.searchText),
    );
    console.log('fil');
    console.log(this.filteredList);
    this.currentPage = 1;
  }

  get paginatedData() {
    const start = (this.currentPage - 1) * this.itemPerPage;
    return this.filteredList.slice(start, start + this.itemPerPage);
  }

  onEdit(com: any) {
    console.log(com);
    this.selectedId = com.id;

    this.CommentForm.patchValue({
      name: com.name,
      email: com.email,
      body: com.body,
    });
  }

  onDelete(id: number) {
    if (confirm('DO you want to delete?')) {
      this.http
        .delete(`https://jsonplaceholder.typicode.com/comments/${id}`)
        .subscribe((response) => {
          alert('api id deleted');

          this.commentsList = this.commentsList.filter((x) => x.id != id);

          this.filteredList = [...this.commentsList];
        });
    }
  }

  totalPages() {
    return Math.ceil(this.filteredList.length / this.itemPerPage);
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages()) {
      this.currentPage++;
    }
  }

  submit() {
    if (this.CommentForm.invalid) {
      this.CommentForm.markAllAsTouched();
      return;
    }
    if (this.selectedId == 0) {
      this.http
        .post('https://jsonplaceholder.typicode.com/comments', this.CommentForm.value)
        .subscribe((response) => {
          alert('Api saved successfully');

          this.commentsList.unshift(this.CommentForm.value);
          this.filteredList = [...this.commentsList];

          this.CommentForm.reset();
        });
    } 
    else {
      this.http
        .put(`https://jsonplaceholder.typicode.com/comments/${this.selectedId}`, this.CommentForm.value)
        .subscribe((response) => {
          alert('Api updated successfully');

          let index = this.commentsList.findIndex((x) => x.id == this.selectedId);

          this.commentsList[index] = {
            id: this.selectedId,
            ...this.CommentForm.value
          };

          this.filteredList = [...this.commentsList];

          this.CommentForm.reset();
          this.selectedId = 0;
        });
    }
  }
}
