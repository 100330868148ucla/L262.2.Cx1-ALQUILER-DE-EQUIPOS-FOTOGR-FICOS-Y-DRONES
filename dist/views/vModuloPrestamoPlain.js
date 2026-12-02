export default class vModuloPrestamoPlain {
    btNuevoContrato;
    lblDetalleContrato;
    lblTotalIngresoAlquiler;
    lblTotalDepositosGarantia;
    lblPromedioDiasAlquiler;
    constructor() {
        this.btNuevoContrato = document.getElementById("body_btNuevoContrato");
        this.lblDetalleContrato = document.getElementById("body_lblDetalleContrato");
        this.lblTotalIngresoAlquiler = document.getElementById("body_lblTotalIngresoAlquiler");
        this.lblTotalDepositosGarantia = document.getElementById("body_lblTotalDepositosGarantia");
        this.lblPromedioDiasAlquiler = document.getElementById("body_lblPromedioDiasAlquiler");
    }
    onNuevoContrato(callback) {
        this.btNuevoContrato.onclick = callback;
    }
    reportar({ detalleContrato, totalIngresoAlquiler, totalDepositosGarantia, promedioDiasAlquiler, }) {
        const linea = document.createElement("div");
        linea.textContent = detalleContrato;
        this.lblDetalleContrato.appendChild(linea);
        this.lblTotalIngresoAlquiler.textContent = `$${totalIngresoAlquiler.toFixed(2)}`;
        this.lblTotalDepositosGarantia.textContent = `$${totalDepositosGarantia.toFixed(2)}`;
        this.lblPromedioDiasAlquiler.textContent = `${promedioDiasAlquiler.toFixed(2)} días`;
    }
}
//# sourceMappingURL=vModuloPrestamoPlain.js.map