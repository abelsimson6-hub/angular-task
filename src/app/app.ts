import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { ApiService } from './services/api-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {


  todo: any = []

  searchText: string = ''

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.getData()
  }

  getData() {
    this.api.getToDoAPI().subscribe({
      next: (res: any) => {
        console.log(res);
        this.todo = res
        console.log(this.todo);

      },
      error: (err) => {
        console.log("API error", err);

      }
    })
  }

  get filteredTodos() {
    return this.todo.filter((item: any) =>
      item.title.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  protected readonly title = signal('demoproject');
}
