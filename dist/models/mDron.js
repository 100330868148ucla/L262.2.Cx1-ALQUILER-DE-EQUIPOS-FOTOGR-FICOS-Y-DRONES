import { mPrestamoEquipo } from "./mPrestamoEquipo.js";
export class mDron extends mPrestamoEquipo {
    _licenciaVuelo = false;
    constructor(codigo, diaAlquiler, licenciaVuelo) {
        super(codigo, diaAlquiler);
        this.licenciaVuelo = licenciaVuelo;
    }
    set licenciaVuelo(valor) {
        this._licenciaVuelo = Boolean(valor);
    }
    get licenciaVuelo() {
        return this._licenciaVuelo;
    }
    tarifaDiaria() {
        const tarifaBaseDron = 22.0;
        return this._licenciaVuelo ? tarifaBaseDron * 0.85 : tarifaBaseDron;
    }
    depositoGarantia() {
        return this.montoAlquiler() * 0.8;
    }
}
//# sourceMappingURL=mDron.js.map