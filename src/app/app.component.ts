import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'interceptorExample';

  constructor(private http: HttpClient) {}

  getData() {
    this.http
      .get('https://jsonplaceholder.typicode.com/users')
      .subscribe((data) => {
        console.log(data);
      });
  }

  showError() {
    this.http
      .get('https://jsonplaceholder.typicode.com/urs')
      .subscribe((data) => {});
  }
}
