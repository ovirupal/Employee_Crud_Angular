import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule, Validators, FormGroup,FormBuilder  } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { minLength } from '@angular/forms/signals';

@Component({
  selector: 'app-prac2',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './prac2.html',
  styleUrl: './prac2.css',
})
export class Prac2 implements OnInit {
  selectedId: number = 0;
  searchText: string = '';
  itemPerPage: number = 10;
  currentPage: number = 1;
  commentsList: any[] = [];
  filteredList: any[] = [];
  commentForm!: FormGroup;

  constructor(
    private http: HttpClient,
    private fb: FormBuilder ,
  ) {}

  ngOnInit(): void {
    this.commentForm = this.fb.group ({
      name: ['',Validators.required],
      email: ['',Validators.required],
      body: ['', Validators.required],
    });

    this.getData();
  }

  getData() {
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/comments').subscribe((response) => {
      this.commentsList = response;
      this.filteredList = response;
      console.log(this.commentsList);

      //paginatedData();
    });
  }

  get paginatedData() {
    const start=(this.currentPage-1) * this.itemPerPage;
    return this.filteredList.slice(start, start +  this.itemPerPage );
  }

  onSearch(event: any) {
    this.searchText = event.target.value.toLowerCase();

    this.filteredList = this.commentsList.filter(
      (x) =>
        x.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        x.email.toLowerCase().includes(this.searchText.toLowerCase()),
    );
  }

  onSubmit() {
   if(this.commentForm.invalid){
    this.commentForm.markAllAsTouched();
    return;
   }

    if (this.selectedId == 0) {
      this.http
        .post('https://jsonplaceholder.typicode.com/comments', this.commentForm.value)
        .subscribe((response) => {
           this.commentsList.unshift(this.commentForm.value);
          this.filteredList = [...this.commentsList];

          this.commentForm.reset();
          console.log('Api added successfully');
          //paginatedData();
        });
    } else 
      {
      this.http
        .put(`https://jsonplaceholder.typicode.com/comments/${this.selectedId}`, this.commentForm.value)
        .subscribe((response) => {
           let index = this.commentsList.findIndex((x) => x.id == this.selectedId);

          this.commentsList[index] = {
            id: this.selectedId,
            ...this.commentForm.value
          };

          this.filteredList = [...this.commentsList];

          this.commentForm.reset();
          this.selectedId = 0;
          console.log('Api added successfully');
          //paginatedData();
        });
    }
  }

  onEdit(com: any) {
    this.selectedId = com.id;

    this.commentForm.patchValue ({
      name: com.name,
      email: com.email,
      body: com.body,
    });
  }

  onDelete(id: number) {
    this.http
      .delete(`https://jsonplaceholder.typicode.com/comments/${id}`)
      .subscribe((response) => {
        console.log('Api deleted');

        //paginatedData();
      });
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
}
