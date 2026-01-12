export default class LoginPage {


    get usernameField() {
        return cy.get('#username')
    }

    get passwordField() {
        return cy.get('#password')
    }

    get submitButton() {
        return cy.get('#submit')
    }

    get error() {
        return cy.get('#error')
    }

    inputUsername(username) {
        this.usernameField.clear().type(username)
    }

    inputPassword(password) {
        this.passwordField.clear().type(password)
    }

    clickOnSubmitButton() {
        this.submitButton.click()
    }

}