import { iModuloPrestamo } from "../interfaces/iModuloPrestamo.js";

export default class vModuloPrestamoBootstrap implements iModuloPrestamo {
  private btNuevoContrato: HTMLButtonElement;
  private lblDetalleContrato: HTMLElement;
  private lblTotalIngresoAlquiler: HTMLElement;
  private lblTotalDepositosGarantia: HTMLElement;
  private lblPromedioDiasAlquiler: HTMLElement;

  constructor() {
    this.btNuevoContrato = document.getElementById(
      "body_btNuevoContrato",
    ) as HTMLButtonElement;
    this.lblDetalleContrato = document.getElementById(
      "body_lblDetalleContrato",
    ) as HTMLElement;
    this.lblTotalIngresoAlquiler = document.getElementById(
      "body_lblTotalIngresoAlquiler",
    ) as HTMLElement;
    this.lblTotalDepositosGarantia = document.getElementById(
      "body_lblTotalDepositosGarantia",
    ) as HTMLElement;
    this.lblPromedioDiasAlquiler = document.getElementById(
      "body_lblPromedioDiasAlquiler",
    ) as HTMLElement;
  }

  onNuevoContrato(callback: () => void): void {
    this.btNuevoContrato.onclick = callback;
  }

  reportar({
    detalleContrato,
    totalIngresoAlquiler,
    totalDepositosGarantia,
    promedioDiasAlquiler,
  }: {
    detalleContrato: string;
    totalIngresoAlquiler: number;
    totalDepositosGarantia: number;
    promedioDiasAlquiler: number;
  }): void {
    const linea = document.createElement("div");
    linea.className = "py-1 border-bottom";
    linea.textContent = detalleContrato;
    this.lblDetalleContrato.appendChild(linea);

    this.lblTotalIngresoAlquiler.textContent = `$${totalIngresoAlquiler.toFixed(2)}`;
    this.lblTotalDepositosGarantia.textContent = `$${totalDepositosGarantia.toFixed(2)}`;
    this.lblPromedioDiasAlquiler.textContent = `${promedioDiasAlquiler.toFixed(2)} días`;
  }
}
