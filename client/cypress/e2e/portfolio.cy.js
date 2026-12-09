describe("Portfolio Application", () => {
  it("loads the homepage successfully", () => {
    cy.visit("/");
    cy.contains("I design and build", { matchCase: false }).should("be.visible");
    cy.contains("WEB DEVELOPER").should("be.visible");
  });

  it("navigates to the Projects page", () => {
    cy.visit("/");
    cy.contains("Explore my work").click();
    cy.url().should("include", "/projects");
  });

  it("opens the Sign In page", () => {
    cy.visit("/signin");
    cy.url().should("include", "/signin");
    cy.get("body").should("be.visible");
  });
});
