import { Injectable } from '@nestjs/common'

import { TheaterRepositoryPort } from '@/modules/theater/domain/ports/theater.repository.port'

@Injectable()
export class ListTheatersUsecase {
	public constructor(private readonly repository: TheaterRepositoryPort) {}

	public execute() {
		return this.repository.findAll()
	}
}
