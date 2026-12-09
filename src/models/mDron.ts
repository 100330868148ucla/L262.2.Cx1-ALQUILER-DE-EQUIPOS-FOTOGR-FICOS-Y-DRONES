import { mPrestamoEquipo } from "./mPrestamoEquipo.js";

export default class mDron extends mPrestamoEquipo {
  private _licenciaVuelo: boolean = false;

  constructor(codigo: string, diaAlquiler: number, licenciaVuelo: boolean) {
    super(codigo, diaAlquiler);
    this.licenciaVuelo = licenciaVuelo;
  }

  set licenciaVuelo(valor: boolean) {
    this._licenciaVuelo = Boolean(valor);
  }

  get licenciaVuelo(): boolean {
    return this._licenciaVuelo;
  }

  override tarifaDiaria(): number {
    const tarifaBaseDron = 22.0;
    if (this._licenciaVuelo) {
      return tarifaBaseDron * (1 - 0.15);
    }
    return tarifaBaseDron;
  }

  override depositoGarantia(): number {
    return this.montoAlquiler() * 0.8;
  }
}