import mContrato from "./mContrato.js";
export default class mEstandar extends mContrato {
    constructor(codigo, diaAlquiler) {
        super(codigo, diaAlquiler);
    }
    tarifaDiaria() {
        return 4.0;
    }
    depositoGarantia() {
        return this.montoAlquiler() * 0.2;
    }
}
//# sourceMappingURL=mEstandar.js.map