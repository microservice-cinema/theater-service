import { Module } from '@nestjs/common'

import { GetSeatUsecase } from '@/modules/seat/application/queries/get-seat.usecase'
import { ListSeatsUsecase } from '@/modules/seat/application/queries/list-seats.usecase'
import { SeatRepositoryPort } from '@/modules/seat/domain/ports/seat.repository.port'
import { SeatPrismaRepository } from '@/modules/seat/infrastructure/prisma/seat.prisma.repository'
import { SeatGrpcController } from '@/modules/seat/interfaces/grpc/seat.grpc.controller'

@Module({
	controllers: [SeatGrpcController],
	providers: [
		{
			provide: SeatRepositoryPort,
			useClass: SeatPrismaRepository
		},
		ListSeatsUsecase,
		GetSeatUsecase
	]
})
export class SeatModule {}
