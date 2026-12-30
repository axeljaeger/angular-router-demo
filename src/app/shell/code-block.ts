import { Component, input } from '@angular/core';

@Component({
  selector: 'app-code-block',
  template: `
    <figure>
      <figcaption>{{ caption() }}</figcaption>
      <pre tabindex="0"><code>{{ code() }}</code></pre>
    </figure>
  `,
})
export class CodeBlock {
  readonly caption = input.required<string>();
  readonly code = input.required<string>();
}
