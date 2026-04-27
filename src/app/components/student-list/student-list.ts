import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports:[CommonModule, RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentListComponent implements OnInit {
students: Student[] = []; // Array to hold all students
message: string = ''; // Success/error message to show user
// Angular injects StudentService automatically
constructor(private studentService: StudentService) {}
// ngOnInit runs once when the component is created
ngOnInit(): void {
this.loadStudents();
}
loadStudents(): void {
  this.studentService.getAllStudents().subscribe({
    next: (data) => {
      this.students = data; // data is Student[] from the API
    },
    error: () => {
      this.message = 'Error loading students. Is the backend running?';
    }
  });
}
deleteStudent(id: number): void {
if (confirm('Are you sure you want to delete this student?')) {
this.studentService.deleteStudent(id).subscribe({
next: () => {
this.message = 'Student deleted successfully!';
this.loadStudents(); // Refresh the list
},
error: () => {
this.message = 'Error deleting student.';
}
});
}
}
}
