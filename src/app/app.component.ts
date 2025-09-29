import { Component, AfterViewInit, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';
import { COURSES } from '../db-data';
import { CourseCardComponent } from './course-card/course-card.component';
import { CourseImageComponent } from './course-image/course-image.component';
import { HighlightDirective } from "./directives/highlighted.directive";

@Component({
  selector: 'app-root',
  standalone: true, 
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [
    CommonModule,
    CourseCardComponent,
    CourseImageComponent,
    HighlightDirective
]
})
export class AppComponent implements AfterViewInit {

  courses = COURSES;

  @ViewChildren(CourseCardComponent, {read: ElementRef})
  cards: QueryList<ElementRef>;

  ngAfterViewInit() {
 
  }
  //   unsafeHtml: string = `
  //   <h2 style="color:blue;">Hello Angular!</h2>
  //   <p>This text is <strong>bold</strong> and <em>italic</em>.</p>
  //   <script>alert('Hacked!');</script> <!-- Won’t run because we trust only HTML -->
  // `;
}
