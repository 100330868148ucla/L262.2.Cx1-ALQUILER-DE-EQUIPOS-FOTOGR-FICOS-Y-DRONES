import mAccesorioEstandar from "../models/mAccesorioEstandar.js";
import mCamara from "../models/mCamara.js";
import mDron from "../models/mDron.js";
export default class cPrestamoEquipo {
    vista;
    callback = null;
    constructor(vista) {
        this.vista = vista;
        this.vista.onAceptar(() => this.btAceptarOnClick());
        this.vista.onCancelar(() => this.btCancelarOnClick());
    }
    solicitarContrato(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btAceptarOnClick() {
        const tipoNormalizado = this.vista.tipo.trim().toLowerCase();
        let instancia;
        if (tipoNormalizado === "camara" || tipoNormalizado === "cámara") {
            instancia = new mCamara(this.vista.codigo, this.vista.diaAlquiler, this.vista.accesorioLentes);
        }
        else if (tipoNormalizado === "dron") {
            instancia = new mDron(this.vista.codigo, this.vista.diaAlquiler, this.vista.licenciaVuelo);
        }
        else {
            instancia = new mAccesorioEstandar(this.vista.codigo, this.vista.diaAlquiler);
        }
        this.vista.ocultar();
        if (this.callback) {
            this.callback(instancia);
        }
    }
    btCancelarOnClick() {
        this.vista.ocultar();
        if (this.callback) {
            this.callback(null);
        }
    }
}
//# sourceMappingURL=cPrestamoEquipo.js.map