export default class TablesHomePage {

    get elementsButton() {
        return cy.get('.card-up')
    }

    clickOnElements() {
        this.elementsButton.first().click()
    }
}