const loginPage = {
  open() {
    cy.visit('/login')
  },

  fillLogin(data = {}) {
    const values = {
      email: 'yuri4work@gmail.com',
      password: '123456',
      ...data
    }

    this.setField('#user', values.email)
    this.setField('#password', values.password)
  },

  setField(selector, value) {
    if (value === '' || value === null || value === undefined) {
      cy.get(selector).clear()
    } else {
      cy.get(selector).clear().type(value)
    }
  },

  submit() {
    cy.get('#btnLogin').click()
  },

  assertLoginSuccess() {
    cy.get('#swal2-title').should('be.visible').and('contain', 'Login realizado')
  },

  assertInvalidInput(text) {
    cy.get('.invalid_input').should('be.visible').and('contain', text)
  }
}

module.exports = loginPage
