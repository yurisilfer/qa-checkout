const registerPage = {
  open() {
    cy.visit('/register')
  },

  fillForm(data = {}) {
    const values = {
      name: 'Yuri',
      email: 'yuri@gmail.com',
      password: '123456',
      ...data
    }

    this.setField('#user', values.name)
    this.setField('#email', values.email)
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
    cy.get('#btnRegister').should('be.visible').click()
  },

  assertSuccess(name) {
    cy.get('#swal2-title').should('be.visible').and('have.text', 'Cadastro realizado!')
    cy.get('#swal2-html-container').should('be.visible').and('have.text', `Bem-vindo ${name}`)
  },

  assertErrorMessage(text) {
    cy.get('#errorMessageFirstName').should('be.visible').and('have.text', text)
  }
}

module.exports = registerPage
