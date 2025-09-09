import leia = require('readline-sync');
import { ArraySimples } from './src/model/ArraySimples';
import { ArrayController } from './src/controller/ArrayController';

export function main(){
    let vetores: ArrayController = new ArrayController();
    
    let vetor1: ArraySimples = new ArraySimples([1, 2, 2, 3, 4, 4, 5]);
    vetores.adicionarElemento(vetor1);
    
    let vetor2: ArraySimples = new ArraySimples([7, 7, 7, 7]);
    vetores.adicionarElemento(vetor2);

    let vetor3: ArraySimples = new ArraySimples([]);
    vetores.adicionarElemento(vetor3);

    let vetor4: ArraySimples = new ArraySimples(["maçã", "banana", "maçã", "laranja"]);
    vetores.adicionarElemento(vetor4);

    let vetor5: ArraySimples = new ArraySimples(["a", "b", "a", "c", "b"]);
    vetores.adicionarElemento(vetor5);
    
    let vetor6: ArraySimples = new ArraySimples([1, "1", 2, "2", 1, "1"]);
    vetores.adicionarElemento(vetor6);
    
    console.log('Lista sem duplicadas:');
    vetores.listar();
    vetores.removerRepetidos();
    vetores.listar();
}

main();