describe('site To do para um check list', () => {

    describe('tela para adicionar afazeres', () => {

        beforeEach(() => {
            cy.visit('https://todomvc.com/examples/react/dist/#/')
        })

        it('Deve adicionar um item a lista', () => {
            cy.get('#todo-input').should('be.visible')
            cy.get('#todo-input').type('estudar cypress{enter}')
            cy.get('[data-testid="todo-item-label"]').should('have.text', 'estudar cypress')    
            cy.get('[data-testid="todo-item"]').should('have.length', 1)

        })
        it('Validar a funcionalidade de conclusão e filtragem de tarefas',() => {
            cy.get('#todo-input').type('Estudar cypress{enter}')
            cy.get('#todo-input').type('Fazer exercícios{enter}')
            cy.get('#todo-input').type('Revisar testes{enter}')
            cy.get('[data-testid="todo-item-toggle"]').first().click()
            cy.get('.todo-count').should('have.text', '2 items left!')
            cy.get('a').contains('Completed').click()
            cy.get('[data-testid="todo-item"]').should('have.length', 1)
            cy.get('a').contains('Active').click()
            cy.get('[data-testid="todo-item"]').should('have.length', 2)
        })
    })
})