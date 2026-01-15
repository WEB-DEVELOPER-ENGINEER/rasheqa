Introduction
Kashier Dashboard API

Integrate the Dashboard API into your server applications for an automated experience without the need for manual dashboard operations. It allows you to create and share invoices, sync your inventory with product pages, process refunds, and utilize other Kashier Dashboard capabilities.
Kashier Payments

Integrate secure payment processing capabilities into your web and mobile applications. Kashier offers Prebuilt IFrame, Hosted Checkout Page integration.
3rd Party Plugins

Easily plug and play with ready-made plugins. Kashier offers WooCommerce, Shopify, PrestaShop, Magento, OpenCart, Booking BA, CS-Cart, and VikBooking and VikAppointments.
You can use the Kashier APIs in test mode to test your integrations. When going live, remember to update your keys and URLs to live mode.
API Keys
Manage your API keys to authenticate requests with Kashier.

Kashier authenticates your API requests using your account's API keys. If you do not include your key when making an API request, or if you use one that is incorrect or outdated, Kashier returns an error.

Every account is provided with separate keys for testing and running live transactions. All API requests exist in either test or live mode, so one mode cannot interact with objects in the other.

There are also two types of API keys: Payment API Keys and Secret API Keys.

    Payment API Keys are used to generate hash orders and validate signatures.

    Secret API Keys should be kept confidential and stored only on your own servers. Your account's Secret API Key can perform any API request to Kashier without restriction.

Each account has a total of four keys: a Payment API Key and a Secret Key pair for test mode and live mode.
Obtaining Your Keys & MID

Your API keys are always available in the Dashboard. The MID can be found under your username in the dashboard's top navigation bar.
Use only your test API keys for testing and development. This ensures that you don't accidentally modify your live customers or charges.
Test and Live Modes

The test and live modes function almost identically for integration testing and education, with a few necessary differences:

    In test mode, payments are not processed by card networks or payment providers, and only our test payment information can be used.
    Payment and Secret Keys differ for each mode.
    Base URLs are prefixed with 'test-'.
    You may use and test features before being onboarded and activated onboarded and activated.

The status of the created account will be marked as a "Test" account by default. This will allow you to test all of Kashier's services. When you finish your testing phase, you should switch to live mode and obtain your live keys if you are onboarded and activated.

Switch between test and live modes using the "It's live data" toggle from the sidebar, as shown below.
Always ensure you are in the correct mode by checking the mode toggle at the bottom of the side navigation bar. Verify that you are using the correct keys for your intended mode.
API Basics

Kashier API gives you access to nearly all the features available on our dashboard and allows you to extend them for use in your application. It strives to be RESTful and is organized around the main resources you would interact with, with a few notable exceptions.
Sample Requests

We provide sample API calls alongside each method using cURL. Simply insert your specific parameters, and you can test the calls from the command line. Refer to this tutorial on using cURL with APIs.

Alternatively, you can use Postman if you're not familiar with cURL. Postman is an easy-to-use API development environment for making HTTP requests. You can download the Kashier Postman Collection to simplify testing the API.
Requests and Responses

Both request body data and response data are formatted as JSON. The content type for responses will always be application/json. Generally, all responses follow this format:
json

{

    "response": [object], // contains actionable result of processing, if present

    "status": [string], // Only 'success' if the details provided were processed successfully and no errors occurred

    "message": [string] // Explains why status is 'false'. Entirely informational. Please log this but do not use it for checks

}

While we recommend using HTTP status codes to determine the result of an API call, we also provide a convenient status key to indicate upfront if the request was successful.
Message Key

The message key is a string containing a summary of the response and its status. For example, when retrieving a list of invoices, the message might read: The Payment Requests have been retrieved [success].

In the event of an error, the message key will describe the error. All responses generally follow this format.
Response Key

The response key contains the result of your request. It can be an object or an array, depending on the request. For example, a request to retrieve a list of invoices will return an array of invoices in the data key inside the response object.
Pagination

The pagination key provides context for the response key's contents. For example, when retrieving a list of transactions performed by a merchant, pagination parameters can limit the result set. The pagination key contains an object with the following attributes:
json

"pagination": {

    "totalDocs": 211,

    "limit": 1000000,

    "totalPages": 1,

    "page": 1,

    "pagingCounter": 1,

    "hasPrevPage": false,

    "hasNextPage": false,

    "prevPage": null,

    "nextPage": null

  }

Keys
Key	Description
totalDocs	This is the total number of transactions that were performed by the merchant.
limit	This is the maximum number of records that will be returned per request. This can be modified by passing a new value as a pageSize query parameter. Default value is 10 documents per page and Maximum value is 100 documents per page
totalPages	This is how many pages in total are available for retrieval considering the maximum records per page specified. For context, if there are 100000001 records and pageSize is left at its default value, totalPages will have a value of 2.
page	This is the current page being returned. This is dependent on what page was requested using the currentPage query parameter. Default: 1
pagingCounter	This is the starting number of first record for retrieval considering the maximum records per page specified.
hasPrevPage	This is boolean to give availability of prev page.
hasNextPage	This is boolean to give availability of next page.
prevPage	This is order of previous page if available or NULL.
nextPage	This is order of Next page if available or NULL.
Authentication

Authenticate your API calls by including your secret key in the Authorization header of every request you make. You can view and manage your secret keys from the Dashboard > Integrate now > Secret Key.

Generally, we provide both payment API keys and secret keys. The secret key is used to authenticate your API calls by including it in the Authorization header of every request. The Payment API key is used to generate the order hash for payment authentication. When signing up, you are provided with a default key, and you can generate unlimited keys to track your channels. Payment API keys are meant to be used when integrating with Payment UI.

Your API keys carry many privileges, so keep them secure! Do not share your secret API keys in publicly accessible areas such as GitHub or client-side code.
Secure your secret key.
Do not commit your secret keys to Git or use them in client-side code.

Each account is provided with separate keys for testing and live transactions. All API requests exist in either test or live mode, and one mode cannot interact with objects in the other.

All API requests must be made over HTTPS. Calls made over plain HTTP will fail. API requests without authentication will also fail.

Authorization headers should follow this format: Authorization:SECRET_KEY.
Sample Authorization Header.
Authorization: f86a28e62b452ee94a32dc49cde00047\$491a5ae27e91294e97247b742d1727600d7b17297309820c590e0cbc0d8b48bc923aa94c5501619882248e58eb7cc

API requests made without authentication will fail with the status code 401: Unauthorized. All API requests must be made over HTTPS.
Keeping Your Keys Safe

Your keys can be used to perform actions on behalf of your account, such as creating charges or issuing refunds. Treat your keys like any other password—grant access only to those who need it. Ensure they are excluded from version control systems. Use a password manager or secrets management service to manage access securely.
Compromised Keys

If a secret key or payment API key is compromised, immediately expire the key from the Kashier dashboard to prevent data leaks. You can do this by changing a user secret key or deleting a Payment API Key and generating a new one. Update both the dashboard and your system simultaneously to avoid downtime, as Kashier immediately invalidates expired keys.
Invoking secret key
Invoking secret key
Teams and User Roles

Give team members controlled access to your Kashier account. You can invite other team members to access your account. To protect sensitive information or restrict their actions, user roles define their permissions. Manage team members and user roles on your account's team member settings page > manage team. Add team members individually using their email addresses.
Steps to manage your team members' user roles:

    Log in to your Kashier Dashboard and navigate to Settings.
    Select "Manage Team," then choose the user you want to edit. Click the three dots in the top-right corner and select "Edit User."

Manage Team

    Choose a default or custom role by clicking the menu selector. This displays all available roles.
    Click "Save" to update the team member's permissions.

Change User Role
Change User Role
About Custom User Roles

Custom user roles let you control exactly what team members can see and do on the Kashier Dashboard. If default roles don’t meet your needs, you can create a custom role with specific permissions.
Steps to create custom user roles on the Kashier Dashboard:

    Navigate to the "Manage Team" section on the Settings page, then click the "Roles" tab.

Create Role
Create Role

    Click "Create Role" to open the custom role creation form.

Create Role Form
Create Role Form

    Fill out the form and click "Save Changes" to create your custom role.
Error Response Format

All error responses follow a consistent structure that includes error details, localized messages, status, and additional flags. This document outlines the common error response format and describes the most frequent error scenarios encountered during integration.
Standard Error Response Structure
json

{

   "error": {

       "cause": string       // The technical cause of the error

   },

   "messages": {

       "en": string,        // English error message

       "ar": string         // Arabic error message

   },

   "status": "FAILURE",     // Always "FAILURE" for error responses

  "showCaptcha": boolean   // Optional: Flag indicating if CAPTCHA is required

}

The `showCaptcha` field is optional and may not be present in all error responses. Your error handling logic should account for its potential absence.
Common Error Scenarios

    Invalid Merchant ID

    Occurs when attempting to use an incorrect or non-existent merchant identifier.

json

{

    "error": {

        "cause": "The request object is invalid"

    },

    "messages": {

        "en": "This merchant is not found on kashier, example 'MID-XX-XX'",

        "ar": "This merchant is not found on kashier, example 'MID-XX-XX'"

    },

    "status": "FAILURE",

   "showCaptcha": false

}

    Authorization Error

    Invalid API key usage

    Incorrect hash value generation

    Invalid path hashing

json

{

   "error": {

       "cause": "invalid authorization"

   },

   "messages": {

       "en": "Forbidden request",

       "ar": "Forbidden request"

   },

   "status": "FAILURE",

  "showCaptcha": false

}

    Invalid Credentials

    Occurs when the account lacks proper credentials for the requested operation.

This error only occurs in live mode. Test mode allows all operations without credential verification.
json

{

   "error": {

       "cause": "The request object is invalid"

   },

   "messages": {

       "en": "invalid credentials",

       "ar": "invalid credentials"

   },

   "status": "FAILURE",

   "showCaptcha": false

}

    Missing Required Parameters

    Validation error indicating missing mandatory fields in the request body.

json

{

   "status": "FAILURE",

   "error": {

       "cause": "merchant ID is required"

   },

   "messages": {

       "en": "merchant ID is required",

       "ar": "merchant ID is required"

   }

    }

    Service Unavailability

    Indicates either a service outage or acquirer downtime (rare occurrence).

json

{

   "error": {

       "cause": "Something went wrong"

   },

   "messages": {

       "ar": "حدث خطأ ما",

       "en": "Something went wrong."

   },

   "status": "FAILURE",

   "statusCode": 500,

   "showCaptcha": false

}

Best Practices

    Always check the status field to identify error responses

    Handle both English and Arabic messages appropriately based on your user's locale

    Pay special attention to the error.cause field for debugging purposes

    For authorization errors, verify your API key and hash generation process

    In live mode, ensure your account has the necessary credentials configured for each operation
Connected Accounts

This feature gives the ability for authorized platforms to make payments on behalf of other Kashier merchants that are enabled for connected accounts. A platform is an aggregator of multiple merchants or service providers. Examples: Amazon, Talabat. A connected account refers to the merchants on the platform, such as McDonald's, KFC.
Account Requirements:

    Connected Account: The connected account should be an existing Kashier merchant that is enabled for live payments. It must authorize the connection to the platform.

    Platform Account: The platform should be an existing Kashier merchant. No need for a bank account or live payment acceptance, but the connected accounts must authorize the platform to collect payments on their behalf (i.e., by displaying the connected account's payment UI on the platform app).

Making Payments on Behalf of Connected Accounts

Learn how to add the right information to your Payment UI so you can make payments on behalf of your connected accounts.

You can make a payment on behalf of a connected account by passing the Connected Account Merchant ID to the connectedAccount attribute in the Payment UI Integration.
Both the platform and sub-merchant can view transactions and export them from the Merchant Portal.
Customers

The Customers Module in Kashier’s API allows merchants to store, manage, and retrieve customer information efficiently. It enables the creation of customer profiles, linking them to transactions for a seamless checkout experience. Merchants can update customer details, track payment history, and enhance personalization. This module simplifies recurring payments, improves customer insights, and streamlines operations, ensuring a smoother payment experience for both businesses and customers.
Customer Object Structure

customer interface.
javascript

{

  "_id": "67ba0311bf4f31001203c6c2",

  "name": "John Doe",

  "phoneNumber": "01XXXXXXXXX",

  "emailAddress": "",

  "customerId": "C-XXXXXXXXXXXXX",

  "merchantId": "MID-XXXXX-XXX",

  "customFields": [

      {

          "name": "custom-key-1",

          "value": "custom-value-1"

      },

      {

          "name": "custom-key-2",

          "value": "custom-value-2"

      }

  ],

  "createdByUserId": "612cdca034b3a9001f38879d",

  "__v": 0,

  "createdAt": "2025-02-22T17:02:10.098Z",

  "updatedAt": "2025-02-25T12:31:40.474Z",

  "id": "67ba0311bf4f31001203c6c2"

}

List all customers

Retrieve a list of all customers.
Endpoint	Value
TEST URL	https://test-api.kashier.io/v2/customers?page=1&limit=20&search=afas98f7a9f87aasf&sortType=-1&sortBy=name&startDate=&endDate=10-12-2024
LIVE URL	https://api.kashier.io/v2/customers?page=1&limit=20&search=afas98f7a9f87aasf&sortType=-1&sortBy=name&startDate=&endDate=10-12-2024
Method	GET
Query Parameters
Key	Value
page	current page number
limit	number of records per page
search	it can be used to search for a customer by name, phone number, or email address
sortType	1=>ASCENDING, -1=>DESCENDING
sortBy	sort by customer name, phone number, or email address
startDate	filter customers that were created after a certain date
endDate	filter customers that were created before a certain date
curl

curl --location 'https://test-api.kashier.io/v2/customers?page=1&limit=20&sortType=-1&sortBy=name'

      --header 'Authorization: {{secret_key}}' 

Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
Response structure
javascript

{

 "body":{

    "customers":[

       {

          "_id":"67ba0311bf4f31001203c6c2",

          "name":"يارا طارق عبد الحكيم احمد",

          "phoneNumber":"01157290202",

          "emailAddress":"",

          "customerId":"C-1740243729820",

          "merchantId":"MID-32315-302",

          "customFields":[

             {

                "name":"MemNumber",

                "value":"73750"

             },

             {

                "name":"uniqueId",

                "value":"125436"

             },

             {

                "name":"Second phone number",

                "value":"01157290202"

             }

          ],

          "createdByUserId":"612cdca034b3a9001f38879d",

          "__v":0,

          "createdAt":"2025-02-22T17:02:10.098Z",

          "updatedAt":"2025-02-25T12:31:40.474Z",

          "id":"67ba0311bf4f31001203c6c2"

       },

       {

          "_id":"67b9f78287c9970012383912",

          "name":"نسرين جابر محمد",

          "phoneNumber":"01005222463",

          "emailAddress":"",

          "customerId":"C-1740240770780",

          "merchantId":"MID-32315-302",

          "customFields":[

             {

                "name":"MemNumber",

                "value":"95"

             },

             {

                "name":"uniqueId",

                "value":"330961"

             },

             {

                "name":"Second phone number",

                "value":"01121996688"

             }

          ],

          "createdByUserId":"612cdca034b3a9001f38879d",

          "__v":0,

          "createdAt":"2025-02-22T16:12:51.254Z",

          "updatedAt":"2025-02-25T08:32:06.998Z",

          "id":"67b9f78287c9970012383912"

       },

    ],

    "totalCustomers":15823,

    "limit":20,

    "totalPages":792,

    "page":1,

    "pagingCounter":1,

    "hasPrevPage":false,

    "hasNextPage":true,

    "prevPage":null,

    "nextPage":2

 },

 "message":"success"

}

Get customer details

Retrieve details of a specific customer.
Endpoint	Value
TEST URL	https://test-api.kashier.io/v2/customers/:id
LIVE URL	https://api.kashier.io/v2/customers/:id
Method	GET
curl

curl --location 'https://test-api.kashier.io/v2/customers/:id' 

  --header 'Authorization: {{secret_key}}' 

Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
Response structure
javascript

{

 "body":{

    "_id":"67ba05fd87c9970012389428",

    "name":"customer-15216",

    "phoneNumber":"1008985102",

    "emailAddress":"",

    "customerId":"C-1740244477202",

    "merchantId":"MID-32315-302",

    "customFields":[

       {

          "name":"MemNumber",

          "value":"11406"

       },

       {

          "name":"uniqueId",

          "value":"180775"

       }

    ],

    "createdByUserId":"612cdca034b3a9001f38879d",

    "__v":0,

    "createdAt":"2025-02-22T19:14:37+02:00",

    "updatedAt":"2025-02-22T19:14:37+02:00",

    "timeLine":[

       {

          "_id":"67ba05fd87c9970012389508",

          "customerId":"67ba05fd87c9970012389428",

          "operation":"created",

          "actionBy":{

             "email":"mabbas@kashier.io",

             "fullName":"mohamed abbas mohamed",

             "userId":"612cdca034b3a9001f38879d"

          },

          "updatedFields":[

             

          ],

          "updatedAt":"2025-02-22T19:14:37+02:00"

       }

    ]

 },

 "message":"Customer retrieved successfully"

}

Add new customer

Add new customer.
Endpoint	Value
TEST URL	https://test-api.kashier.io/v2/customers
LIVE URL	https://api.kashier.io/v2/customers
Method	POST
curl

curl --location 'https://test-api.kashier.io/v2/customers' 

  --header 'Authorization: {{secret_key}}' 

  --data-raw '{

      "name": "John doe",

      "phoneNumber": "01123456789",

      "emailAddress": "john.doe@gmail.com",

      "customFields": [

          {

              "name": "custom-key-1",

              "value": "custom-value-1"

          }

      ],

      "preferredCommunicationChannel":"sms"

  }'

Key	Value
name	custommer name
phoneNumber	customer phone number
emailAddress	custtomer email address
customFields	it is an array of {'name': 'custom-key','value': 'custom-value'}
preferredCommunicationChannel	sms | email, in case user has filled both email and phone number, the preferred communication channel will be used
Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
Response structure
json

{

  "body":{

      "_id":"67bde55fd5a33d00120b202d",

      "name":"custom",

      "phoneNumber":"01119477852",

      "emailAddress":"john.doe@gmail.com",

      "customFields":[

          {

              "name":"custom-key-1",

              "value":"custom-value-1"

          }

      ],

      "preferredCommunicationChannel":"sms",

      "merchantId":"MID-XXXXX-XXX",

      "createdByUserId":"67a0b85fbc8100100f70bde0",

      "customerId":"C-1740498271115",

      "createdAt":"2025-02-25T15:44:31.120Z",

      "updatedAt":"2025-02-25T15:44:31.120Z",

      "__v":0

  },

  "message":"success"

}

Update customer

update customer.
Endpoint	Value
TEST URL	https://test-api.kashier.io/v2/customers/:id
LIVE URL	https://api.kashier.io/v2/customers/:id
Method	PUT
curl

curl --location --request PUT 'https://test-api.kashier.io/v2/customers:/id' 

  --header 'Authorization: {{secret_key}}' 

  --data-raw '{

      "name": "John doe",

      "phoneNumber": "01123456789",

      "emailAddress": "john.doe@gmail.com",

      "customFields": [

          {

              "name": "custom-key-1",

              "value": "custom-value-1"

          }

      ],

      "preferredCommunicationChannel":"sms"

  }'

Key	Value
name	custommer name
phoneNumber	customer phone number
emailAddress	custtomer email address
customFields	it is an array of {'name': 'custom-key','value': 'custom-value'}
preferredCommunicationChannel	sms | email, in case user has filled both email and phone number, the preferred communication channel will be used
Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
Response structure
json

{

 "body":{

    "message":"Customer updated successfully",

    "body":{

       "_id":"67ba05fd87c9970012389429",

       "name":"John doe",

       "phoneNumber":"01234567892",

       "emailAddress":"test@custom.com",

       "customerId":"C-XXXXXXXXXXXXX",

       "merchantId":"MID-XXXXX-XXX",

       "customFields":[

          {

             "name":"uniqueId",

             "value":"unique2"

          }

       ],

       "createdByUserId":"612cdca034b3a9001f38879d",

       "__v":0,

       "createdAt":"2025-02-22T17:14:37.203Z",

       "updatedAt":"2025-02-26T09:55:34.630Z"

    }

 },

 "message":"success"

}

Delete customer

delete customer.
Endpoint	Value
TEST URL	https://test-api.kashier.io/v2/customers/:id
LIVE URL	https://api.kashier.io/v2/customers/:id
Method	DELETE
curl

curl --location --request DELETE 'https://test-api.kashier.io/v2/customers:/id' 

  --header 'Authorization: {{secret_key}}' 

Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
Response structure
json

{

  "message":"Customer deleted successfully"

}

Bulk import

The process for importing customers from an Excel sheet requires two sequential API calls:

    Upload Excel File API

    Purpose: Upload and validate the Excel file containing customer data

    Response:
        If errors are found in the data, they will be returned for correction.
        If validation passes, the API returns a correlationId

    The correlationId serves as a reference to your validated data

Endpoint	Value
TEST URL	https://test-api.kashier.io/v2/customers/import
LIVE URL	https://api.kashier.io/v2/customers/import
Method	POST
curl

curl --location --request POST 'https://test-api.kashier.io/v2/customers/import' 

      --header 'Authorization: {{secret_key}}' 

      --form 'file=@"/home/boody/Downloads/customers.xlsx"'

Key	Value
file	the excel sheets that contains the customers to be imported
Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
Response structure
json

