export class APIUtils {

    // Constructor to create object
    apiContext: any;
    loginPayLoad: string;
    constructor(apiContext: any, loginPayLoad: string) {
        this.apiContext = apiContext; // get the instance of new api context
        this.loginPayLoad = loginPayLoad; // get the payload
    }

    async getToken() {
        // 1. Login details using post request
        const loginReponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
            {
                // email & password
                data: this.loginPayLoad
            });

        // 2. Get json of response body
        const loginResponseJson = await loginReponse.json();

        // 3. Get token from json response
        const token = loginResponseJson.token;
        console.log(token);

        return token;
    }

    // Input: country, productOrderedId
    // Output: response with token and orderId
    async createOrder(orderPayload : string) {

        let response = {token : String, orderId : String}; // js object

        response.token = await this.getToken(); // Add this token in response body

        // Order request with url, payload, token, and data format
        const orderReponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
            {
                // country & order_id
                data: orderPayload,
                headers: {
                    'Authorization': response.token, // get the token from same class
                    'Content-Type': 'application/json'
                },
            })

        // Get the order response from API
        const orderResponseJson = await orderReponse.json();
        console.log(orderResponseJson); // see response in console
        const orderId = orderResponseJson.orders[0]; // get orderId from json response first index
        response.orderId = orderId; // Add orderId in response object

        return response; // return response with token and orderId
    }
}
