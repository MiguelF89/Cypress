Cypress.Commands.add('loginOrange', (username, password) => {
    cy.session([username, password],() => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

        cy.get('input[name="username"]').type(username);
        cy.get('input[name="password"]').type(password);
        cy.get('button[type="submit"]').click();

        //Validamos se o login funcionou antes de salvar a sessão
        cy.url().should('include', '/dashboard');
    })
})
        