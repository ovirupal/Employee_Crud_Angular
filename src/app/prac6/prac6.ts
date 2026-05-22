import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-prac6',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './prac6.html',
  styleUrls: ['./prac6.css'],
})
export class Prac6 implements OnInit {
  constructor(
    private http: HttpClient,
    private fb: FormBuilder,
  ) {}

  selectedId: number = 0;
  currentPage: number = 1;
  itemPerPage: number = 10;
  selectedText: string = '';
  commentForm!: FormGroup;
  filteredList: any[] = [];
  commentList: any[] = [];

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
      console.log(response);
      this.commentList = response;
      this.filteredList = response;
    });
    this.currentPage = 1;
  }

  nextPage() {
    if (this.currentPage < this.totalPages()) {
      this.currentPage++;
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
  onEdit(com: any) {
    this.selectedId = com.id;

    this.commentForm.patchValue({
      name: com.name,
      email: com.email,
      body: com.body,
    });
  }
  onDelete(id: number) {
    if (confirm('DO you sure want to delete?')) {
      this.http
        .delete(`https://jsonplaceholder.typicode.com/comments/${id}`)
        .subscribe((response) => {
          console.log('api id deleted');

          this.filteredList = this.commentList.filter((x) => x.id != id);

          this.commentList = [...this.filteredList];
        });
    }
  }

  get paginatedData() {
    const start = (this.currentPage - 1) * this.itemPerPage;
    const end = start + this.itemPerPage;
    return this.filteredList.slice(start, end);
  }

  onSubmit() {
    if (this.commentForm.invalid) {
      this.commentForm.markAllAsTouched();
      return;
    }

    if (this.selectedId == 0) {
      this.http
        .post('https://jsonplaceholder.typicode.com/comments', this.commentForm.value)
        .subscribe((response) => {
          console.log('api added');

          this.commentList.unshift(this.commentForm.value);

          this.filteredList = [...this.commentList];

          this.commentForm.reset();
          this.currentPage = 1;
        });
    } else {
      this.http
        .put(
          `https://jsonplaceholder.typicode.com/comments/${this.selectedId}`,
          this.commentForm.value,
        )
        .subscribe((response) => {
          console.log('api updated');

          const index = this.commentList.findIndex((x) => x.id == this.selectedId);

          this.commentList[index] = {
            id: this.selectedId,
            ...this.commentForm.value,
          };

          this.filteredList = [...this.commentList];
        });

      this.commentForm.reset();
    }
  }

  onSearch(event: any) {
    this.selectedText = event.target.value.toLowerCase();

    this.filteredList = this.commentList.filter(
      (x) =>
        x.name.toLowerCase().includes(this.selectedText) ||
        x.email.toLowerCase().includes(this.selectedText),
    );

    this.currentPage = 1;
  }
}
