import { Component, computed, input } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import EXCERPTS from '../../generated/excerpts.json';
import { LESSONS, type Lesson, type LessonId, apiLabel, apiUrl } from '../lessons/lessons';
import { CodeBlock, type Excerpt } from './code-block';
import { DemoFrame } from './demo-frame';

interface Chapter {
  /** The same in both versions. */
  both: Excerpt[];
  /** Files that belong next to each other. */
  rows: { byHand: Excerpt[]; native: Excerpt[] }[];
}

const CHAPTERS: Record<LessonId, Chapter> = EXCERPTS.chapters;

@Component({
  selector: 'app-lesson-page',
  imports: [CodeBlock, DemoFrame, RouterLink, RouterOutlet],
  templateUrl: './lesson-page.html',
})
export class LessonPage {
  /** From the data of the route. */
  readonly lesson = input.required<Lesson>();

  protected readonly code = computed(() => CHAPTERS[this.lesson().id]);
  protected readonly apis = computed(() => this.lesson().apis.map((name) => ({ name, label: apiLabel(name), url: apiUrl(name) })));
  protected readonly next = computed(() => LESSONS[LESSONS.indexOf(this.lesson()) + 1]);
}
