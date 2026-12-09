import { mColectivoAudiovisual } from "../models/mColectivoAudiovisual.js";
import { mAccesorioEstandar } from "../models/mAccesorioEstandar.js";
import { mCamara } from "../models/mCamara.js";
import { mDron } from "../models/mDron.js";
export default class cModuloPrestamo {
    modelo = new mColectivoAudiovisual();
    vistaMayor;
    controladorMenor;
    constructor(vistaMayor, controladorMenor) {
        this.vistaMayor = vistaMayor;
        this.controladorMenor = controladorMenor;
        this.vistaMayor.onNuevoContrato(() => this.procesar1Contrato());
        this.precargarDatos();
    }
    precargarDatos() {
        const contratos = [
            new mAccesorioEstandar("EQ10", 3),
            new mCamara("EQ11", 2, false),
            new mDron("EQ12", 2, true),
            new mCamara("EQ13", 3, true),
            new mDron("EQ14", 2, false),
        ];
        contratos.forEach((contrato) => this.procesarContrato(contrato));
    }
    procesar1Contrato() {
        this.controladorMenor.solicitarContrato((contrato) => {
            if (contrato !== null) {
                this.procesarContrato(contrato);
            }
        });
    }
    procesarContrato(contrato) {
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
}
//# sourceMappingURL=cModuloPrestamo.js.map