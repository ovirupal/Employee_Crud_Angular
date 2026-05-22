import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee.html',
  styleUrls: ['./employee.css'],
})
export class Employee implements OnInit {
  employeeForm!: FormGroup;

  employeeList: any[] = [];
  filteredList: any[] = [];

  selectedId: number = 0;
  searchText: string = '';

  currentPage: number = 1;
  itemPerPage: number = 5;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      company: ['', Validators.required],
    });

    this.getEmployees();
  }

  getEmployees() {
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/users').subscribe((response) => {
      this.employeeList = response;
      this.filteredList = response;
    });
  }

  onSubmit() {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    if (this.selectedId == 0) {
      this.http
        .post('https://jsonplaceholder.typicode.com/users', this.employeeForm.value)
        .subscribe((response) => {
          alert('employee added Successfully');

          this.employeeList.unshift(this.employeeForm.value);
          this.filteredList = [...this.employeeList];

          this.employeeForm.reset();
        });
    } else {
      this.http
        .put(
          `https://jsonplaceholder.typicode.com/users/${this.selectedId}`,
          this.employeeForm.value,
        )
        .subscribe((response) => {
          alert('employee updated Successfully');

          let index = this.employeeList.findIndex((x) => x.id == this.selectedId);

          this.employeeList[index] = {
            id: this.selectedId,
            ...this.employeeForm.value,
          };

          this.filteredList = [...this.employeeList];
          this.employeeForm.reset();
          this.selectedId = 0;
        });
    }
  }

  onEdit(employee: any) {
    this.selectedId = employee.id;

    this.employeeForm.patchValue({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      company: employee.company?.name || employee.company,
    });
  }

  onDelete(id: number) {
    if (confirm('Are you sure want to delete?')) {
      this.http.delete(`https://jsonplaceholder.typicode.com/users/${id}`).subscribe((response) => {
        alert('Employee Deleted Successfully');

        this.employeeList = this.employeeList.filter((x) => x.id != id);

        this.filteredList = [...this.employeeList];
      });
    }
  }

  onSearch(event: any) {
    this.searchText = event.target.value.toLowerCase();

    this.filteredList = this.employeeList.filter(
      (x) =>
        x.name.toLowerCase().includes(this.searchText) ||
        x.email.toLowerCase().includes(this.searchText),
    );
    this.currentPage = 1;
  }

  get paginatedData() {
    const start = (this.currentPage - 1) * this.itemPerPage;
    return this.filteredList.slice(start, start + this.itemPerPage);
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
