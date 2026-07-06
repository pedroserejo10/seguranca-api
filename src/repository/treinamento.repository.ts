import { Injectable } from "@nestjs/common";
import * as fs from 'fs';

@Injectable()
export class treinamentoRepository {
    findAll() {



        // Lê o arquivo database.json. 

        // './' significa a pasta raiz do projeto. 

        // 'utf8' define o formato de leitura do arquivo. 

        const dados = fs.readFileSync(

            './bd/treinamento.json',

            'utf8'

        );



        // O conteúdo do arquivo é lido como TEXTO. 

        // JSON.parse converte esse texto em um objeto JavaScript. 

        // Assim podemos trabalhar com os dados dentro da aplicação. 

        return JSON.parse(dados);



    }

    findById(id: number) {
        const treianamentos = this.findAll();
        return treianamentos.find((treianamento) => treianamento.id === id);
    }


    create(treianamento: any) {
        const treianamentos = this.findAll();
        const novoId = treianamentos.length > 0
            ? Math.max(...treianamentos.map(e => e.id)) + 1
            : 1;
        const novotreianamento = { id: novoId, ...treianamento };
        treianamentos.push(novotreianamento);
        fs.writeFileSync(
            './bd/treinamento.json',
            JSON.stringify(treianamentos, null, 2),
            'utf8'
        );
        return novotreianamento;
    }
    delete(id: number) {
        const treianamentos = this.findAll();
        const idx = treianamentos.findIndex(treianamento => treianamento.id === id);
        if (idx === -1) return false;
        treianamentos.splice(idx, 1);
        fs.writeFileSync(
            './bd/treinamento.json',
            JSON.stringify(treianamentos, null, 2),
            'utf8'
        );
        return true;
    }
    update(id: number, treianamento: any) {
        const treianamentos = this.findAll();
        const idx = treianamentos.findIndex(treianamento => treianamento.id === id);
        if (idx === -1) return false;
        treianamentos[idx] = { id, ...treianamento };
        fs.writeFileSync(
            './bd/treinamento.json',
            JSON.stringify(treianamentos, null, 2),
            'utf8'
        );
        return true;
    }
    patch(id: number, treianamento: any) {
        const treianamentos = this.findAll();
        const idx = treianamentos.findIndex(treianamento => treianamento.id === id);
        if (idx === -1) return false;
        treianamentos[idx] = { ...treianamentos[idx], ...treianamento };
        fs.writeFileSync(
            './bd/treinamento.json',
            JSON.stringify(treianamentos, null, 2),
            'utf8'
        );
        return true;
    }





}

