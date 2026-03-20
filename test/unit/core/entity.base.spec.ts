import { Entity, EntityProps } from '@core/domain';

interface TestEntityProps extends EntityProps {
  name: string;
}

class TestEntity extends Entity<TestEntityProps> {
  get name(): string {
    return this.props.name;
  }
}

describe('Entity', () => {
  it('should generate UUID when id is not provided', () => {
    const entity = new TestEntity({ name: 'test' });
    expect(entity.id).toBeDefined();
    expect(entity.id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    );
  });

  it('should use provided id', () => {
    const id = 'custom-id-123';
    const entity = new TestEntity({ id, name: 'test' });
    expect(entity.id).toBe(id);
  });

  it('should set createdAt and updatedAt automatically', () => {
    const entity = new TestEntity({ name: 'test' });
    expect(entity.createdAt).toBeInstanceOf(Date);
    expect(entity.updatedAt).toBeInstanceOf(Date);
  });

  it('should return true when comparing entities with same id', () => {
    const id = 'same-id';
    const entity1 = new TestEntity({ id, name: 'entity1' });
    const entity2 = new TestEntity({ id, name: 'entity2' });
    expect(entity1.equals(entity2)).toBe(true);
  });

  it('should return false when comparing entities with different ids', () => {
    const entity1 = new TestEntity({ name: 'entity1' });
    const entity2 = new TestEntity({ name: 'entity2' });
    expect(entity1.equals(entity2)).toBe(false);
  });

  it('should return false when comparing with undefined', () => {
    const entity = new TestEntity({ name: 'test' });
    expect(entity.equals(undefined)).toBe(false);
  });

  it('should return true when comparing with itself', () => {
    const entity = new TestEntity({ name: 'test' });
    expect(entity.equals(entity)).toBe(true);
  });
});
