# Desafio Arrays - Generation

Este projeto demonstra conceitos de Programação Orientada a Objetos (POO) em TypeScript, utilizando manipulação de arrays, remoção de duplicatas e organização em camadas (model, controller, repository).

## Estrutura do Projeto

```
src/
  controller/
    ArrayController.ts
  model/
    ArraySimples.ts
  repository/
    ArrayRepository.ts
Main.ts
```

## Funcionalidades

- Criação de arrays com diferentes tipos de dados (números, strings, mistos).
- Visualização do array.
- Remoção de elementos duplicados do array.
- Organização do código em camadas para melhor manutenção e entendimento.

## Como Executar

1. **Clone o repositório (se necessário):**
   ```bash
   git clone <url-do-repositorio>
   cd desafio-duplicatas
   ```

2. **Instale o Node.js e o TypeScript**  
   Se ainda não tiver instalado, baixe e instale o [Node.js](https://nodejs.org/) e o TypeScript globalmente:
   ```bash
   npm install -g typescript
   ```

3. **Instale as dependências do projeto** (se precisar)
   ```bash
   npm install readline-sync -D @types/readline-sync @types/node
   ```

4. **Compile e Execute o arquivo principal:**
   ```
   ts-node Main.js
   ```

## Exemplo de Uso

O programa cria o arrays, exibe o conteúdo original e, em seguida, remove os elementos duplicados, mostrando o resultado final.

## Principais Classes

- **ArraySimples:** Representa um array simples com métodos para visualizar e remover duplicatas.
- **ArrayController:** Gerencia instâncias de `ArraySimples`.
- **ArrayRepository:** (Reservado para futuras implementações de persistência, se necessário).

## Autor

Projeto desenvolvido por Elzilane Barreto para fins educacionais na Generation Brasil.
