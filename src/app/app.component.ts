import { Component, OnInit, signal } from '@angular/core';
import { AppService } from './app.service';

@Component({
  standalone: false,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  readonly pageTitle = signal('');
  readonly errorMessage = signal('');

  constructor(private readonly appService: AppService) {}

  ngOnInit(): void {
    this.appService.sayHello().subscribe({
      next: result => this.pageTitle.set(result),
      error: (error: Error) => this.errorMessage.set(error.message)
    });
  }
}
