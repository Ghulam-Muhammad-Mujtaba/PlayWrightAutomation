Feature: Ecommerce Validation
    # Tag Name
    @Regression
    Scenario Outline: Placing the Order
        Given a login to ecommerce application with username "<username>" and password "<password>"
        When Add "ZARA COAT 3" to the cart
        Then Verify "ZARA COAT 3" is displayed in the cart
        When Enter valid details for checkout and place the order
        Then Verify that the order is placed in the order history with correct details

        Examples:
            | username           | password    |
            | abc@456example.com | IamKing@123 |
            | abc@123example.com | IamKing@123 |