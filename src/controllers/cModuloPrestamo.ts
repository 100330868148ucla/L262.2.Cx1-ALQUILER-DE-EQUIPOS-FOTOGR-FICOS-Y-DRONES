import mModuloPrestamo from "../models/mModuloPrestamo.js";
import { iModuloPrestamo } from "../interfaces/iModuloPrestamo.js";
import cContrato from "./cContrato.js";

export default class cModuloPrestamo {
  private mModuloPrestamo: mModuloPrestamo = new mModuloPrestamo();
  private vModuloPrestamo: iModuloPrestamo;
  private cContrato: cContrato;

  constructor(vistaMayor: iModuloPrestamo, controladorMenor: cContrato) {
    this.vModuloPrestamo = vistaMayor;
    this.cContrato = controladorMenor;
    this.vModuloPrestamo.onNuevoContrato(() => this.procesar1Contrato());
  }

  private procesar1Contrato(): void {
    this.cContrato.solicitarContrato((contrato) => {
      if (contrato !== null) {
        const alquiler = contrato.montoAlquiler();
        const deposito = contrato.depositoGarantia();
        const detalleContrato = `${contrato.codigo} -> Alquiler: $${alquiler.toFixed(2)} | Depósito: $${deposito.toFixed(2)}`;

        this.mModuloPrestamo.procesarContrato(contrato);
        this.vModuloPrestamo.reportar({
          detalleContrato,
          totalIngresoAlquiler: this.mModuloPrestamo.totalIngresoAlquiler(),
          totalDepositosGarantia: this.mModuloPrestamo.totalDepositosGarantia(),
          promedioDiasAlquiler: this.mModuloPrestamo.promedioDiasAlquiler(),
        });
      }
    });
  }
}
