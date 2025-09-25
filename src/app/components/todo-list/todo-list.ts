import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';  
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBottomSheet, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { Todo } from '../../models/todo';
import { TodoCreate } from '../todo-create/todo-create';
import { TodoService } from '../../services/todo-service';
import { TodoStore } from '../../services/todo-store-service';
import { signal, computed } from '@angular/core';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatBottomSheetModule,
  MatFormFieldModule,
  MatInputModule,
  FormsModule,
  ],
  templateUrl: './todo-list.html',
  styleUrls: ['./todo-list.css'],
})
export class TodoList {
  private todoService = inject(TodoService);
  private bottomSheet = inject(MatBottomSheet);
  private todoStore = inject(TodoStore);

  // local UI signals
  searchQuery = signal('');

  // derived (computed) filtered todos using the store's signal
  filteredTodos = computed(() => {
    const list = this.todoStore.todos();
    const q = this.searchQuery().trim().toLowerCase();
    const filtered = !q ? list : list.filter(t => t.title?.toLowerCase().includes(q));

    const rank = (p: string | undefined) => (p === 'High' ? 3 : p === 'Medium' ? 2 : p === 'Low' ? 1 : 0);

    // return a new sorted array: highest priority first; tie-break by dueDate (earliest first)
    return [...filtered].sort((a, b) => {
      const ra = rank(a.priority);
      const rb = rank(b.priority);
      if (rb !== ra) return rb - ra; // descending priority
      const da = a.dueDate ? a.dueDate.getTime() : 0;
      const db = b.dueDate ? b.dueDate.getTime() : 0;
      return da - db;
    });
  });

  constructor() {
    // data comes from TodoStore which subscribes to TodoService
  }

  addNewTodo() {
    this.bottomSheet.open(TodoCreate);
  }

  markAsCompleted(item: Todo)
  {
    item.completed = true;
    this.todoService.updateItem(item.id, item).subscribe({
      error: (err) => console.error('Error updating todo:', err),
    });
  }

  markAsInCompleted(item: Todo) 
  {
    item.completed = false;
    this.todoService.updateItem(item.id, item).subscribe({
      error: (err) => console.error('Error updating todo:', err),
    });
  }

  deleteTodo(item: Todo) 
  {
    this.todoService.deleteItem(item.id).subscribe({
      error: (err) => console.error('Error deleting todo:', err),
    });
  }
}
