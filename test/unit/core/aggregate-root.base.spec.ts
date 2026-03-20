import { AggregateRoot, DomainEvent, EntityProps } from '@core/domain';

interface TestAggregateProps extends EntityProps {
  name: string;
}

class TestAggregate extends AggregateRoot<TestAggregateProps> {
  get name(): string {
    return this.props.name;
  }

  doSomething(): void {
    this.addDomainEvent(new TestDomainEvent(this.id));
  }
}

class TestDomainEvent extends DomainEvent {
  constructor(aggregateId: string) {
    super('TestDomainEvent', aggregateId);
  }
}

describe('AggregateRoot', () => {
  it('should start with no domain events', () => {
    const aggregate = new TestAggregate({ name: 'test' });
    expect(aggregate.domainEvents).toHaveLength(0);
  });

  it('should add domain events', () => {
    const aggregate = new TestAggregate({ name: 'test' });
    aggregate.doSomething();
    expect(aggregate.domainEvents).toHaveLength(1);
    expect(aggregate.domainEvents[0].eventName).toBe('TestDomainEvent');
  });

  it('should return readonly copy of domain events', () => {
    const aggregate = new TestAggregate({ name: 'test' });
    aggregate.doSomething();
    const events = aggregate.domainEvents;
    expect(Object.isFrozen(events)).toBe(true);
  });

  it('should clear and return domain events', () => {
    const aggregate = new TestAggregate({ name: 'test' });
    aggregate.doSomething();
    aggregate.doSomething();
    expect(aggregate.domainEvents).toHaveLength(2);

    const cleared = aggregate.clearDomainEvents();
    expect(cleared).toHaveLength(2);
    expect(aggregate.domainEvents).toHaveLength(0);
  });
});
