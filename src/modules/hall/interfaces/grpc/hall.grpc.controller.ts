import type {
	CreateHallRequest,
	GetHallRequest,
	ListHallsRequest,
	ListHallsResponse
} from '@microservice-cinema/contracts/gen/ts/hall'
import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'

import { CreateHallUsecase } from '@/modules/hall/application/commands/create-hall.usecase'
import { GetHallUsecase } from '@/modules/hall/application/queires/get-hall.usecase'
import { ListHallsUsecase } from '@/modules/hall/application/queires/list-halls.usecase'

@Controller()
export class HallGrpcController {
	public constructor(
		private readonly listUC: ListHallsUsecase,
		private readonly getUC: GetHallUsecase,
		private readonly createUC: CreateHallUsecase
	) {}

	@GrpcMethod('HallService', 'CreateHall')
	public async create(data: CreateHallRequest) {
		const hall = await this.createUC.execute(data)

		return { hall }
	}

	@GrpcMethod('HallService', 'GetHall')
	public async getById(data: GetHallRequest) {
		const hall = await this.getUC.execute(data.id)

		return { hall }
	}

	@GrpcMethod('HallService', 'ListHalls')
	public async list(data: ListHallsRequest): Promise<ListHallsResponse> {
		const halls = await this.listUC.execute(data.theaterId)

		return { halls }
	}
}
