import { Component, computed, input } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import EXCERPTS from '../../generated/excerpts.json';
import { LESSONS, type Lesson, apiLabel, apiUrl } from '../lessons/lessons';
import { CodeBlock } from './code-block';
import { DemoFrame } from './demo-frame';

@Component({
  selector: 'app-lesson-page',
  imports: [CodeBlock, DemoFrame, RouterLink, RouterOutlet],
  templateUrl: './lesson-page.html',
})
export class LessonPage {
  /** From the data of the route. */
  readonly lesson = input.required<Lesson>();

  protected readonly byHand = computed(() => EXCERPTS.byHand[this.lesson().id].code);
  protected readonly native = computed(() => EXCERPTS.native[this.lesson().id]);
  protected readonly apis = computed(() => this.lesson().apis.map((name) => ({ name, label: apiLabel(name), url: apiUrl(name) })));
  protected readonly next = computed(() => LESSONS[LESSONS.indexOf(this.lesson()) + 1]);
}
