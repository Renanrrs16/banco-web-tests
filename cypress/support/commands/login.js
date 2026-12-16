Cypress.Commands.add('fazerloginComCredenciaisValidas', () => {
    cy.fixture('credentials').then((credentials) => {
        cy.get('#username').click().type(credentials.valida.usuario)
        cy.get('#senha').click().type(credentials.valida.senha)
    })
    cy.contains('button', 'Entrar').click()
})

Cypress.Commands.add('fazerloginComCredenciaisInvalidas', () => {
    cy.fixture('credentials').then((credentials) => {
        cy.get('#username').click().type(credentials.invalida.usuario)
        cy.get('#senha').click().type(credentials.invalida.senha)
    })
    cy.contains('button', 'Entrar').click()
})