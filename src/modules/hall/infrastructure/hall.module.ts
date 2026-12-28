import { Module } from '@nestjs/common'

import { CreateHallUsecase } from '@/modules/hall/application/commands/create-hall.usecase'
import { GetHallUsecase } from '@/modules/hall/application/queires/get-hall.usecase'
import { ListHallsUsecase } from '@/modules/hall/application/queires/list-halls.usecase'
import { HallRepositoryPort } from '@/modules/hall/domain/ports/hall.repository.port'
import { HallPrismaRepository } from '@/modules/hall/infrastructure/prisma/hall.prisma.repository'
import { HallGrpcController } from '@/modules/hall/interfaces/grpc/hall.grpc.controller'

@Module({
	controllers: [HallGrpcController],
	providers: [
		{
			provide: HallRepositoryPort,
			useClass: HallPrismaRepository
		},
		ListHallsUsecase,
		GetHallUsecase,
		CreateHallUsecase
	]
})
export class HallModule {}
