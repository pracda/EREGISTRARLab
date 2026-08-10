import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StudentService } from '../services/student';
import { Student } from '../models/student';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule, RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {
  private service = inject(StudentService);

  students: Student[] = [];
  keyword = '';
  loading = false;
  error = '';

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll(): void {
    this.loading = true;
    this.error = '';
    this.service.getAll().subscribe({
      next: (data) => { this.students = data; this.loading = false; },
      error: () => { this.error = 'Could not load students. Is the backend running on port 8080?'; this.loading = false; }
    });
  }

  search(): void {
    const kw = this.keyword.trim();
    if (kw === '') { this.loadAll(); return; }
    this.loading = true;
    this.service.search(kw).subscribe({
      next: (data) => { this.students = data; this.loading = false; },
      error: () => { this.error = 'Search failed.'; this.loading = false; }
    });
  }

  clearSearch(): void {
    this.keyword = '';
    this.loadAll();
  }

  deleteStudent(student: Student): void {
    if (student.studentId == null) { return; }
    const name = `${student.firstName} ${student.lastName}`;
    if (!confirm(`Delete student "${name}"?`)) { return; }
    this.service.delete(student.studentId).subscribe({
      next: () => {
        // remove the deleted student from the table immediately
        this.students = this.students.filter(s => s.studentId !== student.studentId);
      },
      error: () => { this.error = 'Delete failed.'; }
    });
  }
}