{

 "customers":[

    {

       "name":"customer-3601",

       "phoneNumber":"1223426920",

       "emailAddress":"",

       "customFields":[

          {

             "name":"MemNumber",

             "value":"30771"

          },

          {

             "name":"uniqueId",

             "value":"896530"

          }

       ],

       "errors":null

    },

    {

       "name":"customer-3602",

       "phoneNumber":"1205511209",

       "emailAddress":"",

       "customFields":[

          {

             "name":"MemNumber",

             "value":"30777"

          },

          {

             "name":"uniqueId",

             "value":"869146"

          }

       ],

       "errors":null

    },

    {

       "name":"customer-3603",

       "phoneNumber":"1222522028",

       "emailAddress":"",

       "customFields":[

          {

             "name":"MemNumber",

             "value":"30778"

          },

          {

             "name":"uniqueId",

             "value":"564825"

          }

       ],

       "errors":null

    },

 ],

 "correlationId":"48701e20-ffa2-4c33-be5e-fef3dbfaf94a",

 "message":"Imported successfully"

}

    Save Customers API

    Purpose: Permanently save the validated customer data to the system

    Required: Include the correlationId as a query string parameter

    This API finalizes the import process using the previously validated data

Endpoint	Value
TEST URL	https://test-api.kashier.io/v2/customers/savecustomers?correlationId=correlationId
LIVE URL	https://api.kashier.io/v2/customers/savecustomers?correlationId=correlationId
Method	GET
curl

curl --location 'https://test-api.kashier.io/v2/customers/savecustomers?correlationId={{correlationId}}'

      --header 'Authorization: {{secret_key}}'

Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
Response structure
json

{

 "body":[

    {

       "_id":"67bef80abf4f31001203db66",

       "name":"customer-3601",

       "phoneNumber":"1223426920",

       "emailAddress":"",

       "customerId":"C-1740568586339",

       "merchantId":"MID-32315-302",

       "customFields":[

          {

             "name":"MemNumber",

             "value":"30771"

          },

          {

             "name":"uniqueId",

             "value":"896530"

          }

       ],

       "createdByUserId":"65e88c7d8930c2001f4103a7",

       "__v":0,

       "createdAt":"2025-02-26T11:16:26.775Z",

       "updatedAt":"2025-02-26T11:16:26.775Z"

    },

    {

       "_id":"67bef80abf4f31001203db67",

       "name":"customer-3602",

       "phoneNumber":"1205511209",

       "emailAddress":"",

       "customerId":"C-1740568586340",

       "merchantId":"MID-32315-302",

       "customFields":[

          {

             "name":"MemNumber",

             "value":"30777"

          },

          {

             "name":"uniqueId",

             "value":"869146"

          }

       ],

       "createdByUserId":"65e88c7d8930c2001f4103a7",

       "__v":0,

       "createdAt":"2025-02-26T11:16:26.776Z",

       "updatedAt":"2025-02-26T11:16:26.776Z"

    },

    {

       "_id":"67bef80abf4f31001203db68",

       "name":"customer-3603",

       "phoneNumber":"1222522028",

       "emailAddress":"",

       "customerId":"C-1740568586341",

       "merchantId":"MID-32315-302",

       "customFields":[

          {

             "name":"MemNumber",

             "value":"30778"

          },

          {

             "name":"uniqueId",

             "value":"564825"

          }

       ],

       "createdByUserId":"65e88c7d8930c2001f4103a7",

       "__v":0,

       "createdAt":"2025-02-26T11:16:26.776Z",

       "updatedAt":"2025-02-26T11:16:26.776Z"

    }

 ],

 "message":"success"

}

This two-step approach ensures data integrity by separating validation from the actual import process.
Setup a webhook
What are webhooks

