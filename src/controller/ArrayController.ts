import { ArraySimples } from "../model/ArraySimples";
import { ArrayRepository } from "../repository/ArrayRepository";

export class ArrayController implements ArrayRepository{
    

    private listaArray: Array<ArraySimples> = new Array<ArraySimples>();

    adicionarElemento(array: ArraySimples): void {
        this.listaArray.push(array);

        // console.log(`Array alimentado com sucesso!`);
    }

    listar(): void {
        for(let elemento of this.listaArray){
            elemento.visualizar();
        }
    }

    removerRepetidos(): void {
        console.log(`Removendo duplicadas com sucesso!`);
        
        for (let elemento of this.listaArray){
            elemento.removeDuplicados();
        }
    }

}