import { Component, OnInit } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormsModule,
  FormGroup,
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prac4',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './prac4.html',
  styleUrl: './prac4.css',
})
export class Prac4 implements OnInit {
  constructor(
    private http: HttpClient,
    private fb: FormBuilder,
  ) {}

  selectedId: number = 0;
  currentPage: number = 1;
  itemPerPage: number = 10;
  selectedText: string = '';
  commentForm!: FormGroup;
  commentList: any[] = [];
  filteredList: any[] = [];

  ngOnInit(): void {
    this.commentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', Validators.required],
      body: ['', Validators.required],
    });

    this.getData();
  }

  getData() {
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/comments').subscribe((response) => {
      this.commentList = response;
      console.log(this.commentList);

      this.filteredList = [...this.commentList];
    });
  }

  onSubmit() {
    if (this.commentForm.invalid) {
      this.commentForm.markAllAsTouched();
      return;
    }

    if (this.selectedId === 0) {
      this.http
        .post('https://jsonplaceholder.typicode.com/comments', this.commentForm.value)
        .subscribe((response) => {
          // this.commentList = response;
          alert('Api added ');
          this.commentList.unshift(response);

          this.filteredList = [...this.commentList];

          this.commentForm.reset();
        });
    } else {
      this.http
        .put(
          `https://jsonplaceholder.typicode.com/comments/${this.selectedId}`,
          this.commentForm.value,
        )
        .subscribe((response) => {
          this.filteredList = this.commentList;
          alert('Api updated ');

          const index = this.commentList.findIndex((x) => x.id === this.selectedId);

          this.commentList[index] = {
            ...this.commentForm.value,
            id: this.selectedId,
          };

          this.filteredList = [...this.commentList];

          this.commentForm.reset();
        });
    }
  }

  onSearch(event: any) {
    this.selectedText = event.target.value.toLowerCase();

    this.filteredList = this.commentList.filter((x) => {
      x.name.toLowerCase().includes(this.selectedText) ||
        x.email.toLowerCase().includes(this.selectedText);
    });

    // this.filteredList = [...this.commentList];

    this.currentPage = 1;
  }

  get paginatedData() {
    const start = (this.currentPage - 1) * this.itemPerPage;
    const end = start + this.itemPerPage;

    return this.filteredList.slice(start, end);
  }

  onEdit(com: any) {
    this.selectedId = com.id;

    this.commentForm.patchValue({
      name: com.name,
      email: com.email,
      body: com.body,
    });
  }
  onDelete(id: number) {
    if (confirm('Do you sure want to delete?')) {
      this.http
        .delete(`https://jsonplaceholder.typicode.com/comments/${id}`)
        .subscribe((response) => {
          alert('api id deleted');

          this.filteredList = this.filteredList.filter((x) => x.id !== id);

          this.commentList = [...this.filteredList];
        });
    }
  }
  totalPages() {
    return Math.ceil(this.filteredList.length / this.itemPerPage);
  }
  nextPage() {
    if (this.currentPage < this.totalPages()) {
      this.currentPage++;
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
}
