/// <reference types="cypress" />

const checkoutPage = require('../support/pages/checkoutPage')

describe('purchase chekout', () => {

    beforeEach(() => {
        cy.loginWithDefaultUser()
        checkoutPage.open()
    })

    it('Place an order with valid data', () => {
        checkoutPage.fillBilling()
        checkoutPage.submitBilling()
        checkoutPage.assertBillingSuccess()
        checkoutPage.selectPayment('html')
        checkoutPage.submitPayment()
        checkoutPage.assertOrderSuccess()
    })

    it('Place an order without entering First Name', () => {
        checkoutPage.fillBilling({ firstName: '' })
        checkoutPage.submitBilling()
        checkoutPage.assertBillingSuccess()
        checkoutPage.selectPayment('html')
        checkoutPage.submitPayment()
        checkoutPage.assertOrderSuccess()
        checkoutPage.assertErrorMessage('#errorMessageFirstName', 'O campo First Name deve ser prenchido')
    })

    it('Place an order without entering Last Name', () => {
        checkoutPage.fillBilling({ lastName: '' })
        checkoutPage.submitBilling()
        checkoutPage.assertBillingSuccess()
        checkoutPage.selectPayment('html')
        checkoutPage.submitPayment()
        checkoutPage.assertOrderSuccess()
        checkoutPage.assertErrorMessage('#errorMessageFirstName', 'O campo Last Name deve ser prenchido')
    })

    it('Place an order without entering Company Name', () => {
        checkoutPage.fillBilling({ company: '' })
        checkoutPage.submitBilling()
        checkoutPage.assertBillingSuccess()
        checkoutPage.selectPayment('html')
        checkoutPage.submitPayment()
        checkoutPage.assertOrderSuccess()
        checkoutPage.assertErrorMessage('#errorMessageFirstName', 'O campo Company deve ser prenchido')
    })

    it('Place an order without entering Email', () => {
        checkoutPage.fillBilling({ email: '' })
        checkoutPage.submitBilling()
        checkoutPage.selectPayment('html')
        checkoutPage.submitPayment()
        checkoutPage.assertErrorLabel('O campo E-mail deve ser prenchido ou é inválido', 0)
        checkoutPage.assertErrorLabel('Preencha os dados de pagamento!', 1)
    })

    it('Place an order without selecting a Country', () => {
        checkoutPage.fillBilling({ country: 0 })
        checkoutPage.submitBilling()
        checkoutPage.assertErrorLabel('O campo Country deve ser prenchido', 0)
    })

    it('Place an order without selecting a State/City', () => {
        checkoutPage.fillBilling({ city: 0 })
        checkoutPage.submitBilling()
        checkoutPage.assertErrorLabel('O campo City deve ser prenchido', 0)
    })

    it('Place an order without entering Zip Code', () => {
        checkoutPage.fillBilling({ zip: '' })
        checkoutPage.submitBilling()
        checkoutPage.assertErrorLabel('O campo Zip Code deve ser prenchido', 0)
    })

    it('Place an order without entering Full Address', () => {
        checkoutPage.fillBilling({ address: '' })
        checkoutPage.submitBilling()
        checkoutPage.assertErrorLabel('O campo Address deve ser prenchido', 0)
    })

    it('Place an order with all required fields left blank', () => {
        checkoutPage.fillBilling({
            firstName: '',
            lastName: '',
            company: '',
            email: '',
            country: 0,
            city: 0,
            zip: '',
            address: '',
            notes: '',
            saveAddress: false
        })
        checkoutPage.submitBilling()
        checkoutPage.selectPayment('html')
        checkoutPage.submitPayment()
        checkoutPage.assertErrorLabels([
            'O campo First Name deve ser prenchido',
            'O campo Last Name deve ser prenchido',
            'O campo Company deve ser prenchido',
            'O campo E-mail deve ser prenchido ou é inválido',
            'O campo Country deve ser prenchido',
            'O campo City deve ser prenchido',
            'O campo Zip Code deve ser prenchido',
            'O campo Address deve ser prenchido',
            'O campo Additional Notes deve ser prenchido',
            'Preencha os dados de pagamento!'
        ])
    })

    it('Enter numeric characters in the First Name field', () => {
        checkoutPage.fillBilling({ firstName: '1212121' })
        checkoutPage.submitBilling()
        checkoutPage.assertBillingSuccess()
        checkoutPage.selectPayment('html')
        checkoutPage.submitPayment()
    })

    it('Enter numeric characters in the Last Name field', () => {
        checkoutPage.fillBilling({ lastName: '1212121' })
        checkoutPage.submitBilling()
        checkoutPage.assertBillingSuccess()
        checkoutPage.selectPayment('html')
        checkoutPage.submitPayment()
    })

    it('Enter alphabetic characters in the Zip Code field', () => {
        checkoutPage.fillBilling({ zip: 'abcdef' })
        checkoutPage.submitBilling()
        checkoutPage.assertBillingSuccess()
        checkoutPage.selectPayment('html')
        checkoutPage.submitPayment()
    })

    it('Place an order using Mobile Banking', () => {
        checkoutPage.fillBilling()
        checkoutPage.submitBilling()
        checkoutPage.assertBillingSuccess()
        checkoutPage.selectPayment('javascript')
        checkoutPage.submitPayment()
        checkoutPage.assertOrderSuccess()
    })

    it('Place an order using PayPal', () => {
        checkoutPage.fillBilling()
        checkoutPage.submitBilling()
        checkoutPage.assertBillingSuccess()
        checkoutPage.selectPayment('css')
        checkoutPage.submitPayment()
        checkoutPage.assertOrderSuccess()
    })

    it('Place an order without selecting "Save In Address Book"', () => {
        checkoutPage.fillBilling({ saveAddress: false })
        checkoutPage.submitBilling()
        checkoutPage.assertBillingSuccess()
        checkoutPage.selectPayment('html')
        checkoutPage.submitPayment()
        checkoutPage.assertOrderSuccess()
    })
})