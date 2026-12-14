import { AfterViewInit, Component, ElementRef, inject, Input, OnDestroy } from '@angular/core';
import {
  PivotFieldList,
  type IPTDPivotFieldList,
  type IPTDPivotFieldListOptionsInputParams,
  type IPTDStateInputParams,
} from '@pivottabledev/js';
import { PTD_STATE_CONTEXT } from './state-context';

@Component({
  selector: 'ngx-ptd-pivot-field-list',
  standalone: true,
  template: '<div class="ptd-ng-wrapper" style="width:100%;height:100%;"></div>',
})
export class PTDPivotFieldList implements AfterViewInit, OnDestroy, IPTDPivotFieldList {
  @Input() state: IPTDStateInputParams | undefined;
  @Input() options: IPTDPivotFieldListOptionsInputParams | undefined;

  protected root: HTMLElement;
  private _pivotFieldList!: IPTDPivotFieldList;
  private stateContext = inject(PTD_STATE_CONTEXT, { optional: true });

  constructor(el: ElementRef) {
    this.root = el.nativeElement;
  }

  ngAfterViewInit() {
    const container = this.root.getElementsByClassName('ptd-ng-wrapper')[0] as HTMLElement;
    const state = this.state ?? this.stateContext?.state;
    this._pivotFieldList = PivotFieldList(container, { state, options: this.options });
  }

  ngOnDestroy() {
    if (this._pivotFieldList) {
      this._pivotFieldList.dispose();
    }
  }

  get id(): string { return this._pivotFieldList.id; }
  get parentId(): string { return this._pivotFieldList.parentId; }
  get stateId(): string { return this._pivotFieldList.stateId; }
  get active(): boolean { return this._pivotFieldList.active; }

  getOptions(): any { return this._pivotFieldList.getOptions(); }
  dispose(): void { this._pivotFieldList.dispose(); }
}
