import type { ResolveFn, Routes } from '@angular/router';
import { findHut } from '../../huts/huts';
import { TitleHint } from './title-hint';
import { TitlesDemo } from './titles-demo';

const hutName: ResolveFn<string> = ({ params }) => findHut(params['hutId'])?.name ?? params['hutId'];

export default [
  {
    path: '',
    component: TitlesDemo,
    children: [
      { path: '', pathMatch: 'full', component: TitleHint },
      {
        path: 'hut/:hutId',
        title: hutName,
        children: [
          { path: '', component: TitleHint },
          { path: 'arrival', title: $localize`:@@titles.arrival:Arrival`, component: TitleHint },
        ],
      },
    ],
  },
] satisfies Routes;
