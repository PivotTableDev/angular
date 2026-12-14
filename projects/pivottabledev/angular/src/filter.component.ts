import { AfterViewInit, Component, ElementRef, inject, Input, OnDestroy } from '@angular/core';
import {
  Filter,
  type IPTDFilter,
  type IPTDFilterOptionsInputParams,
  type IPTDStateInputParams,
  type IPTDMemberFilterInputParams,
  type IPTDMemberFilterOutputParams,
  type IPTDConditionalFilterInputParams,
  type IPTDConditionalFilterOutputParams,
} from '@pivottabledev/js';
import { PTD_STATE_CONTEXT } from './state-context';

@Component({
  selector: 'ngx-ptd-filter',
  standalone: true,
  template: '<div class="ptd-ng-wrapper" style="width:100%;height:100%;"></div>',
})
export class PTDFilter implements AfterViewInit, OnDestroy, IPTDFilter {
  @Input() state: IPTDStateInputParams | undefined;
  @Input() options: IPTDFilterOptionsInputParams | undefined;
  @Input() fieldName: string | undefined;

  protected root: HTMLElement;
  private _filter!: IPTDFilter;
  private stateContext = inject(PTD_STATE_CONTEXT, { optional: true });

  constructor(el: ElementRef) {
    this.root = el.nativeElement;
  }

  ngAfterViewInit() {
    const container = this.root.getElementsByClassName('ptd-ng-wrapper')[0] as HTMLElement;
    const state = this.state ?? this.stateContext?.state;
    this._filter = Filter(container, { state, options: this.options, fieldName: this.fieldName! });
  }

  ngOnDestroy() {
    if (this._filter) {
      this._filter.dispose();
    }
  }

  get id(): string { return this._filter.id; }
  get parentId(): string { return this._filter.parentId; }
  get stateId(): string { return this._filter.stateId; }
  get active(): boolean { return this._filter.active; }

  getOptions(): any { return this._filter.getOptions(); }
  dispose(): void { this._filter.dispose(); }
  getMemberFilter(): Promise<IPTDMemberFilterOutputParams> { return this._filter.getMemberFilter(); }
  setMemberFilter(filter: IPTDMemberFilterInputParams): Promise<void> { return this._filter.setMemberFilter(filter); }
  clearMemberFilter(): Promise<void> { return this._filter.clearMemberFilter(); }
  getConditionalFilters(): Promise<IPTDConditionalFilterOutputParams[]> { return this._filter.getConditionalFilters(); }
  addConditionalFilter(filter: IPTDConditionalFilterInputParams): Promise<void> { return this._filter.addConditionalFilter(filter); }
  setConditionalFilters(filters: IPTDConditionalFilterInputParams[]): Promise<void> { return this._filter.setConditionalFilters(filters); }
  clearConditionalFilters(): Promise<void> { return this._filter.clearConditionalFilters(); }
  getSortOrder(): Promise<string> { return this._filter.getSortOrder(); }
  setSortOrder(order: string): Promise<void> { return this._filter.setSortOrder(order); }
}
