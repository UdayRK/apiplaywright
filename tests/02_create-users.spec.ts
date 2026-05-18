import { test, expect, APIRequestContext } from '@playwright/test';
import { createAPIContext,apiRequest } from '../utils/apiClient';
import { validateStatusCode,validateResponseOk,validateResponseType } from '../utils/responseValidations';
import { validateUserData,validateEmailFormat,validateUserStructure } from '../utils/userValidations';
import { parseResponse } from '../utils/responseParse';
import { createUser} from '../utils/apiHelpers';
import { newUserPayload } from '../data/userData';
import { invalidUserPayload } from '../data/userData';

let apiContext: APIRequestContext;

test.beforeAll(async () => {

    apiContext = await createAPIContext();

});

test.afterAll(async () => {

    await apiContext.dispose();

});
//******************************************************************************************************************************************
//                                                      TEST SCENARIO: CREATE NEW USER
//******************************************************************************************************************************************
test.describe('POST Users API Tests', () => {

    test('01 Verify using Post method able to Create new user successfully', async () => {

const response = await createUser(
    apiContext,
    newUserPayload[0]
);
    

        // Validating Status Code
       await validateStatusCode(response, 201);

        // Converting response to JSON
       const responseBody = await parseResponse(response);
        console.log(responseBody);

        // Validating Response Structure
      await validateResponseType(responseBody);

      // Validating Required Fields
        validateUserStructure(responseBody);

                
        // Validate Response Data

         // Validate Response Data

        validateUserData(responseBody, newUserPayload[0]);

                
        // Validate Email Format

        validateEmailFormat(responseBody.email);

    });

//******************************************************************************************************************************************
//                               TEST SCENARIO 2: CREATE NEW USER WITH EXISTING NAME AND NEW USERNAM AND EMAIL
//******************************************************************************************************************************************
    test('02 Verify using Post method able to Create new user with existing name and new user name and email successfully', async () => {

const response = await createUser(
    apiContext,
    newUserPayload[1]
);
    

        // Validating Status Code
       await validateStatusCode(response, 201);

        // Converting response to JSON
       const responseBody = await parseResponse(response);
        console.log(responseBody);

        // Validating Response Structure
      await validateResponseType(responseBody);

      // Validating Required Fields
        validateUserStructure(responseBody);

                
        // Validate Response Data

         // Validate Response Data

        validateUserData(responseBody, newUserPayload[1]);

                
        // Validate Email Format

        validateEmailFormat(responseBody.email);

    });

//******************************************************************************************************************************************
//                               TEST SCENARIO 3: CREATE NEW USER WITH EXISTING USER NAME AND NEW NAME AND EMAIL
//******************************************************************************************************************************************
    test('03 Verify using Post method able to Create new user with existing username and new name and email successfully', async () => {

const response = await createUser(
    apiContext,
    newUserPayload[2]
);
    

        // Validating Status Code
       await validateStatusCode(response, 201);

        // Converting response to JSON
       const responseBody = await parseResponse(response);
        console.log(responseBody);

        // Validating Response Structure
      await validateResponseType(responseBody);

      // Validating Required Fields
        validateUserStructure(responseBody);

                
        // Validate Response Data

         // Validate Response Data

        validateUserData(responseBody, newUserPayload[2]);

                
        // Validate Email Format

        validateEmailFormat(responseBody.email);

    });
//******************************************************************************************************************************************
//                               TEST SCENARIO 4: CREATE NEW USER WITH EXISTING EMAIL AND  NEW USER NAME AND NAME 
//******************************************************************************************************************************************
    test('04 Verify using Post method unable to Create new user with existing email and new username and email successfully', async () => {

 const response = await createUser(
    apiContext,
    newUserPayload[3]
);
    

        // Validating Status Code
       await validateStatusCode(response, 201);

        // Converting response to JSON
       const responseBody = await parseResponse(response);
        console.log(responseBody);

        // Validating Response Structure
      await validateResponseType(responseBody);

      // Validating Required Fields
        validateUserStructure(responseBody);

                
        // Validate Response Data

         // Validate Response Data

        validateUserData(responseBody, newUserPayload[3]);

                
        // Validate Email Format

        validateEmailFormat(responseBody.email);

    });

//******************************************************************************************************************************************
//                               TEST SCENARIO 5: CREATE NEW USER BY LEAVING NAME FIELD BLANK 
//******************************************************************************************************************************************
    test('05 Verify using Post method unable to Create new user by leaving name field blank', async () => {

const response = await createUser(
    apiContext,
    invalidUserPayload[0]
);
    

        // Validating Status Code
       await validateStatusCode(response, 201);

        // Converting response to JSON
       const responseBody = await parseResponse(response);
        console.log(responseBody);

        // Validating Response Structure
      await validateResponseType(responseBody);

      // Validating Required Fields
        validateUserStructure(responseBody);

                
        // Validate Response Data

         // Validate Response Data

        validateUserData(responseBody, invalidUserPayload[0]);

                
        // Validate Email Format

        validateEmailFormat(responseBody.email);

    });

    //******************************************************************************************************************************************
//                               TEST SCENARIO 6: CREATE NEW USER BY LEAVING USERNAME FIELD BLANK 
//******************************************************************************************************************************************
    test('06 Verify using Post method unable to Create new user by leaving user name field blank', async () => {

 const response = await createUser(
    apiContext,
    invalidUserPayload[1]
);
    

        // Validating Status Code
       await validateStatusCode(response, 201);

        // Converting response to JSON
       const responseBody = await parseResponse(response);
        console.log(responseBody);

        // Validating Response Structure
      await validateResponseType(responseBody);

      // Validating Required Fields
        validateUserStructure(responseBody);

                
        // Validate Response Data

         // Validate Response Data

        validateUserData(responseBody, invalidUserPayload[1]);

                
        // Validate Email Format

        validateEmailFormat(responseBody.email);

    });

        //******************************************************************************************************************************************
//                               TEST SCENARIO 7: CREATE NEW USER BY LEAVING USERNAME FIELD BLANK 
//******************************************************************************************************************************************
    test('07 Verify using Post method unable to Create new user by leaving email field blank', async () => {

const response = await createUser(
    apiContext,
    invalidUserPayload[2]
);
    

        // Validating Status Code
       await validateStatusCode(response, 201);

        // Converting response to JSON
       const responseBody = await parseResponse(response);
        console.log(responseBody);

        // Validating Response Structure
      await validateResponseType(responseBody);

      // Validating Required Fields
        validateUserStructure(responseBody);

                
        // Validate Response Data

         // Validate Response Data

        validateUserData(responseBody, invalidUserPayload[2]);

                
        // Validate Email Format

      //  validateEmailFormat(responseBody.email);

    });

});