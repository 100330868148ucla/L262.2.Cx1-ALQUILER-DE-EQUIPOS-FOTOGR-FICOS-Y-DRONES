export default class mColectivoAudiovisual {
    acumAlquiler = 0;
    acumGarantia = 0;
    acumDia = 0;
    cntContrato = 0;
    constructor() {
        this.acumAlquiler = 0;
        this.acumGarantia = 0;
        this.acumDia = 0;
        this.cntContrato = 0;
    }
    procesarContrato(sol) {
        this.acumAlquiler += sol.montoAlquiler();
        this.acumGarantia += sol.depositoGarantia();
        this.acumDia += sol.diaAlquiler;
        this.cntContrato++;
    }
    totalIngresoAlquiler() {
        return this.acumAlquiler;
    }
    totalDepositosGarantia() {
        return this.acumGarantia;
    }
    promedioDiasAlquiler() {
        if (this.cntContrato === 0) {
            return 0;
        }
        return this.acumDia / this.cntContrato;
    }
}
//# sourceMappingURL=mColectivoAudiovisual.js.map