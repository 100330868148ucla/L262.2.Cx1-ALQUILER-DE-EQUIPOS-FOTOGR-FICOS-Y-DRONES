export interface iModuloPrestamo {
    onNuevoContrato(callback: () => void): void;

    reportar({
        detalleContrato,
        totalIngresoAlquiler,
        totalDepositosGarantia,
        promedioDiasAlquiler
    }: {
        detalleContrato: string;
        totalIngresoAlquiler: number;
        totalDepositosGarantia: number;
        promedioDiasAlquiler: number;
    }): void;
}