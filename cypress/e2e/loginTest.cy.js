/// <reference types = "Cypress" />

describe ("Login Functionality", () => {

    it("Login page is open", () => {

        cy.visit("https://www.saucedemo.com/")
        cy.url().should('eq', "https://www.saucedemo.com/")
        cy.url().should('contains', "saucedemo")
    })

    it("Page title is present", () => {

        cy.visit("https://www.saucedemo.com/")
        cy.title().should('eq', "Swag Labs")

    })

    it("Elements are present", () => {

        cy.visit("https://www.saucedemo.com/")
        cy.get("#user-name").should('be.visible')
        cy.get("#password").should('be.visible')
        cy.get("#login-button").should('be.visible')
    })

    it ("Log, wait and reload", () => {

        cy.log('ISPIS IZ KONZOLE')
        cy.wait(2000)
        cy.reload()
    })

    it.only("User can log in", () => {

        cy.visit("https://www.saucedemo.com/")
        cy.get("#user-name").clear().type('standard_user')
        cy.get("#password").clear().type('secret_sauce')
        cy.get("#login-button").click()

        cy.url().should('contains', "/inventory.html")
        cy.get('[data-test="shopping-cart-link"]').should('be.visible')
    })

})