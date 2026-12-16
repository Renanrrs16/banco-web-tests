describe('Transferencia', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.fazerloginComCredenciaisValidas()
    })
    it('Deve transferir quando informo dados e valor validos ', () => {
        //act
        cy.realizarTransferencia('João da Silva', 'Maria Oliveira', '11')

        //assert
        cy.verificarMensagemNoToast('Transferência realizada!')

    })

    it('Deve apresentar erro quando tentar trasferir mais que 5 mil sem o token ', () => {

        cy.realizarTransferencia('João da Silva', 'Maria Oliveira', '5000.01')

        //assert
        cy.verificarMensagemNoToast('Autenticação necessária para transferências acima de R$5.000,00.')

    })
})