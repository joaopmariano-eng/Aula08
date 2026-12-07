export class Estudante {
    private nome: string;
    private nota1: number;
    private nota2: number;

    constructor(nome: string, nota1: number, nota2: number) {
        this.nome = nome;
        this.nota1 = nota1;
        this.nota2 = nota2;
    }

    public setNota1(nota: number): void {
        if (nota >= 0 && nota <= 10) {
            this.nota1 = nota;
        } else {
            console.log("Nota inválida!");
        }
    }

    public setNota2(nota: number): void {
        if (nota >= 0 && nota <= 10) {
            this.nota2 = nota;
        } else {
            console.log("Nota inválida!");
        }
    }

    public calcularMedia(): number {
        return (this.nota1 + this.nota2) / 2;
    }

    public verificarSituacao(): string {
        if (this.calcularMedia() >= 7) {
            return "Aprovado";
        } else if (this.calcularMedia() >= 5) {
            return "Recuperação";
        } else {
            return "Reprovado";
        }
    }

    public mostrarDados(): void {
        console.log("Nome: " + this.nome);
        console.log("Nota 1: " + this.nota1);
        console.log("Nota 2: " + this.nota2);
        console.log("Média: " + this.calcularMedia());
        console.log("Situação: " + this.verificarSituacao());
    }
}