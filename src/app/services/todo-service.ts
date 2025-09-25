import { Injectable } from '@angular/core';
import { Firestore, collection, collectionData, doc, docData, addDoc, updateDoc, deleteDoc, Timestamp } from '@angular/fire/firestore';
import { Todo } from '../models/todo';
import {from, map, Observable,of} from  'rxjs';
import  {catchError} from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class TodoService {

  private collectionName= "todos";

  constructor(private firestore:Firestore)
  {

  }
  //Create a New Item
  createNewItem(todoData:Todo)
  {
    const   itemsCollection = collection(this.firestore, this.collectionName);
    //Convert Data -> Firestore  Timestamp
    const payload ={
      ...todoData,
      dueDate:todoData.dueDate instanceof Date? Timestamp.fromDate(todoData.dueDate): todoData.dueDate
    };
    return  from(addDoc(itemsCollection, payload)).pipe(
      map(()=> void 0),
      catchError( (error)=>{console.error("Error creating item:", error); throw error;})
    );
  }


  // Get all todos
  getItems(): Observable<Todo[]> 
  {
    const itemsCollection = collection(this.firestore, this.collectionName);
    return collectionData(itemsCollection, { idField: "id" }).pipe(
      map((items: any[]) =>
        items.map((item) => ({
          ...item,
          dueDate: item['dueDate'] instanceof Timestamp ? item['dueDate'].toDate() : item['dueDate']
        }) as Todo)
      ),
      catchError((error) => {
        console.error("Error fetching items:", error);
        return of([] as Todo[]);
      })
    );
  }

  // Get a single item by ID // Use it in search "by title"
  getItemById(id: string): Observable<Todo> 
  {
    const itemDoc = doc(this.firestore, `${this.collectionName}/${id}`);
    return docData(itemDoc, { idField: 'id' }).pipe(
      map((item: any) => ({
        ...item,
        dueDate: item['dueDate'] instanceof Timestamp ? item['dueDate'].toDate() : item['dueDate']
      }) as Todo),
      catchError((error) => {
        console.error(`Error fetching item with id ${id}:`, error);
        throw error;
      })
    );
  }

  // Update an item
  updateItem(id: string, data: Partial<Todo>): Observable<void> 
  {
    const itemDoc = doc(this.firestore, `${this.collectionName}/${id}`);
    const payload = {
      ...data,
      dueDate: data.dueDate instanceof Date ? Timestamp.fromDate(data.dueDate) : data.dueDate
    };
    return from(updateDoc(itemDoc, payload)).pipe(
      map(() => void 0),
      catchError((error) => {
        console.error(`Error updating item with id ${id}:`, error);
        throw error;
      })
    );
  }

  // Delete an item
  deleteItem(id: string): Observable<void> 
  {
    const itemDoc = doc(this.firestore, `${this.collectionName}/${id}`);
    return from(deleteDoc(itemDoc)).pipe(
      map(() => void 0),
      catchError((error) => {
        console.error(`Error deleting item with id ${id}:`, error);
        throw error;
      })
    );
  }


    

}
