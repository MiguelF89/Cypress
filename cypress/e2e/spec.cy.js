describe("Exercicio 1-adicionar tarefasd na lista", () => {

    beforeEach(() => {
        cy.visit('https://todomvc.com/examples/react/dist/#/')
    })
    
    it('Deve adicionar uma tarefa e validar se aparece ma lista', () => {
        //verifica se o campo está visivel
        cy.get('.new-todo').should('be.visible');
        //digitar a tarefa e pressionar enter
        cy.get('.new-todo').type('Estudar Cypress{enter}');
        //Valida se a tarefa aparece na lista
        cy.get('.todo-list').should('contain', 'Estudar Cypress');
        //verifica se existe exatamente um item na lista
        cy.get('.todo-list li').should('have.length', 1);

    })
})

describe('Exercicio 2 - Concluir e filtrar tarefas', () => {
        beforeEach(() => {
        cy.visit('https://todomvc.com/examples/react/dist/#/') 
})

    it('Deve concluir uma tarefa e validar os filtros', () => {
        //Adicionar três tarefas
        cy.get('.new-todo').type('Estudar Cypress{enter}');
        cy.get('.new-todo').type('Fazer exercicios{enter}');
        cy.get('.new-todo').type('Revisar testes{enter}');
        
        //Marcar a primeira tarefa como concluída
        cy.get('.todo-list li').first().find('.toggle').click();
        //Verificar o contador de tarefas restantes
        cy.get('.todo-count').should('contain', '2 items left');
        //Filtrar tarefas concluidas
        cy.contains('Completed').click();
        cy.get('.todo-list li').should('have.length', 1).should('contain', 'Estudar Cypress');
        //Filtrar tarefas ativas
        cy.contains('Active').click();
        cy.get('.todo-list li').should('have.length', 2).should('contain','Fazer exercicios');
        

    })
})
