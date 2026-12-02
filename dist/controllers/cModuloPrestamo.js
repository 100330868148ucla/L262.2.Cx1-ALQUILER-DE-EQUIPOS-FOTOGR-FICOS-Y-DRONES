import mModuloPrestamo from "../models/mModuloPrestamo.js";
export default class cModuloPrestamo {
    mModuloPrestamo = new mModuloPrestamo();
    vModuloPrestamo;
    cContrato;
    constructor(vistaMayor, controladorMenor) {
        this.vModuloPrestamo = vistaMayor;
        this.cContrato = controladorMenor;
        this.vModuloPrestamo.onNuevoContrato(() => this.procesar1Contrato());
    }
    procesar1Contrato() {
        this.cContrato.solicitarContrato((contrato) => {
            if (contrato !== null) {
                const alquiler = contrato.montoAlquiler();
                const deposito = contrato.depositoGarantia();
                const detalleContrato = `${contrato.codigo} -> Alquiler: $${alquiler.toFixed(2)} | Depósito: $${deposito.toFixed(2)}`;
                this.mModuloPrestamo.procesarContrato(contrato);
                this.vModuloPrestamo.reportar({
                    detalleContrato,
                    totalIngresoAlquiler: this.mModuloPrestamo.totalIngresoAlquiler(),
                    totalDepositosGarantia: this.mModuloPrestamo.totalDepositosGarantia(),
                    promedioDiasAlquiler: this.mModuloPrestamo.promedioDiasAlquiler(),
                });
            }
        });
    }
}
//# sourceMappingURL=cModuloPrestamo.js.map