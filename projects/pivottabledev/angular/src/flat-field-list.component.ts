import { AfterViewInit, Component, ElementRef, inject, Input, OnDestroy } from '@angular/core';
import {
  FlatFieldList,
  type IPTDFlatFieldList,
  type IPTDFlatFieldListOptionsInputParams,
  type IPTDStateInputParams,
} from '@pivottabledev/js';
import { PTD_STATE_CONTEXT } from './state-context';

@Component({
  selector: 'ngx-ptd-flat-field-list',
  standalone: true,
  template: '<div class="ptd-ng-wrapper" style="width:100%;height:100%;"></div>',
})
export class PTDFlatFieldList implements AfterViewInit, OnDestroy, IPTDFlatFieldList {
  @Input() state: IPTDStateInputParams | undefined;
  @Input() options: IPTDFlatFieldListOptionsInputParams | undefined;

  protected root: HTMLElement;
  private _flatFieldList!: IPTDFlatFieldList;
  private stateContext = inject(PTD_STATE_CONTEXT, { optional: true });

  constructor(el: ElementRef) {
    this.root = el.nativeElement;
  }

  ngAfterViewInit() {
    const container = this.root.getElementsByClassName('ptd-ng-wrapper')[0] as HTMLElement;
    const state = this.state ?? this.stateContext?.state;
    this._flatFieldList = FlatFieldList(container, { state, options: this.options });
  }

  ngOnDestroy() {
    if (this._flatFieldList) {
      this._flatFieldList.dispose();
    }
  }

  get id(): string { return this._flatFieldList.id; }
  get parentId(): string { return this._flatFieldList.parentId; }
  get stateId(): string { return this._flatFieldList.stateId; }
  get active(): boolean { return this._flatFieldList.active; }

  getOptions(): any { return this._flatFieldList.getOptions(); }
  dispose(): void { this._flatFieldList.dispose(); }
}
