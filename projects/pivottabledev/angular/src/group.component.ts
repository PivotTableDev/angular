import { Component, forwardRef, Input } from '@angular/core';
import type { IPTDStateInputParams } from '@pivottabledev/js';
import { PTD_STATE_CONTEXT, type PTDStateContext } from './state-context';

@Component({
  selector: 'ngx-ptd-group',
  standalone: true,
  template: '<ng-content></ng-content>',
  providers: [{ provide: PTD_STATE_CONTEXT, useExisting: forwardRef(() => PTDGroup) }],
})
export class PTDGroup implements PTDStateContext {
  @Input() state: IPTDStateInputParams | undefined;
}
