export abstract class DomainEvent {
  readonly occurredOn: Date;

  constructor(
    readonly eventName: string,
    readonly aggregateId: string,
  ) {
    this.occurredOn = new Date();
  }
}
