export class Produto {
    private nome: string;
    private preco: number;
    private quantidade: number;

    constructor(nome: string, preco: number, quantidade: number) {
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
    }

    public setNome(nome: string): void {
        if (nome.trim() !== "") {
            this.nome = nome;
        } else {
            console.log("Nome inválido!");
        }
    }

    public setPreco(preco: number): void {
        if (preco > 0) {
            this.preco = preco;
        } else {
            console.log("Preço inválido!");
        }
    }

    public setQuantidade(quantidade: number): void {
        if (quantidade >= 0) {
            this.quantidade = quantidade;
        } else {
            console.log("Quantidade inválida!");
        }
    }

    public mostrarProduto(): void {
        console.log("Nome: " + this.nome);
        console.log("Preço: R$ " + this.preco.toFixed(2));
        console.log("Quantidade: " + this.quantidade);
    }

    public calcularTotal(): number {
        return this.preco * this.quantidade;
    }
}