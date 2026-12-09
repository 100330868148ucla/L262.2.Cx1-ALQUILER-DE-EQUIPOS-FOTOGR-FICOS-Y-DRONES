import mAccesorioEstandar from "./mAccesorioEstandar.js";
import mCamara from "./mCamara.js";
import mDron from "./mDron.js";
export default class mFabricaPrestamoEquipo {
    static creadores = {
        estandar: ({ codigo, diaAlquiler }) => new mAccesorioEstandar(codigo, diaAlquiler),
        camara: ({ codigo, diaAlquiler, accesorioLentes }) => new mCamara(codigo, diaAlquiler, accesorioLentes),
        dron: ({ codigo, diaAlquiler, licenciaVuelo }) => new mDron(codigo, diaAlquiler, licenciaVuelo),
    };
    static crear(datos) {
        const tipo = datos.tipo
            .trim()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
        const creador = this.creadores[tipo];
        if (creador === undefined) {
            throw new RangeError(`Tipo de equipo no soportado: ${datos.tipo}`);
        }
        return creador(datos);
    }
}
//# sourceMappingURL=mFabricaPrestamoEquipo.js.map