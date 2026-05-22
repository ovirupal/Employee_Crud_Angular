import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormsModule,
  Validators,
  FormGroup,
  FormBuilder,
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-comment-master',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './comment-master.html',
  styleUrl: './comment-master.css',
})
export class CommentMaster implements OnInit {
  selectedId: number = 0;
  commentsForm!: FormGroup;

  commentList: any[] = [];
  filteredList: any[] = [];

  searchText: string = '';
  currentPage: number = 1;
  itemPerPage: number = 10;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    this.commentsForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      body: ['', [Validators.required]],
    });

    this.getComments();
  }

  getComments() {
      this.http.get<any[]>('https://jsonplaceholder.typicode.com/comments').subscribe((response) => {
      this.commentList = response;
      this.filteredList = response;
      console.log(this.commentList);
    });
  }

  onSubmit() {
    if (this.commentsForm.invalid) {
      this.commentsForm.markAllAsTouched();
      return;
    }
      if(this.selectedId==0){
        this.http
        .post('https://jsonplaceholder.typicode.com/comments',this.commentsForm.value)
        .subscribe((response)=>{
          alert('Comments added successfully');

          this.commentList.unshift(this.commentsForm.value);
          this.filteredList = [... this.commentList];

          this.commentsForm.reset();
        });
      }else{
        this.http.put(
          `https://jsonplaceholder.typicode.com/comments/${this.selectedId}`,
          this.commentsForm.value,
        )
        .subscribe((response)=>{
          alert('comments updated successfully');

          let index=this.commentList.findIndex((x) => x.id == this.selectedId);

          this.commentList[index]={
            id: this.selectedId,
            ...this.commentsForm.value,
          };

          this.filteredList=[...this.commentList];
          this.commentsForm.reset();
          this.selectedId=0;
        });
      }

  }

  onSearch(event: any) {

    this.searchText=event.target.value.toLowerCase();

    this.filteredList=this.commentList.filter(
      (x)=>
        x.name.toLowerCase().includes(this.searchText) ||
        x.email.toLowerCase().includes(this.searchText),
    );
    this.currentPage=1;

  }

  get paginatedData(){

    const start=(this.currentPage -1) * this.itemPerPage;
    return this.filteredList.slice(start, start + this.itemPerPage);

  }

  onDelete(id:number) {
   if(confirm('Are you sure want to delete?')){
    this.http.delete(`https://jsonplaceholder.typicode.com/comments/${id}`).subscribe((response)=>{
      alert('comments deleted succeefully');

      this.commentList=this.commentList.filter((x)=> x.id !=id);

      this.filteredList= [...this.commentList];
    });
   }
  }

  totalPages(){
    return Math.ceil(this.filteredList.length / this.itemPerPage);
  }

  onEdit(com:any) {
    this.selectedId=com.id;

    this.commentsForm.patchValue({
      name:com.name,
      email:com.email,
      body:com.body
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
}
