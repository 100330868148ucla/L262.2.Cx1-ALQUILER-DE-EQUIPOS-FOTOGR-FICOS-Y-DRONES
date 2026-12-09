import { iPrestamoEquipo } from "../interfaces/iPrestamoEquipo.js";

export default class vPrestamoEquipoBootstrap implements iPrestamoEquipo {
    private vista: HTMLElement;
    private inCodigo: HTMLInputElement;
    private inDiaAlquiler: HTMLInputElement;
    private selTipo: HTMLSelectElement;
    private divLentes: HTMLElement;
    private chkAccesorioLentes: HTMLInputElement;
    private divLicencia: HTMLElement;
    private chkLicenciaVuelo: HTMLInputElement;
    private btAceptar: HTMLButtonElement;
    private btCancelar: HTMLButtonElement;

    constructor() {
        this.vista = document.getElementById("contrato") as HTMLElement;
        this.inCodigo = document.getElementById("contrato_inCodigo") as HTMLInputElement;
        this.inDiaAlquiler = document.getElementById("contrato_inDiaAlquiler") as HTMLInputElement;
        this.selTipo = document.getElementById("contrato_selTipo") as HTMLSelectElement;
        this.divLentes = document.getElementById("contrato_divLentes") as HTMLElement;
        this.chkAccesorioLentes = document.getElementById("contrato_chkLentes") as HTMLInputElement;
        this.divLicencia = document.getElementById("contrato_divLicencia") as HTMLElement;
        this.chkLicenciaVuelo = document.getElementById("contrato_chkLicencia") as HTMLInputElement;
        this.btAceptar = document.getElementById("contrato_btAceptar") as HTMLButtonElement;
        this.btCancelar = document.getElementById("contrato_btCancelar") as HTMLButtonElement;

        this.selTipo.onchange = () => this.actualizarCamposCondicionales();
    }

    private actualizarCamposCondicionales(): void {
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

    get codigo(): string {
        return this.inCodigo.value.trim();
    }

    get diaAlquiler(): number {
        return +this.inDiaAlquiler.value;
    }

    get tipo(): string {
        return this.selTipo.value.trim();
    }

    get accesorioLentes(): boolean {
        return this.chkAccesorioLentes.checked;
    }

    get licenciaVuelo(): boolean {
        return this.chkLicenciaVuelo.checked;
    }

    mostrar(): void {
        this.inCodigo.value = "";
        this.inDiaAlquiler.value = "1";
        this.selTipo.value = "Estandar";
        this.chkAccesorioLentes.checked = false;
        this.chkLicenciaVuelo.checked = false;
        this.actualizarCamposCondicionales();
        this.vista.hidden = false;
    }

    ocultar(): void {
        this.vista.hidden = true;
    }

    onAceptar(callback: () => void): void {
        this.btAceptar.onclick = callback;
    }

    onCancelar(callback: () => void): void {
        this.btCancelar.onclick = callback;
    }
}