Webhooks refer to a combination of elements that collectively create a notification and reaction system within a larger integration. Metaphorically, webhooks are like a phone number that Kashier calls to notify you of activity in your Kashier account. The activity could be a successful transaction. The webhook endpoint is the person answering that call, who takes action based upon the specific information it receives. Non-metaphorically, the webhook endpoint is just more code on your server, which could be written in Ruby, PHP, Node.js, or any other language. The webhook endpoint has an associated URL (e.g., https://example.com/webhooks). The Kashier notifications are Payment and Refund Event objects. This Event object contains all the relevant information about the transaction that just happened, including the data associated with that event. The webhook endpoint uses the event details to take any required actions. Webhooks can also be used to provide state and API responses to services or systems that use Kashier data for things like replication, analytics, or alerting.
Build a webhook endpoint

Learn how to set up and deploy a webhook to listen for events from Kashier. Use webhooks for post-payment commerce events such as sending custom email receipts, fulfilling orders, or updating your database.
Step 1: Set up an endpoint

Set up your webhook by passing your webhook URL to Payment UI and Kashier API.
Step 2: Create a webhook endpoint on your server.

A webhook is an endpoint on your server that receives requests from Kashier, notifying you about payment and refund events that happen on your account. Add a new endpoint to your server and make sure it's publicly accessible so we can send unauthenticated POST requests.
Read the event data

Kashier sends the event data in the request body. Each event is structured as an Event object with a payload that contains transaction details.

    pay

    refund

    authorize

    void

    capture

json

{

  "event": "pay",

  "data": {

      "merchantOrderId": "1642935044835",

      "kashierOrderId": "efb3d440-e3bf-4c86-b98e-c7bb1cbbcca1",

      "orderReference": "TEST-ORD-33581",

      "transactionId": "TX-249893122",

      "status": "SUCCESS",

      "method": "card",

      "creationDate": "2022-01-23T10:50:54.261Z",

      "amount": 11334,

      "currency": "EGP",

      "card": {

      "cardInfo": {

          "cardHolderName": "John Doe",

          "cardBrand": "Mastercard",

          "maskedCard": "511111******1118"

      },

      "merchant": { "merchantRedirectURL": "http://localhost:9000/callback" },

      "amount": 11334,

      "currency": "EGP"

      },

      "metaData": { "time": "2022-01-23T10:50:52.562Z" },

      "sourceOfFunds": {

      "cardInfo": {

          "maskedCard": "511111******1118",

          "cardBrand": "Mastercard",

          "cardHash": "b506253054c1bd027e272d6f9bf78cdb5087d4c7e56f5c2be7a45361ea274b1c",

          "expiryYear": "06",

          "expiryMonth": "22",

          "cardHolderName": "John Doe",

          "ccvToken": "02c989be-456a-451a-aab4-bebab8a8189d",

          "cardDataToken": "796f2c37-1dc8-473e-a4c3-44905b21fda0"

      },

      "3DSecure": { "processACSRedirectURL": "https://test-iframe.payformance.io/v2/3ds" }

      },

      "transactionResponseCode": "00",

      "transactionResponseMessage": { "en": "Approved", "ar": "تمت الموافقة" },

      "channel": "online | e-commerce",

      "merchantDetails": {

      "MCC": "1731",

      "businessIndustry": "tourism_hotels",

      "merchantId": "MID-24-989",

      "storeName": "Test-Kashier"

      },

      "signatureKeys": [

      "amount",

      "channel",

      "currency",

      "kashierOrderId",

      "merchantOrderId",

      "method",

      "orderReference",

      "status",

      "transactionId",

      "transactionResponseCode"

      ],

      "platform": {}

  }

}

You can reconcile your orders by passing the merchantOrderId key to Kashier. Learn more about order reconciliation
Responding to an event

You should respond to an event with a 200 OK. We consider this an acknowledgement by your application. If your application responds with any status outside of the 2xx range, we will consider it unacknowledged and will continue to send it every 5 minutes for 15 minutes, then send it again every 8 hours for 24 hours. You don't need to send a request body or any other parameters as it would be discarded—we only pay attention to the status code. If your application is likely to start a long-running task in response to the event, Kashier may timeout while waiting for the response and will ultimately consider the event unacknowledged, queuing it to be retried later. You can mitigate duplicity by having your application respond immediately with a 200 before it goes on to perform the rest of the task.
Signature

Kashier uses hashing to ensure that the connection shared between your server and Kashier over the network has not been tampered with. We use SHA256 hashing to ensure the safety of transaction data. To generate the signature for this model, you should order only the elements of the signatureKeys array in the data payload alphabetically. Elements of the signatureKeys array represent the keys of the data object, and you use them to calculate the HMAC Signature. So, you should select those keys and their values from the received data object. After that, you should generate the signature payload like below. amount=1&channel=online%20%7C%20e-commerce &currency=EGP&kashierOrderId=9ad06b17-755b-4e21-9774-aff3e2726ac9&merchantOrderId=1653481557813 &method=card&orderReference=TEST-ORD-38855&status=SUCCESS&transactionId=TX-249893963&transactionResponseCode=00 Now you can hash the signature payload using the Payment API key and then compare both signature values: the one you received with the sent request from Kashier in the request headers associated with the key called x-kashier-signature and the one you generated from this request. If both are equal, you can safely save this data and use it in your system. See examples

HINT: You must use the Payment API Key that you used to create the Payment Hash. You can find the Payment API Key in your dashboard under Integrations Section.
Ensure that only the values of the keys are URL-encoded, not the entire string. This means each value should be properly encoded before concatenating the key-value pairs to form the signature payload.
javascript

  const app = require('express')();

  // Use body-parser to retrieve the raw body as a buffer

  const bodyParser = require('body-parser');

  const crypto = require('crypto');

  const queryString = require('query-string');

  const _ = require('underscore');

  router.post('/', (req, res) => {

      const { data, event } = req.body;

      data.signatureKeys.sort();

      const
Registering a Webhook URL in Kashier

Kashier provides two methods for merchants to register a webhook URL, allowing them to receive real-time notifications for transaction events. Merchants can choose between:

    Registering a webhook URL once and storing it in Kashier’s system.

    Providing a webhook URL dynamically with each API request.

Below is a detailed explanation of both approaches, along with their advantages and use cases.
Saving the Webhook URL in Kashier’s System

Merchants can register a webhook URL once via an API endpoint (e.g., /merchant?action=webhook&operation=updatemerchantuser). Kashier stores this URL and automatically sends notifications for all relevant events.

    No need to specify the webhook URL in every API request.

    Ideal for merchants using a single, fixed endpoint for all transactions.

Use Case: A business that wants all payment notifications sent to one location without extra configuration.
Endpoint	Value
URL	https://test-api.kashier.io/merchant?action=webhook&operation=updatemerchantuser
URL	https://api.kashier.io/merchant?action=webhook&operation=updatemerchantuser
Method	PUT
Parameters
Parameter	Type	Description	Required
action	Query Parameter	The action you want; in this case, it is webhook	True
operation	Query Parameter	The operation you want; in this case, it is updatemerchantuser	True
Headers
Key	Description
Authorization	
The Authorization is a secret key used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
curl

curl -X 'PUT' 'https://test-api.kashier.io/merchant?action=webhook&operation=updatemerchantuser'

  -H 'Authorization: {{secret_key}}'

  -H 'accept: application/json'

  -d '{

      "MID":"MID-XXXX-XXX" ,

      "webhookUrl":"https://webhook.com/7a5c4030-a5b1-4233-b9a2-d21ed5c22e63"

  }'

  

Body Description
Endpoint	Value
MID	Your merchant ID
webhookUrl	Webhook url on your application
Response structure
json

{

  "status": 200,

  "body": {

      "_id": "5f5ddc06e5b69000180ef81c",

      "merchantPayformanceId": "MID-1902-526",

      "webhook": {

          "isEnabled": true,

          "_id": "64bfe2a34685e900136d7f94",

          "url": "https://webhook.com/7a5c4030-a5b1-4233-b9a2-d21ed5c22e63",

          "apiKey": "gV8M2FvsWzyrUic1DlbSmG0thXX88PC8XGj5lc4P8CHVDcEXcIgH7PhoVds7CTbe",

          "MID": "MID-1902-526"

      }

  }

}

Providing a Webhook URL in API Requests

Merchants can specify a webhook URL dynamically in each API request. Kashier will send event notifications to the provided URL for that transaction only.

    Allows different webhook URLs per transaction.

    Useful for platforms managing multiple merchants or handling various transaction types.

Use Case: A payment processor routing webhooks to different vendors based on the transaction.

If both methods are used together, Kashier will send webhook notifications to both the registered webhook URL and the one provided in the API request. This allows merchants to maintain a default webhook while also handling specific transactions separately.
Payment Sessions

Kashier's Payment Sessions make transactions more secure and efficient. With a simple API call, you can create payments without exposing sensitive data in query strings. Plus, session history tracking lets you monitor every action in real time.
Create payment session
Endpoint	Value
TEST-URL	https://test-api.kashier.io/v3/payment/sessions
LIVE-URL	https://api.kashier.io/v3/payment/sessions
Method	POST
curl

curl --location 'https://api.kashier.io/v3/payment/sessions'

--header 'Authorization: {{secret_key}}' 

--header 'api-key: {{api_key}}' 

--header 'Content-Type: application/json'

--data '{

  "expireAt": "2025-01-28T17:27:32.359Z",

  "maxFailureAttempts": 3,

  "paymentType": "credit",

  "amount": "1.00",

  "currency": "EGP",

  "order": "8f64saf6sa4",

  "merchantRedirect": "https://example.com/redirect",

  "display": "en",

  "type": "one-time",

  "allowedMethods": "card,wallet",

  "redirectMethod": null,

  "iframeBackgroundColor": "#FFFFFF",

  "metaData": {

      "customKey": "customValue",

      "displayNotes": {"key": "value"}

  },

  "merchantId": "MID-XXXX-XXX",

  "failureRedirect": false,

  "brandColor": "#FF5733",

  "defaultMethod": "card",

  "description": "Payment for order ORD123456",

  "manualCapture": false,

  "customer": {

      "email": "john@gmail.com",

      "reference": "894321"

  },

  "saveCard": "optional",

  "retrieveSavedCard": true,

  "interactionSource": "ECOMMERCE",

  "enable3DS": true,

  "serverWebhook": "https://your_webhook_url",

  "notes": "Special handling required"

}'

Headers
Key	Description
Authorization	
The Authorization is a secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
api-key	
You can obtain your api-key from the merchant dashboard under the Integrations section. Please note that the API key is different for the live and test environments, so make sure to use the correct one for each.
Body Description
Parameter	Description	Required
expireAt (string)	When the payment session expires.	TRUE
maxFailureAttempts (integer)	Maximum number of payment attempts.	TRUE
amount (string)	Order amount, e.g., `100`.	TRUE
currency (string)	Order currency, e.g., `EGP`.	TRUE
orderId (string)	Unique order identifier.	TRUE
merchantId (string)	Merchant account number or merchant ID, e.g., `MID-123-123`.	TRUE
mode (string)	
Mode of operation test or live, e.g., `mode="test"`.
	TRUE
metaData (string)	Order metadata must be an encoded `JSON` string. Pass it through `JSON.stringify()` and `encodeURIComponent()`.	FALSE
description (string)	Order description; must be less than 120 characters.	FALSE
allowedMethods (string)	
Defines allowed payment methods. Default: `card, bank_installments, wallet, fawry`.
	FALSE
metaData.displayNote	
It is an object that key:value pair "metaData": {"customKey": "customValue","displayNotes": {"key": "value"}}, The note will be displayed on the PaymentUI screen.
	FALSE
defaultMethod (string)	
To determine which method you want PaymentUI to open on it, By default PaymentUI opens on card method. defaultMethod accept the following pattern "method,provider/abbreviation". Example, you want PaymentUI to open on installment method, so defaultMethod value should be bank_installments. But if you want to open PaymentUI on certian instalment plans of NBE bank the value of defaultMethod should be bank_installments,NBE.
	FALSE
merchantRedirect (string)	
merchantRedirect should be "URI encoded. Learn more about Redirect urlencode(https://www.your_website.com/redirect)
	TRUE
serverWebhook (string)	
Pass an endpoint to receive server-to-server notification on your application is as easy as creating a new page that accepts unauthenticated POST requests. The event object is sent as JSON in the request body. Webhook
	FALSE
redirectMethod (string)	
The Redirection method after payment, using get or post formdata in case of Redirection, Default method is get, ex:- redirectMethod="post"
	FALSE
failureRedirect (string)	
To choose to redirect after first payment failure or not. Its value is TRUE OR FALSE, Default value is TRUE
	FALSE
paymentRequestId (string)	Use this to link the transaction to its origin.	FALSE
connectedAccount (string)	
Using in case of make a payments on behalf of your Connected Account by passing Sub Merchant/Connected Account Merchant Id to connectedAccount attribute. connectedAccount="MID-452-644"
	FALSE
type (string)	
Defines the type of Kashier origin. Default: `external`.
	TRUE
brandColor (string)	
Specifies branding color using a hex or rgba value. Default: `rgba(45, 164, 78, 0.9)`.
	FALSE
display (string)	
Specifies the display language of the I-frame. Options: `ar` or `en`.
	TRUE
manualCapture (bool)	`TRUE`: Authorize first, then capture/release. `FALSE`: Direct capture without authorization.	FALSE
customer (string)	
it is an object that contains the customer information.Please note that it should include customer.reference which will be used to link merchant's customer with the payment's customer. and it only should be included when saveCard is optional or forced "customer": {"email": "john@gmail.com ","reference": "65489463"}
	FALSE
saveCard (string)	Defines if card information is saved. Options: `optional` or `forced`.	FALSE
interactionSource (string)	Must be `MOTO` or `ECOMMERCE` when using a token or saving a card for repeat payments.	FALSE
enable3DS (bool)	`TRUE`: Enables 3DS for saved card payments. `FALSE`: Disables 3DS.	FALSE
notes (string)	Add any additional information about this payment. This could include special instructions, or context for the recipient.	FALSE
Response Structure
json

{

 "status":"CREATED",

 "failureAttempts":0,

 "capturedAmount":0,

 "refundedAmount":0,

 "_id":"67adc07584f10c00121f6739",

 "merchantId":"MID-XXXX-XXXX",

 "expireAt":"2025-01-28T17:27:32.359Z",

 "maxFailureAttempts":3,

 "paymentParams":{

    "display":"en",

    "paymentType":"credit",

    "amount":"1.00",

    "currency":"EGP",

    "order":"as8f64a5",

    "merchantRedirect":"https://example.com/redirect",

    "type":"one-time",

    "allowedMethods":"card,wallet",

    "redirectMethod":null,

    "iframeBackgroundColor":"#FFFFFF",

    "metaData":{

       "customKey":"customValue",

       "displayNotes":{

          "key":"value",

       }

    },

    "failureRedirect":false,

    "brandColor":"#FF5733",

    "defaultMethod":"card",

    "description":"Payment for order ORD123456",

    "manualCapture":false,

    "customer":{

       "email":"john@gmail.com",

       "reference":"894321"

    },

    "saveCard":"optional",

    "retrieveSavedCard":true,

    "interactionSource":"ECOMMERCE",

    "enable3DS":true,

    "serverWebhook":"https://your_webhook_url",

    "notes":"Special handling required",

    "hash":"3a657fb8e653c024a4abdd31b084082c8bbd4d9438f98451ca42a4abeb49766d",

    "storeName":"Demo",

    "store":"Demo"

 },

 "apiKey":"{{merchant_api_key}}",

 "history":[

    {

       "status":"CREATED",

       "date":"2025-02-13T09:50:45.360Z"

    }

 ],

 "webhookNotifications":[],

 "createdAt":"2025-02-13T09:50:45.363Z",

 "updatedAt":"2025-02-13T09:50:45.363Z",

 "__v":0,

 "sessionUrl":"https://payments.kashier.io/session/67adc07584f10c00121f6739?mode=test"

}

Note: sessionUrl is the URL that will be used to redirect the customer to the payment page. you can use it as src attribute in a link or iframe.
html

<iframe src="https://payments.kashier.io/session/67adc07584f10c00121f6739?mode=test"></iframe>

Get payment session
Endpoint	Value
TEST-URL	https://test-api.kashier.io/v3/payment/sessions/:sessionId/payment
LIVE-URL	https://api.kashier.io/v3/payment/sessions/:sessionId/payment
Method	GET
curl

curl --location 'https://test-api.kashier.io/v3/payment/sessions/:sessionId/payment' 

  --header 'Authorization: {{secret_key}}'

Headers
Key	Description
Authorization	
The Authorization is a secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
Response Structure
json

{

 "message":"success",

 "data":{

    "sessionId":"67ada35e9d5266001295b153",

    "status":"PENDING",

    "createdAt":"2025-02-13T07:46:38.018Z",

    "updatedAt":"2025-02-13T09:57:23.780Z",

    "merchantId":"MID-XXXX-XXXX",

    "merchantOrderId":"testOrder123",

    "amount":"1.00",

    "currency":"EGP",

    "method":"card",

    "orderId":"NA",

    "paymentChannel":"ONLINE",

    "rfsDate":"NA",

    "lastTransactionType":"NA",

    "issuerAuthorizationCode":"NA",

    "metaData":{

       "customKey":"customValue",

       "displayNotes":{

          "key":"value",

       }

    },

    "customer":{

       "email":"john@gmail.com",

       "reference":"894321"

    },

    "history":[

      {

          "status":"OPENED",

          "date":"2025-02-13T09:57:23.783Z"

      },

    ]

 }

}

Response Description
Parameter	Description	Required
sessionId (string)	A unique identifier for the payment session.	TRUE
status (integer)	The current status of the payment session (e.g., 'PENDING').	TRUE
createdAt (string)	(string, ISO 8601 timestamp) – The date and time when the session was created.	TRUE
updatedAt (string)	(string, ISO 8601 timestamp) – The date and time when the session was updated.	TRUE
merchantId (string)	The unique identifier of the merchant initiating the session.	TRUE
merchantOrderId (string)	The merchant's custom order reference.	TRUE
amount (string)	The payment amount in the specified currency.	TRUE
currency (string)	The currency of the payment (e.g., "EGP").	TRUE
method (string)	The payment method used (e.g., 'card').	FALSE
orderId (string)	The unique order identifier (may be "NA" if not applicable).	FALSE
paymentChannel (string)	The payment channel used (e.g., "ONLINE").	FALSE
rfsDate	Reserved for future settlement date (may be "NA" if not applicable).	FALSE
lastTransactionType (string)	The type of the last transaction (may be "NA" if not applicable).	FALSE
issuerAuthorizationCode (string)	The authorization code from the card issuer (may be "NA" if not applicable).	TRUE
metaData (string)	Contains custom metadata related to the session.	FALSE
metaData.displayNotes (string)	A nested object for additional display notes. it is a sample key-value pair for display notes.	FALSE
customer (string)	
it is an object that contains the customer information.Please note that it should include customer.reference which will be used to link merchant's customer with the payment's customer. and it only should be included when saveCard is optional or forced "customer": {"email": "john@gmail.com ","reference": "65489463"}
	FALSE
history (string)	A list of status changes and actions taken on the session.	FALSE
history.status (string)	The action performed on the session (e.g., "OPENED")	FALSE
history.date	The timestamp of the action. FALSE
Kashier Apple Pay Integration Documentation
Overview

The Kashier Apple Pay integration allows merchants to offer Apple Pay as a payment method directly on their websites. This integration provides a seamless checkout experience for customers using Apple devices, enhancing conversion rates and user satisfaction.
Prerequisites

Before implementing the Kashier Apple Pay integration, ensure you have:

    A website with HTTPS enabled

    Providing the website domain for kashier's team in order to verifiy it with Apple

    The Kashier SDK script

Step 1: Domain Registration

Provide your website domain to Kashier support team for certification with Apple.
Step 2: Certificate Installation

After receiving the Apple Pay certificate from Kashier:

    Save the certificate file as apple-developer-merchantid-domain-association.txt

    Create a .well-known directory in your web server's root directory

    Upload the certificate file to this directory

    Ensure the file is accessible at: https://your-domain.com/.well-known/apple-developer-merchantid-domain-association.txt

Implementation

After receiving the Apple Pay certificate from Kashier:
Basic Integration

Add the following code to your checkout page:
html

<!-- Apple Pay Button Container --> 

<div id="kashier-sdk-id"></div>


  <!-- Optional Success Response Container --> 

<div id="kashier-success-id"></div>


<!-- Optional Failure Response Container --> 

<div id="kashier-failure-id"></div>


<!-- Kashier SDK Script -->

<script src="https://payments.kashier.io/kashier-sdk.js"></script>

<!-- Initialization Script -->

<script>

  kashierSDK.load({

      data: {

          mode: 'test',  // Use 'live' for production

          sessionId: "YOUR_SESSION_ID"

      },

      onSuccess: (response) => console.log(response),

      onFailure: (error) => console.log(error),

      locale: 'en',

  });

</script>

HTML Elements
Element ID	Required	Description
kashier-sdk-id	Yes	Container where the Apple Pay button will be rendered
kashier-success-id	Yes	Optional container for displaying successful payment information
kashier-failure-id	Yes	Optional container for displaying payment failure information
Configuration Options

The kashierSDK.load() method accepts a configuration object with the following properties:
Required Parameters
Parameter	Type	Description
data.mode	String	Environment mode: 'test' or 'live'
data.sessionId	String	
Unique payment session identifier provided by Kashier payment session creation api Payment Sessions
Optional Parameters
Parameter	Type	Description
locale	String	Language for the Apple Pay button: `'en'` (English) or `'ar'` (Arabic)
onSuccess	Function	Callback function that executes after successful payment completion
onFailure	Function	Callback function that executes after payment failure
Support

For technical support, contact Kashier support at:
- Email: techsupport@kashier.io
Kashier Transactions API Reference

The Kashier Transactions API provides endpoints for retrieving transaction data and exporting transaction batch data. These APIs enable merchants to monitor their transactions efficiently.
Get all transactions

This API endpoint allows merchants to retrieve a list of transaction records based on multiple optional filter parameters, such as currency, amount, status, channel, etc. The data can be paginated, sorted, and searched.
Endpoint	Value
LIVE-URL	https://api.kashier.io/v2/aggregator/transactions
Method	GET
TEST-URL	https://test-api.kashier.io/v2/aggregator/transactions
Method	GET
Query Parameters
Key	Value
currency	ISO 4217 currency code (e.g., EGP, USD).
sortBy	Field name to sort by (e.g., amount, date, etc.). Leave empty for default.
sortType	Sorting direction: 1 = ascending, -1 = descending.
limit	Number of records per page.
page	Page number
status	Filter by transaction status [approved, rejected, unknown]
search	keyword for trxId or merchant orderId to filter with
amountFrom	Minimum transaction amount.
amountTo	Maximum transaction amount.
channel	Payment channel [online, pos]
type	Transaction type [payment, refund]
method	Payment method [card, wallet, valu, octo, souhoola]
curl

curl --location 'https://test-api.kashier.io/v2/aggregator/transactions?currency=EGP&sortBy=&sortType=-1&limit=20&status=&page=1&search=&amountFrom=&amountTo=&channel=&type=&method=' 

  --header 'Authorization: {{secret_key}}' 


Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
Response structure
javascript

{

  "body": [

      {

          "_id": "688f2b051d65c20012aa314a",

          "isPOSPortalRefund": false,

          "createdAt": "2025-08-03T09:25:25.557Z",

          "merchantId": "MID-24358-575",

          "storeName": "TEST-Demo",

          "orderReference": "TEST-ORD-193402001",

          "merchantOrderId": "7_1754213106",

          "totalCapturedAmount": 105,

          "totalRefundedAmount": 0,

          "totalAuthorizedAmount": "105",

          "method": "card",

          "sourceOfFunds": {

              "cardInfo": {

                  "maskedCard": "512345******2346",

                  "cardBrand": "Mastercard",

                  "cardHolderName": "John Doe",

                  "cardDataToken": "3cd66a8b-b5e2-44c2-a753-d3ad069ff2dd",

                  "agreement": null

              }

          },

          "paymentAgreement": "regular",

          "provider": "mpgs",

          "status": "Approved",

          "transactionId": "TX-243585751279",

          "targetedTransaction": "TX-243585751277",

          "targetedTransactionOperation": "3dsecure_verify",

          "id": "00916dc7-7a3a-4875-af44-118bc678378b",

          "channel": "online | e-commerce",

          "type": "PAYMENT",

          "currency": "EGP",

          "lastStatus": "CAPTURED",

          "amount": 105,

          "isVoided": false,

          "isCancelled": false,

          "dateToFilter": "2025-08-03T09:25:24.335Z",

          "date": "2025-08-03T09:25:24.335Z",

          "responseDate": "2025-08-03T09:25:25.459Z",

          "settlementDate": "2025-08-03T09:25:25.459Z",

          "bankValueDate": "2025-08-03T09:25:25.459Z",

          "bankSettlementDate": "2025-08-03T09:25:25.459Z",

          "formattedDate": "2025-08-03",

          "dateTime": "12:25:24",

          "lastModifiedDate": "2025-08-03T09:25:25.494Z",

          "issuer": "card",

          "issuerAuthorizationCode": "119058",

          "transactionResponseCode": "00",

          "transactionResponseMessage": {

              "en": "Approved",

              "ar": "تمت الموافقة"

          },

          "pcc": {

              "operations": [],

              "financial_institution": "qnb",

              "bank_rfs_due_after": 1

          },

          "transactions": [],

          "__v": 0

      }

  ],

  "pagination": {

      "total": 715,

      "page": 1,

      "limit": 1,

      "pages": 715,

      "lastPage": 715

  },

  "message": "The payment transactions has been retreived successfully"

}

Get transaction details

This endpoint allows merchants to retrieve detailed information about a single transaction using its unique reference ID.
Endpoint	Value
LIVE-URL	https://api.kashier.io/v2/aggregator/transactions/:transactionId
Method	GET
TEST-URL	https://test-api.kashier.io/v2/aggregator/transactions/:transactionId
Method	GET
curl

curl --location 'https://test-api.kashier.io/v2/aggregator/transactions/:trxId'

--header 'Authorization: {{secret_key}}'

Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
Response structure
javascript

{

  "body": {

      "transactionId": "TX-243585751279",

      "method": "card",

      "provider": "mpgs",

      "pcc": {

          "rfs_due_after": 1,

          "financial_institution": "qnb"

      },

      "amount": 105,

      "currency": "EGP",

      "paymentChannel": "online | e-commerce",

      "status": "SUCCESS",

      "paymentStatus": "SUCCESS",

      "date": "2025-08-03T09:25:24.335Z",

      "trxType": "payment",

      "totalCapturedAmount": 105,

      "totalRefundedAmount": 0,

      "merchantOrderId": "7_1754213106",

      "metaData": {

          "kashier payment UI version": "V3",

          "referral url": "http://localhost/",

          "termsAndConditions": {

              "ip": "41.35.216.58"

          },

          "merchantWebhook": "https://webhook.site/b607673d-c9a6-493c-908b-91498acf3014"

      },

      "paymentOrigin": "new_woo_demo",

      "transactionResponseCode": "00",

      "transactionResponseMessage": {

          "en": "Approved",

          "ar": "تمت الموافقة"

      },

      "isReversed": false,

      "isVoided": false,

      "order": {

          "orderReference": "TEST-ORD-193402001",

          "feeTrxAmount": "0.00",

          "feeVatAmount": "0.00",

          "accountType": "PF",

          "orderId": "00916dc7-7a3a-4875-af44-118bc678378b"

      },

      "sourceOfFunds": {

          "maskedCard": "512345******2346",

          "cardBrand": "Mastercard",

          "cardHolderName": "John Doe",

          "cardDataToken": "3cd66a8b-b5e2-44c2-a753-d3ad069ff2dd",

          "expiryYear": "26",

          "expiryMonth": "05",

          "storedOnFile": "NOT_STORED",

          "save": false,

          "agreement": null

      },

      "transactions": [

          {

              "status": "SUCCESS",

              "amount": 105,

              "currency": "EGP",

              "operation": "pay",

              "transactionId": "TX-243585751279",

              "date": "2025-08-03T09:25:24.335Z"

          }

      ]

  },

  "message": "The payment transaction has been retreived successfully"

}

Export transaction batches

This API allows you to export transaction data based on specific filters such as status and date range. It’s typically used for reporting, reconciliation, and data analysis by aggregators or merchants.
Endpoint	Value
LIVE-URL	https://api.kashier.io/v3/payment/export
Method	GET
TEST-URL	https://test-api.kashier.io/v3/payment/export
Method	GET
Query Parameters
Key	Value
status	Filter transactions by status. Example: Approved
startDate	Start of the date range (ISO 8601 format). Example: 2024-10-27T00:00:00.000Z.
endDate	End of the date range (ISO 8601 format). Example: 2024-11-27T23:59:59.999Z.
curl

curl --location 'https://test-api.kashier.io/v3/payment/export?status=Approved&startDate=2024-10-27T00%3A00%3A00.000Z&endDate=2024-11-27T23%3A59%3A59.999Z'

--header 'Accept: application/json, text/plain, */*' 

--header 'Authorization: {{secret_key}}'


Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
Response structure
javascript

{

  "messages": {

      "en": "We're processing your request. Expect to receive an email in just a few minutes",

      "ar": "جاري معالجة طلبك. توقع استلام بريد إلكتروني في غضون دقائق قليلة"

  }

}

Refund

Sometimes, a customer makes a request for their money after a successful transaction. Other times, an order cannot be fulfilled after payment has been made. In either case, you need to consider if you should make a:

    Partial refund

    Full refund

Our RefundAPI allows you to repay your customers in part or fully. You simply make a refund request. Refunds use your available Kashier balance—this doesn’t include any pending balance.
Create a refund

In order to make a refund, you need to make a PUT request to the Refund API, passing the Kashier Order ID and transaction ID as parameters in the URL and including the refund amount in the request body. For partial refunds, you pass an amount field with the request body. It is not permitted for the refund amount to exceed the amount of the original transaction.

In case you are still in the development phase, you will need to call our API using the following testing endpoint API URL
Endpoint	Value
URL	https://test-fep.kashier.io/v3/orders/:orderId
Method	PUT

Meanwhile, whenever you are ready for production, you should use the following production API endpoint URL instead.
Endpoint	Value
URL	https://fep.kashier.io/v3/orders/:orderId
Method	PUT
Parameters
Parameter	Type	Description	Required
orderId	Path Parameter	Kashier Order Id	True
Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization
curl

curl -X 'PUT' 'https://test-fep.kashier.io/orders/:orderId/'

  -H 'Authorization: your_secretKey' -H 'accept: application/json' 

  -H 'Content-Type: application/json'

  -d '{"apiOperation":"REFUND","reason":"any reason","transaction":{"amount": 3,}'

Body structure
bash

curl -X 'PUT' 'https://test-fep.kashier.io/orders/:orderId/' 

  -H 'Authorization: your_secretKey'

  -H 'accept: application/json'

  -H 'Content-Type: application/json' 

  -d '{"apiOperation":"REFUND","reason":"any reason","transaction":{"amount": 3,}'

Body description
Parameter	Description
amount	The amount to be refunded
apiOperation	Should be REFUND to be able to make a refund request
Response structure
json

{

"response": {

  "status": "SUCCESS",

  "gatewayCode": "APPROVED",

  "gatewayMessage": "Payment accepted",

  "transactionResponseCode": "00",

  "transactionResponseMessage": {

    "en": "Approved",

    "ar": "تمت الموافقة"

  },

  "transactionId": "TX-69827599",

  "transactionDate": "2022-04-13T10:44:46.724Z",

  "settlementDate": "2022-04-13",

  "amount": 10,

  "currency": "EGP",

  "operation": "refund",

  "merchantIdentifier": "TESTQNBINHOUSE03",

  "payload": {

    "authorizationResponse": {

      "cardSecurityCodeError": "M",

      "commercialCard": "888",

      "commercialCardIndicator": "3",

      "financialNetworkCode": "777",

      "posData": "1025100006600",

      "posEntryMode": "812",

      "processingCode": "203000",

      "responseCode": "00",

      "stan": "199804",

      "transactionIdentifier": "123456789"

    },

    "gatewayEntryPoint": "WEB_SERVICES_API",

    "merchant": "",

    "order": {

      "amount": 14,

      "chargeback": {

        "amount": 0,

        "currency": "EGP"

      },

      "creationTime": "2022-04-13T10:39:31.655Z",

      "currency": "EGP",

      "id": "93c799ea-ae6c-485c-bf36-a385acbb8c13",

      "lastUpdatedTime": "2022-04-13T10:44:46.764Z",

      "merchantAmount": 14,

      "merchantCategoryCode": "8211",

      "merchantCurrency": "EGP",

      "reference": "6228c89970bbfb001898c9fc",

      "status": "PARTIALLY_REFUNDED",

      "totalAuthorizedAmount": 14,

      "totalCapturedAmount": 14,

      "totalDisbursedAmount": 0,

      "totalRefundedAmount": 10

    },

    "response": {

      "acquirerCode": "00",

      "cardSecurityCode": {

        "acquirerCode": "M",

        "gatewayCode": "MATCH"

      },

      "gatewayCode": "APPROVED"

    },

    "result": "SUCCESS",

    "sourceOfFunds": {

      "provided": {

        "card": {

          "brand": "",

          "expiry": {

            "month": "6",

            "year": "22"

          },

          "fundingMethod": "CREDIT",

          "number": "512345******2346",

          "scheme": "MASTERCARD",

          "storedOnFile": "NOT_STORED"

        }

      },

      "type": "CARD"

    },

    "timeOfLastUpdate": "2022-04-13T10:44:46.764Z",

    "timeOfRecord": "2022-04-13T10:44:46.724Z",

    "transaction": {

      "acquirer": {

        "batch": 20220413,

        "date": "0413",

        "id": "QNBAAIH_S2I",

        "merchantId": "000000079447918",

        "settlementDate": "2022-04-13",

        "timeZone": "+0200",

        "transactionId": "123456789"

      },

      "amount": 10,

      "currency": "EGP",

      "id": "TX-69827599",

      "receipt": "210310200874",

      "source": "INTERNET",

      "stan": "200874",

      "terminal": "80000145",

      "type": "REFUND"

    },

    "version": "62"

  },

  "cardOrderId": "93c799ea-ae6c-485c-bf36-a385acbb8c13",

  "creationDate": "2022-04-13T10:44:46.724Z",

  "orderReference": "TEST-ORD-37089"

},

"messages": {

  "en": "Congratulations! Your refund was successful",

  "ar": "تهانينا! تمت معاملة استرداد الأموال بنجاح"

},

"status": "SUCCESS"

}


Refund status
Status	Description
SUCCESS	Refund has successfully been processed by the processor.
FAILURE	Refund cannot be processed. Your account is credited with the refund amount.
PENDING	Refund initiated, waiting for response from the processor
Maximum refund amount
The refund amount must not be more than the original transaction amount.
Payment Links
How it works

Kashier Payment Links feature enables merchants to collect payments effortlessly without the need for complex integrations. Designed for flexibility and ease of use, this feature allows businesses to generate and share payment links with customers, streamlining transactions in just a few clicks.
Key Features :

    Customer-Specific Payment Links : Create payment links tailored for individual customers, enabling personalized and targeted transactions.

    Bulk Payment Link Creation : Generate multiple payment links at once for selected customers, reducing manual work and accelerating payment collection.

    Optimized Structure : A streamlined and adaptable format that caters to a wide range of B2B use cases.

With Payment Links, businesses can simplify their payment processes while offering a seamless and convenient experience for their customers.
Get all payment links
Endpoint	Value
TEST-URL	https://test-api.kashier.io/v2/payment-link
LIVE-URL	https://api.kashier.io/v2/payment-link
Method	GET
Parameters
Parameter	Type	Description
currency	Path Parameter	filter based on currence (example: EGP)
state	Path Parameter	payment link state
startDueDate	Path Parameter	Start due date
endDueDate	Path Parameter	End due date
startAmountRange	Path Parameter	Start amount range
endAmountRange	Path Parameter	End amount range
startDate	Path Parameter	Start date
endDate	Path Parameter	End date
paymentStatus	Path Parameter	payment state (example: PAID, UNPAID,OVERDUE,EXPIRED)
paymentType	Path Parameter	Payment type (example: FIXED_AMOUNT, ITEMIZED)
search	Path Parameter	Search for a payment link by its id (example:PL-2348668602)
page	Path Parameter	Current page number (used for pagination)
limit	Path Parameter	number of items per page (used for pagination)
Headers
Key	Description
Authorization	
The Authorization is a secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
curl

curl --location 'https://test-api.kashier.io/v2/payment-link?

      currency=EGP&state=&startAmountRange=&endAmountRange=&paymentStatus=paid&search=&page=1&limit=10'

  --header 'Authorization: {{secret_key}}' 

  --header 'Accept: application/json'

Response structure
json

{

  "message":"Payment links retrieved successfully",

  "data":[

      {

          "_id":"67a49c89b0d26b00127c934a",

          "description":"",

          "dueDate":null,

          "isSuspendedPayment":false,

          "currency":"EGP",

          "paymentLinkId":"PL-2348668603",

          "isDeleted":false,

          "merchantId":"MID-23486-686",

          "paymentType":"simple",

          "totalAmount":277,

          "availableAmountForRefund":0,

          "state":"submitted",

          "customerName":"bashar",

          "paymentRequestId":"PR-2348668603",

          "creationDate":"2025-02-06T11:27:05.236Z",

          "merchantInfo":{

              "storeName":"demo"

          },

          "createdByUserId":"67a0b85fbc8100100f70bde0",

          "extraFees":[

              {

                  "name":"اشتراك سنوى مستحق",

                  "flatFee":50,

                  "rate":0

              },

              {

                  "name":"أقساط مستحقة",

                  "flatFee":65,

                  "rate":0

              }

          ],

          "invoiceItems":[],

          "paymentStatus":"paid"

      }

  ],

  "pagination":{

      "page":1,

      "limit":10,

      "total":1,

      "totalPages":1

  }

}

Get payment link details
Endpoint	Value
TEST-URL	https://test-api.kashier.io/v2/payment-link/:paymentLinkId
LIVE-URL	https://api.kashier.io/v2/payment-link/:paymentLinkId
Method	GET
Headers
Key	Description
Authorization	
The Authorization is a secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
curl

curl --location 'https://test-api.kashier.io/v2/payment-link/:paymentLinkId' 

  --header 'Authorization: {{secret_key}}' 

  --header 'Accept: application/json'

Response structure
json

{

 "message":"Payment links retrieved successfully",

 "data":{

    "description":"",

    "paymentStatus":"paid",

    "dueDate":"2024-12-27T21:59:00.000Z",

    "isSuspendedPayment":false,

    "currency":"EGP",

    "paymentLinkId":"PL-2348668602",

    "_id":"67a3647454cfd700129b9424",

    "merchantId":"MID-23486-686",

    "paymentType":"simple",

    "totalAmount":288,

    "state":"submitted",

    "customerName":"ssss",

    "paymentRequestId":"PR-2348668602",

    "creationDate":"2025-02-05T13:15:32.949Z",

    "merchantInfo":{

       "storeName":"demo"

    },

    "createdByUserId":"67a0b85fbc8100100f70bde0",

    "extraFees":[

       {

          "name":"ddd",

          "flatFee":60,

          "rate":0

       },

       {

          "name":"tax",

          "flatFee":0,

          "rate":14

       }

    ],

    "invoiceItems":[

       

    ],

    "isDeleted":false,

    "referenceId":"123ss456",

    "totalAmountWithoutFees":200,

    "customer":null

 },

 "history":{

    "records":[

       {

          "event":"MARKED_AS_PAID",

          "metadata":{

             "timestamp":"2025-02-06T11:25:38.642Z",

             "transactionInfoId":"TX-2348668602",

             "amount":288,

             "currency":"EGP",

             "status":"SUCCESS",

             "customerName":"ssss"

          },

          "stateChanges":{

             "added":{

                "termsAndConditions":null

             },

             "updated":{

                "paymentStatus":{

                   "from":"unpaid",

                   "to":"paid"

                },

                "availableAmountForRefund":{

                   "from":288,

                   "to":0

                }

             },

             "removed":null

          },

          "formattedData":{

             "timestamp":"02/06/2025, 01:25:38 PM",

             "description":" marked the payment link as paid",

             "changes":[

                "added termsAndConditions: null",

                "payment status changed from unpaid to paid"

             ],

             "direction":"ltr",

             "transaction":{

                "timestamp":"2025-02-06T11:25:38.642Z",

                "transactionInfoId":"TX-2348668602",

                "amount":288,

                "currency":"EGP",

                "status":"SUCCESS",

                "customerName":"ssss",

                "message":"ssss paid 288 EGP"

             }

          }

       },

       {

          "event":"CREATED",

          "userInfo":{

             "name":"bashar  samman"

          },

          "metadata":{

             "timestamp":"2025-02-05T13:15:32.962Z",

             "userId":"67a0b85fbc8100100f70bde0",

             "source":"API",

             "channel":"payment_link",

             "createdVia":"web",

             "userAgent":"axios/1.7.9",

             "ipAddress":"::ffff:10.131.0.40"

          },

          "stateChanges":{

             "added":{

                "description":"",

                "paymentStatus":"unpaid",

                "dueDate":"2024-12-27T21:59:00.000Z",

                "isSuspendedPayment":false,

                "currency":"EGP",

                "isBulkCreated":false,

                "isPaymentLink":true,

                "paymentLinkId":"PL-2348668602",

                "isDeleted":false,

                "customer":null,

                "_id":"67a3647454cfd700129b9424",

                "merchantId":"MID-23486-686",

                "paymentType":"simple",

                "totalAmount":288,

                "availableAmountForRefund":288,

                "state":"submitted",

                "customerName":"ssss",

                "paymentRequestId":"PR-2348668602",

                "creationDate":"2025-02-05T13:15:32.949Z",

                "merchantInfo":{

                   "storeName":"demo"

                },

                "createdByUserId":"67a0b85fbc8100100f70bde0",

                "isManualCapture":false,

                "extraFees":[

                   {

                      "name":"ddd",

                      "flatFee":60,

                      "rate":0

                   },

                   {

                      "name":"tax",

                      "flatFee":0,

                      "rate":14

                   }

                ],

                "channel":"web",

                "deviceType":"PostmanRuntime/7.43.0",

                "invoiceItems":[

                   

                ],

                "totalAmountWithoutFees":200,

                "referenceId":"123ss456",

                "invoiceReferenceId":"123ss456"

             },

             "removed":null,

             "updated":null

          },

          "formattedData":{

             "timestamp":"02/05/2025, 03:15:32 PM",

             "description":"bashar  samman created the payment link",

             "changes":[

                "added note: ",

                "added payment status: unpaid",

                "added due date: Fri Dec 27 2024 23:59:00 GMT+0200 (Eastern European Standard Time)",

                "added isSuspendedPayment: false",

                "added currency: EGP",

                "added isBulkCreated: false",

                "added paymentLinkId: PL-2348668602",

                "added isDeleted: false",

                "added customer: null",

                "added _id: 67a3647454cfd700129b9424",

                "added merchantId: MID-23486-686",

                "added payment type: simple",

                "added total amount: 288",

                "added state: submitted",

                "added customer name: ssss",

                "added paymentRequestId: PR-2348668602",

                "added creationDate: Wed Feb 05 2025 15:15:32 GMT+0200 (Eastern European Standard Time)",

                "added merchantInfo: [object Object]",

                "added createdByUserId: 67a0b85fbc8100100f70bde0",

                "added isManualCapture: false",

                "added extra fees: [object Object],[object Object]",

                "added items: ",

                "added total amount without fees: 200",

                "added serial number: 123ss456"

             ],

             "direction":"ltr"

          }

       }

    ]

 }

}

Create a payment link
Endpoint	Value
TEST-URL	https://test-api.kashier.io/v2/payment-link
LIVE-URL	https://api.kashier.io/v2/payment-link
Method	POST
Headers
Key	Description
Authorization	
The Authorization is a secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
curl

curl --location 'https://test-api.kashier.io/v2/payment-link' 

--header 'Content-Type: application/json' 

--header 'Authorization: {{secret_key}}' 

--data '{

  "customer":{

      "name":"John Doe",

  } ,

  "totalAmount": 200,

  "description": "",

  "isManualCapture": false,

  "paymentType": "simple",

  "currency": "EGP",

  "state": "submitted",

  "extraFees": [

          {

              "name": "VAT",

              "flatFee": 0,

              "rate": 5

          },

          {

              "name": "annualFee",

              "flatFee": 500,

              "rate": 0

          }

      ],

   "dueDate":"2024-12-27T21:59:00.000Z",

   "isSuspendedPayment": false ,

   "referenceId":"123ss456" // unique id     

}'

