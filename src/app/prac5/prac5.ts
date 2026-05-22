import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  
  Validators,
  FormGroup,
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-prac5',
  standalone:true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './prac5.html',
  styleUrl: './prac5.css',
})
export class Prac5 implements OnInit {
  constructor(
    private http: HttpClient,
    private fb: FormBuilder,
  ) {}

  currentPage: number = 1;
  itemPerPage: number = 10;
  selectedId:number = 0;
  commentForm!: FormGroup;
  commentList: any[] = [];
  filteredList: any[] = [];
  selectedText: string = '';

  ngOnInit(): void {
    this.commentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', Validators.required],
      body: ['', Validators.required],
    });

    this.getData();
  }

  getData() {
    debugger;
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/comments').subscribe((response) => {
      this.commentList = response;
      this.filteredList = response;
      console.log(response);
    });
  }

  get paginatedData (){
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
          alert('api added');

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
          alert('api updated');

          const index= this.commentList.findIndex(x=> x.id==this.selectedId);

          this.commentList[index]={
          id:this.selectedId,
            ...this.commentForm.value
          };

          this.filteredList = [...this.commentList];
          this.commentForm.reset();

          this.currentPage = 1;
        });
    }
  }
  onSearch(event: any) {
    this.selectedText = event.target.value.toLowerCase();
    this.filteredList = this.commentList.filter(
      (x) =>
        x.name.toLowerCase().includes(this.selectedText) ||
        x.email.toLowerCase().includes(this.selectedText),
    );
    this.currentPage=1;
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
          alert('api deleted');

          this.commentList = this.commentList.filter((x) => x.id != id);

          this.filteredList = [...this.commentList];
        });
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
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
}
