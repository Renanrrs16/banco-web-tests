describe('Login', () => {
  beforeEach(() => {
    //arange
    cy.visit('/')
    cy.screenshot('login-page')
  })

  it('Login com dados válidos deve permitir entrada no sistema', () => {

    //act
    cy.fazerloginComCredenciaisValidas()
    cy.screenshot('login-success')

    //assert
    cy.contains('h4', 'Realizar Transferência').should('be.visible')
  })

    it('Login com dados inválidos deve apresentar mensagem de erro', () => {

    //act
    cy.fazerloginComCredenciaisInvalidas()

    //assert
   cy.VerificarMensagemNoToast('Erro no login. Tente novamente.')
  })
})