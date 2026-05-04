import selectablePage from '../../pages/SelectablePage';

describe('Selectable Grid Tests', () => {
  beforeEach(() => {
    selectablePage.visit();
    selectablePage.clickGridTab();
  });

  it('Should highlight Two, Four, Six, Eight and not highlight the rest', () => {

    selectablePage.clickGridItem('Two');
    selectablePage.clickGridItem('Four');
    selectablePage.clickGridItem('Six');
    selectablePage.clickGridItem('Eight');


    const highlighted = ['Two', 'Four', 'Six', 'Eight'];
    highlighted.forEach((item) => {
      selectablePage.getGridItem(item)
        .should('have.class', 'active');
    });


    const notHighlighted = ['One', 'Three', 'Five', 'Seven', 'Nine'];
    notHighlighted.forEach((item) => {
      selectablePage.getGridItem(item)
        .should('not.have.class', 'active');
    });
  });
});