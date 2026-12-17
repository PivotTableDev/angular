import {
  ECharts,
  type IPTDECharts,
  type IPTDEChartsInputParams,
  type PTDFilterEntryInputParams,
  type PTDFilterEntryOutputParams,
  type IPTDMemberFilterEntryInputParams,
  type IPTDMemberFilterEntryOutputParams,
  type IPTDMemberSortInputParams,
  type IPTDMemberSortOutputParams,
  type PTDSortInputParams,
  type PTDSortOutputParams,
  type IPTDChartDataLimitsOutputParams,
  type IPTDChartSliceInputParams,
  type IPTDChartSliceOutputParams,
  type IPTDReportInputParams,
  type IPTDReportOutputParams,
} from '@pivottabledev/js';

export class PTDECharts implements IPTDECharts {
  private _eCharts: IPTDECharts;

  constructor(chart: object, params: IPTDEChartsInputParams) {
    this._eCharts = ECharts(chart, params);
  }

  get id(): string { return this._eCharts.id; }
  get parentId(): string { return this._eCharts.parentId; }
  get stateId(): string { return this._eCharts.stateId; }
  get active(): boolean { return this._eCharts.active; }

  getOptions(): any { return this._eCharts.getOptions(); }
  dispose(): void { this._eCharts.dispose(); }
  hasFilter(fieldName?: string): Promise<boolean> { return this._eCharts.hasFilter(fieldName); }
  getFilters(fieldName?: string): Promise<PTDFilterEntryOutputParams[]> { return this._eCharts.getFilters(fieldName); }
  setFilters(filter: PTDFilterEntryInputParams[]): Promise<void> { return this._eCharts.setFilters(filter); }
  clearFilters(fieldName?: string): Promise<void> { return this._eCharts.clearFilters(fieldName); }
  getMemberFilter(fieldName: string): Promise<IPTDMemberFilterEntryOutputParams> { return this._eCharts.getMemberFilter(fieldName); }
  setMemberFilter(filter: IPTDMemberFilterEntryInputParams): Promise<void> { return this._eCharts.setMemberFilter(filter); }
  clearMemberFilter(fieldName: string): Promise<void> { return this._eCharts.clearMemberFilter(fieldName); }
  getConditionalFilters(fieldName: string): Promise<PTDFilterEntryOutputParams[]> { return this._eCharts.getConditionalFilters(fieldName); }
  setConditionalFilters(filters: PTDFilterEntryInputParams[]): Promise<void> { return this._eCharts.setConditionalFilters(filters); }
  addConditionalFilter(filter: PTDFilterEntryInputParams): Promise<void> { return this._eCharts.addConditionalFilter(filter); }
  clearConditionalFilters(fieldName: string): Promise<void> { return this._eCharts.clearConditionalFilters(fieldName); }
  hasSort(): Promise<boolean> { return this._eCharts.hasSort(); }
  getSort(): Promise<PTDSortOutputParams[]> { return this._eCharts.getSort(); }
  setSort(sort: PTDSortInputParams[]): Promise<void> { return this._eCharts.setSort(sort); }
  addSort(sort: PTDSortInputParams): Promise<void> { return this._eCharts.addSort(sort); }
  clearSort(): Promise<void> { return this._eCharts.clearSort(); }
  hasMemberSort(fieldName: string): Promise<boolean> { return this._eCharts.hasMemberSort(fieldName); }
  getMemberSort(fieldName: string): Promise<IPTDMemberSortOutputParams> { return this._eCharts.getMemberSort(fieldName); }
  setMemberSort(sort: IPTDMemberSortInputParams): Promise<void> { return this._eCharts.setMemberSort(sort); }
  clearMemberSort(fieldName?: string): Promise<void> { return this._eCharts.clearMemberSort(fieldName); }
  getDataLimits(): IPTDChartDataLimitsOutputParams { return this._eCharts.getDataLimits(); }
  getReport(): IPTDReportOutputParams { return this._eCharts.getReport(); }
  setReport(report: IPTDReportInputParams): Promise<void> { return this._eCharts.setReport(report); }
  getSlice(): Promise<IPTDChartSliceOutputParams> { return this._eCharts.getSlice(); }
  setSlice(slice: IPTDChartSliceInputParams): Promise<void> { return this._eCharts.setSlice(slice); }
}

export const PTDCharts = {
  ECharts(chart: object, params: IPTDEChartsInputParams): PTDECharts {
    return new PTDECharts(chart, params);
  },
};
