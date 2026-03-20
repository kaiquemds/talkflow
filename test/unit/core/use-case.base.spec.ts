import { UseCase } from '@core/application';

interface SumInput {
  a: number;
  b: number;
}

interface SumOutput {
  result: number;
}

class SumUseCase extends UseCase<SumInput, SumOutput> {
  async execute(input: SumInput): Promise<SumOutput> {
    return { result: input.a + input.b };
  }
}

describe('UseCase', () => {
  it('should execute concrete use case correctly', async () => {
    const useCase = new SumUseCase();
    const output = await useCase.execute({ a: 2, b: 3 });
    expect(output.result).toBe(5);
  });
});
