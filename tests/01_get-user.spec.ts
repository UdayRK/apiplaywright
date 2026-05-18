import { test, expect, APIRequestContext } from '@playwright/test';
import { createAPIContext,apiRequest } from '../utils/apiClient';
import { validateStatusCode,validateResponseOk,} from '../utils/responseValidations';
import { validateUserStructure} from '../utils/userValidations';

  import { parseResponse } from '../utils/responseParse';

let apiContext: APIRequestContext;

test.beforeAll(async () => {

    apiContext = await createAPIContext();

});

test.afterAll(async () => {

    await apiContext.dispose();

});

//******************************************************************************************************************************************
//                                                      TEST SCENARIO 1: FETCH ALL USER DETAILS
//******************************************************************************************************************************************

test('Scenario 1: Retrieve list of users', async () => {
     const response = await apiRequest(
          apiContext,
          'GET',
          '/users'
      );
  // Status code validation
 await validateStatusCode(response, 200);

  // Response validation
  await validateResponseOk(response);

  // Parse JSON
  const users = await parseResponse(response);

  // Structure validation
  expect(Array.isArray(users)).toBeTruthy();

  // Data integrity validation
  expect(users.length).toBeGreaterThan(0);

  console.log('**************** ALL USER DETAILS ****************');

  for (const user of users) {
  validateUserStructure(user);

    // Print each user detail in console
    console.log(`ID: ${user.id}`);
    console.log(`Name: ${user.name}`);
    console.log(`Email: ${user.email}`);
    console.log('--------------------------------------');
  }
});


//******************************************************************************************************************************************
//                                                  TEST SCENARIO 2: FETCH USER DETAILS BY USER_ID
//******************************************************************************************************************************************
test('Scenario 2: Retrieve single user by ID', async () => {
  const userId = 1; // Change dynamically if needed

   const response = await apiRequest(
        apiContext,
        'GET',
        `/users/${userId}`
   );
  

   // Status code validation
 await validateStatusCode(response, 200);

  // Response validation
  await validateResponseOk(response);

  const users = await parseResponse(response);

  // Structure
  expect(typeof users).toBe('object');

  // Data validation
validateUserStructure(users);

  // Conditional console output
  if (users.id === userId) {
    console.log('*************** USER DETAILS FOUND ***************');
    console.log(`User ID: ${users.id}`);
    console.log(`Name: ${users.name}`);
    console.log(`Username: ${users.username}`);
    console.log(`Email: ${users.email}`);
  
    console.log('**************************************************');
  } else {
    console.log(`User with ID ${userId} not found`);
  }
});

//******************************************************************************************************************************************
//                                                   TEST SCENARIO 3: NON-EXISTING USER
//******************************************************************************************************************************************
test('Negative Test: Non-existing user', async () => {
  const invalidUserId = 9999;

     const response = await apiRequest(
          apiContext,
          'GET',
          '/users/${invalidUserId}'
      );
  // Status code validation
 await validateStatusCode(response, 404);

  // Conditional message for non-existing user
  if (response.status() === 404) {
    console.log(`User with ID ${invalidUserId} does not exist.`);
  }
});
