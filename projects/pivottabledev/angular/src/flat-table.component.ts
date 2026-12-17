import { AfterViewInit, Component, ElementRef, inject, Input, OnDestroy } from '@angular/core';
import {
  FlatTable,
  type IPTDFlatTable,
  type IPTDFlatTableOptionsInputParams,
  type IPTDStateInputParams,
  type PTDFilterEntryInputParams,
  type PTDFilterEntryOutputParams,
  type IPTDMemberFilterEntryInputParams,
  type IPTDMemberFilterEntryOutputParams,
  type IPTDFlatSortInputParams,
  type IPTDFlatSortOutputParams,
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
  selector: 'ngx-ptd-flat-table',
  standalone: true,
  template: '<div class="ptd-ng-wrapper" style="width:100%;height:100%;"></div>',
})
export class PTDFlatTable implements AfterViewInit, OnDestroy, IPTDFlatTable {
  @Input() state: IPTDStateInputParams | undefined;
  @Input() options: IPTDFlatTableOptionsInputParams | undefined;
  @Input() name: string | undefined;

  protected root: HTMLElement;
  private _flatTable!: IPTDFlatTable;
  private stateContext = inject(PTD_STATE_CONTEXT, { optional: true });

  constructor(el: ElementRef) {
    this.root = el.nativeElement;
  }

  ngAfterViewInit() {
    const container = this.root.getElementsByClassName('ptd-ng-wrapper')[0] as HTMLElement;
    const state = this.state ?? this.stateContext?.state;
    this._flatTable = FlatTable(container, { state: state, options: this.options, name: this.name });
  }

  ngOnDestroy() {
    if (this._flatTable) {
      this._flatTable.dispose();
    }
  }

  get id(): string { return this._flatTable.id; }
  get parentId(): string { return this._flatTable.parentId; }
  get stateId(): string { return this._flatTable.stateId; }
  get active(): boolean { return this._flatTable.active; }

  getOptions(): any { return this._flatTable.getOptions(); }
  dispose(): void { this._flatTable.dispose(); }
  hasFilter(fieldName?: string): Promise<boolean> { return this._flatTable.hasFilter(fieldName); }
  getFilters(fieldName?: string): Promise<PTDFilterEntryOutputParams[]> { return this._flatTable.getFilters(fieldName); }
  setFilters(filter: PTDFilterEntryInputParams[]): Promise<void> { return this._flatTable.setFilters(filter); }
  clearFilters(fieldName?: string): Promise<void> { return this._flatTable.clearFilters(fieldName); }
  getMemberFilter(fieldName: string): Promise<IPTDMemberFilterEntryOutputParams> { return this._flatTable.getMemberFilter(fieldName); }
  setMemberFilter(filter: IPTDMemberFilterEntryInputParams): Promise<void> { return this._flatTable.setMemberFilter(filter); }
  clearMemberFilter(fieldName: string): Promise<void> { return this._flatTable.clearMemberFilter(fieldName); }
  getConditionalFilters(fieldName: string): Promise<PTDFilterEntryOutputParams[]> { return this._flatTable.getConditionalFilters(fieldName); }
  setConditionalFilters(filters: PTDFilterEntryInputParams[]): Promise<void> { return this._flatTable.setConditionalFilters(filters); }
  addConditionalFilter(filter: PTDFilterEntryInputParams): Promise<void> { return this._flatTable.addConditionalFilter(filter); }
  clearConditionalFilters(fieldName: string): Promise<void> { return this._flatTable.clearConditionalFilters(fieldName); }
  getFormat(field?: IPTDFormatTargetInputParams): Promise<IPTDFormatEntryOutputParams> { return this._flatTable.getFormat(field); }
  addFormat(format: Partial<IPTDFormatEntryInputParams>): Promise<void> { return this._flatTable.addFormat(format); }
  setFormat(format: Partial<IPTDFormatEntryInputParams> | string, field: IPTDFormatTargetInputParams): Promise<void> { return this._flatTable.setFormat(format, field); }
  clearFormat(field?: IPTDFormatTargetInputParams): Promise<void> { return this._flatTable.clearFormat(field); }
  getSlice(): Promise<IPTDSliceOutputParams> { return this._flatTable.getSlice(); }
  setSlice(slice: IPTDSliceInputParams): Promise<void> { return this._flatTable.setSlice(slice); }
  hasSort(fieldName?: string): Promise<boolean> { return this._flatTable.hasSort(fieldName); }
  getSort(fieldName?: string): Promise<IPTDFlatSortOutputParams[]> { return this._flatTable.getSort(fieldName); }
  setSort(sort: IPTDFlatSortInputParams[]): Promise<void> { return this._flatTable.setSort(sort); }
  addSort(sort: IPTDFlatSortInputParams): Promise<void> { return this._flatTable.addSort(sort); }
  clearSort(fieldName?: string): Promise<void> { return this._flatTable.clearSort(fieldName); }
  getCell(rowIdx: number, colIdx: number): IPTDGridCellObject { return this._flatTable.getCell(rowIdx, colIdx); }
  getReport(): IPTDReportOutputParams { return this._flatTable.getReport(); }
  setReport(report: IPTDReportInputParams): Promise<void> { return this._flatTable.setReport(report); }
  getSelectedCells(): IPTDGridCellObject[] { return this._flatTable.getSelectedCells(); }
  scrollToColumn(colIdx: number): Promise<void> { return this._flatTable.scrollToColumn(colIdx); }
  scrollToRow(rowIdx: number): Promise<void> { return this._flatTable.scrollToRow(rowIdx); }
}
