/// <reference types = "Cypress" />
import {url, validUsername, validPassword, loggedInURL} from '../../../config'
import HomePage from '../../pages/HomePage'
import PracticePage from '../../pages/PracticePage'
import LoginPage from '../../pages/LoginPage'
import ProfilePage from '../../pages/ProfilePage'

const homePage = new HomePage()
const practicePage = new PracticePage()
const loginPage = new LoginPage()
const profilePage = new ProfilePage()

describe ('Login functionality', () => {

    beforeEach('Page setUp', () => {

        cy.visit(url)
    })

    it('User can log in', () => {

        homePage.clickOnPractice()
        practicePage.clickOnTestLoginPageButton()
        loginPage.inputUsername(validUsername)
        loginPage.inputPassword(validPassword)
        loginPage.clickOnSubmitButton()
        profilePage.LogOutButton.should('be.visible')
        cy.url('eq', loggedInURL)
    })


    it ('User can log out', () => {

        homePage.clickOnPractice()
        practicePage.clickOnTestLoginPageButton()
        loginPage.inputUsername(validUsername)
        loginPage.inputPassword(validPassword)
        loginPage.clickOnSubmitButton()
        profilePage.clickOnLogOutButton()
        loginPage.submitButton.should('be.visible')
        cy.get('.post-content').should('not.exist')
    })

    it ('User can not log in with invalid username', () => {

        homePage.clickOnPractice()
        practicePage.clickOnTestLoginPageButton()
        loginPage.inputUsername("non-student")
        loginPage.inputPassword(validPassword)
        loginPage.clickOnSubmitButton()
        loginPage.error.should('be.visible').and('contain.text', 'Your username is invalid!')

    })

    it ('User can not log in with invalid password', () => {

        homePage.clickOnPractice()
        practicePage.clickOnTestLoginPageButton()
        loginPage.inputUsername(validUsername)
        loginPage.inputPassword("Password")
        loginPage.clickOnSubmitButton()
        loginPage.error.should('be.visible').and('contain.text', 'Your username is invalid!')
    })

})