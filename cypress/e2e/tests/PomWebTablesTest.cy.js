/// <reference types = "Cypress" />

import {url} from '../../../configWebTables'
import TablesHomePage from '../../webTablesPages/TablesHomePage'
import ElementsPage from '../../webTablesPages/ElementsPage'
import WebTablesPage from '../../webTablesPages/WebTablesPage'

const tablesHomePage = new TablesHomePage
const elementsPage = new ElementsPage
const webTablesPage = new WebTablesPage

describe ('Add new record to Web Tables', () => {

    beforeEach('Page set up', () => {

        cy.visit(url)
    })

    it ('User can click on elements', () => {

        tablesHomePage.clickOnElements()
        cy.url('eq', "https://demoqa.com/elements")
    })

    it ('User can click on Web Tables', () => {
        tablesHomePage.clickOnElements()
        elementsPage.clickOnWebTablesButton()
        webTablesPage.addButton.should('be.visible')

    })

    it ('User can add new entry', () => {

        Cypress.on('uncaught:exception', (err, runnable) => {
            return false
        })

        tablesHomePage.clickOnElements()
        elementsPage.clickOnWebTablesButton()
        webTablesPage.clickOnAddButton()
        webTablesPage.inputFirstName("A")
        webTablesPage.inputLastName("P")
        webTablesPage.inputEmail("test@mail.com")
        webTablesPage.inputAge("25")
        webTablesPage.inputSalary("1000")
        webTablesPage.inputDepartment("Finance")
        webTablesPage.clickOnSubmitButton()
    })

    it.only('User can delete entries', () => {

        tablesHomePage.clickOnElements()
        elementsPage.clickOnWebTablesButton()
        while(cy.get('#delete-record')) {
            cy.get('#delete-record').click()
        }
    })
})