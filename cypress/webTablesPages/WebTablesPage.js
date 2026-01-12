export default class WebTablesPage{

    get addButton() {
        return cy.get('#addNewRecordButton')
    }

    get firstNameField() {
        return cy.get('#firstName')
    }

    get lastNameField() {
        return cy.get('#lastName')
    }

    get emailField() {
        return cy.get('#userEmail')
    }

    get ageField() {
        return cy.get('#age')
    }

    get salaryField() {
        return cy.get('#salary')
    }

    get departmentField() {
        return cy.get('#department')
    }

    get submitButton() {
        return cy.get('#submit')
    }


    clickOnAddButton() {
        this.addButton.click()
    }

    inputFirstName(firstName) {
        this.firstNameField.clear().type(firstName)
    }

    inputLastName(lastName) {
        this.lastNameField.clear().type(lastName)
    }

    inputEmail(email) {
        this.emailField.clear().type(email)
    }

    inputAge(age) {
        this.ageField.clear().type(age)
    }

    inputSalary(salary) {
        this.salaryField.clear().type(salary)
    }

    inputDepartment(department) {
        this.departmentField.clear().type(department)
    }

    clickOnSubmitButton() {
        this.submitButton.click()
    }
}