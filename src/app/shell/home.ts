import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import EXCERPTS from '../../generated/excerpts.json';
import { LESSON_GROUPS, apiLabel } from '../lessons/lessons';
import { CodeBlock } from './code-block';

@Component({
  selector: 'app-home',
  imports: [CodeBlock, RouterLink],
  template: `
    <h1 i18n="@@home.title">Before you build it, check the signpost</h1>
    <p class="lead" i18n="@@home.lead">Most routing helpers that teams write themselves already ship with the Angular Router. Pick what you were about to build. Every chapter runs live and shows both versions in code.</p>

    @for (group of groups; track group.title) {
      <section class="index">
        <h2>{{ group.title }}</h2>
        <ul>
          @for (lesson of group.lessons; track lesson.id) {
            <li>
              <a class="signpost" [routerLink]="['/', lesson.id]">{{ lesson.title }}</a>
              <p class="instead"><span class="visually-hidden" i18n="@@home.insteadOf">Instead of:</span> <s>{{ lesson.insteadOf }}</s> <code>{{ apiLabel(lesson.apis[0]!) }}</code></p>
            </li>
          }
        </ul>
      </section>
    }

    <section class="index">
      <h2 i18n="@@home.config">All of it is one provider</h2>
      <p i18n="@@home.configText">This is the complete router setup of this app. The code on every page is copied from the running source at build time.</p>
      <app-code-block [caption]="config.file" [code]="config.code" />
    </section>
  `,
})
export class Home {
  protected readonly apiLabel = apiLabel;
  protected readonly groups = LESSON_GROUPS;
  protected readonly config = EXCERPTS.config;
}
