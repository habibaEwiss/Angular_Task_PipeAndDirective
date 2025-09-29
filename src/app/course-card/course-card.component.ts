import {
    Component,
    ContentChildren,
    ElementRef,
    Input,
    OnInit,
    QueryList,
} from '@angular/core';

import {Course} from '../model/course';
import {CourseImageComponent} from '../course-image/course-image.component';
import {SanitizeInnerHtmlPipe} from '../Pipes/sanitize-inner-html.pipe'

@Component({
    selector: 'course-card',
    templateUrl: './course-card.component.html',
    styleUrls: ['./course-card.component.css'],
    imports: [SanitizeInnerHtmlPipe]
})
export class CourseCardComponent implements OnInit {

    @Input()
    course: Course;

    @Input()
    cardIndex: number;

    @ContentChildren(CourseImageComponent, {read: ElementRef})
    images: QueryList<ElementRef>;

    constructor() {

    }

    ngOnInit() {

    }



}
