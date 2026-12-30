import { Component, computed, input } from '@angular/core';

export interface Excerpt {
  file: string;
  kind: string;
  /** Highlighted by scripts/generate-excerpts.mjs. */
  html: string;
}

const KINDS: Record<string, { label: string; note?: string }> = {
  routes: {
    label: $localize`:@@code.routes:Routes`,
    note: $localize`:@@code.routesNote:The router definition of this chapter. app.routes.ts attaches it with loadChildren.`,
  },
  config: {
    label: $localize`:@@code.config:Router configuration`,
    note: $localize`:@@code.configNote:Set once for the whole app.`,
  },
  template: { label: $localize`:@@code.template:Template` },
  component: { label: $localize`:@@code.component:Component` },
  service: { label: $localize`:@@code.service:Service` },
  function: { label: $localize`:@@code.function:Function` },
  styles: { label: $localize`:@@code.styles:Styles` },
  test: { label: $localize`:@@code.test:Test` },
};

@Component({
  selector: 'app-code-block',
  template: `
    <figure>
      <figcaption>
        <strong>{{ kind().label }}</strong><span class="path">{{ excerpt().file }}</span>
        @if (note(); as note) {
          <p>{{ note }}</p>
        }
      </figcaption>
      <pre tabindex="0"><code [innerHTML]="excerpt().html"></code></pre>
    </figure>
  `,
})
export class CodeBlock {
  readonly excerpt = input.required<Excerpt>();
  protected readonly kind = computed(() => KINDS[this.excerpt().kind]!);
  // Hand-written routes are not attached anywhere.
  protected readonly note = computed(() => (this.excerpt().file.startsWith('src/app/') ? this.kind().note : undefined));
}
