import { mPrestamoEquipo } from "./mPrestamoEquipo.js";

export default class mCamara extends mPrestamoEquipo {
  private _accesorioLentes: boolean = false;

  constructor(codigo: string, diaAlquiler: number, accesorioLentes: boolean) {
    super(codigo, diaAlquiler);
    this.accesorioLentes = accesorioLentes;
  }

  set accesorioLentes(valor: boolean) {
    this._accesorioLentes = Boolean(valor);
  }

  get accesorioLentes(): boolean {
    return this._accesorioLentes;
  }

  override tarifaDiaria(): number {
    const extraLentes = 7.0;
    if (this._accesorioLentes) {
      return 18.0 + extraLentes;
    }
    return 18.0;
  }

  override depositoGarantia(): number {
    return this.montoAlquiler() * 0.5;
  }
}