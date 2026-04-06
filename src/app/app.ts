import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  taskInput = signal('');
  tasks = signal<{ text: string; completed: boolean }[]>([]);

  constructor(){
     const data = localStorage.getItem('tasks');
     if(data){
      const parsed = JSON.parse(data);
      console.log('load from localStorage',parsed);
      this.tasks.set(parsed);
     }
  }


  //protected readonly title = signal('TodoApp');
  addTask() {
    const value = this.taskInput().trim();
    console.log('Input Value:', value);
    if (!value) {
      return;
    }
  
    this.tasks.update((list) =>{
      const updated =  [...list, { text: value, completed: false }];
      this.saveToLocalStorage(updated);
      return updated;
    });
    
    //  console.log('Updated Tasks:', updated); // 👈 array check
    this.taskInput.set('');
    console.log('Input cleared ✅');
  }

  deleteTask(index: number) {
    console.log('delete index:', index);
    this.tasks.update((list) => {
      const updated = list.filter((_, i) => i !== index);
      console.log('updated Tasks after delete:', updated);
      this.saveToLocalStorage(updated);
      return updated;
    });
  }
  toggleTask(index: number) {
    console.log('toggle number', index);
    
    this.tasks.update((list) => {
      const updated = list.map((item, i) => {
        if (i === index) {
          return {
            ...item,
            completed: !item.completed,
          };
        }
        return item;
      });
      this.saveToLocalStorage(updated);
      console.log('Updated Tasks:', updated);
      return updated;
    });
  }
  saveToLocalStorage(data: any) {
    console.log('Saving to localStorage:',data);
    localStorage.setItem('tasks',JSON.stringify(data));
  }
}
