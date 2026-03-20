import { DomainEvent } from '@core/domain';

class TestEvent extends DomainEvent {
  constructor(aggregateId: string) {
    super('TestEvent', aggregateId);
  }
}

describe('DomainEvent', () => {
  it('should create event with correct properties', () => {
    const event = new TestEvent('aggregate-123');
    expect(event.eventName).toBe('TestEvent');
    expect(event.aggregateId).toBe('aggregate-123');
    expect(event.occurredOn).toBeInstanceOf(Date);
  });

  it('should set occurredOn automatically', () => {
    const before = new Date();
    const event = new TestEvent('aggregate-123');
    const after = new Date();

    expect(event.occurredOn.getTime()).toBeGreaterThanOrEqual(before.getTime());
    expect(event.occurredOn.getTime()).toBeLessThanOrEqual(after.getTime());
  });
});
