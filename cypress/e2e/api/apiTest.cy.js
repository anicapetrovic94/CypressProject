/// <reference types = "Cypress" />

describe("Basic API tests", () => {

    let token
    let bookingID
    let bodyPayload = {
        "firstname": "Dragoljub",
        "lastname": "Brown",
        "totalprice": 254,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2020-01-01",
            "checkout": "2020-03-03"
        },
        "additionalneeds": "Breakfast"
    }

    before('Create booking and token', () => {
        cy.request({
            url: 'booking',
            method: 'POST',
            body: bodyPayload
        }).then((response) => {
            bookingID = response.body.bookingid
        })

        //-------------

        cy.request({
            url: 'auth',
            method: 'POST',
            body: {
                "username": "admin",
                "password": "password123"
            }
        }).then((response) => {
            token = response.body.token
        })
    })


    //--------------------------


    it('Health check', () => {
        cy.request('GET', 'ping').then((response) => {
            cy.log(JSON.stringify(response.body))
            expect(response.status).to.eq(201)
            expect(response.body).eq('Created')
        })
    })

    it('Get Booking Ids', () => {
        cy.request('GET', 'booking').then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.be.not.empty
        })
    })

    it('Create Booking', () => {
        cy.request({
            url: 'booking',
            method: 'POST',
            body: {
                "firstname": "Dragoljub",
                "lastname": "Brown",
                "totalprice": 254,
                "depositpaid": true,
                "bookingdates": {
                    "checkin": "2020-01-01",
                    "checkout": "2020-03-03"
                },
                "additionalneeds": "Breakfast"
            }
        }).then((response) => {
            cy.log(JSON.stringify(response.body))
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('bookingid')
        })
    })

    it('Delete booking', () => {
        const pathParam = 'booking/' + bookingID
        const tokenParam = 'token=' + token
        cy.request({
            url: pathParam,
            method: 'DELETE',
            headers: {
                "Cookie": tokenParam
            }
        }).then((response) => {
            expect(response.status).to.eq(201)
        })
    })


})