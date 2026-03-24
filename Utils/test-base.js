import base from '@playwright/test';

// To set the base test data for all the tests, we can use the base test and extend it with the test data

export const customtest = base.test.extend(
    {
        testDataForOrder: {
            username: "abc@123example.com",
            password: "IamKing@123",
            productName: "ZARA COAT 3"
        }
    }
)