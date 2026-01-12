/// <reference types = "Cypress"/>

describe("Web Tables", () => {

    it("Click on elements", () => {

        const listOfElements = '.card-up'
        cy.visit("https://demoqa.com/")
        cy.get(listOfElements).first().click()
        cy.url().should('eq', "https://demoqa.com/elements")
    })


    it("Click on Web Tables", () => {

        const listOfElements = '.card-up'
        cy.visit("https://demoqa.com/")
        cy.get(listOfElements).first().click()
        cy.contains('Web Tables').click()
    })

    it ("Existing users can be deleted", () => {

        const listOfElements = '.card-up'
        cy.visit("https://demoqa.com/")
        cy.get(listOfElements).first().click()
        cy.contains('Web Tables').click()
        cy.contains('#delete-record').click()
    })

})