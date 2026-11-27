describe('Página de Login', () => {
  beforeEach(() => {
    cy.visit('https://adopet-frontend-cypress.vercel.app')
    cy.get('[data-test="login-button"]').click()
    cy.intercept(
      'POST',
      'https://adopet-api-i8qu.onrender.com/adotante/login',
      {
        statusCode: 400,
      },
    ).as('stubPost')
  })

  it('Deve preencher os campos do login incorretamente e ter acesso negado', () => {
    cy.login_incorreto('guizeirahayashiixmail.com', 'enha124')
  })

  it('Deve falhar mesmo que os campos sejam preenchidos corretamente', () => {
    cy.login('ana@email.com', 'Senha123')
    cy.wait('@stubPost')
    cy.contains('Falha no login. Consulte suas credenciais.').should(
      'be.visible',
    )
  })
})
