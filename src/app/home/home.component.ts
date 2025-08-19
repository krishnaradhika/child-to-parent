import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  @Output() messageEvent = new EventEmitter<string>();

  messageXYZ: string = "Hello Parent! I am coming from Child Component";

  sendMessage() {
    this.messageEvent.emit(this.messageXYZ);
  }
}
