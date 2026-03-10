describe('portal do aluno uniguairaca', () => {

  describe('tela de login', () => {

    beforeEach(() => {
      cy.visit('https://guairaca.jacad.com.br/academico/aluno-v2/login')
    })

    it('deve encontrar o botão acessar', () => {
      cy.get('#btn-login').should('be.visible').click()
      cy.get('#login-error').should('be.visible')
      cy.get('#senha-error').should('be.visible')
    })

    it('deve verificar se o texto do campo esqueci minha senha está correto', () => {
      cy.contains('Esqueci minha senha')
        .should('be.visible')
    })

    it('deve testar o título do portal do aluno', () => {
      cy.get('h5')
        .should('have.text', 'Login - Portal do aluno')
    })

    it('deve verificar se um elemento não existe', () => {
      cy.contains('palmeiras mundial')
        .should('not.exist')
    })

    // teste de lista (caso exista)
    it('deve verificar a quantidade de itens de uma lista', () => {
      cy.get('#lista-ul li')
        .should('have.length', 5)
    })

    it('deve verificar múltiplas propriedades ao mesmo tempo', () => {
      cy.get('#btn-login')
        .should('be.visible')
        .and('have.class', 'btn-success')
        .and('have.class', 'btn-block')
        .and('include.text', 'Acessar')
    })

  })

})