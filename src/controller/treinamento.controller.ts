import {Controller, Get } from "@nestjs/common";
import { TreinamentoService } from "src/service/treinamento.service";


@Controller('treinamento')
export class TreinamentoController {
  constructor(private readonly appService: TreinamentoService) { }
 
  @Get()
  getDados() {
    return this.appService.getDados();
  }



}