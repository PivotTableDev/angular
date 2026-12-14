import { Component, inject, Input, ViewContainerRef } from '@angular/core';
import type { IPTDFilterOptionsInputParams, IPTDFilter, IPTDStateInputParams } from '@pivottabledev/js';
import { PTDSsrBase } from './ptd-ssr-base.component';
import { PTD_STATE_CONTEXT } from './state-context';

@Component({
  selector: 'ngx-ptd-filter',
  standalone: true,
  template: '',
})
export class PTDFilter extends PTDSsrBase {
  @Input() state: IPTDStateInputParams | undefined;
  @Input() options: IPTDFilterOptionsInputParams | undefined;
  @Input() fieldName: string | undefined;

  public filter!: IPTDFilter;

  private stateContext = inject(PTD_STATE_CONTEXT, { optional: true });

  constructor(private vcr: ViewContainerRef) {
    super();
    this.afterNextRenderLoaded(async () => {
      const { PTDFilter } = await import('@pivottabledev/angular');
      const ref = this.vcr.createComponent(PTDFilter);
      ref.setInput('state', this.state ?? this.stateContext?.state);
      ref.setInput('options', this.options);
      ref.setInput('fieldName', this.fieldName || '');
      ref.changeDetectorRef.detectChanges();
      this.filter = ref.instance;
    });
  }
}