Key	Description
customer.name	The full name of the customer (e.g., 'John Doe')
totalAmount	The total amount of the transaction in the specified currency (e.g., 200 EGP)
description	A text field for additional information or notes about the transaction.
isManualCapture	A boolean flag indicating whether the payment requires manual capture (true) or will be automatically captured (false).
paymentType	Defines the type of payment, e.g., 'simple', which may indicate a standard one-time payment.
currency	The currency in which the payment is made (e.g., 'EGP' for Egyptian Pounds)
state	The current status of the transaction (e.g., 'submitted', meaning the payment has been initiated).
extraFees	
An array of additional charges applied to the transaction, such as taxes or service fees. Each fee contains
* name: The name of the fee (e.g., "VAT" or "annualFee").
* flatFee: A fixed charge amount applied (e.g., 500 for an annual fee).
* rate: A percentage-based fee applied to the total amount (e.g., 5% VAT).
items	
An array of objects representing the products or services included in the transaction. Each item contains:
* description: A text field describing the item (e.g., "gdd").
* unitPrice: The price of a single unit of the item (e.g., 220).
* quantity: The number of units purchased (e.g., 1).
* subTotal: The total cost for this item, calculated as unitPrice × quantity (e.g., 220).
dueDate	The deadline for completing the payment in ISO 8601 format (e.g., '2024-12-27T21:59:00.000Z')
isSuspendedPayment	A boolean flag indicating whether the payment is temporarily suspended (true) or active (false).
referenceId	A unique identifier for tracking the transaction (e.g., '123ss456').
Payment Links Bulk Upload

Bulk uploading payment links consists of two steps:

    Upload the data for review using the /import endpoint.

    Save the data if it is valid using the correlationId returned from the /import step.
        If errors are found in the data, they will be returned for correction.
        If validation passes, the API returns a correlationId.
        The correlationId serves as a reference to your validated data.

Uploading Sheet for Review

First, you need to upload the Excel sheet for review:
Endpoint	Value
TEST-URL	https://test-api.kashier.io/v2/paymentRequest/import?currency=EGP
LIVE-URL	https://api.kashier.io/v2/paymentRequest/import?currency=EGP
Method	POST
Headers
Key	Description
Authorization	
The Authorization is a secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
curl

curl 'https://test-api.kashier.io/v2/paymentRequest/import?currency=EGP' 

-X POST 

-H 'Authorization: {{secret_key}}' 

-H 'Access-Control-Allow-Origin: *' 

-H 'Content-Type: multipart/form-data; boundary=----geckoformboundary9c673decdbea595725978e0df26aa91b' 

--data-binary 

$'------geckoformboundary9c673decdbea595725978e0df26aa91b

Content-Disposition: form-data; name="file"; filename="payment-link-temp-updated.xlsx"

Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet


------geckoformboundary9c673decdbea595725978e0df26aa91b--

' */}

Please note that the Content-Type in the request header must be set to multipart/form-data, since you are uploading an Excel sheet in the request body.
Response structure
javascript

{

 "body":{

    "paymentRequests":[

       {

          "isSuspendedPayment":false,

          "merchantId":"MID-XXXXX-XXX",

          "storeName":"TEST-Demo",

          "invoiceReferenceId":"Abc_123456",

          "paymentType":"professional",

          "totalAmount":1117,

          "availableAmountForRefund":1117,

          "totalAmountWithoutFees":"1050.00",

          "description":"",

          "creationDate":"2025-08-26T10:01:58.991Z",

          "dueDate":null,

          "invoiceItems":[

             {

                "description":"product 1 name",

                "quantity":"3",

                "unitPrice":100,

                "subTotal":"300.00"

             },

             {

                "description":"product 2 name",

                "quantity":"5",

                "unitPrice":150,

                "subTotal":"750.00"

             }

          ],

          "customerName":"Ahmed Mohamed",

          "extraFees":[

             {

                "name":"Fee1 Name",

                "flatFee":2,

                "rate":0

             },

             {

                "name":"Fee 2 name",

                "flatFee":0,

                "rate":3

             },

             {

                "name":"vat",

                "flatFee":2,

                "rate":3

             }

          ],

          "currency":"EGP",

          "state":"submitted",

          "paymentStatus":"unpaid",

          "paymentRequestId":"INV-24358575125",

          "paymentLinkId":"PL-24358575125",

          "merchantInfo":{

             "storeName":"TEST-Demo"

          },

          "createdByUserId":"65e88c7d8930c2001f4103a7",

          "isPaymentLink":true,

          "isBulkCreated":true,

          "referenceId":"Abc_123456",

          "labels":[

             "Label 1",

             " Label 2",

             " Label 3"

          ],

          "errors":null

       }

    ],

    "correlationId":"508cf034-447a-4a14-8154-09b50c14a6c6"

 },

 "message":"Imported successfully"

}

Saving the Uploaded Payment Links

If the uploaded data passes validation during the review step, you can save it to the database using the correlationId returned in the /import response.
Endpoint	Value
TEST-URL	https://test-api.kashier.io/v2/paymentRequest/saveInvoice?correlationId=:correlationId&operation=create
LIVE-URL	https://api.kashier.io/v2/paymentRequest/saveInvoice?correlationId=:correlationId&operation=create
Method	POST
Headers
Key	Description
Authorization	
The Authorization is a secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
curl

curl 'https://test-api.kashier.io/v2/paymentRequest/saveInvoice?correlationId=:correlationId&operation=create' 

-X POST 

-H 'Accept: application/json, text/plain, */*' 

-H 'Authorization: {{secret_key}}' 

--data-raw '{}'

Response structure
javascript

[

 {

    "description":"",

    "paymentStatus":"unpaid",

    "dueDate":null,

    "isSuspendedPayment":false,

    "currency":"EGP",

    "isBulkCreated":true,

    "isPaymentLink":true,

    "isDeleted":false,

    "customer":null,

    "needApproval":false,

    "approvalRequest":null,

    "batchId":null,

    "batchItemId":null,

    "labels":[

       "Label 1",

       " Label 2",

       " Label 3"

    ],

    "_id":"68ad897323a08c00122d984e",

    "merchantId":"MID-XXXXX-XXX",

    "storeName":"TEST-Demo",

    "invoiceReferenceId":"Abc_12345678",

    "paymentType":"professional",

    "totalAmount":1117,

    "availableAmountForRefund":1117,

    "totalAmountWithoutFees":1050,

    "creationDate":"2025-08-26T10:16:19.043Z",

    "invoiceItems":[

       {

          "_id":"68ad897323a08c00122d984f",

          "description":"product 1 name",

          "quantity":3,

          "unitPrice":100,

          "subTotal":300

       },

       {

          "_id":"68ad897323a08c00122d9850",

          "description":"product 2 name",

          "quantity":5,

          "unitPrice":150,

          "subTotal":750

       }

    ],

    "customerName":"Ahmed Mohamed",

    "extraFees":[

       {

          "name":"Fee1 Name",

          "flatFee":2,

          "rate":0

       },

       {

          "name":"Fee 2 name",

          "flatFee":0,

          "rate":3

       },

       {

          "name":"vat",

          "flatFee":2,

          "rate":3

       }

    ],

    "state":"submitted",

    "paymentRequestId":"INV-24358575129",

    "paymentLinkId":"PL-24358575129",

    "merchantInfo":{

       "storeName":"TEST-Demo"

    },

    "createdByUserId":"65e88c7d8930c2001f4103a7",

    "referenceId":"Abc_12345678",

    "transactions":[

       

    ]

 }

]

Update a payment link
Endpoint	Value
TEST-URL	https://test-api.kashier.io/v2/payment-link/paymentLinkId
LIVE-URL	https://api.kashier.io/v2/payment-link/paymentLinkId
Method	PUT
Headers
Key	Description
Authorization	
The Authorization is a secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
curl

curl --location --request PUT 'https://test-api.kashier.io/v2/payment-link/{{paymentLinkId}}' 

  --header 'Authorization: {{secret_key}}' 

  --header 'Content-Type: application/json' 

  --data '{

      "paymentLink":{

          "customer":{

              "name":"John doe"

          },

          "totalAmount": 200,

          "description": "",

          "isManualCapture": false,

          "paymentType": "simple",

          "currency": "EGP",

          "state": "submitted",

          "extraFees": [

              { "name": "tax", "flatFee": 0, "rate": 5 },

              { "name": "taxen", "flatFee": 0, "rate": 10 }

          ]

      }

  }'

Delete a payment link
Endpoint	Value
TEST-URL	https://test-api.kashier.io/v2/payment-link/paymentLinkId
LIVE-URL	https://api.kashier.io/v2/payment-link/paymentLinkId
Method	DELETE
Headers
Key	Description
Authorization	
The Authorization is a secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
curl

curl --location --request DELETE 'https://test-api.kashier.io/v2/payment-link/{{paymentLinkId}}' 

  --header 'Authorization: {{secret_key}}'

Share a payment link
Endpoint	Value
TEST-URL	https://test-api.kashier.io/v2/payment-link/share
LIVE-URL	https://api.kashier.io/v2/payment-link/share
Method	POST
Headers
Key	Description
Authorization	
The Authorization is a secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
curl

curl --location 'https://test-api.kashier.io/v2/payment-link/share' 

--header 'Authorization: {{secret_key}}' 

--header 'Content-Type: application/json'

--data-raw '{

  "operation": "email",// sms, email

  "urlIdentifier": "paymentLinkId",

  "key": "john.doe@gmail.com"

}'

Body Description
Key	Description
operation	Defines the method of sharing the payment link. It can be either 'email' to send via email or 'sms' to send via text message.
urlIdentifier	A unique identifier for the payment link (e.g., 'PL-2435857554'), used to track or reference the specific transaction.
key	The recipient's contact information. If the operation is 'email', this will be an email address (e.g., 'john.doe@gmail.c'). If the operation is 'sms', it will be a phone number.
Response Structure
json

{

  "message": "Payment link email sent succesfully"

}

Export payment links
Endpoint	Value
TEST-URL	https://test-api.kashier.io/v2/payment-link/export
LIVE-URL	https://api.kashier.io/v2/payment-link/export
Method	POST
Headers
Key	Description
Authorization	
The Authorization is a secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
curl

curl --location --request POST 'https://test-api.kashier.io/v2/payment-link/export?limit=20&page=1&sortBy=&sortType=-1&paymentType=all&endDueDate=&startDate=&endDate=&search=&startAmountRange=&endAmountRange=&paymentStatus=&currency=EGP'

--header 'Authorization: {{secret_key}}' 

Parameters
Key	Description
limit	The number of records to retrieve per page (e.g., 20).
page	The current page number for pagination (e.g., 1 for the first page).
sortBy	The field by which the results should be sorted (e.g., transaction date, amount, etc.).
sortType	Defines the sorting order. A value of -1 typically indicates descending order, while 1 would indicate ascending order.
paymentType	Filters results based on the type of payment. 'all' means no filtering, retrieving all payment types.
endDueDate	The latest due date for filtering transactions.
startDate	The start date for filtering transactions based on creation date.
endDate	The end date for filtering transactions based on creation date.
search	A keyword or value used to search transactions (e.g., by customer name, reference ID, etc.).
startAmountRange	The minimum amount for filtering transactions. If empty, no lower limit is applied.
endAmountRange	The maximum amount for filtering transactions. If empty, no upper limit is applied.
paymentStatus	Filters transactions based on their status (e.g., 'pending', 'paid', 'failed', etc.).
currency	The currency used for filtering transactions (e.g., 'EGP' for Egyptian Pounds).
Response Structure
json

{

  "message": "Your request is being processed. You will receive an email shortly."

}

Mark as paid
Endpoint	Value
TEST-URL	https://test-fep.kashier.io/v3/orders
LIVE-URL	https://fep.kashier.io/v3/orders
Method	POST
Headers
Key	Description
Authorization	
The Authorization is a secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
curl

curl --location 'https://test-fep.kashier.io/v3/orders' 

--header 'Authorization: {{secret_key}}' 

--header 'Content-Type: application/json'

--data '

{

 "order":{

    "reference":"67c59e14e626cf0012fdb9de",

    "amount":65,

    "currency":"EGP"

 },

 "origin":{

    "id":"PL-XXXXXXXXXX"

 },

 "apiOperation":"PAY",

 "interactionSource":"ECOMMERCE",

 "paymentMethod":{

    "type":"cash"

 },

 "metaData":{

    "kashierOriginType":"paymentLink",

    "kashierOriginDetails":{

       "name":"",

       "id":"PL-XXXXXXXXXX",

       "customerName":"bashar",

       "createdUserId":"65e88c7d8930c2001f4103a7"

    }

 }

}'

Body Description
Key	Description
order.reference	A unique identifier for the order (e.g., "6773fa351652132156d37f7b").
order.amount	The total amount of the order (e.g., 200).
order.currency	The currency in which the transaction is processed (e.g., 'EGP' for Egyptian Pounds).
origin.id	A unique identifier for the origin of the payment request, such as an invoice number (e.g., "INV-2334424102").
apiOperation	Specifies the operation being performed. 'PAY' indicates that this is a payment request.
interactionSource	Defines where the payment is initiated from. "ECOMMERCE" indicates that the payment is processed online via an e-commerce platform.
paymentMethod	The payment method type (e.g., "cash").
metaData.kashierOriginType	The type of origin associated with the payment (e.g., "paymentLink").
metaData.kashierOriginDetails.id	The unique identifier of the origin (e.g., "PL-2435857557").
metaData.kashierOriginDetails.customerName	The name of the customer associated with this payment (e.g., "John doe")
metaData.kashierOriginDetails.createdUserId	The user ID of the person who created this transaction (e.g., "65e88c7d8930c2001f4103a7").
Response Structure
json

