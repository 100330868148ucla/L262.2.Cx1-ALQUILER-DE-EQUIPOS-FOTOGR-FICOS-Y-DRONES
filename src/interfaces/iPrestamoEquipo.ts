export interface iPrestamoEquipo {
    get codigo(): string;
    get diaAlquiler(): number;
    get tipo(): string;
    get accesorioLentes(): boolean;
    get licenciaVuelo(): boolean;

    mostrar(): void;
    ocultar(): void;

    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
}