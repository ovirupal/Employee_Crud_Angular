import { Component, OnInit } from '@angular/core';
import { Validators, FormBuilder, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-prac3',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './prac3.html',
  styleUrl: './prac3.css',
})
export class Prac3 implements OnInit {
  constructor(
    private http: HttpClient,
    private fb: FormBuilder,
  ) {}

  selectedId: number = 0;
  currentPage: number = 1;
  itemPerPage: number = 10;
  commentsList: any[] = [];
  commentForm!: FormGroup;
  filteredList: any[] = [];
  searchText: string = '';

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
      this.commentsList = response;
      console.log(this.commentsList);
      this.filteredList = response;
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
    console.log(this.filteredList);
    this.currentPage = 1;
  }

  get PaginationData() {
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
    if (confirm('Do you sure want to delete ? ')) {
      this.http
        .delete(`https://jsonplaceholder.typicode.com/comments/${id}`)
        .subscribe((response) => {
          console.log('Api deleted');

          this.filteredList = this.filteredList.filter((x) => x.id !== id);
          this.commentsList = this.commentsList.filter((x) => x.id !== id);
        });
    }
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

  totalPages() {
    return Math.ceil(this.filteredList.length / this.itemPerPage);
  }

  onSubmit() {
    if (this.commentForm.invalid) {
      this.commentForm.markAllAsTouched();
      return;
    }
    if (this.selectedId == 0) {
      this.http
        .post(`https://jsonplaceholder.typicode.com/comments`, this.commentForm.value)
        .subscribe((response) => {
          console.log('Api created');

          this.commentsList.unshift(this.commentForm.value);

          this.filteredList = [...this.commentsList];
          this.commentForm.reset();
        });
    } else {
      this.http
        .put(
          `https://jsonplaceholder.typicode.com/comments/${this.selectedId}`,
          this.commentForm.value,
        )
        .subscribe((response) => {
          const index = this.commentsList.findIndex((x) => x.id === this.selectedId);

          if (index !== -1) {
            this.commentsList[index] = {
              ...this.commentForm.value,
              id: this.selectedId,
            };

            this.filteredList = [...this.commentsList];
          }

          this.commentForm.reset();
          this.selectedId = 0;
          console.log('Api updated');
        });
    }
  }
}
