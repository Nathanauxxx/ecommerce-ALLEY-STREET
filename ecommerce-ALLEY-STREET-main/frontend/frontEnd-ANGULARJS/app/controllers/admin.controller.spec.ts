import { AdminController } from './admin.controller';

describe('AdminController', () => {
  const controller = new AdminController();

  it('validate should return errors for invalid form', () => {
    const form = controller.createEmptyForm();
    const errors = controller.validate(form);
    expect(errors.length).toBeGreaterThan(0);
  });

  it('toCreatePayload should sanitize strings and optional fields', () => {
    const form = {
      name: '  Camiseta  ',
      category: '  Homem  ',
      price: 10,
      image: '  assets/x.jpg ',
      description: '  Desc  ',
      colors: null,
      badge: ' '
    };

    const payload = controller.toCreatePayload(form);
    expect(payload.name).toBe('Camiseta');
    expect(payload.category).toBe('Homem');
    expect(payload.badge).toBeUndefined();
    expect(payload.colors).toBeUndefined();
  });
});
