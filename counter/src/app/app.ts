import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  
  count = signal<number>(0);  

  changeCount(action: string){

    if(action == "inc"){
      this.count.set(this.count() + 1);
    }else{
      this.count() > 0 ? this.count.set(this.count() - 1): null;
    }

  }

}
