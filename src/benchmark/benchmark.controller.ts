import { Body, Controller, Post } from '@nestjs/common';
import { BenchmarkService } from './benchmark.service.js';
import { CreateBenchmarkDto } from './dto/create-benchmark.dto.js';

@Controller('benchmark')
export class BenchmarkController {
  constructor(private readonly benchmark: BenchmarkService) {}

  @Post()
  async create(@Body() body: CreateBenchmarkDto) {
    return this.benchmark.create(body);
  }
}
