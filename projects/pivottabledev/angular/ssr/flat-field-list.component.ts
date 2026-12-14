import { Component, inject, Input, ViewContainerRef } from '@angular/core';
import type { IPTDFlatFieldList, IPTDFlatFieldListOptionsInputParams, IPTDStateInputParams } from '@pivottabledev/js';
import { PTDSsrBase } from './ptd-ssr-base.component';
import { PTD_STATE_CONTEXT } from './state-context';

@Component({
  selector: 'ngx-ptd-flat-field-list',
  standalone: true,
  template: '',
})
export class PTDFlatFieldList extends PTDSsrBase {
  @Input() state: IPTDStateInputParams | undefined;
  @Input() options: IPTDFlatFieldListOptionsInputParams | undefined;

  public flatFieldList!: IPTDFlatFieldList;

  private stateContext = inject(PTD_STATE_CONTEXT, { optional: true });

  constructor(private vcr: ViewContainerRef) {
    super();
    this.afterNextRenderLoaded(async () => {
      const { PTDFlatFieldList } = await import('@pivottabledev/angular');
      const ref = this.vcr.createComponent(PTDFlatFieldList);
      ref.setInput('state', this.state ?? this.stateContext?.state);
      ref.setInput('options', this.options);
      ref.changeDetectorRef.detectChanges();
      this.flatFieldList = ref.instance;
    });
  }
}
