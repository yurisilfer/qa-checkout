Cypress.Commands.add('loginWithDefaultUser', () => {
  cy.visit('/login')
  cy.get('#user').type('yuri4work@gmail.com')
  cy.get('#password').type('123456')
  cy.get('#btnLogin').click()
  cy.get('#swal2-title').should('be.visible').and('contain', 'Login realizado')
})