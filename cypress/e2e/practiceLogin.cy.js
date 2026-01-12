/// <reference types = "Cypress"/>

describe("Login functionality", () => {

    before('ISPIS IZ BEFORE CLASS', () => {

        cy.log("Ispis iz before class")
    })

    beforeEach("User is on login page", () => {

        cy.visit("https://practicetestautomation.com/")
        cy.contains('Practice').click()
        cy.contains('Test Login Page').click()
        
    })

    it("User can log in", () => {

        cy.get('#username').clear().type('student')
        cy.get('#password').clear().type('Password123')
        cy.get('#submit').click()

        cy.url().should('eq', "https://practicetestautomation.com/logged-in-successfully/")
        cy.get('.post-title').should('be.visible')

    })

    it ("User can log out", () => {

        cy.get('#username').clear().type('student')
        cy.get('#password').clear().type('Password123')
        cy.get('#submit').click()
        cy.contains('Log out').click()
        cy.url().should('eq', "https://practicetestautomation.com/practice-test-login/")
        cy.get('#submit').should('be.visible')

        })

    it ("User can not log in with invalid username", () => {

        cy.get('#username').clear().type('students')
        cy.get('#password').clear().type('Password123')
        cy.get('#submit').click()
        cy.get('#error').should('be.visible')
    })

    it("User can not log in with invalid password", () => {

        cy.get('#username').clear().type('student')
        cy.get('#password').clear().type('Password1234')
        cy.get('#submit').click()
        cy.get('#error').should('be.visible')
    })

    it("User can not log in with invalid username and password", () => {

        cy.get('#username').clear().type('students')
        cy.get('#password').clear().type('Password1234')
        cy.get('#submit').click()
        cy.get('#error').should('be.visible')
    })

    it("User can not log in without username and password", () => {

        cy.get('#username').clear().type(' ')
        cy.get('#password').clear().type(' ')
        cy.get('#submit').click()
        cy.get('#error').should('be.visible')
    })

    it("User can not log in without username", () => {

        cy.get('#username').clear().type(' ')
        cy.get('#password').clear().type('Password123')
        cy.get('#submit').click()
        cy.get('#error').should('be.visible')
    })

    it ("User can not log in without password", () => {

        cy.get('#username').clear().type('student')
        cy.get('#password').clear().type(' ')
        cy.get('#submit').click()
        cy.get('#error').should('be.visible')
    })

    it.only("Log in with constants", () => {

        const username = 'student'
        const password = 'Password123'
        var username1 = 'student'
        let username2 = 'student'
        cy.get('#username').clear().type(username)
        cy.get('#password').clear().type(password)
        cy.get('#submit').click()
        cy.get('.has-text-align-center').should('be.visible').and('contains.text', username)

    })

    afterEach ("Clear cookies", () => {

        cy.clearAllCookies()
    })

    after("Ispis iz after class", () => {

        cy.log("Ispis iz after class")
    })
})