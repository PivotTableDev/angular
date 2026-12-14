import { Component, inject, Input, ViewContainerRef } from '@angular/core';
import type { IPTDPivotTable, IPTDPivotTableOptionsInputParams, IPTDStateInputParams } from '@pivottabledev/js';
import { PTDSsrBase } from './ptd-ssr-base.component';
import { PTD_STATE_CONTEXT } from './state-context';

@Component({
  selector: 'ngx-ptd-pivot-table',
  standalone: true,
  template: '',
})
export class PTDPivotTable extends PTDSsrBase {
  @Input() state: IPTDStateInputParams | undefined;
  @Input() options: IPTDPivotTableOptionsInputParams | undefined;
  @Input() name: string | undefined;

  public pivotTable!: IPTDPivotTable;

  private stateContext = inject(PTD_STATE_CONTEXT, { optional: true });

  constructor(private vcr: ViewContainerRef) {
    super();
    this.afterNextRenderLoaded(async () => {
      const { PTDPivotTable } = await import('@pivottabledev/angular');
      const ref = this.vcr.createComponent(PTDPivotTable);
      ref.setInput('state', this.state ?? this.stateContext?.state);
      ref.setInput('options', this.options);
      ref.setInput('name', this.name);
      ref.changeDetectorRef.detectChanges();
      this.pivotTable = ref.instance;
    });
  }
}
