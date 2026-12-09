import { mPrestamoEquipo } from "./mPrestamoEquipo.js";

export class mCamara extends mPrestamoEquipo {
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
    const tarifaBaseCamara = 18.0;
    const extraLentes = 7.0;
    return this._accesorioLentes ? tarifaBaseCamara + extraLentes : tarifaBaseCamara;
  }

  override depositoGarantia(): number {
    return this.montoAlquiler() * 0.5;
  }
}