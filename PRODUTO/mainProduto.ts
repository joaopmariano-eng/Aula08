import { Produto } from "./Produto";

const produto = new Produto("Notebook", 3500, 5);

console.log("--- DADOS DO PRODUTO ---");
produto.mostrarProduto();

console.log("\n--- VALOR TOTAL DO ESTOQUE ---");
console.log("R$ " + produto.calcularTotal().toFixed(2));

console.log("\n--- ALTERANDO PRODUTO ---");
produto.setPreco(3200);
produto.setQuantidade(8);

produto.mostrarProduto();