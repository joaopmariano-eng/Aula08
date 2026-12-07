export class ContaBancaria {
    private titular: string;
    private saldo: number;

    constructor(titular: string, saldo: number) {
        this.titular = titular;
        this.saldo = saldo;
    }

    public sacar(valor: number): void {
        if (valor > 0 && valor <= this.saldo) {
            this.saldo -= valor;
            console.log("Saque realizado com sucesso!");
        } else {
            console.log("Valor inválido ou saldo insuficiente!");
        }
    }

    public depositar(valor: number): void {
        if (valor > 0) {
            this.saldo += valor;
            console.log("Depósito realizado com sucesso!");
        } else {
            console.log("Valor inválido!");
        }
    }

    public mostrarSaldo(): void {
        console.log(`Titular: ${this.titular}`);
        console.log(`Saldo atual: R$ ${this.saldo.toFixed(2)}`);
    }
}