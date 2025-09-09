import { ArraySimples } from "../model/ArraySimples";

export interface ArrayRepository{
    adicionarElemento(array: ArraySimples): void;
    listar(): void;
    removerRepetidos(): void;
}