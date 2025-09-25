import { OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import * as i0 from "@angular/core";
export declare class SelectorComponent implements OnInit {
    myControl: FormControl<string | null>;
    options: import("@angular/core").InputSignal<string[]>;
    filteredOptions: Observable<string[]>;
    ngOnInit(): void;
    private _filter;
    static ɵfac: i0.ɵɵFactoryDeclaration<SelectorComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SelectorComponent, "lib-selector", never, { "options": { "alias": "options"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}
