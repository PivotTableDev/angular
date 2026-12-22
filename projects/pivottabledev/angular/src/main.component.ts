import { AfterViewInit, Component, ElementRef, inject, Input, OnDestroy } from '@angular/core';
import {
  AllInOne,
  type IPTDAllInOne,
  type IPTDAllInOneOptionsInputParams,
  type IPTDStateInputParams,
  type PTDFilterEntryInputParams,
  type PTDFilterEntryOutputParams,
  type IPTDMemberFilterEntryInputParams,
  type IPTDMemberFilterEntryOutputParams,
  type IPTDMemberSortInputParams,
  type IPTDMemberSortOutputParams,
  type IPTDGridCellObject,
  type IPTDReportInputParams,
  type IPTDReportOutputParams,
  PTDSortInputParams,
  PTDSortOutputParams,
  type IPTDFlatSortInputParams,
  type IPTDFlatSortOutputParams,
  type PTDAllInOneViewType,
  type IPTDSliceInputParams,
  type IPTDSliceOutputParams,
  type IPTDFormatTargetInputParams,
  type IPTDFormatEntryOutputParams,
  type IPTDFormatEntryInputParams,
} from '@pivottabledev/js';
import { PTD_STATE_CONTEXT } from './state-context';

@Component({
  selector: 'ngx-ptd-main',
  standalone: true,
  template: '<div class="ptd-ng-wrapper" style="width:100%;height:100%;"></div>',
})
export class PTDMain implements AfterViewInit, OnDestroy, IPTDAllInOne {
  @Input() state: IPTDStateInputParams | undefined;
  @Input() options: IPTDAllInOneOptionsInputParams | undefined;

  protected root: HTMLElement;
  private _main!: IPTDAllInOne;
  private stateContext = inject(PTD_STATE_CONTEXT, { optional: true });

  constructor(el: ElementRef) {
    this.root = el.nativeElement;
  }

  ngAfterViewInit() {
    const container = this.root.getElementsByClassName('ptd-ng-wrapper')[0] as HTMLElement;
    const state = this.state ?? this.stateContext?.state;
    this._main = AllInOne(container, { state, options: this.options });
  }

  ngOnDestroy() {
    if (this._main) {
      this._main.dispose();
    }
  }

  get id(): string { return this._main.id; }
  get parentId(): string { return this._main.parentId; }
  get stateId(): string { return this._main.stateId; }
  get active(): boolean { return this._main.active; }

  hasFilter(fieldName?: string): Promise<boolean> { return this._main.hasFilter(fieldName); }
  getFilters(fieldName?: string): Promise<PTDFilterEntryOutputParams[]> { return this._main.getFilters(fieldName); }
  setFilters(filter: PTDFilterEntryInputParams[]): Promise<void> { return this._main.setFilters(filter); }
  clearFilters(fieldName?: string): Promise<void> { return this._main.clearFilters(fieldName); }
  getMemberFilter(fieldName: string): Promise<IPTDMemberFilterEntryOutputParams> { return this._main.getMemberFilter(fieldName); }
  setMemberFilter(filter: IPTDMemberFilterEntryInputParams): Promise<void> { return this._main.setMemberFilter(filter); }
  clearMemberFilter(fieldName: string): Promise<void> { return this._main.clearMemberFilter(fieldName); }
  getConditionalFilters(fieldName: string): Promise<PTDFilterEntryOutputParams[]> { return this._main.getConditionalFilters(fieldName); }
  setConditionalFilters(filters: PTDFilterEntryInputParams[]): Promise<void> { return this._main.setConditionalFilters(filters); }
  addConditionalFilter(filter: PTDFilterEntryInputParams): Promise<void> { return this._main.addConditionalFilter(filter); }
  clearConditionalFilters(fieldName: string): Promise<void> { return this._main.clearConditionalFilters(fieldName); }
  hasSort(): Promise<boolean> { return this._main.hasSort(); }
  getSort(): Promise<PTDSortOutputParams[]> { return this._main.getSort(); }
  setSort(sort: PTDSortInputParams[]): Promise<void> { return this._main.setSort(sort); }
  addSort(sort: PTDSortInputParams): Promise<void> { return this._main.addSort(sort); }
  clearSort(): Promise<void> { return this._main.clearSort(); }
  hasFlatSort(fieldName?: string): Promise<boolean> { return this._main.hasFlatSort(fieldName); }
  getFlatSort(fieldName?: string): Promise<IPTDFlatSortOutputParams[]> { return this._main.getFlatSort(fieldName); }
  setFlatSort(sort: IPTDFlatSortInputParams[]): Promise<void> { return this._main.setFlatSort(sort); }
  addFlatSort(sort: IPTDFlatSortInputParams): Promise<void> { return this._main.addFlatSort(sort); }
  clearFlatSort(fieldName?: string): Promise<void> { return this._main.clearFlatSort(fieldName); }
  hasMemberSort(fieldName: string): Promise<boolean> { return this._main.hasMemberSort(fieldName); }
  getMemberSort(fieldName: string): Promise<IPTDMemberSortOutputParams> { return this._main.getMemberSort(fieldName); }
  setMemberSort(sort: IPTDMemberSortInputParams): Promise<void> { return this._main.setMemberSort(sort); }
  clearMemberSort(fieldName?: string): Promise<void> { return this._main.clearMemberSort(fieldName); }
  getFormat(field?: IPTDFormatTargetInputParams): Promise<IPTDFormatEntryOutputParams> { return this._main.getFormat(field); }
  addFormat(format: Partial<IPTDFormatEntryInputParams>): Promise<void> { return this._main.addFormat(format); }
  setFormat(format: Partial<IPTDFormatEntryInputParams> | string, field: IPTDFormatTargetInputParams): Promise<void> { return this._main.setFormat(format, field); }
  clearFormat(field?: IPTDFormatTargetInputParams): Promise<void> { return this._main.clearFormat(field); }
  getSlice(): Promise<IPTDSliceOutputParams> { return this._main.getSlice(); }
  setSlice(slice: IPTDSliceInputParams): Promise<void> { return this._main.setSlice(slice); }
  getReport(): IPTDReportOutputParams { return this._main.getReport(); }
  setReport(report: IPTDReportInputParams): Promise<void> { return this._main.setReport(report); }
  closeFieldList(): void { this._main.closeFieldList(); }
  dispose(): void { this._main.dispose(); }
  getCell(rowIndex: number, columnIndex: number): IPTDGridCellObject { return this._main.getCell(rowIndex, columnIndex); }
  getOptions(): any { return this._main.getOptions(); }
  getSelectedCells(): IPTDGridCellObject[] { return this._main.getSelectedCells(); }
  openFieldList(): void { this._main.openFieldList(); }
  scrollToColumn(columnIndex: number): Promise<void> { return this._main.scrollToColumn(columnIndex); }
  scrollToRow(rowIndex: number): Promise<void> { return this._main.scrollToRow(rowIndex); }
  setViewType(viewType: `${PTDAllInOneViewType}`): void { this._main.setViewType(viewType); }
}
