import base from '@playwright/test';

import { test as baseTest } from '@playwright/test';

// TypeScript interface to define the structure of test data for order
interface TestDataForOrder {
    username: string;
    password: string;
    productName: string;
}

// To set the base test data for all the tests, we can use the base test and extend it with the test data
export const customTest = baseTest.extend<{ testDataForOrder: TestDataForOrder }>(
    {
        testDataForOrder: {
            username: "abc@123example.com",
            password: "IamKing@123",
            productName: "ZARA COAT 3"
        }
    }
)