import { Component, inject, Input, ViewContainerRef } from '@angular/core';
import type { IPTDFlatTable, IPTDFlatTableOptionsInputParams, IPTDStateInputParams } from '@pivottabledev/js';
import { PTDSsrBase } from './ptd-ssr-base.component';
import { PTD_STATE_CONTEXT } from './state-context';

@Component({
  selector: 'ngx-ptd-flat-table',
  standalone: true,
  template: '',
})
export class PTDFlatTable extends PTDSsrBase {
  @Input() state: IPTDStateInputParams | undefined;
  @Input() options: IPTDFlatTableOptionsInputParams | undefined;
  @Input() name: string | undefined;

  public flatTable!: IPTDFlatTable;

  private stateContext = inject(PTD_STATE_CONTEXT, { optional: true });

  constructor(private vcr: ViewContainerRef) {
    super();
    this.afterNextRenderLoaded(async () => {
      const { PTDFlatTable } = await import('@pivottabledev/angular');
      const ref = this.vcr.createComponent(PTDFlatTable);
      ref.setInput('state', this.state ?? this.stateContext?.state);
      ref.setInput('options', this.options);
      ref.setInput('name', this.name);
      ref.changeDetectorRef.detectChanges();
      this.flatTable = ref.instance;
    });
  }
}
