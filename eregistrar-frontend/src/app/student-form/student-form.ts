import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StudentService } from '../services/student';
import { Student } from '../models/student';

@Component({
  selector: 'app-student-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnInit {
  private service = inject(StudentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  editMode = false;
  error = '';

  student: Student = {
    studentNumber: '',
    firstName: '',
    middleName: '',
    lastName: '',
    cgpa: null,
    enrollmentDate: '',
    international: false
  };

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.editMode = true;
      const id = Number(idParam);
      this.service.getById(id).subscribe({
        next: (data) => { this.student = data; },
        error: () => { this.error = 'Could not load student.'; }
      });
    }
  }

  save(): void {
    this.error = '';
    const request = (this.editMode && this.student.studentId != null)
      ? this.service.update(this.student.studentId, this.student)
      : this.service.create(this.student);

    request.subscribe({
      next: () => this.router.navigate(['/students']),
      error: () => { this.error = 'Save failed. Please check the values and try again.'; }
    });
  }
}
