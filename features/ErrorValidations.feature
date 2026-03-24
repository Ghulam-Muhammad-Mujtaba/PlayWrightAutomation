Feature: Ecommerce Validation
    # Tag Name
    @Validation
    Scenario: Placing the Order
        Given a login to Ecommercew application with username "wrong@123name.com" and password "wrongPassword@123"
        Then Verify Error message is displayed