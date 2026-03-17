describe('verificação de Acesso a rotas internas', () => {
    const baseUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php';

    beforeEach(() => {
        cy.loginOrange('Admin', 'admin123');
    });

    it('Deve carreagar a rota de admin diretamente', () => {
        cy.visit(`${baseUrl}/admin/viewSystemUsers`);

        //verica se o titulo da seção é admin
        cy.get('.oxd-topbar-header-title').should('contain', 'Admin');
        cy.url().should('include', '/admin/viewSystemUsers');
    });

    it('Deve carregar a rota de PIM (funcionários) normalmente', () => {
        cy.visit(`${baseUrl}/pim/viewEmployeeList`);

        cy.get('.oxd-topbar-header-title')
        .should('contain', 'PIM');
        //verica se o a tabela de funcionários está visível
        cy.get('.orangehrm-employee-list').should('be.visible');
    })

    it('Deve impedir acesso ao redirecionar para login se o token for inválido', () => {
        //simulando um "Logout" limpando os cookies
        cy.clearCookies();
        cy.visit(`${baseUrl}/admin/viewSystemUsers`);

        // O sistema deve mandar de volta para a tela de login
        cy.url().should('include', '/auth/login');
    })
})