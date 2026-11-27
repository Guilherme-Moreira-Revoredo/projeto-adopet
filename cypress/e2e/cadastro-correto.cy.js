describe('Página de Cadastro', () => {
  beforeEach(() => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/')
  })

  it('Deve preencher corretamente os dados solicitados de cadastro', () => {
    cy['cadastro-correto'](
      'Guilherme',
      'guizeira123@gmail.com',
      'Senha123@',
      'Senha123@',
    )
  })
})
