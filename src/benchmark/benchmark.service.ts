import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBenchmarkDto } from './dto/create-benchmark.dto.js';

@Injectable()
export class BenchmarkService {
  constructor(private readonly prisma: PrismaService) {}

  async create(body: CreateBenchmarkDto) {
    return this.prisma.db.orm.public.BenchmarkRun.create({
      model: body.model,
      prompt: body.prompt,
      ttftMs: body.ttftMs,
      tps: body.tps,
      evalCount: body.evalCount,
      evalDuration: body.evalDuration,
      avgItlMs: body.avgItlMs,
      minItlMs: body.minItlMs,
      maxItlMs: body.maxItlMs,
    });
  }
}
