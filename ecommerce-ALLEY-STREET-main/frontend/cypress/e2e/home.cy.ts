describe('Home page', () => {
  it('loads and shows app root', () => {
    cy.visit('/');
    cy.get('app-root').should('exist');
  });
});
