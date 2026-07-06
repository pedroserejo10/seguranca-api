import { Module } from '@nestjs/common';
import { AppController } from './controller/app.controller';
import { AppService } from './service/epi.service';
import { EpiRepository } from './repository/epi.repository';
import {TreinamentoController} from './controller/treinamento.controller'
import { treinamentoRepository } from './repository/treinamento.repository';


@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService,EpiRepository,treinamentoRepository,TreinamentoController],
})
export class AppModule {}
