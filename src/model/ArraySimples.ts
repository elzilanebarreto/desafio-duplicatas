export class ArraySimples{
    private _meuArray: any[] = [];

    constructor(meuArray: any[]){
        this._meuArray = meuArray;
    }

    public get meuArray(): any{
        return this._meuArray
    }

    public set meuArray(meuArray: any){
        this._meuArray = meuArray;
    }

    public visualizar(): void{
        console.log(this._meuArray);
    }

    /*  Passo 1: Usar filter para percorrer cada elemento
        Passo 2: indexOf retorna o índice da primeira ocorrência do elemento
        Passo 3: Se o índice atual for igual ao índice da primeira ocorrência, mantém o elemento 
    */
    public removeDuplicados(): void{
        this._meuArray = this._meuArray.filter((elemento, indice, array) => {
            return array.indexOf(elemento) === indice;
        })

    }

    /* o filter() e o indexOf() é usado para remover duplicatas, pois ele encontra a primeira ocorrência de um elemento, permitindo que o filter() compare e mantenha apenas a primeira. */
}