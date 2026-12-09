import { mAccesorioEstandar } from "../models/mAccesorioEstandar.js";
import { mCamara } from "../models/mCamara.js";
import { mDron } from "../models/mDron.js";
export default class cPrestamoEquipo {
    vista;
    callbackActual = null;
    constructor(vista) {
        this.vista = vista;
        this.vista.onAceptar(() => this.btAceptarOnClick());
        this.vista.onCancelar(() => this.btCancelarOnClick());
    }
    solicitarContrato(callback) {
        this.callbackActual = callback;
        this.vista.mostrar();
    }
    crearInstanciaDesdeVista() {
        const tipoNormalizado = this.vista.tipo
            .trim()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
        if (tipoNormalizado === "camara") {
            return new mCamara(this.vista.codigo, this.vista.diaAlquiler, this.vista.accesorioLentes);
        }
        if (tipoNormalizado === "dron") {
            return new mDron(this.vista.codigo, this.vista.diaAlquiler, this.vista.licenciaVuelo);
        }
        return new mAccesorioEstandar(this.vista.codigo, this.vista.diaAlquiler);
    }
    btAceptarOnClick() {
        const instancia = this.crearInstanciaDesdeVista();
        this.vista.ocultar();
        if (this.callbackActual !== null) {
            const cb = this.callbackActual;
            this.callbackActual = null;
            cb(instancia);
        }
    }
    btCancelarOnClick() {
        this.vista.ocultar();
        if (this.callbackActual !== null) {
            const cb = this.callbackActual;
            this.callbackActual = null;
            cb(null);
        }
    }
}
//# sourceMappingURL=cPrestamoEquipo.js.map