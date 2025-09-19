describe("Car Rental Insurance Selection", () => {
  let userData;

  before(() => {
    cy.fixture("data").then((data) => {
      userData = data;
    });
    cy.viewport(430, 932);
  });

  beforeEach(() => {
    cy.clearCookies();
    cy.visit("https://cars.vueling.com/");
    cy.get("body").should("be.visible");
    cy.get('[data-testid="cookieAccept"]:visible').click()
  });

  it("should succesfully select Basic Rate", () => {
    const today = new Date();
    const pickupDate = new Date();

    pickupDate.setDate(today.getDate() + 3);

    const returnDate = new Date();
    returnDate.setDate(today.getDate() + 5);

    const formattedPickupMonth = pickupDate.toLocaleString("en-EN", {
      month: "long",
    });
    const formattedReturnedMonth = returnDate.toLocaleString("en-EN", {
      month: "long",
    });

    const formattedPickupDay = String(pickupDate.getDate()).padStart(2, "0");
    const formattedReturnedDay = String(returnDate.getDate()).padStart(2, "0");

    //console.log('Pickup Date:', formattedPickup);
    //console.log('Return Date:', formattedReturn);

    cy.get(".ct-landing-page__item--dismss", { timeout: 15000 })
      .should("be.visible")
      .click();

    cy.get("#search-cars-pickup-modal-input")
      .should("be.visible")
      .type(userData.pickupLocation);

    cy.get(".cto-list--bare", { timeout: 15000 })
      .should("be.visible")
      .find("li")
      .then(($items) => {
        cy.log("Number of items found:", $items.length);
        if ($items.length > 0) {
          cy.log("Clicking on the first item:", $items[2].innerText);
          cy.wrap($items[2]).click();
        }
      });

    cy.get('input[name="pickupDate"]').should("be.visible").click();

    cy.log("Formatted Pickup Month:", formattedPickupMonth);
    cy.log("Formatted Pickup Day:", formattedPickupDay);

    cy.log("Formatted Return Month:", formattedReturnedMonth);
    cy.log("Formatted Return Day:", formattedReturnedDay);

    cy.get(".ct-datepicker-month-container")
      .contains(formattedPickupMonth)
      .then((month) => {
        cy.get(".ct-datepicker-week").contains(formattedPickupDay).click();
      });

    cy.get(".ct-datepicker-month-container")
      .contains(formattedReturnedMonth)
      .then((month) => {
        cy.get(".ct-datepicker-week").contains(formattedReturnedDay).click();
      });

    cy.get("button[data-auto-id='btnSearch']").should("be.visible").click();

    cy.get("div[data-car-group='suv']", { timeout: 20000 }).should("be.visible");
    cy.get("div[data-car-group='suv']").click();

    // cy.get("div[data-car-group='suv']", { timeout: 20000 }).click();
    // cy.get("button[data-auto-id='btnPaymentFooter']").click();

  });
});
