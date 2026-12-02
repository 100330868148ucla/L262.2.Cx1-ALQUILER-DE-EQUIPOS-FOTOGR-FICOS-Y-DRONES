import mContrato from "./mContrato.js";

export default class mEstandar extends mContrato {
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
