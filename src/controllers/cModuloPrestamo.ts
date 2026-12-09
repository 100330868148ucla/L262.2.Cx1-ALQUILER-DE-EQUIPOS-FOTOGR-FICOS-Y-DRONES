import { mColectivoAudiovisual } from "../models/mColectivoAudiovisual.js";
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
  }

  private procesar1Contrato(): void {
    this.controladorMenor.solicitarContrato((contrato) => {
      if (contrato !== null) {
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
    });
  }
}