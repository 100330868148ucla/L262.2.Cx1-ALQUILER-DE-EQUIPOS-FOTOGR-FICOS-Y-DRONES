export default class mContrato {
  protected _codigo: string = "";
  protected _diaAlquiler: number = 0;
  constructor(codigo: string, diaAlquiler: number) {
    this.codigo = codigo;
    this.diaAlquiler = +diaAlquiler;
  }

  protected get _seguroBasico(): number {
    return 5;
  }

  set codigo(codigo: string) {
    this._codigo = codigo.trim();
  }

  get codigo(): string {
    return this._codigo;
  }

  set diaAlquiler(diaAlquiler: number) {
    const valor = +diaAlquiler;
    this._diaAlquiler = Number.isFinite(valor) && valor >= 0 ? valor : 0;
  }

  get diaAlquiler(): number {
    return this._diaAlquiler;
  }
  tarifaDiaria(): number {
    return 0;
  }

  montoAlquiler(): number {
    return this._seguroBasico + this.tarifaDiaria() * this.diaAlquiler;
  }

  depositoGarantia(): number {
    return 0;
  }
}
