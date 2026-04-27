import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ngModel for two-way binding
import { ActivatedRoute, Router } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
@Component({
selector: 'app-student-form',
standalone: true,
imports: [CommonModule, FormsModule],
templateUrl: './student-form.html',
styleUrl: './student-form.css'
})
export class StudentFormComponent implements OnInit {
// The student object bound to the form
student: Student = { name: '', email: '', grade: '' };
isEditMode: boolean = false; // true when editing, false when adding
studentId: number | null = null;
message: string = '';
constructor(
private studentService: StudentService,
private route: ActivatedRoute, // Reads URL parameters (e.g., /edit/5 -> id=5)
private router: Router // For programmatic navigation
) {}
ngOnInit(): void {
// Get the 'id' param from the URL
const id = this.route.snapshot.paramMap.get('id');
if (id) {
// If URL has an id, we're in edit mode
this.isEditMode = true;
this.studentId = +id; // '+id' converts string '5' to number 5
// Load the student's current data
this.studentService.getStudentById(this.studentId).subscribe({
next: (data) => this.student = data,
error: () => this.message = 'Student not found.'
});
}
}
onSubmit(): void {
if (this.isEditMode && this.studentId) {
  // UPDATE existing student
this.studentService.updateStudent(this.studentId, this.student).subscribe({
next: () => this.router.navigate(['/students']), // Go back to list
error: () => this.message = 'Error updating student.'
});
} else {
// CREATE new student
this.studentService.createStudent(this.student).subscribe({
next: () => this.router.navigate(['/students']),
error: () => this.message = 'Error creating student. Email may already exist.'
});
}
}
goBack(): void {
this.router.navigate(['/students']);
}
}