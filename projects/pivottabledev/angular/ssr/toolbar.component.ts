import { Component, inject, Input, ViewContainerRef } from '@angular/core';
import type { IPTDToolbar, IPTDToolbarOptionsInputParams, IPTDStateInputParams } from '@pivottabledev/js';
import { PTDSsrBase } from './ptd-ssr-base.component';
import { PTD_STATE_CONTEXT } from './state-context';

@Component({
  selector: 'ngx-ptd-toolbar',
  standalone: true,
  template: '',
})
export class PTDToolbar extends PTDSsrBase {
  @Input() state: IPTDStateInputParams | undefined;
  @Input() options: IPTDToolbarOptionsInputParams | undefined;
  @Input() for: string | undefined;

  public toolbar!: IPTDToolbar;

  private stateContext = inject(PTD_STATE_CONTEXT, { optional: true });

  constructor(private vcr: ViewContainerRef) {
    super();
    this.afterNextRenderLoaded(async () => {
      const { PTDToolbar } = await import('@pivottabledev/angular');
      const ref = this.vcr.createComponent(PTDToolbar);
      ref.setInput('state', this.state ?? this.stateContext?.state);
      ref.setInput('options', this.options);
      ref.setInput('for', this.for);
      ref.changeDetectorRef.detectChanges();
      this.toolbar = ref.instance;
    });
  }
}
