import { ContaBancaria } from "./ContaBancaria";
import { createInterface } from "readline/promises";
import { stdin, stdout } from "process";

async function main() {
    const rl = createInterface({
        input: stdin,
        output: stdout
    });

    const titular = await rl.question("Digite o nome do titular: ");
    const saldo = Number(await rl.question("Digite o saldo inicial: "));

    const conta = new ContaBancaria(titular, saldo);

    console.log("\n--- SACAR ---");
    const saque = Number(await rl.question("Digite o valor do saque: "));
    conta.sacar(saque);

    console.log("\n--- DEPOSITAR ---");
    const deposito = Number(await rl.question("Digite o valor do deposito: "));
    conta.depositar(deposito);

    console.log("\n--- SALDO FINAL ---");
    conta.mostrarSaldo();

    rl.close();
}

main();