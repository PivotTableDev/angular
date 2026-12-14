import { InjectionToken } from '@angular/core';
import type { IPTDStateInputParams } from '@pivottabledev/js';

export interface PTDStateContext {
  readonly state: IPTDStateInputParams | undefined;
}

export const PTD_STATE_CONTEXT = new InjectionToken<PTDStateContext>('PTD_STATE_CONTEXT');
