import { Inject, Injectable } from '@angular/core';
import { IConfigToLib, LIB_CONFIG } from "./config.injectiontoken";

@Injectable({
	providedIn: 'root'
})
export class ToolConfigToLibAng15Service {

	constructor(@Inject(LIB_CONFIG) public cfg: IConfigToLib) {
	};

	public doSomething() {
		this.cfg.log('Из библиотеки');

		return this.cfg.apiUrl;
	}
}

