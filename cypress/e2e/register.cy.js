import { faker } from '@faker-js/faker'

const registerPage = require('../support/pages/registerPage')

describe('Register', () => {

    beforeEach(() => {
        registerPage.open()
    })

    it('Register with valid data', () => {
        const name = faker.person.fullName()

        registerPage.fillForm({ name, email: 'yuri@example.com', password: 'password123' })
        registerPage.submit()
        registerPage.assertSuccess(name)
    })

    it('Register with empty required fields', () => {
        registerPage.fillForm({ name: '', email: '', password: '' })
        registerPage.submit()
        registerPage.assertErrorMessage('O campo nome deve ser prenchido')
    })

    it('Register with empty name', () => {
        registerPage.fillForm({ name: '', email: 'yuri@gmail.com', password: '123456' })
        registerPage.submit()
        registerPage.assertErrorMessage('O campo nome deve ser prenchido')
    })

    it('Register with empty email', () => {
        registerPage.fillForm({ name: 'Yuri', email: '', password: '123456' })
        registerPage.submit()
        registerPage.assertErrorMessage('O campo e-mail deve ser prenchido corretamente')
    })

    it('Register with invalid email format', () => {
        registerPage.fillForm({ name: 'Yuri', email: 'yuri@', password: '123456' })
        registerPage.submit()
        registerPage.assertErrorMessage('O campo e-mail deve ser prenchido corretamente')
    })

    it('Register with empty password', () => {
        registerPage.fillForm({ name: 'Yuri', email: 'yuri@gmail.com', password: '' })
        registerPage.submit()
        registerPage.assertErrorMessage('O campo senha deve ter pelo menos 6 dígitos')
    })

    it('Register with invalid password', () => {
        registerPage.fillForm({ name: 'Yuri', email: 'yuri@gmail.com', password: '123' })
        registerPage.submit()
        registerPage.assertErrorMessage('O campo senha deve ter pelo menos 6 dígitos')
    })
})