import { iContrato } from "../interfaces/iContrato.js";
import mContrato from "../models/mContrato.js";
import mEstandar from "../models/mEstandar.js";
import mCamara from "../models/mCamara.js";
import mDron from "../models/mDron.js";

export default class cContrato {
  private vista: iContrato;
  private callback!: (contrato: mContrato | null) => void;

  constructor(vista: iContrato) {
    this.vista = vista;
    this.vista.onAceptar(() => this.btAceptarOnClick());
    this.vista.onCancelar(() => this.btCancelarOnClick());
  }

  solicitarContrato(callback: (contrato: mContrato | null) => void): void {
    this.callback = callback;
    this.vista.mostrar();
  }

  private btAceptarOnClick(): void {
    const tipoNormalizado = this.vista.tipo.trim().toLowerCase();
    let instancia: mContrato;

    if (tipoNormalizado === "camara" || tipoNormalizado === "cámara") {
      instancia = new mCamara(
        this.vista.codigo,
        this.vista.diaAlquiler,
        this.vista.accesorioLentes,
      );
    } else if (tipoNormalizado === "dron") {
      instancia = new mDron(
        this.vista.codigo,
        this.vista.diaAlquiler,
        this.vista.licenciaVuelo,
      );
    } else {
      instancia = new mEstandar(this.vista.codigo, this.vista.diaAlquiler);
    }

    this.vista.ocultar();
    this.callback(instancia);
  }

  private btCancelarOnClick(): void {
    this.vista.ocultar();
    this.callback(null);
  }
}
