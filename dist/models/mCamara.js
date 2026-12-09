import { mPrestamoEquipo } from "./mPrestamoEquipo.js";
export default class mCamara extends mPrestamoEquipo {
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
        const extraLentes = 7.0;
        if (this._accesorioLentes) {
            return 18.0 + extraLentes;
        }
        return 18.0;
    }
    depositoGarantia() {
        return this.montoAlquiler() * 0.5;
    }
}
//# sourceMappingURL=mCamara.js.map