const checkoutPage = {
  open() {
    cy.visit('/checkout-one')
  },

  fillBilling(data = {}) {
    const values = {
      firstName: 'Yuri',
      lastName: 'Fernandes',
      company: 'Silfer',
      email: 'yuri.fernandes@silfer.com',
      country: 'usa',
      city: 1,
      zip: '12345',
      address: '123 Main St',
      notes: 'Near the park',
      saveAddress: true,
      ...data
    }

    this.setField('#fname', values.firstName)
    this.setField('#lname', values.lastName)
    this.setField('#cname', values.company)
    this.setField('#email', values.email)
    cy.get('#country').select(values.country)
    cy.get('#city').select(values.city)
    this.setField('#zip', values.zip)
    this.setField('#faddress', values.address)
    this.setField('#messages', values.notes)

    if (values.saveAddress) {
      cy.get('#materialUnchecked').check()
    } else {
      cy.get('#materialUnchecked').uncheck()
    }
  },

  setField(selector, value) {
    if (value === '' || value === null || value === undefined) {
      cy.get(selector).clear()
    } else {
      cy.get(selector).clear().type(value)
    }
  },

  submitBilling() {
    cy.get('.checkout-area-bg > .theme-btn-one').click()
  },

  assertBillingSuccess() {
    cy.get(':nth-child(2) > h3')
      .should('be.visible')
      .and('have.text', 'Billings Information registred with success!')
  },

  selectPayment(method) {
    cy.get(`#${method}`).check()
  },

  submitPayment() {
    cy.get(':nth-child(2) > :nth-child(2) > .theme-btn-one').click()
  },

  assertOrderSuccess() {
    cy.get('.offer_modal_left')
      .should('be.visible')
      .and('have.text', 'Order success!Congrats! Your order was created with sucess!')
  },

  assertErrorMessage(selector, text) {
    cy.get(selector).should('be.visible').and('have.text', text)
  },

  assertErrorLabel(text, index) {
    cy.get('.errorLabel').eq(index).should('have.text', text)
  },

  assertErrorLabels(errors) {
    errors.forEach((error, index) => {
      this.assertErrorLabel(error, index)
    })
  },

  fillAndSubmitBilling(data = {}) {
    this.fillBilling(data)
    this.submitBilling()
  }
}

module.exports = checkoutPage
