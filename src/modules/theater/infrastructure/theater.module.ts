import { Module } from '@nestjs/common'

import { CreateTheaterUsecase } from '@/modules/theater/application/commands/create-theater.usecase'
import { GetTheaterUsecase } from '@/modules/theater/application/queries/get-theater.usecase'
import { ListTheatersUsecase } from '@/modules/theater/application/queries/list-theaters.usecase'
import { TheaterRepositoryPort } from '@/modules/theater/domain/ports/theater.repository.port'
import { TheaterPrismaRepository } from '@/modules/theater/infrastructure/prisma/theater.prisma.repository'
import { TheaterGrpcController } from '@/modules/theater/interfaces/grpc/theater.grpc.controller'

@Module({
	controllers: [TheaterGrpcController],
	providers: [
		{
			provide: TheaterRepositoryPort,
			useClass: TheaterPrismaRepository
		},
		ListTheatersUsecase,
		GetTheaterUsecase,
		CreateTheaterUsecase
	]
})
export class TheaterModule {}
