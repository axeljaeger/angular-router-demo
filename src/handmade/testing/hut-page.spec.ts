import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { EMPTY, of } from 'rxjs';
import { HutPage } from '../inputs/hut-page';

describe('hand-written hut page', () => {
  // #region mocks
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ hutId: 'nebelstein' })),
            queryParamMap: of(convertToParamMap({ unit: 'ft' })),
          },
        },
        {
          provide: Router,
          // Whatever RouterLink happens to need.
          useValue: { events: EMPTY, createUrlTree: () => ({}), serializeUrl: () => '' },
        },
      ],
    });
  });

  it('shows the altitude in feet', async () => {
    const fixture = TestBed.createComponent(HutPage);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('6,037 ft');
  });
  // #endregion mocks
});
