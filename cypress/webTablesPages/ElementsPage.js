export default class ElementsPage{

    get webTablesButton() {
        return cy.contains('Web Tables')
    }

    clickOnWebTablesButton() {
        this.webTablesButton.click()
    }

}