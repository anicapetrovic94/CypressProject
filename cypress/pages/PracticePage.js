export default class PracticePage {


    get TestLoginPageButton() {
        return cy.contains('Test Login Page')
    }

    clickOnTestLoginPageButton() {
        this.TestLoginPageButton.click()
    }

}