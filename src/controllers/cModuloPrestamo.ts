import { mColectivoAudiovisual } from "../models/mColectivoAudiovisual.js";
import { mAccesorioEstandar } from "../models/mAccesorioEstandar.js";
import { mCamara } from "../models/mCamara.js";
import { mDron } from "../models/mDron.js";
import { mPrestamoEquipo } from "../models/mPrestamoEquipo.js";
import { iModuloPrestamo } from "../interfaces/iModuloPrestamo.js";
import cPrestamoEquipo from "./cPrestamoEquipo.js";

export default class cModuloPrestamo {
  private modelo: mColectivoAudiovisual = new mColectivoAudiovisual();
  private vistaMayor: iModuloPrestamo;
  private controladorMenor: cPrestamoEquipo;

  constructor(vistaMayor: iModuloPrestamo, controladorMenor: cPrestamoEquipo) {
    this.vistaMayor = vistaMayor;
    this.controladorMenor = controladorMenor;
    this.vistaMayor.onNuevoContrato(() => this.procesar1Contrato());
    this.precargarDatos();
  }

  private precargarDatos(): void {
    const contratos: mPrestamoEquipo[] = [
      new mAccesorioEstandar("EQ10", 3),
      new mCamara("EQ11", 2, false),
      new mDron("EQ12", 2, true),
      new mCamara("EQ13", 3, true),
      new mDron("EQ14", 2, false),
    ];

    contratos.forEach((contrato) => this.procesarContrato(contrato));
  }

  private procesar1Contrato(): void {
    this.controladorMenor.solicitarContrato((contrato) => {
      if (contrato !== null) {
        this.procesarContrato(contrato);
      }
    });
  }

  private procesarContrato(contrato: mPrestamoEquipo): void {
    const alquiler = contrato.montoAlquiler();
    const deposito = contrato.depositoGarantia();
    const detalleContrato = `${contrato.codigo} -> Alquiler: $${alquiler.toFixed(2)} | Depósito: $${deposito.toFixed(2)}`;

    this.modelo.procesarContrato(contrato);
    this.vistaMayor.reportar({
      detalleContrato,
      totalIngresoAlquiler: this.modelo.totalIngresoAlquiler(),
      totalDepositosGarantia: this.modelo.totalDepositosGarantia(),
      promedioDiasAlquiler: this.modelo.promedioDiasAlquiler(),
    });
  }
}