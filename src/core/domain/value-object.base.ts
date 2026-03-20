export abstract class ValueObject<T> {
  protected readonly props: T;

  constructor(props: T) {
    this.validate(props);
    this.props = Object.freeze(props) as T;
  }

  protected abstract validate(props: T): void;

  equals(other?: ValueObject<T>): boolean {
    if (!other) return false;
    if (this === other) return true;
    return JSON.stringify(this.props) === JSON.stringify(other.props);
  }
}
