import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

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


}
