import { faker } from '@faker-js/faker'
const loginPage = require('../support/pages/loginPage')

describe('Login', () => {

    beforeEach(() => {
        loginPage.open()
    })

    it('Login Successful', () => {
        loginPage.fillLogin()
        loginPage.submit()
        loginPage.assertLoginSuccess()
    })

    it('Login with empty email and valid password', () => {
        loginPage.fillLogin({ email: '', password: '123456' })
        loginPage.submit()
        loginPage.assertInvalidInput('E-mail inválido.')
    })

    it('Login with valid email and invalid password', () => {
        const email = faker.internet.email()

        loginPage.fillLogin({ email, password: '123' })
        loginPage.submit()
        loginPage.assertInvalidInput('Senha inválida.')
    })

    it('Login with valid email and empty password', () => {
        const email = faker.internet.email()

        loginPage.fillLogin({ email, password: '' })
        loginPage.submit()
        loginPage.assertInvalidInput('Senha inválida.')
    })

    it('Login with invalid email and valid password', () => {
        loginPage.fillLogin({ email: 'yuri@', password: '123456' })
        loginPage.submit()
        loginPage.assertInvalidInput('E-mail inválido.')
    })

    it('Login with invalid email and invalid password', () => {
        loginPage.fillLogin({ email: 'yuri@', password: '123' })
        loginPage.submit()
        loginPage.assertInvalidInput('E-mail inválido.')
    })
})