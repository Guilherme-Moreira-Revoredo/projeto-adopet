describe('Página de Cadastro', () => {
  beforeEach(() => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/')
  })

  it('Deve exibir mensagens de erro ao preencher o formulário incorretamente', () => {
    cy[`cadastro-incorreto`](``, ``)
  })
})
