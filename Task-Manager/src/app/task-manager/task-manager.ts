import { Component, computed, effect, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-task-manager',
  styleUrl: './task-manager.css',
  templateUrl: './task-manager.html',
})
export class TaskManager {

  tasks = signal([{ id: 1, task: "yohoooo!!", completed: false }]);

  // to check signal change!
  constructor() {
    effect(() => {
      console.log(this.tasks());
    })
  }

  inp = signal("");

  totalTasks = computed(() => this.tasks().length)
  completedTasks = computed(() => this.tasks().filter((task) => task.completed).length)
  pendingTasks = computed(() => this.tasks().filter((task) => !task.completed).length)

  // new task!
  newTask = signal('');

  // add task button!
  addTask() {

    const taskName = this.newTask().trim();
    if(taskName == '') return;


    this.tasks.update((oldTasks) => [
      ...oldTasks,
      {
        id: Number(new Date()),
        task: taskName,
        completed: false
      }
      
    ])

  }

  updateTask() {
    this.tasks.update((tasks) => [
      ...tasks,
      { id: 4, task: "", completed: true }
    ])
  }

  toggleDelete(id:number){
    // console.log(prompt("Do you want to delete this task"))
    this.tasks.update((tasks)=> tasks.filter((task)=> task.id != id))
  }

  toggleTask(id:number){

    this.tasks.update(oldTasks => oldTasks.map( task => task.id == id ? {...task, completed: !task.completed}: task))
  }
}

