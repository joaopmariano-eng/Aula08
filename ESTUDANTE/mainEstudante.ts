import { Estudante } from "./Estudante";

const estudante = new Estudante("João", 8, 6);

console.log("--- DADOS DO ESTUDANTE ---");

estudante.mostrarDados();

console.log("\n--- ALTERANDO NOTAS ---");

estudante.setNota1(9);
estudante.setNota2(10);

estudante.mostrarDados();