import { iPrestamoEquipo } from "../interfaces/iPrestamoEquipo.js";
import { mPrestamoEquipo } from "../models/mPrestamoEquipo.js";
import mAccesorioEstandar from "../models/mAccesorioEstandar.js";
import mCamara from "../models/mCamara.js";
import mDron from "../models/mDron.js";

export default class cPrestamoEquipo {
  private vista: iPrestamoEquipo;
  private callback: ((contrato: mPrestamoEquipo | null) => void) | null = null;

  constructor(vista: iPrestamoEquipo) {
    this.vista = vista;
    this.vista.onAceptar(() => this.btAceptarOnClick());
    this.vista.onCancelar(() => this.btCancelarOnClick());
  }

  solicitarContrato(callback: (contrato: mPrestamoEquipo | null) => void): void {
    this.callback = callback;
    this.vista.mostrar();
  }

  private btAceptarOnClick(): void {
    const tipoNormalizado = this.vista.tipo.trim().toLowerCase();
    let instancia: mPrestamoEquipo;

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
      instancia = new mAccesorioEstandar(
        this.vista.codigo,
        this.vista.diaAlquiler,
      );
    }

    this.vista.ocultar();
    if (this.callback) {
      this.callback(instancia);
    }
  }

  private btCancelarOnClick(): void {
    this.vista.ocultar();
    if (this.callback) {
      this.callback(null);
    }
  }
}