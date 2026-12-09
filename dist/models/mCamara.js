import { mPrestamoEquipo } from "./mPrestamoEquipo.js";
export class mCamara extends mPrestamoEquipo {
    _accesorioLentes = false;
    constructor(codigo, diaAlquiler, accesorioLentes) {
        super(codigo, diaAlquiler);
        this.accesorioLentes = accesorioLentes;
    }
    set accesorioLentes(valor) {
        this._accesorioLentes = Boolean(valor);
    }
    get accesorioLentes() {
        return this._accesorioLentes;
    }
    tarifaDiaria() {
        const tarifaBaseCamara = 18.0;
        const extraLentes = 7.0;
        return this._accesorioLentes ? tarifaBaseCamara + extraLentes : tarifaBaseCamara;
    }
    depositoGarantia() {
        return this.montoAlquiler() * 0.5;
    }
}
//# sourceMappingURL=mCamara.js.map