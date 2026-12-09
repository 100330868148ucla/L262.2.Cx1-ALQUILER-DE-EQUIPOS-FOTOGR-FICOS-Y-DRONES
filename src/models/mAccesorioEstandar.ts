import { mPrestamoEquipo } from "./mPrestamoEquipo.js";

export default class mAccesorioEstandar extends mPrestamoEquipo {
  constructor(codigo: string, diaAlquiler: number) {
    super(codigo, diaAlquiler);
  }

  override tarifaDiaria(): number {
    return 4.0;
  }

  override depositoGarantia(): number {
    return this.montoAlquiler() * 0.2;
  }
}