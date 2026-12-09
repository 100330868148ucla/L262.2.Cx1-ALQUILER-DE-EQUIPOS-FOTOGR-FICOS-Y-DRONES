import { mColectivoAudiovisual } from "../models/mColectivoAudiovisual.js";
export default class cModuloPrestamo {
    modelo = new mColectivoAudiovisual();
    vistaMayor;
    controladorMenor;
    constructor(vistaMayor, controladorMenor) {
        this.vistaMayor = vistaMayor;
        this.controladorMenor = controladorMenor;
        this.vistaMayor.onNuevoContrato(() => this.procesar1Contrato());
    }
    procesar1Contrato() {
        this.controladorMenor.solicitarContrato((contrato) => {
            if (contrato !== null) {
                const alquiler = contrato.montoAlquiler();
                const deposito = contrato.depositoGarantia();
                const detalleContrato = `${contrato.codigo} -> Alquiler: $${alquiler.toFixed(2)} | Depósito: $${deposito.toFixed(2)}`;
                this.modelo.procesarContrato(contrato);
                this.vistaMayor.reportar({
                    detalleContrato,
                    totalIngresoAlquiler: this.modelo.totalIngresoAlquiler(),
                    totalDepositosGarantia: this.modelo.totalDepositosGarantia(),
                    promedioDiasAlquiler: this.modelo.promedioDiasAlquiler(),
                });
            }
        });
    }
}
//# sourceMappingURL=cModuloPrestamo.js.map