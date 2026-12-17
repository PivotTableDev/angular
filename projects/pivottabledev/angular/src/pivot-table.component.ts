import { AfterViewInit, Component, ElementRef, inject, Input, OnDestroy } from '@angular/core';
import {
  PivotTable,
  type IPTDPivotTable,
  type IPTDPivotTableOptionsInputParams,
  type IPTDStateInputParams,
  type PTDFilterEntryInputParams,
  type PTDFilterEntryOutputParams,
  type IPTDMemberFilterEntryInputParams,
  type IPTDMemberFilterEntryOutputParams,
  type PTDSortInputParams,
  type PTDSortOutputParams,
  type IPTDMemberSortInputParams,
  type IPTDMemberSortOutputParams,
  type IPTDGridCellObject,
  type IPTDReportInputParams,
  type IPTDReportOutputParams,
  type IPTDSliceInputParams,
  type IPTDSliceOutputParams,
  type IPTDFormatTargetInputParams,
  type IPTDFormatEntryOutputParams,
  type IPTDFormatEntryInputParams,
} from '@pivottabledev/js';
import { PTD_STATE_CONTEXT } from './state-context';

@Component({
  selector: 'ngx-ptd-pivot-table',
  standalone: true,
  template: '<div class="ptd-ng-wrapper" style="width:100%;height:100%;"></div>',
})
export class PTDPivotTable implements AfterViewInit, OnDestroy, IPTDPivotTable {
  @Input() state: IPTDStateInputParams | undefined;
  @Input() options: IPTDPivotTableOptionsInputParams | undefined;
  @Input() name: string | undefined;

  protected root: HTMLElement;
  private _pivotTable!: IPTDPivotTable;
  private stateContext = inject(PTD_STATE_CONTEXT, { optional: true });

  constructor(el: ElementRef) {
    this.root = el.nativeElement;
  }

  ngAfterViewInit() {
    const container = this.root.getElementsByClassName('ptd-ng-wrapper')[0] as HTMLElement;
    const state = this.state ?? this.stateContext?.state;
    this._pivotTable = PivotTable(container, { state: state, options: this.options, name: this.name });
  }

  ngOnDestroy() {
    if (this._pivotTable) {
      this._pivotTable.dispose();
    }
  }

  get id(): string { return this._pivotTable.id; }
  get parentId(): string { return this._pivotTable.parentId; }
  get stateId(): string { return this._pivotTable.stateId; }
  get active(): boolean { return this._pivotTable.active; }

  getOptions(): any { return this._pivotTable.getOptions(); }
  dispose(): void { this._pivotTable.dispose(); }
  hasFilter(fieldName?: string): Promise<boolean> { return this._pivotTable.hasFilter(fieldName); }
  getFilters(fieldName?: string): Promise<PTDFilterEntryOutputParams[]> { return this._pivotTable.getFilters(fieldName); }
  setFilters(filter: PTDFilterEntryInputParams[]): Promise<void> { return this._pivotTable.setFilters(filter); }
  clearFilters(fieldName?: string): Promise<void> { return this._pivotTable.clearFilters(fieldName); }
  getMemberFilter(fieldName: string): Promise<IPTDMemberFilterEntryOutputParams> { return this._pivotTable.getMemberFilter(fieldName); }
  setMemberFilter(filter: IPTDMemberFilterEntryInputParams): Promise<void> { return this._pivotTable.setMemberFilter(filter); }
  clearMemberFilter(fieldName: string): Promise<void> { return this._pivotTable.clearMemberFilter(fieldName); }
  getConditionalFilters(fieldName: string): Promise<PTDFilterEntryOutputParams[]> { return this._pivotTable.getConditionalFilters(fieldName); }
  setConditionalFilters(filters: PTDFilterEntryInputParams[]): Promise<void> { return this._pivotTable.setConditionalFilters(filters); }
  addConditionalFilter(filter: PTDFilterEntryInputParams): Promise<void> { return this._pivotTable.addConditionalFilter(filter); }
  clearConditionalFilters(fieldName: string): Promise<void> { return this._pivotTable.clearConditionalFilters(fieldName); }
  hasSort(): Promise<boolean> { return this._pivotTable.hasSort(); }
  getSort(): Promise<PTDSortOutputParams[]> { return this._pivotTable.getSort(); }
  setSort(sort: PTDSortInputParams[]): Promise<void> { return this._pivotTable.setSort(sort); }
  addSort(sort: PTDSortInputParams): Promise<void> { return this._pivotTable.addSort(sort); }
  clearSort(): Promise<void> { return this._pivotTable.clearSort(); }
  hasMemberSort(fieldName: string): Promise<boolean> { return this._pivotTable.hasMemberSort(fieldName); }
  getMemberSort(fieldName: string): Promise<IPTDMemberSortOutputParams> { return this._pivotTable.getMemberSort(fieldName); }
  setMemberSort(sort: IPTDMemberSortInputParams): Promise<void> { return this._pivotTable.setMemberSort(sort); }
  clearMemberSort(fieldName?: string): Promise<void> { return this._pivotTable.clearMemberSort(fieldName); }
  getFormat(field?: IPTDFormatTargetInputParams): Promise<IPTDFormatEntryOutputParams> { return this._pivotTable.getFormat(field); }
  addFormat(format: Partial<IPTDFormatEntryInputParams>): Promise<void> { return this._pivotTable.addFormat(format); }
  setFormat(format: Partial<IPTDFormatEntryInputParams> | string, field: IPTDFormatTargetInputParams): Promise<void> { return this._pivotTable.setFormat(format, field); }
  clearFormat(field?: IPTDFormatTargetInputParams): Promise<void> { return this._pivotTable.clearFormat(field); }
  getSlice(): Promise<IPTDSliceOutputParams> { return this._pivotTable.getSlice(); }
  setSlice(slice: IPTDSliceInputParams): Promise<void> { return this._pivotTable.setSlice(slice); }
  getCell(rowIdx: number, colIdx: number): IPTDGridCellObject { return this._pivotTable.getCell(rowIdx, colIdx); }
  getReport(): IPTDReportOutputParams { return this._pivotTable.getReport(); }
  setReport(report: IPTDReportInputParams): Promise<void> { return this._pivotTable.setReport(report); }
  getSelectedCells(): IPTDGridCellObject[] { return this._pivotTable.getSelectedCells(); }
  scrollToColumn(colIdx: number): Promise<void> { return this._pivotTable.scrollToColumn(colIdx); }
  scrollToRow(rowIdx: number): Promise<void> { return this._pivotTable.scrollToRow(rowIdx); }
}