{

 "response":{

    "apiOperation":"PAY",

    "operation":"pay",

    "currency":"EGP",

    "result":"SUCCESS",

    "status":"SUCCESS",

    "authorizationNumber":"",

    "authentication":{

Authorize and Capture

You can use an authorized transaction to hold the amount of the order or service. You can either manually capture a partial or full amount of the order payment. Order amounts can also be released back to customers.
How it works

    You will be notified when the order has been authorized via your dashboard, and in the case of payment UI integration, the Status response will be AUTHORIZED, and the webhook event will be "authorize."

    You can use the manual release or manual capture operations in the endpoint.

Approval is needed. The Authorization Capture feature can be enabled by contacting your account manager or customer success.
Capture

The amount of the order is either captured fully or partially. Capture is done by sending a PUT request with the Order ID OrderId in the URL as parameters, and inserting a transaction ID and amount in the body.

In case you are still in the development phase, you will need to call our API using the following testing endpoint API URL:
Endpoint	Value
URL	https://test-fep.kashier.io/v3/orders/:orderId
Method	PUT

Meanwhile, whenever you are ready for production, you should use the following production API endpoint URL instead:
Endpoint	Value
URL	https://fep.kashier.io/v3/orders/:orderId
Method	PUT
Parameters
Parameter	Type	Description	Required
orderId	Path Parameter	Your Order Id	True
Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
curl

curl -X 'PUT' 'https://test-api.kashier.io/orders/:orderId/'

      -H 'Authorization: your_secretKey' 

      -H 'accept: application/json' 

      -H 'Content-Type: application/json' 

      -d '{ "apiOperation": "CAPTURE", "transaction":{"amount": 3,}}'

Body Structure
json

{

  "apiOperation": "CAPTURE",

  "transaction": { 

      "amount": 3,

  }

}

Body Description
Parameter	Description
amount	The amount to be captured
apiOperation	Should be CAPTURE to make a capture request
You should capture the amount before 7 days or 30 days depending on your configuration.
Response Structure
json

{

 "response":{

     "apiOperation" : "CAPTURE",

     "operation" : "capture",

     "currency" : "EGP",

     "result" : "SUCCESS",

     "status" : "CAPTURED",

     "amount" : 1,

     "certainty" : "ESTIMATED",

    "chargeback" :{},

    "creationTime" : "2023-09-14T11:04:15.460Z",

    "id" : "a08d74e4-aab4-471f-bb73-1e02991b513b",

    "lastUpdatedTime" : "2023-09-14T11:16:51.876Z",

    "merchantAmount" : 1,

    "merchantCategoryCode" : "8211",

    "merchantCurrency" : "EGP",

    "reference" : "1694689438",

    "totalAuthorizedAmount" : 1,

    "totalCapturedAmount" : 1,

    "totalDisbursedAmount" : 0,

    "totalRefundedAmount" : 0,

    "authentication" : {},

    "paymentMethod" : {

      "type" : "card",

      "card" : {

        "maskedCard" : "512345******0008",

        "cardBrand" : "Mastercard",

        "agreement" : null,

        "cardHolderName" : "John Doe",

        "expiryMonth" : "25",

        "expiryYear" : "06",

        "save" : null,

        "number" : "512345******0008",

        "nameOnCard" : "John Doe",

        "expiry" :{

            "month":"25",

          "year" : "06",

        },

        "installments" : {},

     },

     },

    "metaData" : {},

    "merchantId" : "MID-2-670",

    "order" :{

      "amount" : 1,

      "currency" : "EGP",

      "callbackURL" : "https://tester-integration.herokuapp.com/merchant-redirect",

      "systemOrderId" : "a08d74e4-aab4-471f-bb73-1e02991b513b",

    },

    "merchantRedirectUrl" : "https://tester-integration.herokuapp.com/merchant-redirect?paymentStatus=SUCCESS&,cardDataToken=c2ed8287-ae57-484a-a155-8f62f63c126f&maskedCard=512345******0008",

    "apiKeyId" : "6243195989b6bfa3e0286e0e",

    "provider" : "mpgs",

    "method" : "card",

    "creationDate" : "2023-09-14T14:04:14.832Z",

    "orderId" : "a08d74e4-aab4-471f-bb73-1e02991b513b",

    "merchantOrderId" : "1694689438",

    "orderReference" : "TEST-ORD-193343469",

    "paymentType" : "ext-internal-hidden-test",

    "providerType" : "mpgs"

    "fees" : {

      "transaction" : 0,

      "processing" : 0

    },

    "bank" : "qnb",

    "interactionSource" : "ECOMMERCE",

    "transactionId" : "TX-2670193217974",

    "transactionResponseCode" : "00",

    "transactionResponseMessage" : {

      "en" : "Approved",

      "ar" : "تمت الموافقة"

   }

   },

  "transactionId" : "TX-2670193217974",

  "messages" :{

    "en" : "Approved",

    "ar" : "تمت الموافقة"

  },

  "status" : "SUCCESS"

  "provider" : {

    "type" : "mpgs"

    "version" : "68"

 },

 }


Release

The amount of the order is either released fully or partially by sending a PUT request with Order ID OrderId in the URL as parameters, and inserting a transactionId from the authorized transaction and amount in the body.
transactionId (which is returned in the Callback URL, Webhook, and response body)

Release order
Recurring

Recurring payments allow businesses to automate billing by charging customers at regular intervals without requiring manual intervention. This is essential for subscription-based services, memberships, and installment plans, ensuring seamless revenue collection while enhancing customer convenience. With the Recurring Payments Module, merchants can:

    Automate billing cycles (e.g., monthly, quarterly, annually)

    Reduce payment failures with retry mechanisms

    Enhance customer experience with hassle-free payments

    Customize billing schedules to fit business needs

This module integrates smoothly with the Kashier payment gateway, offering a robust API to manage subscription-based transactions securely.
List tokens
Endpoint	Value
TEST-URL	https://test-api.kashier.io/v3/payment/tokenization/tokens?sortType=-1&page=1&limit=20
LIVE-URL	https://api.kashier.io/v3/payment/tokenization/tokens?sortType=-1&page=1&limit=20
Method	GET
Parameters
Parameter	Type	Description
sortType	Path Parameter	used to the sort results (-1->DESC, 1->ASC)
page	Path Parameter	Current page number (used for pagination)
limit	Path Parameter	number of items per page (used for pagination)
Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
curl

curl --location 'https://test-api.kashier.io/v3/payment/tokenization/tokens?sortType=-1&page=1&limit=20' 

     --header 'Authorization: {{secret_key}}'

Response structure
json

{

  "message": "success",

  "data": [

      {

          "cardHolderName": "Hegab",

          "token": "a559ecc6-11a2-431a-b40c-c10df4e7a9df",

          "agreementId": "65d4717c2b2c17002469e463",

          "customerReference": "12345",

          "agreementType": "UNSCHEDULED",

          "agreementExpiry": "N/A",

          "cardNumber": "5123********2346"

      },

      {

          "cardHolderName": "Hussein Mo",

          "token": "efca2dc1-ea90-480b-99ae-00f072fbc516",

          "agreementId": "668bc3b9b2c0fe0024a37af0",

          "customerReference": "12345",

          "agreementType": "UNSCHEDULED",

          "agreementExpiry": "2024-12-13T13:32:05.000Z",

          "cardNumber": "5123********0008"

      },

      {

          "cardHolderName": "TEST",

          "token": "c34faed2-b1e3-4ebf-99ab-992ef2f70d61",

          "agreementId": "66043d39ec69ad0024b9c012",

          "customerReference": "123456",

          "agreementType": "RECURRING",

          "agreementExpiry": "2024-11-14T15:47:29.448Z",

          "cardNumber": "5078********5581"

      }

  ],

  "pagination": {

      "total": 3,

      "limit": 20,

      "page": 1,

      "pages": 1

  }

}

Save token
Endpoint	Value
TEST-URL	https://test-fep.kashier.io/v3/orders
LIVE-URL	https://fep.kashier.io/v3/orders
Method	POST
Headers
Key	Description
Kashier-Hash	
Order hash generated in.
curl

curl --location 'https://test-fep.kashier.io/v3/orders' 

--header 'Kashier-Hash: {{hash}}' 

--data '{

 "apiOperation":"PAY",

 "paymentMethod":{

    "type":"CARD",

    "card":{

       "expiry":{

          "month":"06",

          "year":"25"

       },

       "number":"512345*********8",

       "nameOnCard":"TEST",

       "securityCode":"***",

       "enable3DS":false,

       "save":true,

       "agreement":{

          "type":"UNSCHEDULED"

       }

    }

 },

 "order":{

    "reference":"PM-1742299607246",

    "amount":100,

    "currency":"EGP"

 },

 "shipping":{

    "address":{

       "city":"",

       "company":"",

       "country":"",

       "postcodeZip":"",

       "source":"",

       "stateProvince":"",

       "stateProvinceCode":"",

       "street":"",

       "street2":"",

       "sameAsBilling":true

    },

    "method":"",

    "origin":{

       "postcodeZip":""

    }

 },

 "billing":{

    "address":{

       "city":"",

       "company":"",

       "country":"",

       "postcodeZip":"",

       "source":"",

       "stateProvince":"",

       "stateProvinceCode":"",

       "street":"",

       "street2":""

    }

 },

 "interactionSource":"ECOMMERCE",

 "reconciliation":{

    "webhookUrl":"https://your-call-back-url.com",

    "merchantRedirect":"https://your-call-back-url.com"

 },

 "merchantId":"MID-XXXXX-XXX",

 "timestamp":3,

 "customer":{

    "reference":"12345963"

 }

}'

Body description
Parameter	Description
apiOperation	Specifies the API operation type. 'PAY' indicates a payment request.
paymentMethod	
card: Contains details of the card used for payment.

    expiry: { "month": "06", "year": "25" } → Expiry date of the card (June 2025).
    number:The card number.
    nameOnCard:Name printed on the card.
    securityCode:CVV (Card Verification Value).
    enable3DS:Indicates whether 3D Secure authentication is enabled (set to false, meaning it's not used).
    save:Indicates whether the card should be saved for future transactions.
    agreement:
        type:UNSCHEDULED, Defines the type of recurring payment. "UNSCHEDULED" means payments occur without a fixed schedule (on-demand charges).

order	

    reference: Unique identifier for the order.
    amount:The payment amount (in this case, 100 EGP).
    currency:The currency for the transaction (Egyptian Pound).

shipping	

    address: Unique identifier for the order.
    sameAsBilling:The payment amount (in this case, 100 EGP).
    method: The shipping method
    origin: Contains the origin of the shipment.
        postcodeZip:The postal/ZIP code of the origin.

billing	
Contains billing address details
interactionSource	
Specifies the transaction source (e.g., "ECOMMERCE", "MOTO")
reconciliation	

    webhookUrl: The URL where payment status updates will be sent.
    merchantRedirect:The URL where the customer is redirected after payment.

reconciliation	

    webhookUrl: The URL where payment status updates will be sent.
    merchantRedirect:The URL where the customer is redirected after payment.

merchantId	
Unique identifier for the merchant.
timestamp	
Timestamp of the request.
customer	

    reference: Unique customer identifier.

Response structure
json

{

 "response":{

    "apiOperation":"PAY",

    "operation":"pay",

    "currency":"EGP",

    "result":"SUCCESS",

    "status":"CAPTURED",

    "authorizationNumber":"083626",

    "authenticationStatus":"AUTHENTICATION_NOT_IN_EFFECT",

    "amount":100,

    "creationTime":"2025-03-18T12:06:48.252Z",

    "lastUpdatedTime":"2025-03-18T12:06:48.559Z",

    "merchantCurrency":"EGP",

    "reference":"ade53ad8-6b0a-47e2-8bfa-635ba29f99b5",

    "totalAuthorizedAmount":100,

    "totalCapturedAmount":100,

    "totalDisbursedAmount":0,

    "totalRefundedAmount":0,

    "authentication":{

       

    },

    "paymentMethod":{

       "type":"CARD",

       "card":{

          "cardBrand":"Mastercard",

          "agreement":{

             "type":"UNSCHEDULED",

             "id":"b603fe58-4bf0-4292-b439-984654b43f6b"

          },

          "number":"512345******0008",

          "nameOnCard":"TEST",

          "expiry":{

             "month":"06",

             "year":"25"

          },

          "cardToken":"c954892a-0856-4892-a730-fec485a9eec4"

       }

    },

    "metaData":{

       "termsAndConditions":{

          "ip":"154.177.47.176"

       },

       "merchantWebhook":"https://webhook.site/b6413c2e-4f44-454d-908d-763f7cebeb4e"

    },

    "shipping":{

       "address":{

          "city":"",

          "company":"",

          "country":"",

          "postcodeZip":"",

          "source":"",

          "stateProvince":"",

          "stateProvinceCode":"",

          "street":"",

          "street2":"",

          "sameAsBilling":true

       },

       "method":"",

       "origin":{

          "postcodeZip":""

       }

    },

    "billing":{

       "address":{

          "city":"",

          "company":"",

          "country":"",

          "postcodeZip":"",

          "source":"",

          "stateProvince":"",

          "stateProvinceCode":"",

          "street":"",

          "street2":""

       }

    },

    "customer":{

       "reference":"12345963"

    },

    "timestamp":3,

    "reconciliation":{

       "webhookUrl":"https://your-call-back-url.com",

       "merchantRedirect":"https://your-call-back-url.com?paymentStatus=SUCCESS&cardDataToken=c954892a-0856-4892-a730-fec485a9eec4&maskedCard=512345******0008&merchantOrderId=PM-1742299607246&orderId=ade53ad8-6b0a-47e2-8bfa-635ba29f99b5&cardBrand=Mastercard&orderReference=TEST-ORD-193389004&transactionId=TX-24358575189&amount=100&currency=EGP&mode=test&signature=5832d2b4b0fc78dfd9d104ce4c4efb2e22af8897261e2aac51aaed8b028e1081",

       "redirect":false

    },

    "merchantId":"MID-XXXXX-XXX",

    "order":{

       "amount":100,

       "currency":"EGP",

       "callbackURL":"https://your-call-back-url.com",

       "systemOrderId":"ade53ad8-6b0a-47e2-8bfa-635ba29f99b5",

       "reference":"PM-1742299607246"

    },

    "merchantRedirectUrl":"https://your-call-back-url.com?paymentStatus=SUCCESS&cardDataToken=c954892a-0856-4892-a730-fec485a9eec4&maskedCard=512345******0008&merchantOrderId=PM-1742299607246&orderId=ade53ad8-6b0a-47e2-8bfa-635ba29f99b5&cardBrand=Mastercard&orderReference=TEST-ORD-193389004&transactionId=TX-24358575189&amount=100&currency=EGP&mode=test&signature=5832d2b4b0fc78dfd9d104ce4c4efb2e22af8897261e2aac51aaed8b028e1081",

    "apiKeyId":"xxxxxxxxxxxxxxxxxxxx",

    "method":"card",

    "creationDate":"2025-03-18T14:06:47.530Z",

    "orderId":"ade53ad8-6b0a-47e2-8bfa-635ba29f99b5",

    "provider":"mpgs",

    "merchantOrderId":"PM-1742299607246",

    "orderReference":"TEST-ORD-193389004",

    "interactionSource":"ECOMMERCE",

    "device":{

       "ipAddress":"154.177.47.176"

    },

    "transactionId":"TX-24358575189",

    "transactionResponseCode":"00",

    "transactionResponseMessage":{

       "en":"Approved",

       "ar":"تمت الموافقة"

    }

 },

 "messages":{

    "en":"Approved",

    "ar":"تمت الموافقة"

 },

 "status":"SUCCESS",

 "showCaptcha":false

}

Pay with tokens
Endpoint	Value
TEST-URL	https://test-api.kashier.io/v3/orders
LIVE-URL	https://api.kashier.io/v3/orders
Method	POST
Headers
Key	Description
Kashier-Hash	
Order hash generated in.
curl

curl --location 'https://test-fep.kashier.io/v3/orders' 

--header 'kashier-hash: {{hash}}' 

--header 'Content-Type: application/json' 

--data '{

 "apiOperation":"PAY",

 "paymentMethod":{

    "type":"CARD",

    "card":{

       "agreement":{

          "id":"03c331af-88b5-47ed-be28-6c671e760d5c"

       },

       "enable3DS":false,

       "cardToken":"c3a64de8-c172-40e6-8412-0bb2e2b7e895"

    }

 },

 "order":{

    "reference":"PM-1756736464046963252",

    "amount":100,

    "currency":"EGP"

 },

 "shipping":{

    "address":{

       "city":null,

       "company":null,

       "country":null,

       "postcodeZip":null,

       "source":null,

       "stateProvince":null,

       "stateProvinceCode":null,

       "street":null,

       "street2":null,

       "sameAsBilling":true

    },

    "method":"",

    "origin":{

       "postcodeZip":""

    }

 },

 "billing":{

    "address":{

       "city":null,

       "company":null,

       "country":null,

       "postcodeZip":null,

       "source":null,

       "stateProvince":null,

       "stateProvinceCode":null,

       "street":null,

       "street2":null

    }

 },

 "interactionSource":"CONTAUTH",

 "reconciliation":{

    "webhookUrl":"https://your-call-back-url.com",

    "merchantRedirect":"https://your-call-back-url.com"

 },

 "merchantId":"MID-XXXXX-XXX",

 "timestamp":3,

 "customer":{

    "reference":"12345963852"

 }

}'

Body description
Parameter	Description
apiOperation	Specifies the API operation type. 'PAY' indicates a payment request.
paymentMethod	
card: Contains details of the card used for payment.

    cardToken:The cardToken returned by the save token endpoint.
    enable3DS:Indicates whether 3D Secure authentication is enabled (set to false, meaning it's not used).
    agreement:
        ID: The agreement ID returned by the save token endpoint.

order	

    reference: Unique identifier for the order.
    amount:The payment amount (in this case, 100 EGP).
    currency:The currency for the transaction (Egyptian Pound).

shipping	

    address: Unique identifier for the order.
    sameAsBilling:The payment amount (in this case, 100 EGP).
    method: The shipping method
    origin: Contains the origin of the shipment.
        postcodeZip:The postal/ZIP code of the origin.

billing	
Contains billing address details
interactionSource	
Specifies the transaction source (e.g., "CONTAUTH")
reconciliation	

    webhookUrl: The URL where payment status updates will be sent.
    merchantRedirect:The URL where the customer is redirected after payment.

merchantId	
Unique identifier for the merchant.
timestamp	
Timestamp of the request.
customer	

    reference: Unique customer identifier.

Response structure
json

{

 "response":{

    "apiOperation":"PAY",

    "operation":"pay",

    "currency":"EGP",

    "result":"SUCCESS",

    "status":"CAPTURED",

    "authorizationNumber":"299706",

    "authenticationStatus":"AUTHENTICATION_NOT_IN_EFFECT",

    "amount":100,

    "creationTime":"2024-10-14T12:02:23.117Z",

    "lastUpdatedTime":"2024-10-14T12:02:23.477Z",

    "merchantCurrency":"EGP",

    "reference":"d79d2db7-bda9-44c3-9cac-552118d3d707",

    "totalAuthorizedAmount":100,

    "totalCapturedAmount":100,

    "totalDisbursedAmount":0,

    "totalRefundedAmount":0,

    "authentication":{

       

    },

    "paymentMethod":{

       "type":"CARD",

       "card":{

          "cardBrand":"Mastercard",

          "agreement":{

             "id":"670d0483d847271854387804",

             "pccId":null

          },

          "number":"512345******0008",

          "nameOnCard":"TEST",

          "expiry":{

             "month":"06",

             "year":"25"

          },

          "cardToken":"0fa667f3-eb2f-47ad-b25e-d823bfe2c183"

       }

    },

    "metaData":{

       "merchantWebhook":"https://webhook.site/821dc3de-8880-4240-accd-ef51ed43bd0a"

    },

    "shipping":{

       "address":{

          "city":"",

          "company":"",

          "country":"",

          "postcodeZip":"",

          "source":"",

          "stateProvince":"",

          "stateProvinceCode":"",

          "street":"",

          "street2":"",

          "sameAsBilling":true

       },

       "method":"",

       "origin":{

          "postcodeZip":""

       }

    },

    "billing":{

       "address":{

          "city":"",

          "company":"",

          "country":"",

          "postcodeZip":"",

          "source":"",

          "stateProvince":"",

          "stateProvinceCode":"",

          "street":"",

          "street2":""

       }

    },

    "customer":{

       "reference":"12345"

    },

    "timestamp":3,

    "reconciliation":{

       "webhookUrl":"https://your-call-back-url.com",

       "merchantRedirect":"https://your-call-back-url.com?paymentStatus=SUCCESS&cardDataToken=0fa667f3-eb2f-47ad-b25e-d823bfe2c183&maskedCard=512345******0008&merchantOrderId=PM-1728907342404&orderId=d79d2db7-bda9-44c3-9cac-552118d3d707&cardBrand=Mastercard&orderReference=TEST-ORD-105372&transactionId=TX-14732363300656&amount=100&currency=EGP&mode=test&signature=3bfa59dd2ca4509c8651eaea842554ffae70ece15408ccbafe670e3844f4f66c",

       "redirect":false

    },

    "merchantId":"MID-1473-236",

    "order":{

       "amount":100,

       "currency":"EGP",

       "callbackURL":"https://your-call-back-url.com",

       "systemOrderId":"d79d2db7-bda9-44c3-9cac-552118d3d707",

       "reference":"PM-1728907342404"

    },

    "merchantRedirectUrl":"https://your-call-back-url.com?paymentStatus=SUCCESS&cardDataToken=0fa667f3-eb2f-47ad-b25e-d823bfe2c183&maskedCard=512345******0008&merchantOrderId=PM-1728907342404&orderId=d79d2db7-bda9-44c3-9cac-552118d3d707&cardBrand=Mastercard&orderReference=TEST-ORD-105372&transactionId=TX-14732363300656&amount=100&currency=EGP&mode=test&signature=3bfa59dd2ca4509c8651eaea842554ffae70ece15408ccbafe670e3844f4f66c",

    "apiKeyId":"6459e87930789000137ee1af",

    "method":"card",

    "creationDate":"2024-10-14T14:02:22.525Z",

    "orderId":"d79d2db7-bda9-44c3-9cac-552118d3d707",

    "merchantOrderId":"PM-1728907342404",

    "orderReference":"TEST-ORD-105372",

    "interactionSource":"MOTO",

    "device":{

       "ipAddress":"127.0.0.1"

    },

    "transactionId":"TX-14732363300656",

    "transactionResponseCode":"00",

    "transactionResponseMessage":{

       "en":"Approved",

       "ar":"تمت الموافقة"

    }

 },

 "messages":{

    "en":"Approved",

    "ar":"تمت الموافقة"

 },

 "status":"SUCCESS",

 "showCaptcha":false

}

Bulk charge
Endpoint	Value
TEST-URL	https://test-fep.kashier.io/v3/payment/bulk-charge
LIVE-URL	https://fep.kashier.io/v3/payment/bulk-charge
Method	POST
Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
curl

curl --location 'https://test-api.kashier.io/v3/payment/bulk-charge' 

  --header 'Authorization: {{secret_key}}' 

  --form 'file=@"/home/k/Downloads/tokens_export.xlsx"'

Response structure
json

{

  "message": "success"

}

Bulk charge runner
Endpoint	Value
TEST-URL	https://test-fep.kashier.io/v3/payment/bulk-charge/runner
LIVE-URL	https://fep.kashier.io/v3/payment/bulk-charge/runner
Method	GET
Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
curl

curl --location 'https://test-api.kashier.io/v3/payment/bulk-charge/runner' 

  --header 'Authorization:  {{secret_key}}'

Response structure
json

{

  "message": "success"

}

Export tokens
Endpoint	Value
TEST-URL	https://test-fep.kashier.io/v3/payment/tokenization/tokens/export
LIVE-URL	https://fep.kashier.io/v3/payment/tokenization/tokens/export
Method	GET
Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
curl

curl --location 'https://test-api.kashier.io/v3/payment/tokenization/tokens/export' 

  --header 'Authorization: {{secret_key}}'

Response structure
The response is a file that will be automatically downloaded in your browser.
Delete token
Endpoint	Value
TEST-URL	https://test-fep.kashier.io/v3/payment/tokenization/tokens/:token
LIVE-URL	https://fep.kashier.io/v3/payment/tokenization/tokens/:token
Method	DELETE
Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
curl

curl --location --request DELETE 'https://test-api.kashier.io/v3/payment/tokenization/tokens/:token' 

  --header 'Authorization: {{secret_key}}' 

Response structure
json

{

  "message": "success"

}
Kashier Settlement

The Kashier Settlement API provides endpoints for retrieving settlement win- dows and exporting settlement batch data. These APIs enable merchants to track their settlement transactions efficiently.
Get Settlement Windows

Retrieve a list of settlement windows with optional filtering and sorting.
Endpoint	Value
LIVE-URL	https://api.kashier.io/v3/payment/settlement/windows
Method	GET
This API can only be performed on live data. In testing mode, there are no settlement windows or batches.
Query Parameters
Key	Value
page	current page number
limit	number of records per page
search	it can be used to search for a customer by name, phone number, or email address
sortType	1=>ASCENDING, -1=>DESCENDING
sortBy	sort field
dateFrom	The settlement window date to start search from
dateTo	The settlement window date to end search at
q	Search query
status	The settlement window status, either open or closed
batchDateFrom	Batch start date
batchDateTo	Batch end date
curl

curl --location 'https://test-api.kashier.io/v3/payment/settlement/windows?sortBy=&sortType=-1&limit=20&page=1&q=&dateFrom='

      --header 'Authorization: {{secret_key}}' 

Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
Response structure
javascript

{

      "message": "success",

      "data": [

          {

              "_id": "678dfc69581d6910ca5de5f2",

              "accountId": "your settlement account ID at Kashier",

              "merchantId": "your merchant ID",

              "status": "window status, closed means it's settled and the transactions in it a

              "windowDate": "the date of the settlement window",

              "totalSettlementAmount": "the total amount of the transactions which will be set

              "transactionsCount": "the total count of the transactions which will be settled

              "windowId": "the Kashier ID for this settlement window",

              "batchesCount": "number of batches (each group of transactions could exist in on

              "batchesIds": "the IDs of the batches existing inside the window, separated by c

          }

      ],

      "pagination": {

          "total": 1,

          "limit": 20,

          "page": 1,

          "pages": 1

      }

  }

Export Settlement Batches

Export settlement batch details for a specific settlement window.
Endpoint	Value
LIVE-URL	https://api.kashier.io/v3/payment/settlement/windows/batches/export
Method	GET
This API can only be performed on live data. In testing mode, there are no settlement windows or batches.
Query Parameters
Key	Value
q	Search query
curl

curl --location 'https://test-api.kashier.io/v3/ayment/settlement/windows/batches/export?q=STW-2123288831'

      --header 'Authorization: {{secret_key}}' 

Headers
Key	Description
Authorization	
The Authorization is the secret key that is used to identify the merchant. You can obtain it from Kashier dashboard. Learn more about Authorization.
Response structure

    Status: 200 OK

    Content-Type: application/vnd.ms-excel

    Response: Excel file containing batch data will be downloaded.

Notes

    Ensure that the Authorization header contains a valid secret key.

    Use proper date formats (YYYY-MM-DD) when filtering results.

    The export endpoint returns an Excel file containing batch details.
Void

The amount of the order's transaction is either canceled fully or partially, where you can cancel, either pay, refund, authorize, or capture.
Getting Started

This is done by sending a PUT request with your order ID orderId in the URL as parameters, and inserting a transactionId.
Endpoint	Value
TEST-URL	https://test-fep.kashier.io/v3/orders/:orderId
LIVE-URL	https://fep.kashier.io/v3/orders/:orderId
Method	PUT
Parameters
Parameter	Type	Description	Required
orderId	Path Parameter	Your Order Id	True
Headers
Key	Description
Authorization	
The Authorization is a secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
curl

curl -X 'PUT' 'https://test-fep.kashier.io/orders/:orderId/'

  -H 'Authorization: your_secretKey'

  -H 'accept: application/json'

  -H 'Content-Type: application/json'

  -d '{

      "apiOperation": "VOID",

      "transaction":{

              "amount": 3,

              "targetTransactionId":"TX-1902526801"

          }

  }'

              

Body structure
json

{

  "apiOperation": "VOID",

  "transaction":{

      "amount": 3,

      "targetTransactionId":"TX-1902526801"

  }

}

Body description
Parameter	Description
amount	The amount to be captured
apiOperation	Should be VOID to be able to make a void request
targetTransactionId	
The transaction ID that is returned from the response transactionId
Response structure
json

{

  "response" :  {

    "apiOperation" : "VOID",

    "operation" : "void",

    "currency" : "EGP",

    "result" : "SUCCESS",

    "status" : "CANCELLED",

    "amount" : 1,

    "certainty" : "ESTIMATED",

    "chargeback" :   {

      "amount" : 0,

      "currency" : "EGP"

    },

    "creationTime" : "2023-09-14T13:58:45.411Z",

    "id" : "c4e94e5d-456e-477b-9adf-e13500b03cde",

    "lastUpdatedTime" : "2023-09-14T13:59:42.373Z",

    "merchantAmount" : 1,

    "merchantCategoryCode" : "8211",

    "merchantCurrency" : "EGP",

    "reference" : "1694699921",

    "totalAuthorizedAmount" : 0,

    "totalCapturedAmount" : 0,

    "totalDisbursedAmount" : 0,

    "totalRefundedAmount" : 0,

    "authentication" : {},

    "paymentMethod" :   {

      "type" : "card",

      "card" : {

        "maskedCard" : "512345******0008",

        "cardBrand" : "Mastercard",

        "agreement" : null,

        "cardHolderName" : "John Doe",

        "expiryMonth" : "25",

        "expiryYear" : "06",

        "save" : null,

        "number" : "512345******0008",

        "nameOnCard" : "John Doe",

        "expiry" :   {

          "month" : "25",

          "year" : "06"

        },

        "installments" : {}

      }

    },

    "metaData" :  {

      "amount" : 1,

      "currency" : "EGP",

      "redirectMethod" : "post",

      "id" : 1694699921,

      "auth" : true,

        "ip" : "41.33.72.178"

      },

      "merchantWebhook" : "https://tester-integration.herokuapp.com/invoice-serverWebhook"

    },

    "merchantId" : "MID-2-670",

    "order" : {

      "amount" : 1,

      "currency" : "EGP",

      "callbackURL" : "https://tester-integration.herokuapp.com/merchant-redirect",

      "systemOrderId" : "c4e94e5d-456e-477b-9adf-e13500b03cde"

    },

    "merchantRedirectUrl" : "https://tester-integration.herokuapp.com/merchant-redirect?",

    "apiKeyId" : "6243195989b6bfa3e0286e0e",

    "method" : "card",

    "creationDate" : "2023-09-14T16:58:44.826Z",

    "orderId" : "c4e94e5d-456e-477b-9adf-e13500b03cde",

    "merchantOrderId" : "1694699921",

    "orderReference" : "TEST-ORD-193343485",

    "paymentType" : "ext-internal-hidden-test",

    "providerType" : "mpgs",

    "fees" :   {

      "transaction" : 0,

      "processing" : 0

    },

    "bank" : "qnb",

    "interactionSource" : "ECOMMERCE",

    "device" :  {},

    "transactionId" : "TX-2670193217984",

    "transactionResponseCode" : "00",

    "transactionResponseMessage" :   {

      "en" : "Approved",

      "ar" : "تمت الموافقة"

    },

  "status" : "SUCCESS",

  "provider" :   {

    "type" : "mpgs",

    "version" : "68"

  }

}


Order Reconciliation

Kashier reconciliation is the process of verifying that the electronic payment and refund transactions processed in your system match the transactions reported by Kashier.
Retrieve order details

Kashier enables you to retrieve details of your orders.
Endpoint	Value
TEST URL	https://test-api.kashier.io/v3/payment/orders
LIVE URL	https://api.kashier.io/v3/payment/orders
Method	GET
Parameters
Parameter	Type	Description	Required
merchantOrderId	Query Parameter	Merchant unique order id	true
status	Query Parameter	order status	false
startDate	Query Parameter	start date	false
endDate	Query Parameter	end date	false
Headers
Key	Description
Authorization	
The Authorization is a secret key that is used to identify the merchant. You can obtain it from Kashier's dashboard. Learn more about Authorization.
curl

curl --location 'https://test-api.kashier.io/v3/payment/orders?search={{merchantOrderId}}&status={{status}}&startDate=2025-07-21&endDate=2025-12-23' 

--header 'Authorization: {{secret_key}}' 

Response Structure
json

{

  "status": "SUCCESS",

  "message": "Orders retrieved successfully",

  "data": [

      {

          "_id": "68235607d26af80012b574cf",

          "order": {

              "amount": 11179.51,

              "currency": "EGP",

              "callbackURL": "https://checkouts.kashier.io/en/payment-request/68235534b463b10012cb893c"

          },

          "status": "CAPTURED",

          "isLockedForPaymentProcessing": false,

          "provider": "mpgs",

          "paymentAgreement": "regular",

          "providerReconcilationResults": [],

          "merchantId": "MID-24358-575",

          "merchantDetails": {

              "storeName": "TEST-Demo",

              "MCC": "1111",

              "isLive": true,

              "businessIndustry": "Airline",

              "createdUserId": "65e88c7d8930c2001f4103a7",

              "businessEmail": "demo51@gmail.com",

              "email": "msamman@kashier.io",

              "businessContactInfo": {

                  "addressLine1": "cairo",

                  "addressLine2": "nasr city",

                  "governorate": "EG-C",

                  "zipcode": "12345",

                  "fax": "",

                  "hotlineNumber": "123456",

                  "landlineNumber": "123456"

              },

              "accountType": "PF",

              "subMerchantName": "Demo",

              "merchantIdentifier": "MID-24358-575",

              "tradingName": "Demo",

              "merchantIdentifierBM": "1550000000",

              "businessAddress": "cairo nasr city",

              "apiKey": "6e338e54-7f66-460b-b9fb-ee5cb6022df7",

              "merchantId": "MID-24358-575",

              "webhook": {

                  "MID": "MID-24358-575",

                  "apiKey": "4mluEVvgCmns6sNODL2OLGI5hKLZLgeLmoQSqP9ia8RmPGi27dLRZ7qCo7y1mW2l",

                  "isEnabled": true,

                  "url": "http://webhook_url.com"

              },

              "isTrustedMerchant": false,

              "enableNotEnrolled3DSCaptcha": false

          },

          "date": "2025-05-13T14:24:07.190Z",

          "orderReference": "TEST-ORD-193392644",

          "lastModifiedDate": "2025-05-13T14:24:11.277Z",

          "sessionId": "68235607d26af80012b574c9",

          "orderId": "3e9b9e27-9900-4b17-982e-763f6ffd106b",

          "merchantOrderId": "68235534b463b10012cb893c",

          "totalRefundedAmount": 0,

          "totalCapturedAmount": 11179.51,

          "totalAuthorizedAmount": 11179.51,

          "providerVersion": "68",

          "method": "card",

          "metaData": {

              "kashierOriginType": "paymentLink",

              "kashierOriginDetails": {

                  "name": "page with reqular item",

                  "id": "PL-2435857566",

                  "customerName": "سلمى حسن عبدالله حسن"

              },

              "termsAndConditions": {

                  "time": -3,

                  "ip": "197.37.152.242",

                  "userAgent": {

                      "browser": "Firefox",

                      "version": "138.0"

                  }

              },

              "kashier payment UI version": "V3",

              "referral url": "https://checkouts.kashier.io/",

              "merchantWebhook": "http://webhook_url.com"

          },

          "sourceOfFunds": {

              "cardInfo": {

                  "maskedCard": "512345******2346",

                  "cardBrand": "Mastercard",

                  "cardHolderName": "John Doe",

                  "cardDataToken": "95d75151-8daa-4c89-ad19-2666f2dbec52",

                  "ccvToken": "476a148b-0482-468e-a25d-87687c20d1cb",

                  "expiryYear": "25",

                  "expiryMonth": "06",

                  "storedOnFile": "NOT_STORED",

                  "save": false,

                  "agreement": null

              }

          },

          "paymentOrigin": "PL-2435857566",

          "paymentType": "paymentLink",

          "apiKeyId": "65e88c7df9af6e001361c8c1",

          "apiKeyName": "internal-hidden-test",

          "paymentChannel": "online | e-commerce",

          "originalAmount": "11179.51",

          "authorizationAmount": "11179.51",

          "installmentAmountPerMonth": "0",

          "originDetails": {

              "name": "page with reqular item",

              "id": "PL-2435857566",

              "customerName": "سلمى حسن عبدالله حسن"

          },

          "serverWebhook": "http://test-api-gateway-production.production-nchddmz/v2/payment-link/notifications",

          "transactions": [

              {

                  "feeDetails": {

                      "transaction": 0,

                      "processing": 0

                  },

                  "reconcilation": "NA",

                  "merchantWebhookReconciliation": "NA",

                  "isCurrentlyReconciled": false,

                  "isPF": true,

                  "_id": "68235607d26af80012b574d0",

                  "operation": "3dsecure_verify",

                  "gateWayOperation": "INITIATE_AUTHENTICATION",

                  "transactionId": "TX-24358575398",

                  "amount": 11179.51,

                  "currency": "EGP",

                  "status": "SUCCESS",

                  "feeTrxAmount": 0,

                  "metaData": {

                      "userAgent": "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:138.0) Gecko/20100101 Firefox/138.0"

                  },

                  "apmTraceId": "8ab33a4f6ebf919d28fdcf1ede7ff9b0",

                  "requestDate": "2025-05-13T14:24:07.194Z",

                  "responseDate": "2025-05-13T14:24:07.971Z",

                  "transactionResponseCode": "AUTHENTICATION_IN_PROGRESS",

                  "transactionResponseMessage": {

                      "en": "Authentication in progress",

                      "ar": "المصادقة قيد التقدم"

                  }

              },

              {

                  "feeDetails": {

                      "transaction": 0,

                      "processing": 0

                  },

                  "reconcilation": "NA",

                  "merchantWebhookReconciliation": "NA",

                  "isCurrentlyReconciled": false,

                  "isPF": true,

                  "_id": "68235609d26af80012b574e3",

                  "operation": "authenticate_payer",

                  "gateWayOperation": "AUTHENTICATE_PAYER",

                  "transactionId": "TX-24358575399",

                  "status": "SUCCESS",

                  "amount": 11179.51,

                  "currency": "EGP",

                  "feeTrxAmount": 0,

                  "requestDate": "2025-05-13T14:24:09.604Z",

                  "targetedTransaction": "TX-24358575398",

                  "targetedTransactionOperation": "3dsecure_verify",

                  "apmTraceId": "50e5e86fa5fdd1a5e177a415b0355e98",

                  "responseDate": "2025-05-13T14:24:10.267Z",

                  "transactionResponseCode": "APPROVED",

                  "transactionResponseMessage": {

                      "en": "Approved",

                      "ar": "تمت الموافقة"

                  }

              },

              {

                  "feeDetails": {

                      "transaction": 0,

                      "processing": 0

                  },

                  "reconcilation": "OK",

                  "merchantWebhookReconciliation": "Failed",

                  "isCurrentlyReconciled": false,

                  "isPF": true,

                  "_id": "6823560ad26af80012b574e8",

                  "operation": "pay",

                  "gateWayOperation": "PAY",

                  "transactionId": "TX-24358575400",

                  "status": "SUCCESS",

                  "amount": 11179.51,

                  "currency": "EGP",

                  "feeTrxAmount": 0,

                  "requestDate": "2025-05-13T14:24:10.283Z",

                  "targetedTransaction": "TX-24358575398",

                  "targetedTransactionOperation": "3dsecure_verify",

                  "bankSettlementDate": "2025-05-13T14:24:11.267Z",

                  "bankValueDate": "2025-05-14T07:00:00.000Z",

                  "gatewayTransactionReference": "228001",

                  "gatewayTransactionUniqueKey": "228001#3e9b9e27-9900-4b17-982e-763f6ffd106b",

                  "responseDate": "2025-05-13T14:24:11.267Z",

                  "settlementDate": "2025-05-13T14:24:11.267Z",

                  "transactionResponseCode": "00",

                  "transactionResponseMessage": {

                      "en": "Approved",

                      "ar": "تمت الموافقة"

                  }

              }

          ],

          "apiOperation": null,

          "interChangeRate": "ON_US",

          "createdAt": "2025-05-13T14:24:07.201Z",

          "updatedAt": "2025-05-13T14:24:11.919Z",

          "__v": 0

      },

      {

          "_id": "68235370940bd50012e4e450",

          "order": {

              "amount": 11179.51,

              "currency": "EGP",

              "callbackURL": "https://checkouts.kashier.io/en/payment-request/68221102b463b10012cb80fb"

          },

          "status": "CAPTURED",

          "isLockedForPaymentProcessing": false,

          "provider": "mpgs",

          "paymentAgreement": "regular",

          "providerReconcilationResults": [],

          "merchantId": "MID-24358-575",

          "merchantDetails": {

              "storeName": "TEST-Demo",

              "MCC": "1111",

              "isLive": true,

              "businessIndustry": "Airline",

              "createdUserId": "65e88c7d8930c2001f4103a7",

              "businessEmail": "demo51@gmail.com",

              "email": "msamman@kashier.io",

              "businessContactInfo": {

                  "addressLine1": "cairo",

                  "addressLine2": "nasr city",

                  "governorate": "EG-C",

                  "zipcode": "12345",

                  "fax": "",

                  "hotlineNumber": "123456",

                  "landlineNumber": "123456"

              },

              "accountType": "PF",

              "subMerchantName": "Demo",

              "merchantIdentifier": "MID-24358-575",

              "tradingName": "Demo",

              "merchantIdentifierBM": "1550000000",

              "businessAddress": "cairo nasr city",

              "apiKey": "6e338e54-7f66-460b-b9fb-ee5cb6022df7",

              "merchantId": "MID-24358-575",

              "webhook": {

                  "MID": "MID-24358-575",

                  "apiKey": "4mluEVvgCmns6sNODL2OLGI5hKLZLgeLmoQSqP9ia8RmPGi27dLRZ7qCo7y1mW2l",

                  "isEnabled": true,

                  "url": "http://webhook_url.com"

              },

              "isTrustedMerchant": false,

              "enableNotEnrolled3DSCaptcha": false

          },

          "date": "2025-05-13T14:13:04.956Z",

          "orderReference": "TEST-ORD-193392643",

          "lastModifiedDate": "2025-05-13T14:13:09.603Z",

          "sessionId": "68235370940bd50012e4e44a",

          "orderId": "d4240d56-49b7-44ca-a12d-e46ab1f22ca0",

          "merchantOrderId": "68221102b463b10012cb80fb",

          "totalRefundedAmount": 0,

          "totalCapturedAmount": 11179.51,

          "totalAuthorizedAmount": 11179.51,

          "providerVersion": "68",

          "method": "card",

          "metaData": {

              "kashierOriginType": "paymentLink",

              "kashierOriginDetails": {

                  "name": "page with reqular item",

                  "id": "PL-2435857563",

                  "customerName": "سلمى حسن عبدالله حسن"

              },

              "termsAndConditions": {

                  "time": -3,

                  "ip": "197.37.152.242",

                  "userAgent": {

                      "browser": "Firefox",

                      "version": "138.0"

                  }

              },

              "kashier payment UI version": "V3",

              "referral url": "https://checkouts.kashier.io/",

              "merchantWebhook": "http://webhook_url.com"

          },

          "sourceOfFunds": {

              "cardInfo": {

                  "maskedCard": "512345******2346",

                  "cardBrand": "Mastercard",

                  "cardHolderName": "John Doe",

                  "cardDataToken": "c9024ffb-bb25-4426-b793-954d89f6ff2b",

                  "ccvToken": "c29a5430-7077-41f2-832a-36ced1f1caf2",

                  "expiryYear": "25",

                  "expiryMonth": "06",

                  "storedOnFile": "NOT_STORED",

                  "save": false,

                  "agreement": null

              }

          },

          "paymentOrigin": "PL-2435857563",

          "paymentType": "paymentLink",

          "apiKeyId": "65e88c7df9af6e001361c8c1",

          "apiKeyName": "internal-hidden-test",

          "paymentChannel": "online | e-commerce",

          "originalAmount": "11179.51",

          "authorizationAmount": "11179.51",

          "installmentAmountPerMonth": "0",

          "originDetails": {

              "name": "page with reqular item",

              "id": "PL-2435857563",

              "customerName": "سلمى حسن عبدالله حسن"

          },

          "serverWebhook": "http://test-api-gateway-production.production-nchddmz/v2/payment-link/notifications",

          "transactions": [

              {

                  "feeDetails": {

                      "transaction": 0,

                      "processing": 0

                  },

                  "reconcilation": "NA",

                  "merchantWebhookReconciliation": "NA",

                  "isCurrentlyReconciled": false,

                  "isPF": true,

                  "_id": "68235370940bd50012e4e451",

                  "operation": "3dsecure_verify",

                  "gateWayOperation": "INITIATE_AUTHENTICATION",

                  "transactionId": "TX-24358575395",

                  "amount": 11179.51,

                  "currency": "EGP",

                  "status": "SUCCESS",

                  "feeTrxAmount": 0,

                  "metaData": {

                      "userAgent": "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:138.0) Gecko/20100101 Firefox/138.0"

                  },

                  "apmTraceId": "2ba18c663f73da63d44ba2bda730e382",

                  "requestDate": "2025-05-13T14:13:04.961Z",

                  "responseDate": "2025-05-13T14:13:06.005Z",

                  "transactionResponseCode": "AUTHENTICATION_IN_PROGRESS",

                  "transactionResponseMessage": {

                      "en": "Authentication in progress",

                      "ar": "المصادقة قيد التقدم"

                  }

              },

              {

                  "feeDetails": {

                      "transaction": 0,

                      "processing": 0

                  },

                  "reconcilation": "NA",

                  "merchantWebhookReconciliation": "NA",

                  "isCurrentlyReconciled": false,

                  "isPF": true,

                  "_id": "68235373940bd50012e4e464",

                  "operation": "authenticate_payer",

                  "gateWayOperation": "AUTHENTICATE_PAYER",

                  "transactionId": "TX-24358575396",

                  "status": "SUCCESS",

                  "amount": 11179.51,

                  "currency": "EGP",

                  "feeTrxAmount": 0,

                  "requestDate": "2025-05-13T14:13:07.839Z",

                  "targetedTransaction": "TX-24358575395",

                  "targetedTransactionOperation": "3dsecure_verify",

                  "apmTraceId": "91cbdb5e9d8ae1c70c4c9aebc9ede652",

                  "responseDate": "2025-05-13T14:13:08.572Z",

                  "transactionResponseCode": "APPROVED",

                  "transactionResponseMessage": {

                      "en": "Approved",

                      "ar": "تمت الموافقة"

                  }

              },

              {

                  "feeDetails": {

                      "transaction": 0,

                      "processing": 0

                  },

                  "reconcilation": "OK",

                  "merchantWebhookReconciliation": "Failed",

                  "isCurrentlyReconciled": false,

                  "isPF": true,

                  "_id": "68235374940bd50012e4e469",

                  "operation": "pay",

                  "gateWayOperation": "PAY",

                  "transactionId": "TX-24358575397",

                  "status": "SUCCESS",

                  "amount": 11179.51,

                  "currency": "EGP",

                  "feeTrxAmount": 0,

                  "requestDate": "2025-05-13T14:13:08.585Z",

                  "targetedTransaction": "TX-24358575395",

                  "targetedTransactionOperation": "3dsecure_verify",

                  "bankSettlementDate": "2025-05-13T14:13:09.591Z",

                  "bankValueDate": "2025-05-14T07:00:00.000Z",

                  "gatewayTransactionReference": "226991",

                  "gatewayTransactionUniqueKey": "226991#d4240d56-49b7-44ca-a12d-e46ab1f22ca0",

                  "responseDate": "2025-05-13T14:13:09.591Z",

                  "settlementDate": "2025-05-13T14:13:09.591Z",

                  "transactionResponseCode": "00",

                  "transactionResponseMessage": {

                      "en": "Approved",

                      "ar": "تمت الموافقة"

                  }

              }

          ],

          "apiOperation": null,

          "interChangeRate": "ON_US",

          "createdAt": "2025-05-13T14:13:04.970Z",

          "updatedAt": "2025-05-13T14:13:10.210Z",

          "__v": 0

      }

  ],

  "pagination": {

      "total": 2,

      "page": 1,

      "limit": 20,

      "pages": 1

  }

}
Payment Reason Code

When your payment authorisation request is not successful, the response returns HTTP status code 200/OK and includes a transactionResponseCode set to either Refused, Error, or Cancelled. In addition, the response contains a transactionResponseMessage object with a short message explaining why a payment was refused, as well as the transactionResponseCode (in Checkout API only or Reconciliation Order).

The possible transactionResponseCode values are listed below.
transactionResponseCode	transactionResponseMessage - en	transactionResponseMessage - ar
00	Approved	تمت الموافقة
01	Your bank was not able to process the transaction	البنك المصدر للبطاقة غير قادرًا على معالجة المعاملة
02	Refer to card issuer's special conditions	يرجى الرجوع إلى جهة إصدار البطاقة
03	Invalid merchant	تاجر غير صالح
04	Pick-up lost card detected	إلتقط البطاقة ، تم الإبلاغ عن سرقتها أو ضياعها
05	Do not honor, please retry or contact your issuer bank.	غير مقبول، يرجى إعادة المحاولة أو الاتصال بالبنك المصدر بالبطاقة
06	Error	خطأ في الدفع
07	Pick-up card, special condition	إلتقط البطاقة ، تم الإبلاغ عن سرقتها أو ضياعها
08	Honour with identification	مقبول مع تحديد الهوية
09	Request in progress	طلب قيد التقدم
10	Approved for partial amount	تمت الموافقة على المبلغ الجزئي
11	Approved (VIP)	موافقة كبار الشخصيات
12	Your bank was not able to process the transaction	البنك المصدر للبطاقة غير قادرًا على معالجة المعاملة
13	Invalid amount, please contact the merchant	مبلغ غير صحيح ، يرجى الاتصال بالتاجر
14	Invalid card information.	بيانات البطاقة غير صحيحة.
15	No such issuer	لا يوجد مثل هذا المصدر
16	Approved	عملية مقبولة
17	Customer cancellation	إلغاء العميل
18	Customer dispute	نزاع العميل
19	Re-enter transaction	أعد إدخال المعاملة
20	Invalid response	استجابة غير صالحة
21	No action taken	لم يتم اتخاذ أي إجراء
22	Suspected malfunction	عطل مشتبه به
23	Unacceptable transaction fee	رسوم المعاملات غير مقبولة
24	File update not supported by receiver	تم رفض الدفع
25	Unable to locate record on file	تم رفض الدفع
26	Duplicate file update record, old record replaced	تم رفض الدفع
27	File update field edit error	تم رفض الدفع
28	File update file locked out	تم رفض الدفع
29	File update not successful, contact acquirer	تم رفض الدفع
30	Format error	خطأ في التنسيق
31	Bank not supported by switch	البنك غير مدعوم
32	Completed partially	اكتمل جزئيا
33	Expired card	بطاقة منتهية الصلاحية
34	Suspected fraud	يشتبه في الاحتيال
35	Card acceptor contact acquirer	عملية مرفوضة
36	Restricted card, please contact your bank.	بطاقة محظورة ، يرجى الاتصال بالبنك المصدر للبطاقة.
37	Card acceptor call acquirer security	عملية مرفوضة
38	Allowable PIN tries exceeded	تم تجاوز عدد محاولات PIN المسموح بها
39	No credit account	لا يوجد حساب ائتمان
40	Requested function not supported	الوظيفة المطلوبة غير مدعومة
41	Lost card	البطاقة مفقودة
42	Your bank was not able to process the transaction	البنك المصدر للبطاقة غير قادرًا على معالجة المعاملة
43	Stolen card, pick-up	بطاقة مسروقة
44	No investment account	لا يوجد حساب استثماري
45	Declined, Contact card issuer.	عملية مرفوضة ، يرجى الاتصال بجهة مصدر البطاقة.
46-50	Declined, Contact card issuer.	عملية مرفوضة ، يرجى الاتصال بجهة مصدر البطاقة.
51	Insufficient funds	رصيد البطاقة غير كاف
52	No checking account	لا يوجد حساب جاري
53	No savings account	لا يوجد حساب توفير
54	Expired card	بطاقة منتهية الصلاحية
55	Declined - Wrong PIN Entered by Card Holder	مرفوض - إدخال خاطئ لرقم التعريف الشخصي بواسطة حامل البطاقة
56	No card record	لا يوجد سجل للبطاقة
57	Online transactions are not permitted to this card, please contact the card issuer.	المعاملات عبر الإنترنت غير مسموح بها لهذه البطاقة ، يرجى الاتصال بالبنك مصدر البطاقة.
58	Online transactions are not permitted to this card, please contact the card issuer.	المعاملات عبر الإنترنت غير مسموح بها لهذه البطاقة ، يرجى الاتصال بالبنك مصدر البطاقة.
59	Suspected fraud	تم رفض الدفع بسبب إشتباه في إحتيال
60	Card acceptor contact acquirer	تم رفض الدفع
61	Exceeds withdrawal amount limit	تم رفض الدفع بسبب تجاوز حدود المبلغ المسموح للدفع
62	Your bank was not able to process the transaction	البنك المصدر للبطاقة غير قادرًا على معالجة المعاملة
63	Your bank was not able to process the transaction	البنك المصدر للبطاقة غير قادرًا على معالجة المعاملة
64	Original amount incorrect	المبلغ الأصلي غير صحيح
65	Exceeds withdrawal frequency limit	تم إجتياز حد تردد السحب
66	Card acceptor call acquirer's security department	التقط البطاقة من الجهاز
67	Hard capture (requires that card be picked up at ATM)	الالتقاط الثابت (يتطلب استلام البطاقة من جهاز الصراف الآلي)
68	Response received too late	رد متأخر
69-74	Reserved for ISO use	عملية مرفوضة
75	Allowable number of PIN tries exceeded	تم تجاوز العدد المسموح به من محاولات PIN
76-77	Reserved for private use	عملية مرفوضة
78	Declined - No Account	مرفوض - لا يوجد حساب
79-89	Reserved for private use	عملية مرفوضة
90	Cutoff is in process (switch ending a day's business and starting the next. Transaction can be sent again in a few minutes)	قطع قيد التنفيذ
91	Your bank was not able to process the transaction	البنك المصدر للبطاقة غير قادرًا على معالجة المعاملة
92	Financial institution or intermediate network facility cannot be found for routing	لا يمكن العثور على مؤسسة مالية أو مرفق شبكة وسيطة للتوجيه
93	Transaction cannot be completed. Violation of law	لا يمكن إتمام العملية بسبب انتهاك للقانون
94	Duplicate transmission	انتقال مكرر
95	Reconcile error	خطأ في التصالح
96	Your bank was not able to process the transaction	البنك المصدر للبطاقة غير قادرًا على معالجة المعاملة
97	Declined - CVV MisMatch	عملية مرفوضة، رمز الأمان غير مطابق.
98	Declined	عملية مرفوضة
99	Declined	عملية مرفوضة
AA	UNSPECIFIED FAILURE	فشل غير محدد
BB	ACQUIRER SYSTEM ERROR	خطأ في نظام البنك
CC	UNKNOWN	غير معلوم
U	Authentication is not available	المصادقة غير متوفرة
X	Authentication is not available	المصادقة غير متوفرة
P	Authentication failed, please check your card info.	المصادقة فشلت، خطأ في بيانات الكارت.
N	Authentication failed	المصادقة فشلت
S	Invalid Signature on Authentication Response	توقيع غير صالح في استجابة المصادقة
I	MPI Processing Error	MPI Processing Error
M	Authentication Attempted (No CAVV)	Authentication Attempted (No CAVV)
BLOCKED	Your bank was not able to process the transaction	البنك المصدر للبطاقة غير قادرًا على معالجة المعاملة
k_default	A General Error Occured, please contact support.	حدث خطأ عام ، يرجى الاتصال بالدعم.
k_0	Invalid detoken parameter.	رمز غير صالح
k_2	Token not found.	لم يتم العثور على الرمز
k_2	Token expired after 10 minutes of inactivity.	انتهت صلاحية الرمز بعد 10 دقائق من عدم النشاط.
k_3	card security code does not exist.	رمز أمان البطاقة غير موجود.
gw_0	gateway error , contact support.	خطأ في استجابة بوابة الدفع ، اتصل بالدعم.
K_4	is related to order initiation for UPG, meaning the transaction is initiated from Kashier's side, but the customer hasn't interacted with it yet—whether through a successful payment or a failed payment. The wallet transaction only matters when the user makes a payment through their wallet.	
هذا يتعلق ببدء الطلب لـ UPG، مما يعني أن المعاملة قد تم بدؤها من جانب كاشير، ولكن العميل لم يتفاعل معها بعد—سواء من خلال إتمام الدفع بنجاح أو فشل الدفع. معاملة المحفظة لا تكون ذات أهمية إلا عندما يقوم المستخدم بإجراء الدفع من خلال محفظته
K_5	indicates that the mobile number you sent the payment to is not registered with any wallet provider.	
يشير إلى أن رقم الهاتف الذي أرسلت إليه الدفعة غير مسجل لدى أي مزود خدمة محفظة.
Customized Card Form
Getting Started

To be able to integrate directly with Kashier APIs, and you can save card as a card token, the payment process will be complete. A cardtoken parameter is included in the response body. Your system will save this token with your customer profile for future use in direct payments. you'll need to go through the following steps,
Step 1: Create order hash

Order hash generation uses HMAC SHA256. The process of generating hash
Step 2 pay

The request is a POST request allow to Pay directly .
Endpoint	Value
URL	https://test-fep.kashier.io/v3/orders/
URL	https://fep.kashier.io/v3/orders/
Method	POST
curl

curl -X 'POST'   'https://test-fep.kashier.io/v3/orders/' 

  -H 'accept: application/json' 

  -H 'Content-Type: application/json' 

  -H 'Kashier-Hash:hash '

  ' 

  -d '{

      "apiOperation": "PAY",

      "paymentMethod": {

          "type": "CARD",

          "card": {

              "save": true,

              "expiry": {

                  "month": "05",

                  "year": "26"

              },

              "number": "XXXXXXXXXXXX0001",

              "nameOnCard": "TEST",

              "securityCode": "100"

          }

      },

      "order": {

          "reference": "", // merchantOrderId

          "amount": "1",

          "currency": "EGP",

          "description": "",

      },

      "interactionSource": "ECOMMERCE",// It's mondatary to be ECOMMERCE,  MOTO or Recurring  

  "reconciliation": {

          "webhookUrl": "https://your-call-back-url.com",

          "merchantRedirect": "https://your-call-back-url.com",

          "redirect":true

      },

      "customer": {

          "reference": "24",

          "firstName": "ghanem",

          "lastNumber": "ghanem",

          "email": "ghanem@kashier.io"

      },

      "merchantId": "MID-2-670"

  }'

Body parameters
Parameter	Description
merchantId (String)	Merchant account number or merchant ID
number (string)	Card PAN number
nameOnCard (string)	Cardholder name
year (string)	Card expiry year
month (string)	Card expiry month
securityCode (string)	Card Verification Value/Code
save (bool)	
if you wanted to save card as a token to pay it later ,A Token parameter is included in the response body and webhook response Webhook
apiOperation (string)	Shouldbe:PAY
connectedAccount merchantId	
make a payments on behalf of your Connected Account by passing Sub Merchant/Connected Account Merchant Id to data-connectedAccount attribute. data-connectedAccount="MID-452-644"
order (JSON object)	
where contain order details {"reference": "1","amount": 1", "currency": "EGP", "description": "" }

    currency (String) Order currency (ISO: "EGP", "USD", "GBP" "EUR") ,
    amount (string) Order amount
    reference (string) Order Identifier
    description (string) Order description 

merchantRedirect (string)	merchantRedirect should be "URI encoded"
redirect (bool)	to redrect Redrect MerchantRedirect url after transaction has been completed, whether it is unsuccessful or successful
serverWebhook (string)	
Pass an endpoint to receive server-to-server notification on your application is as easy as creating a new page that accepts unauthenticated POST requests. The event object is sent as JSON in the request body. Webhook
interactionSource (string)	It's mondatary to be MOTO , Recurring Or Ecommerce payment based on the business case
order (JSON object)	
where contain order details {"reference": "24","firstName": "ghanem","lastNumber": "ghanem","email": "ghanem@kashier.io"}

    reference (String) customer reference ID to associate it with the card (require),
    firstName (string) First name of customer (optinal)
    lastName (string) Last name of customer (optinal)
    email (string) email of customer (optinal)
    mobilePhone (string) mobile number of customer (optinal)

metaData (JSON object)	It is additional data you can send and receive via webhooks and responses
customer object is require in case card `save:true`
Response structure at MOTO with NON-3DS
json

{

  "response": {

      "apiOperation": "PAY",

      "operation": "pay",

      "currency": "EGP",

      "result": "SUCCESS",

      "status": "CAPTURED",

      "authenticationStatus": "AUTHENTICATION_NOT_IN_EFFECT",

      "amount": 100,

      "creationTime": "2023-10-16T12:00:49.746Z",

      "lastUpdatedTime": "2023-10-16T12:00:50.137Z",

      "merchantCurrency": "EGP",

      "reference": "1697457648576",

      "totalAuthorizedAmount": 100,

      "totalCapturedAmount": 100,

      "totalDisbursedAmount": 0,

      "totalRefundedAmount": 0,

      "authentication": {},

      "paymentMethod": {

          "type": "CARD",

          "card": {

              "cardBrand": "Mastercard",

              "storedOnFile": "TO_BE_STORED",

              "number": "512345******2346",

              "nameOnCard": "Mohamed Khaled",

              "expiry": {

                  "month": "12",

                  "year": "25"

              },

              "cardToken": "9d8332cb-6195-40ea-aed0-86c3aa60fbaa"

          }

      },

      "metaData": {

          "customerName": "Noura Mosaad",

          "merchantWebhook": "http://40fb-156-210-144-77.ngrok.io/paymentWebhook",

          "redirect": true

      },

      "customer": {

          "reference": "01163550555"

      },

      "timestamp": "2022-12-15T13:54:01.606Z",

      "reconciliation": {

          "webhookUrl": "https://your-call-back-url.com",

          "merchantRedirect": "https://your-call-back-url.com?paymentStatus=SUCCESS&

          cardDataToken=9d8332cb-6195-40ea-aed0-86c3aa60fbaa&maskedCard=512345******2346&

          merchantOrderId=1697457648576&orderId=27a86389-83be-4107-b51d-33ad767078a2&

          cardBrand=Mastercard&orderReference=TEST-ORD-96353&transactionId=TX-2498912113&

          amount=100&currency=EGP&mode=test&

          signature=dde46b3a9b4fc05478f6a35dd62f82a2a3c0b6ace73997dfdcebda0abd7b8cc3",

          "redirect": true

      },

      "merchantId": "MID-24-989",

      "order": {

          "amount": 100,

          "currency": "EGP",

          "callbackURL": "https://your-call-back-url.com",

          "systemOrderId": "27a86389-83be-4107-b51d-33ad767078a2"

      },

      "merchantRedirectUrl": "https://your-call-back-url.com?paymentStatus=SUCCESS&

      cardDataToken=9d8332cb-6195-40ea-aed0-86c3aa60fbaa&maskedCard=512345******2346&

      merchantOrderId=1697457648576&orderId=27a86389-83be-4107-b51d-33ad767078a2&

      cardBrand=Mastercard&orderReference=TEST-ORD-96353&transactionId=TX-2498912113&

      amount=100&currency=EGP&mode=test&

      signature=dde46b3a9b4fc05478f6a35dd62f82a2a3c0b6ace73997dfdcebda0abd7b8cc3",

      "apiKeyId": "5d0003fc77c68a0018b05a6f",

      "method": "card",

      "creationDate": "2023-10-16T15:00:48.946Z",

      "orderId": "27a86389-83be-4107-b51d-33ad767078a2",

      "merchantOrderId": "1697457648576",

      "orderReference": "TEST-ORD-96353",

      "paymentType": "ext-default",

      "interactionSource": "MOTO",

      "transactionId": "TX-2498912113",

      "transactionResponseCode": "00",

      "transactionResponseMessage": {

          "en": "Approved",

          "ar": "تمت الموافقة"

      }

  },

  "messages": {

      "en": "Approved",

      "ar": "تمت الموافقة"

  },

  "status": "SUCCESS",

  "showCaptcha": false

  }

the transaction response you can recived it in webhook
Response structure at Ecommerce with 3DS
json

{

  "response": {

      "apiOperation": "PAY",

      "operation": "3dsecure_verify",

      "currency": "EGP",

      "result": "SUCCESS",

      "status": "AUTHENTICATION_INITIATED",

      "authenticationStatus": "AUTHENTICATION_AVAILABLE",

      "creationTime": "2023-10-16T11:53:51.094Z",

      "lastUpdatedTime": "2023-10-16T11:53:51.059Z",

      "totalAuthorizedAmount": 0,

      "totalCapturedAmount": 0,

      "totalRefundedAmount": 0,

      "authentication": {

          "channel": "PAYER_BROWSER",

          "purpose": "PAYMENT_TRANSACTION",

          "redirectHtml": "<div id="initiate3dsSimpleRedirect" xmlns="http://www.w3.org/1999/html"> 

          <iframe id="methodFrame" name="methodFrame" height="100" width="200" > </iframe> 

          <form id ="initiate3dsSimpleRedirectForm" method="POST"

           action="https://mtf.gateway.mastercard.com/acs/mastercard/v2/method"

           target="methodFrame"> 

          <input type="hidden"

           name="threeDSMethodData"

            value="eyJ0aHJlZURTTWV0aG9kTm90aWZpY2F0aW9uVVJMIjoiaHR0cHM6Ly9tdGYu

            Z2F0ZXdheS5tYXN0ZXJjYXJkLmNvbS9jYWxsY

            mFja0ludGVyZmFjZS9nYXRld2F5Lzk2MDc0YmNhNmNlNGU1ZWZlMmZhNDExM2Y5Mjdk

            OWQ2ZGUwY2ZiOTg5NGI5ZDU0ODYwZjc1NDI0OT

            g1MWZhNzkiLCJ0aHJlZURTU2VydmVyVHJhbnNJRCI6IjhmY2EyMmQ2LTNjOTktNDQ2

            NC04YmNjLWIyMmVmNTBhMzY2ZSJ9" />

           </form>

            <script id="initiate-authentication-script">

             var e=document.getElementById("initiate3dsSimpleRedirectForm"); 

             if (e) { e.submit(); if (e.parentNode !== null) { e.parentNode.removeChild(e); } }

              </script>

               </div>",

          "version": "3DS2",

          "redirectUrl": "https://checkout.staging.payformance.io/3dsRedirect/

          bdcab401-d3eb-4cb1-80a7-6bc59f595961?

          methodUrl=https://mtf.gateway.mastercard.com/acs/mastercard/v2/method&

          methodPostData=eyJ0aHJlZURTTWV0aG9kTm90aWZpY2F0aW9uVVJM

          IjoiaHR0cHM6Ly9tdGYuZ2F0ZXdheS5tYXN0ZXJjYXJkLmNvbS9jYWxsYmFja0ludGV

          yZmFjZS9nYXRld2F5Lzk2MDc0YmNhNmNlNGU1ZWZlMmZhNDExM2Y5MjdkOWQ2ZGUwY2ZiO

          Tg5NGI5ZDU0ODYwZjc1NDI0OTg1MWZhNzkiLCJ0aHJlZURTU2VydmVyVHJhb

          nNJRCI6IjhmY2EyMmQ2LTNjOTktNDQ2NC04YmNjLWIyMmVmNTBhMzY2ZSJ9&mode=test"

      },

      "paymentMethod": {

          "type": "CARD",

          "card": {

              "cardBrand": "Mastercard",

              "storedOnFile": "TO_BE_STORED",

              "number": "512345******2346",

              "nameOnCard": "Mohamed Khaled",

              "expiry": {

                  "month": "12",

                  "year": "25"

              },

              "cardToken": "9d8332cb-6195-40ea-aed0-86c3aa60fbaa"

          }

      },

      "metaData": {

          "customerName": "Noura Mosaad",

          "merchantWebhook": "http://40fb-156-210-144-77.ngrok.io/paymentWebhook",

          "redirect": true

      },

      "customer": {

          "reference": "01163550555"

      },

      "timestamp": "2022-12-15T13:54:01.606Z",

      "reconciliation": {

          "webhookUrl": "https://your-call-back-url.com",

          "merchantRedirect": "https://your-call-back-url.com?&signature=",

          "redirect": true

      },

      "merchantId": "MID-24-989",

      "order": {

          "amount": 100,

          "currency": "EGP",

          "callbackURL": "https://your-call-back-url.com",

          "systemOrderId": "bdcab401-d3eb-4cb1-80a7-6bc59f595961"

      },

      "description": "order description",

      "merchantRedirectUrl": "https://your-call-back-url.com?&signature=",

      "apiKeyId": "5d0003fc77c68a0018b05a6f",

      "method": "card",

      "creationDate": "2023-10-16T14:53:50.593Z",

      "orderId": "bdcab401-d3eb-4cb1-80a7-6bc59f595961",

      "merchantOrderId": "1697457230044",

      "orderReference": "TEST-ORD-96349",

      "paymentType": "ext-default",

      "interactionSource": "ECOMMERCE",

      "transactionId": "TX-2498912112",

      "transactionResponseCode": "AUTHENTICATION_IN_PROGRESS",

      "transactionResponseMessage": {

          "en": "Authentication in progress",

          "ar": "المصادقة قيد التقدم"

      }

  },

  "messages": {

      "en": "Authentication in progress",

      "ar": "المصادقة قيد التقدم"

  },

  "status": "SUCCESS",

  "showCaptcha": false

}


after a successful response you should redirect to authentication.redirectUrl to generate 3DS page as soon as transaction has completed will redirect to merchantRedirectUrl if reconciliation.redirect was equal true athewise use 3DS handling
the transaction response after 3ds processing you can recived it in webhook
Pay with token

To make a payment transaction by card token that have been saved Pay with cardtoken
Pay with token

To create new payment requests using the card token
Step 1: Generate Hash

Order hash generated in generate Hash
Step 2: pay
Endpoint	Value
URL	https://test-fep.kashier.io/v3/orders/
Method	POST
Meanwhile, whenever you are ready for production, you should use the following production API endpoint URL instead
Endpoint	Value
URL	https://fep.kashier.io/v3/orders/
Method	POST
curl

curl -X 'POST' 'https://test-fep.kashier.io/v3/orders/' 

-H 'accept: application/json' 

-H 'Content-Type: application/json' 

-H 'Kashier-Hash:hash '

' 

-d '{

    "apiOperation": "PAY", // confirmation purchase

  "paymentMethod": {

      "type": "CARD",

      "card": {

          "cardToken":"", 

          "securityCode": "" // mandatory in case of interactionSource Ecommerce

      }

  },

  "installments": {

      "plandId": ""

  }, // if provided

  

  "connectedAccount": { // optional

      "merchantId": ""

  },

  "order": {

      "reference": "", // merchantOrderId

      "amount": "1",

      "currency": "EGP",

      "description": "", // optional

  },

  "customer": { 

      "reference": "", // shopper reference

   

  },

 

  "interactionSource": "ECOMMERCE", //   It's mondatary to be ECOMMERCE or MOTO  

  "reconciliation": { // optional

      "webhookUrl": "",

      "merchantRedirect": "", // customer receipt

      " "redirect":true"

  },

  "metaData": {}, // optional

  "merchantId": "MID-12-34",

  "timestamp": "" // mondatary

}'

Body structure
json

{

  "apiOperation": "PAY", // confirmation purchase

  "paymentMethod": {

      "type": "CARD",

      "card": {

          "cardToken":"123456789123456789", 

          "securityCode": "" // mandatory in case of interactionSource Ecommerce

      },

      "enable3DS":true

  },

  "installments": {

      "plandId": ""

  }, // if provided

  "origin": { // optional

      "id": ""

  },

  "connectedAccount": { // optional

      "merchantId": ""

  },

  "order": {

      "reference": "", // merchantOrderId

      "amount": "1",

      "currency": "EGP",

      "description": "",

  },

  "customer": { // it's mondatary in case of pay with token, only reference is mondatary

      "reference": "", // shopper reference

   

  },

  "interactionSource": "ECOMMERCE", //  It's mondatary to be ECOMMERCE , 

  //Recurring or MOTO if you want to tokenize card for later payment

  "reconciliation": { // optional

      "webhookUrl": "",

      "merchantRedirect": "", // customer receipt

      "redirect":true

  },

  "metaData": {}, // optional

  "merchantId": "",

  "timestamp": "" // mondatary

}


Headers
Key	Description
Kashier-Hash (String)	
Order hash generated in.
Body
Parameter	Description
merchantId (String)	Merchant account number or merchant ID
cardToken (string)	customer's card token
securityCode (string)	card CVV it will be require if interactionSource is ECOMMERCE
enable3DS (bool)	to pay direct but when interactionSource is E-COMMERCE, 3DS should be enabled
apiOperation (string)	Shouldbe:PAY
connectedAccount merchantId	
Take a payments on behalf of your Connected Account by passing Sub Merchant/Connected Account Merchant Id
order (JSON object)	
where contain order details {"reference": "1","amount": 1", "currency": "EGP", "description": "" }

    currency (String) Order currency (ISO: "EGP", "USD", "GBP" "EUR") ,
    amount (string) Order amount
    reference (string) Order Identifier
    description (string) Order description 

customer (JSON object)	
When saving a card customer object must be required. where contain customer details {"reference": "24"}

    reference (String) customer reference ID, it's mondatary in case of pay with (require) 

interactionSource (string)	It's mondatary to be MOTO , Recurring Or Ecommerce payment based on the business case
merchantRedirect (string)	merchantRedirect should be "URI encoded"
redirect (bool)	to redrect Redrect MerchantRedirect url after transaction has been completed, whether it is unsuccessful or successful
serverWebhook (string)	
Pass an endpoint to receive server-to-server notification on your application is as easy as creating a new page that accepts unauthenticated POST requests. The event object is sent as JSON in the request body. Webhook
metaData (JSON object)	
It is additional data you can send and receive via webhooks and responses {'email':'email@gmail.com'}
Response structure at MOTO NON-3DS
json

{

  "response": {

      "apiOperation": "PAY",

      "operation": "pay",

      "currency": "EGP",

      "result": "SUCCESS",

      "status": "CAPTURED",

      "authenticationStatus": "AUTHENTICATION_NOT_IN_EFFECT",

      "amount": 100,

      "creationTime": "2023-10-16T12:00:49.746Z",

      "lastUpdatedTime": "2023-10-16T12:00:50.137Z",

      "merchantCurrency": "EGP",

      "reference": "1697457648576",

      "totalAuthorizedAmount": 100,

      "totalCapturedAmount": 100,

      "totalDisbursedAmount": 0,

      "totalRefundedAmount": 0,

      "authentication": {},

      "paymentMethod": {

          "type": "CARD",

          "card": {

              "cardBrand": "Mastercard",

              "storedOnFile": "TO_BE_STORED",

              "number": "512345******2346",

              "nameOnCard": "Mohamed Khaled",

              "expiry": {

                  "month": "12",

                  "year": "25"

              },

              "cardToken": "9d8332cb-6195-40ea-aed0-86c3aa60fbaa"

          }

      },

      "metaData": {

          "customerName": "Noura Mosaad",

          "merchantWebhook": "http://40fb-156-210-144-77.ngrok.io/paymentWebhook",

          "redirect": true

      },

      "customer": {

          "reference": "01163550555"

      },

      "timestamp": "2022-12-15T13:54:01.606Z",

      "reconciliation": {

          "webhookUrl": "https://your-call-back-url.com",

          "merchantRedirect": "https://your-call-back-url.com?paymentStatus=SUCCESS&

          cardDataToken=9d8332cb-6195-40ea-aed0-86c3aa60fbaa&maskedCard=512345******2346&

          merchantOrderId=1697457648576&orderId=27a86389-83be-4107-b51d-33ad767078a2&

          cardBrand=Mastercard&orderReference=TEST-ORD-96353&transactionId=TX-2498912113&

          amount=100&currency=EGP&

          mode=test&signature=dde46b3a9b4fc05478f6a35dd62f82a2a3c0b6ace73997dfdcebda0abd7b8cc3",

          "redirect": true

      },

      "merchantId": "MID-24-989",

      "order": {

          "amount": 100,

          "currency": "EGP",

          "callbackURL": "https://your-call-back-url.com",

          "systemOrderId": "27a86389-83be-4107-b51d-33ad767078a2"

      },

      "merchantRedirectUrl": "https://your-call-back-url.com?paymentStatus=SUCCESS&

      cardDataToken=9d8332cb-6195-40ea-aed0-86c3aa60fbaa&maskedCard=512345******2346&

      merchantOrderId=1697457648576&orderId=27a86389-83be-4107-b51d-33ad767078a2&

      cardBrand=Mastercard&orderReference=TEST-ORD-96353&transactionId=TX-2498912113&

      amount=100&currency=EGP&mode=test&signature=dde46b3a9b4fc05478f6a35dd62f82a2a3c0b6ace73997dfdcebda0abd7b8cc3",

      "apiKeyId": "5d0003fc77c68a0018b05a6f",

      "method": "card",

      "creationDate": "2023-10-16T15:00:48.946Z",

      "orderId": "27a86389-83be-4107-b51d-33ad767078a2",

      "merchantOrderId": "1697457648576",

      "orderReference": "TEST-ORD-96353",

      "paymentType": "ext-default",

      "interactionSource": "MOTO",

      "transactionId": "TX-2498912113",

      "transactionResponseCode": "00",

      "transactionResponseMessage": {

          "en": "Approved",

          "ar": "تمت الموافقة"

      }

  },

  "messages": {

      "en": "Approved",

      "ar": "تمت الموافقة"

  },

  "status": "SUCCESS",

  "showCaptcha": false

}



the transaction response after 3ds processing you can recived it in webhook
Response structure at Ecommerce with 3DS
json

{

  "response": {

      "apiOperation": "PAY",

      "operation": "3dsecure_verify",

      "currency": "EGP",

      "result": "SUCCESS",

      "status": "AUTHENTICATION_INITIATED",

      "authenticationStatus": "AUTHENTICATION_AVAILABLE",

      "creationTime": "2023-10-16T11:53:51.094Z",

      "lastUpdatedTime": "2023-10-16T11:53:51.059Z",

      "totalAuthorizedAmount": 0,

      "totalCapturedAmount": 0,

      "totalRefundedAmount": 0,

      "authentication": {

          "channel": "PAYER_BROWSER",

          "purpose": "PAYMENT_TRANSACTION",

          "redirectHtml": "<div id="initiate3dsSimpleRedirect" xmlns="http://www.w3.org/1999/html"> 

          <iframe id="methodFrame" name="methodFrame" height="100" width="200" >

           </iframe>

            <form id ="initiate3dsSimpleRedirectForm" method="POST"

             action="https://mtf.gateway.mastercard.com/acs/mastercard/v2/method" target="methodFrame">

              <input type="hidden" name="threeDSMethodData"

               value="eyJ0aHJlZURTTWV0aG9kTm90aWZpY2F0aW9uVVJMIjoiaHR0cHM6Ly9tdGYuZ2F0ZXdheS

               5tYXN0ZXJjYXJkLmNvbS9jYWxsYmFja0ludGVyZmFjZS9nYXRld2F5Lzk2MDc0YmNhNmNl

               NGU1ZWZlMmZhNDExM2Y5MjdkOWQ2ZGUwY2ZiOTg5NGI5ZDU0ODYwZ

               jc1NDI0OTg1MWZhNzkiLCJ0aHJlZURTU2Vyd

               mVyVHJhbnNJRCI6IjhmY2EyMmQ2LTNjOTktNDQ2NC04YmNjLWIyMmVmNTBhMzY2ZSJ9" /> 

              </form> <script id="initiate-authentication-script"> 

              var e=document.getElementById("initiate3dsSimpleRedirectForm"); if (e)

               { e.submit(); if (e.parentNode !== null) 

               { e.parentNode.removeChild(e); } } </script> </div>",

          "version": "3DS2",

          "redirectUrl": "https://checkout.staging.payformance.io/3dsRedirect/

          bdcab401-d3eb-4cb1-80a7-6bc59f595961?

          methodUrl=https://mtf.gateway.mastercard.com/acs/mastercard/v2/

          method&methodPostData=eyJ0aHJlZURTTWV0aG9kTm90aWZpY2F0aW9uVVJMIjoiaHR0cHM6Ly9tdGYuZ2F0Z

          XdheS5tYXN0ZXJjYXJkLmNvbS9jYWxsYmFja0ludGVyZmFjZS9nYXRld2F5Lzk2MDc0YmNhNmNlNGU1

          ZWZlMmZhNDExM2Y5MjdkOWQ2ZGUwY2ZiOTg5NGI5ZDU0ODYwZjc1NDI0OTg1MWZhNz

          kiLCJ0aHJlZURTU2VydmVyVHJhbnNJRCI6IjhmY2EyMmQ2LTNjOTktNDQ2NC04YmNjLWIyMmVmNTBhMzY2ZSJ9&mode=test"

      },

      "paymentMethod": {

          "type": "CARD",

          "card": {

              "cardBrand": "Mastercard",

              "storedOnFile": "TO_BE_STORED",

              "number": "512345******2346",

              "nameOnCard": "Mohamed Khaled",

              "expiry": {

                  "month": "12",

                  "year": "25"

              },

              "cardToken": "9d8332cb-6195-40ea-aed0-86c3aa60fbaa"

          }

      },

      "metaData": {

          "customerName": "Noura Mosaad",

          "merchantWebhook": "http://40fb-156-210-144-77.ngrok.io/paymentWebhook",

          "redirect": true

      },

      "customer": {

          "reference": "01163550555"

      },

      "timestamp": "2022-12-15T13:54:01.606Z",

      "reconciliation": {

          "webhookUrl": "https://your-call-back-url.com",

          "merchantRedirect": "https://your-call-back-url.com?&signature=",

          "redirect": true

      },

      "merchantId": "MID-24-989",

      "order": {

          "amount": 100,

          "currency": "EGP",

          "callbackURL": "https://your-call-back-url.com",

          "systemOrderId": "bdcab401-d3eb-4cb1-80a7-6bc59f595961"

      },

      "description": "order description",

      "merchantRedirectUrl": "https://your-call-back-url.com?&signature=",

      "apiKeyId": "5d0003fc77c68a0018b05a6f",

      "method": "card",

      "creationDate": "2023-10-16T14:53:50.593Z",

      "orderId": "bdcab401-d3eb-4cb1-80a7-6bc59f595961",

      "merchantOrderId": "1697457230044",

      "orderReference": "TEST-ORD-96349",

      "paymentType": "ext-default",

      "interactionSource": "ECOMMERCE",

      "transactionId": "TX-2498912112",

      "transactionResponseCode": "AUTHENTICATION_IN_PROGRESS",

      "transactionResponseMessage": {

          "en": "Authentication in progress",

          "ar": "المصادقة قيد التقدم"

      }

  },

  "messages": {

      "en": "Authentication in progress",

      "ar": "المصادقة قيد التقدم"

  },

  "status": "SUCCESS",

  "showCaptcha": false

}


after a successful response you should redirect to authentication.redirectUrl to generate 3DS page as soon as transaction has completed will redirect to merchantRedirectUrl if reconciliation.redirect was equal true athewise use 3DS handling
the transaction response after 3ds processing you can recived it in webhook
Retrieve Tokens

A GET request is made to the "get customer card token and info" endpoint.
Hashing

The Retrieve Hash is used to validate your order with what your customers are paying. Order hash generation uses the HMAC SHA256 crypto mechanism. You should generate the hash from your backend as explained below:
javascript

//Copy and paste this code in your Backend

  let crypto = require('crypto');

  function generateKashierOrderHash(order) {

      const mid = 'MID-123-123'; //your merchant id

      const CustomerReference = '1'; //your customer id to save card

      const secret = 'yourApiKey';

      const path = '/?tokenization={mid}.{CustomerReference}';

      const hash = crypto.createHmac('sha256', secret).update(path).digest('hex');

      return hash;

  }

Please note that for creating hash, use only the parameters mentioned in the snippet above. Don't add extra parameters in the hash creation.
Retrieve Tokens

In case you are still in the development phase, you will need to call our API using the following testing endpoint API URL
Endpoint	Value
TEST-URL	https://test-fep.kashier.io/v3/cards/customer?customerReference=yourcustomerReference&merchantId=merchantId
LIVE-URL	https://fep.kashier.io/v3/cards/customer?customerReference=yourcustomerReference&merchantId=merchantId
Method	GET
Parameters
Parameter	Type	Description	Required
customerReference	Path Parameter	your customer Id	True
merchantId	Path Parameter	your merchant Id	True
Headers
Key	Description
Kashier-Hash (String)	
Order hash generated in.
curl

curl -X 'GET' 'https://fep.kashier.io/v3/cards/customer?customerReference=yourcustomerReference&merchantId=merchantId'

  -H 'Authorization: your_secretKey'

  -H 'accept: application/json'

  -H 'Content-Type: application/json'

  -d '{}

Response structure
json

{

  "status": "SUCCESS",

  "messages": {

      "en": "Card tokens retrieved successfully",

      "ar": "Card tokens retrieved successfully"

  },

  "response": {

      "paymentMethods": [

          {

Delete Token

A DELETE request is made to the "CancelToken" endpoint. A token can be removed using it. For example, an expired card, a new card, or a stolen card, can be useful for removing the old card information.
Hashing

The Remove Hash is used to validate your order with what your customers are paying. Order hash generation uses HMAC SHA256 Crypto mechanism, you should generate the hash from your backend and it is implemented as explained below:
javascript

//Copy and paste this code in your Backend

  let crypto = require('crypto');

  function generateKashierOrderHash(order) {

      const mid = 'MID-123-123'; //your merchant id

      const reference = '1'; //your customer id to save card

      const secret = 'yourApiKey';

      const path = '/?tokenization={mid}.{reference}';

      const hash = crypto.createHmac('sha256', secret).update(path).digest('hex');

      return hash;

  }


Please note that for creating hash use only the parameters mentioned in the snippet above, don't add extra parameters in the hash creation.
Remove Token

In case you are still in the development phase, you will need to call our API using the following testing endpoint API point URL
Endpoint	Value
TEST-URL	https://test-fep.kashier.io/v3/token/:cardToken?customerReference=yourcustomerReference&merchantId=merchantId
LIVE-URL	https://fep.kashier.io/v3/token/:cardToken?customerReference=yourcustomerReference&merchantId=merchantId
Method	DELETE
Parameters
Parameter	Type	Description	Required
cardToken	Path Parameter	the card token you have saved before	True
customerReference	Path Parameter	your customer Id	True
merchantId	Path Parameter	your merchant Id	True
Headers
Key	Description
Kashier-Hash (String)	
Order hash generated in.
curl

curl -X 'DELETE' 'https://fep.kashier.io/v3/token/:cardToken?customerReference={{customerReference}}'

  -H 'Authorization: your_secretKey'

  -H 'accept: application/json'

  -H 'Content-Type: application/json'

  -d '{}'

Response structure
json

{

  "status": "SUCCESS",

  "messages": {

      "en": "Token deleted successfully.",

      "ar": "Token deleted successfully."

  },

  "response": {

      "token": "7a5e3c72-61d9-4ebf-88b9-27dc0f77b638",

      "merchantId": "MID-24-989",

3D Secure Handling

Kashier sends the response.authentication object which includes three URLs called redirectUrl, purpose, and redirectHtml. The redirectUrl key is a URL used to handle the 3D-Secure flow.
Follow the steps below:

    Pass the redirectUrl value from your server side to the frontend.

    Add the HTML code snippet to your frontend to display the 3D Secure.

    Insert the value of the acsUrl key inside your HTML.

html

<iframe 

  style='z-index: 1000; width: 100%;  height: 100vh;'

  src='redirectUrl' frameborder='0' allowfullscreen=''>

</iframe> 

    Javascript snippet for handling Kashier's response and opening the 3DS frame:

javascript

if (

  data.response.card.result == 'PENDING' ||

  data.response.card.result == 'PENDING_ACTION' ||

  data.status == 'PENDING_ACTION'

  ) {

      $('#hidden3dsForm').attr('action', data.response.card['3DSecure'].acsUrl);

      $('#paReq').val(data.response.card['3DSecure'].paReq);

      $('#term').val(data.response.card['3DSecure'].processACSRedirectURL);

      $('#hidden3dsForm').submit();

      $('#3ds_iframe').addClass('show').removeClass('hide');

  }

    Javascript snippet for handling the 3D Secure response:

javascript

function iFrameMessageListener(e) {

      var iFrameMessage = e.data;

      console.log(iFrameMessage);

      // 3D Secure Return Cases

      if (iFrameMessage.message == 'merchantStoreRedirect' && iFrameMessage.params) {

          // Remove 3ds_iframe

          $('#3ds_iframe').addClass('hide').removeClass('show');

          switch (iFrameMessage.params.status) {

          case 'SERVER_ERROR' || 'INVALID_REQUEST': // Failed Authentication or other errors

              // Write your code in case of failed payment

              break;

          case 'SUCCESS': // Succeeded in payment authentication

              if (

                  iFrameMessage.params.response &&

                  iFrameMessage.params.response.card.result == 'SUCCESS'

              ) {

                  let parsedRedirectUrl = iFrameMessage.redirectUrl.replace(/&amp;/g, '&');

                  // Write your code in case of successful payment

              } else {

                  // Write your code in case of failed payment

              }

              break;

          default:

              displayMessage(false, __frameMessage('error.please.check.card.info'));

              // Write your code in case of failed payment

              break;

          }

      }

  }

  if (window.addEventListener) {

      addEventListener('message', iFrameMessageListener, false);

  } else {

      attachEvent('onmessage', iFrameMessageListener);

  }

  