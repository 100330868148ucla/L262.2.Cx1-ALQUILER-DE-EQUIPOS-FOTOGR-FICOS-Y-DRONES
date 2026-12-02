import mContrato from "./mContrato.js";
export default class mDron extends mContrato {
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
        if (this._licenciaVuelo) {
            return tarifaBaseDron * (1 - 0.15);
        }
        return tarifaBaseDron;
    }
    depositoGarantia() {
        return this.montoAlquiler() * 0.8;
    }
}
//# sourceMappingURL=mDron.js.map