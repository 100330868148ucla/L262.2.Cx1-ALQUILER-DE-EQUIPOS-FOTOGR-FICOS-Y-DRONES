import { mPrestamoEquipo } from "./mPrestamoEquipo.js";

export default class mColectivoAudiovisual {
  private acumAlquiler: number = 0;
  private acumGarantia: number = 0;
  private acumDia: number = 0;
  private cntContrato: number = 0;

  constructor() {
    this.acumAlquiler = 0;
    this.acumGarantia = 0;
    this.acumDia = 0;
    this.cntContrato = 0;
  }

  procesarContrato(sol: mPrestamoEquipo): void {
    this.acumAlquiler += sol.montoAlquiler();
    this.acumGarantia += sol.depositoGarantia();
    this.acumDia += sol.diaAlquiler;
    this.cntContrato++;
  }

  totalIngresoAlquiler(): number {
    return this.acumAlquiler;
  }

  totalDepositosGarantia(): number {
    return this.acumGarantia;
  }

  promedioDiasAlquiler(): number {
    if (this.cntContrato === 0) {
      return 0;
    }
    return this.acumDia / this.cntContrato;
  }
}