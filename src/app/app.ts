import { Component, NgModule, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from "./pages/home/home";
import { HashLocationStrategy, LocationStrategy } from '@angular/common';

@NgModule ({
  providers: [{provide: LocationStrategy, useClass: HashLocationStrategy}]
})

export class AppModule { }
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home],
  templateUrl: './app.html',
  styleUrl: './app.css'
})


export class App {
  protected readonly title = signal('clone-buzzfeed');
}
