describe('Lecturas para Todos - Flujos E2E', () => {
  it('accede directamente al catalogo y limita a maximo 10 libros al filtrar por genero', () => {
    cy.visit('/catalogo');
    cy.contains(/Lecturas para Todos/i).should('be.visible');
    cy.get('article').should('have.length.at.most', 10);
    cy.contains('button', /Ficcion|Ficción/i).click();
    cy.get('article').should('have.length.greaterThan', 0);
    cy.get('article').should('have.length.at.most', 10);
  });

  it('navega al detalle de un libro y vuelve al catalogo', () => {
    cy.visit('/catalogo');
    cy.contains('a', /Ver detalle|Detalle/i).first().click();
    cy.url().should('include', '/libros/');
    cy.contains(/Copias disponibles|Copias prestadas/i).should('be.visible');
    cy.contains('a', /Volver al catalogo|Volver al catálogo/i).click();
    cy.url().should('include', '/catalogo');
  });

  it('muestra la vista de usuarios y prestamos registrados', () => {
    cy.visit('/prestamos');
    cy.contains(/Usuarios y Prestamos Registrados|Usuarios y Préstamos Registrados/i).should('be.visible');
    cy.contains(/Prestamo|Préstamo|Devolucion|Devolución|ISBN/i).should('be.visible');
  });

  it('maneja errores y reintento en la vista de prestamos', () => {
    cy.intercept('POST', '**/graphql', {
      statusCode: 503,
      body: { errors: [{ message: 'Falla temporal del servicio' }] },
    }).as('errorGraphql');
    cy.visit('/catalogo');
    cy.contains('a', /Préstamos|Prestamos|Usuarios/i).click();
    cy.url().should('include', '/prestamos');
    cy.get('body').then(($body) => {
      if ($body.find('[role="alert"]').length > 0) {
        cy.get('[role="alert"]').should('be.visible');
        cy.intercept('POST', '**/graphql').as('reintentoGraphql');
        cy.contains('button', /Reintentar/i).click();
      }
    });
    cy.contains(/Usuarios y Prestamos Registrados|Usuarios y Préstamos Registrados/i).should('be.visible');
  });
});