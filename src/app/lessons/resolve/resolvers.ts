import { inject } from '@angular/core';
import type { ResolveFn } from '@angular/router';
import { HutService } from '../../huts/hut-service';
import type { Hut } from '../../huts/huts';

export const loadHut: ResolveFn<Hut> = (route) => inject(HutService).load(route.params['hutId']);

export const now: ResolveFn<Date> = () => new Date();
