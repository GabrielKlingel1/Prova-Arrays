let ListaDeCompras = []

function adicionarItem() {
    let item = prompt("Digite o item que deseja adicionar à lista de compras:");
    ListaDeCompras.push(item);
    alert(`O item "${item}" foi adicionado à lista de compras.`);
}
function removerItem() {
    let indice = Number(prompt("Digite o índice do item que deseja remover da lista de compras:"));
    if (indice >= 0 && indice < ListaDeCompras.length) {
        let itemRemovido = ListaDeCompras.splice(indice, 1);
        alert(`O item "${itemRemovido}" foi removido da lista de compras.`);
    } else {
        alert("Índice inválido. Por favor, tente novamente.");
    }
}
function exibirLista() {
    if (ListaDeCompras.length === 0) {
        alert("A lista de compras está vazia.");
        return;
    }


    let indice = 0;
    let mensagem = "Lista de Compras:\n";
    for (let item of ListaDeCompras) {
        mensagem += `${indice + 1}-${item}\n`;
        indice++;
    }
    alert(mensagem);
}
function atualizarItem() {
    let indice = Number(prompt("Digite o índice do item que deseja atualizar na lista de compras:"));

    if (indice >= 0 && indice < ListaDeCompras.length) {
        let NovoValor = prompt("Digite o novo valor do item:");
        ListaDeCompras[indice] = NovoValor;
        alert(`O item no índice ${indice} foi atualizado para "${NovoValor}".`);
    } else {
        alert("Índice inválido. Por favor, tente novamente.");
    }
}
let opcao;

do {
    opcao = prompt(
        "Escolha uma opção:\n"+
        "1 - Adicionar item\n" +
        "2 - Remover item\n" +
        "3 - Exibir lista\n" +
        "4 - Atualizar item\n" +
        "5 - Sair"
    );
    switch (opcao) {
        case "1":adicionarItem();
            break;
        case "2": removerItem();
            break;
        case "3": exibirLista();
            break;
        case "4": atualizarItem();
            break;
        case "5": alert("Saindo do programa.");
            break;
        default: alert("Opção inválida. Por favor, escolha uma opção válida.");
    }
} while (opcao !== "5");