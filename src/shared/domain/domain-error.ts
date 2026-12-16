export abstract class DomainError extends Error {
  abstract readonly code: string;

  constructor(message: string) {
    super(message);
    //retorna o nome da função construtora ou classe que foi usada com new para criar a instância atual.
    this.name = new.target.name;
  }
}
