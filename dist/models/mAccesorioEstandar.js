import { mPrestamoEquipo } from "./mPrestamoEquipo.js";
export default class mAccesorioEstandar extends mPrestamoEquipo {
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
//# sourceMappingURL=mAccesorioEstandar.js.map