import {test,APIRequestContext} from '@playwright/test';
import { createAPIContext } from '../utils/apiClient';
import {validateStatusCode,validateResponseType} from '../utils/responseValidations';
import { deleteUser } from '../utils/apiHelpers';


let apiContext: APIRequestContext;

test.beforeAll(async () => {

    apiContext = await createAPIContext();

});

test.afterAll(async () => {

    await apiContext.dispose();

});

test.describe('DELETE Users API Tests', () => {

    // ************************************************************************************************************************************
    //                                             TEST SCENARIO 1: DELETE EXISTING USER
    // ************************************************************************************************************************************

  test('01 Verify user is deleted successfully using DELETE method', async () => {

   const userId = 1;
 
         const response = await deleteUser(
             apiContext,
             userId,
         );

    // Validating Status Code
 await validateStatusCode(response, 200);

    // Printing message if deleted successfully
    if (response.status() === 200) {

        console.log('User deleted successfully');

    }

    // Converting response to JSON
    const responseBody = await response.json();

    console.log(responseBody);

});

    // ************************************************************************************************************************************
    //                                            TEST SCENARIO 2: DELETE NON-EXISTING USER
    // ************************************************************************************************************************************


    test('02 Verify deleting non-existing user', async () => {

     const userId = 9999;
 
         const response = await deleteUser(
             apiContext,
             userId,
         );

    // Validating Status Code
 await validateStatusCode(response, 200);

    // Printing message if deleted successfully
    if (response.status() === 200) {

        console.log('User deleted successfully');

    }

    // Converting response to JSON
    const responseBody = await response.json();

    console.log(responseBody);

});

});