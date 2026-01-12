export default class ProfilePage{


    get LogOutButton() {
        return cy.get('.post-content').contains('Log out')
    }

    get welcomeMessage() {
        return cy.get('.has-text-align-center')
    }

    clickOnLogOutButton() {
        this.LogOutButton.click()
    }
}