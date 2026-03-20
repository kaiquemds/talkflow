import { ValueObject } from '@core/domain';

interface EmailProps {
  value: string;
}

class Email extends ValueObject<EmailProps> {
  protected validate(props: EmailProps): void {
    if (!props.value.includes('@')) {
      throw new Error('Invalid email format');
    }
  }

  get value(): string {
    return this.props.value;
  }
}

describe('ValueObject', () => {
  it('should create value object with valid props', () => {
    const email = new Email({ value: 'test@example.com' });
    expect(email.value).toBe('test@example.com');
  });

  it('should throw error with invalid props', () => {
    expect(() => new Email({ value: 'invalid-email' })).toThrow('Invalid email format');
  });

  it('should return true when comparing VOs with same props', () => {
    const email1 = new Email({ value: 'test@example.com' });
    const email2 = new Email({ value: 'test@example.com' });
    expect(email1.equals(email2)).toBe(true);
  });

  it('should return false when comparing VOs with different props', () => {
    const email1 = new Email({ value: 'test1@example.com' });
    const email2 = new Email({ value: 'test2@example.com' });
    expect(email1.equals(email2)).toBe(false);
  });

  it('should return false when comparing with undefined', () => {
    const email = new Email({ value: 'test@example.com' });
    expect(email.equals(undefined)).toBe(false);
  });

  it('should return true when comparing with itself', () => {
    const email = new Email({ value: 'test@example.com' });
    expect(email.equals(email)).toBe(true);
  });
});
