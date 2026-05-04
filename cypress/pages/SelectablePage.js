class SelectablePage {
  visit() {
    cy.visit('https://demoqa.com/selectable');
  }

  clickGridTab() {
    cy.get('#demo-tab-grid').click();
  }

  clickGridItem(text) {
    cy.get('#gridContainer').contains(text).click();
  }

  getGridItem(text) {
    return cy.get('#gridContainer').contains(text);
  }
}

export default new SelectablePage();