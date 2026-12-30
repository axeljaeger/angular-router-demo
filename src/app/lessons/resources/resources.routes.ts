import { inject, resource } from '@angular/core';
import { type Routes, nonBlocking } from '@angular/router';
import { HutService } from '../../huts/hut-service';
import { HutWeather } from './hut-weather';
import { PickHutWeather } from './pick-hut-weather';
import { ResourcesDemo } from './resources-demo';

export default [
  {
    path: '',
    component: ResourcesDemo,
    children: [
      { path: '', pathMatch: 'full', component: PickHutWeather },
      {
        path: ':hutId',
        component: HutWeather,
        resources: ({ params }) => {
          const service = inject(HutService);
          const id = () => params()['hutId'] as string;
          return {
            hut: resource({ params: id, loader: ({ params: hutId }) => service.load(hutId) }),
            weather: nonBlocking(resource({ params: id, loader: ({ params: hutId }) => service.weather(hutId) })),
          };
        },
      },
    ],
  },
] satisfies Routes;
