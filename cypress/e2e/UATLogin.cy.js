describe('TechBazaar POS Login - UAT', () => {
  it('Login using UAT creds', () => {
    cy.visit('/'); 
    cy.get('#validationCustomEmail').type(Cypress.env('uatEmail'));
    cy.get('.w-100.btn.btn-primary').click();
    cy.get('#validationCustomPassword').type(Cypress.env('uatPassword'));
    cy.get('.w-100.btn.btn-primary').click();
  });
});

