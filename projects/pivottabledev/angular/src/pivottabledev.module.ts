import { NgModule } from '@angular/core';
import { PTDMain } from './main.component';
import { PTDFlatTable } from './flat-table.component';
import { PTDFlatFieldList } from './flat-field-list.component';
import { PTDPivotTable } from './pivot-table.component';
import { PTDPivotFieldList } from './pivot-field-list.component';
import { PTDToolbar } from './toolbar.component';
import { PTDFilter } from './filter.component';
import { PTDGroup } from './group.component';

@NgModule({
    imports: [
        PTDMain,
        PTDFlatTable,
        PTDFlatFieldList,
        PTDPivotTable,
        PTDPivotFieldList,
        PTDToolbar,
        PTDFilter,
        PTDGroup,
    ],
    exports: [
        PTDMain,
        PTDFlatTable,
        PTDFlatFieldList,
        PTDPivotTable,
        PTDPivotFieldList,
        PTDToolbar,
        PTDFilter,
        PTDGroup,
    ]
})
export class PTDModule{ }
