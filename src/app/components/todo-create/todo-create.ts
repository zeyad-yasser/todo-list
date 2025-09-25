import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { TodoService } from '../../services/todo-service';
//  import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-create',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatSelectModule,
    MatInputModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatIconModule,
    MatButtonModule,
    MatNativeDateModule,
  ],
  templateUrl: './todo-create.html',
  styleUrls: ['./todo-create.css'],
})
export class TodoCreate {
  

  private bottomSheetRef = inject<MatBottomSheetRef<TodoCreate>>(MatBottomSheetRef);
  private todoService  =inject(TodoService);
  todoForm!:FormGroup;
  
  constructor(){
    this.initForm();
  }

  initForm()
  {
    this.todoForm = new FormGroup({
      title: new  FormControl('', Validators.required),
      dueDate: new  FormControl(new  Date(), Validators.required),
      priority: new  FormControl('High', Validators.required),
    });
  }
onSubmit() 
{
  if (this.todoForm.invalid) 
  {
    return;
  }

  const newTodo = this.todoForm.value;

  this.todoService.createNewItem(newTodo).subscribe({
    next: (result) => {
      console.log('Todo saved:', result);
      this.bottomSheetRef.dismiss(result); // pass back the created todo
    },
    error: (err) => {
      console.error('Error saving todo:', err);
    }
  });
}

}
