import { Injectable, signal, effect, OnDestroy } from '@angular/core';
import { Todo } from '../models/todo';
import { TodoService } from './todo-service';

@Injectable({ providedIn: 'root' })
export class TodoStore implements OnDestroy {
  // signal holding the todo list
  todos = signal<Todo[]>([]);

  private itemsSub: any = null;

  constructor(private todoService: TodoService) {
    // subscribe to the observable source and write into the signal
    this.itemsSub = this.todoService.getItems().subscribe({
      next: (items) => this.todos.set(items),
      error: (err) => console.error('Error in TodoStore subscription', err),
    });

    effect(() => {
      const _ = this.todos();
      // optional debug logging: console.debug('todos updated', this.todos());
    });
  }

  ngOnDestroy(): void {
    if (this.itemsSub && typeof this.itemsSub.unsubscribe === 'function') {
      this.itemsSub.unsubscribe();
    }
  }

  // future helper methods (add/update/delete) can mutate the signal
}
