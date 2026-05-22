import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Employee } from './employee/employee';
import { CommentMaster } from './comment-master/comment-master';
import { Prac1 } from './prac1/prac1';
import { Prac2 } from './prac2/prac2';
import { Prac3 } from './prac3/prac3';
import { Prac4 } from './prac4/prac4';
import { Prac5 } from './prac5/prac5';
import { Prac6 } from './prac6/prac6';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet,Prac6,Employee, RouterLink],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('employeeCRUDapp');
}
