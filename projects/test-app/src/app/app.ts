import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, signal, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';

//Import PivotTableDev Angular SSR components
import { PTDMain, PTDFlatFieldList, PTDFlatTable, PTDPivotFieldList, PTDPivotTable, PTDToolbar, PTDGroup } from '@pivottabledev/angular/ssr';

//Import PivotTableDev Angular CSR components
// import { PTDMain, PTDFlatTable, PTDPivotTable, PTDToolbar, PTDFlatFieldList, PTDPivotFieldList } from '@pivottabledev/angular';


//Import PivotTableDev styles
import '@pivottabledev/js/pivottabledev.css'

//Import Toolbar component
import { ToolbarComponent } from './toolbar/toolbar.component';
import { PTDAllInOneViewType, IPTDAllInOneOptionsInputParams, IPTDStateInputParams } from '@pivottabledev/js';
// import { DataSourceType, F16CompositeViewType } from '@pivottabledev/js';

@Component({
	selector: 'app-root',
	imports: [PTDMain, PTDFlatFieldList, PTDFlatTable, PTDPivotFieldList, PTDPivotTable, PTDToolbar, PTDGroup, ToolbarComponent],
	templateUrl: './app.html',
	//Allow FM custom elements
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	styleUrl: './app.css'
})
export class App implements AfterViewInit {
	protected readonly title = signal('test-app');
	readonly composite = viewChild.required<PTDMain>("flex");
	readonly flatTable = viewChild.required<PTDFlatTable>("flat");
	readonly pivotTable = viewChild.required<PTDPivotTable>("pivot");
	readonly toolbarPivot = viewChild.required<PTDToolbar>("toolbarPivot");
	readonly toolbarFlat = viewChild.required<PTDToolbar>("toolbarFlat");
	readonly fieldListFlat = viewChild.required<PTDFlatFieldList>("fieldListFlat");
	readonly fieldListPivot = viewChild.required<PTDPivotFieldList>("fieldListPivot");

	async ngAfterViewInit() {
		await this.composite().loaded;
		try {
			 this.composite().main.openFieldList();
		} catch (e) {
			console.error('Component not loaded');
		}
	}

	// Method to open the field list - test API calls
	// Example of using PivotTableDev reference passed from the same component
	public async openFieldListMultiTable() {
		await this.composite().main.openFieldList();
	}

	public openFieldListFlat() {
		this.toolbarFlat().toolbar.openFieldList();
	}

	public openFieldListPivot() {
		this.toolbarPivot().toolbar.openFieldList();
	}

	public getCellFlat() {
		const cell = this.flatTable().flatTable.getCell(0, 0);
		alert(`Value of the first cell: ${cell.value}`);
	}

	public getCellPivot() {
		const cell = this.pivotTable().pivotTable.getCell(0, 0);
		alert(`Value of the first cell: ${cell.value}`);
	}

	public setViewType(type: `${PTDAllInOneViewType}`) {
		this.composite().main.setViewType(type as PTDAllInOneViewType);
	}

	// Test property binding with our toolkit element
	public disabled = true;

	//#region pivottabledev composite
	public optionsPivot: IPTDAllInOneOptionsInputParams = {
		viewType: 'pivot',
		flatTable: {},
		pivotTable: {}
	};

	public stateMain: IPTDStateInputParams =
		{
			"id": "state-0",
			"dataset": {
				"dataSource": {
					"type": "json",
					"data": [{
						"Year": 2021,
						"Gender": "Male",
						"Name": "Liam",
						"Count": 20000,
						"State": "CA"
					}],
				}
			},
			"slice": {
				"rows": [
					{
						"fieldName": "Year"
					},
					{
						"fieldName": "Gender"
					},
					{
						"fieldName": "Name"
					}
				],
				"values": [
					{
						"fieldName": "Count",
						"aggregation": "sum"
					}
				],
				"columns": [
					{
						"fieldName": "State"
					}
				]
			}
		};

	//#region pivottabledev flat

	public stateFlat: IPTDStateInputParams =
		{
			"id": "state-1",
			"dataset": {
				"dataSource": {
					"data": [{
						"Year": 2021,
						"Gender": "Male",
						"Name": "Liam",
						"Count": 20000,
						"State": "CA"
					}],
					"type": 'json',
				}
			},
		};

	//#region pivottabledev pivot

	public statePivot: IPTDStateInputParams =
		{
			"id": "state-2",
			"dataset": {
				"dataSource": {
					"data": [{
						"Year": 2021,
						"Gender": "Male",
						"Name": "Liam",
						"Count": 20000,
						"State": "CA"
					}],
					"type": "json"
				}
			},
			"slice": {
				"rows": [
					{
						"fieldName": "Year"
					},
					{
						"fieldName": "Gender"
					},
					{
						"fieldName": "Name"
					}
				],
				"values": [
					{
						"fieldName": "Count",
						"aggregation": "sum"
					}
				],
				"columns": [
					{
						"fieldName": "State"
					}
				]
			}
		};

	//#region pivottabledev group (shared state)
	// A single state shared by every control inside <ngx-ptd-group>.
	// The pivot table and field list below inherit this state and stay in sync.
	public stateGroup: IPTDStateInputParams =
		{
			"id": "state-group",
			"dataset": {
				"dataSource": {
					"data": [{
						"Year": 2021,
						"Gender": "Male",
						"Name": "Liam",
						"Count": 20000,
						"State": "CA"
					}],
					"type": "json"
				}
			},
			"slice": {
				"rows": [
					{
						"fieldName": "Year"
					},
					{
						"fieldName": "Gender"
					},
					{
						"fieldName": "Name"
					}
				],
				"values": [
					{
						"fieldName": "Count",
						"aggregation": "sum"
					}
				],
				"columns": [
					{
						"fieldName": "State"
					}
				]
			}
		};
}
