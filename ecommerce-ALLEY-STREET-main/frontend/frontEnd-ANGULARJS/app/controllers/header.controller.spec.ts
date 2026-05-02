import { HeaderController } from './header.controller';

describe('HeaderController', () => {
  it('buildSearchRoute should return null for short queries', () => {
    const controller = new HeaderController();
    expect(controller.buildSearchRoute('')).toBeNull();
    expect(controller.buildSearchRoute('a')).toBeNull();
  });

  it('buildSearchRoute should return commands and sanitized query', () => {
    const controller = new HeaderController();
    const route = controller.buildSearchRoute('  CaMiSeTa  ');
    expect(route).not.toBeNull();
    expect(route!.commands).toEqual(['/produtos']);
    expect(route!.queryParams).toEqual({ q: 'camiseta' });
  });

  it('toggleMenu should open/close based on category selection', () => {
    const controller = new HeaderController();

    const opened = controller.toggleMenu({ isMenuOpen: false, currentCategory: null }, 'CALÇADOS');
    expect(opened.isMenuOpen).toBe(true);
    expect(opened.currentCategory).toBe('CALÇADOS');

    const closed = controller.toggleMenu(opened, 'CALÇADOS');
    expect(closed.isMenuOpen).toBe(false);
    expect(closed.currentCategory).toBeNull();
  });
});
