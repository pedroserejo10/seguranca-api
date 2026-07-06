import { Injectable } from "@nestjs/common";
import { treinamentoRepository } from "src/repository/treinamento.repository";

@Injectable()
export class TreinamentoService {
    constructor(private repository: treinamentoRepository) { }

    getHello(): string {

        return 'Alô mundo!';

    }

    getDados() {

        return this.repository.findAll();

    }

    gettreinamentoById(id: number) {
        return this.repository.findById(id);
    }
    create(treinamento: any) { return this.repository.create(treinamento); }
    delete(id: number) { return this.repository.delete(id); }
    update(id: number, treinamento: any) { return this.repository.update(id, treinamento); }
    patch(id: number, treinamento: any) { return this.repository.patch(id, treinamento); }

}


