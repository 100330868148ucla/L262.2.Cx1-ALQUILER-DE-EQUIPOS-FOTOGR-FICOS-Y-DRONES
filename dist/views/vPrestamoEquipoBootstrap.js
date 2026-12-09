export default class vPrestamoEquipoBootstrap {
    vista;
    inCodigo;
    inDiaAlquiler;
    selTipo;
    divLentes;
    chkAccesorioLentes;
    divLicencia;
    chkLicenciaVuelo;
    btAceptar;
    btCancelar;
    constructor() {
        this.vista = document.getElementById("contrato");
        this.inCodigo = document.getElementById("contrato_inCodigo");
        this.inDiaAlquiler = document.getElementById("contrato_inDiaAlquiler");
        this.selTipo = document.getElementById("contrato_selTipo");
        this.divLentes = document.getElementById("contrato_divLentes");
        this.chkAccesorioLentes = document.getElementById("contrato_chkLentes");
        this.divLicencia = document.getElementById("contrato_divLicencia");
        this.chkLicenciaVuelo = document.getElementById("contrato_chkLicencia");
        this.btAceptar = document.getElementById("contrato_btAceptar");
        this.btCancelar = document.getElementById("contrato_btCancelar");
        this.selTipo.onchange = () => this.actualizarCamposCondicionales();
    }
    actualizarCamposCondicionales() {
        const esCamara = this.selTipo.value === "Camara";
        const esDron = this.selTipo.value === "Dron";
        this.divLentes.hidden = !esCamara;
        this.divLicencia.hidden = !esDron;
        if (!esCamara) {
            this.chkAccesorioLentes.checked = false;
        }
        if (!esDron) {
            this.chkLicenciaVuelo.checked = false;
        }
    }
    get codigo() {
        return this.inCodigo.value.trim();
    }
    get diaAlquiler() {
        return +this.inDiaAlquiler.value;
    }
    get tipo() {
        return this.selTipo.value.trim();
    }
    get accesorioLentes() {
        return this.chkAccesorioLentes.checked;
    }
    get licenciaVuelo() {
        return this.chkLicenciaVuelo.checked;
    }
    mostrar() {
        this.inCodigo.value = "";
        this.inDiaAlquiler.value = "1";
        this.selTipo.value = "Estandar";
        this.chkAccesorioLentes.checked = false;
        this.chkLicenciaVuelo.checked = false;
        this.actualizarCamposCondicionales();
        this.vista.hidden = false;
    }
    ocultar() {
        this.vista.hidden = true;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
}
//# sourceMappingURL=vPrestamoEquipoBootstrap.js.map