import { test, expect, APIRequestContext } from '@playwright/test';

let apiContext: APIRequestContext;

test.beforeAll(async ({ playwright }) => {
  apiContext = await playwright.request.newContext({
    baseURL: 'https://jsonplaceholder.typicode.com'
  });
});

test.afterAll(async () => {
  await apiContext.dispose();
});

//******************************************************************************************************************************************
//                                                      TEST SCENARIO 1: FETCH ALL USER DETAILS
//******************************************************************************************************************************************

test('Scenario 1: Retrieve list of users', async () => {
  const response = await apiContext.get('/users');

  // Status code validation
  expect(response.status()).toBe(200);

  // Response validation
  expect(response.ok()).toBeTruthy();

  // Parse JSON
  const users = await response.json();

  // Structure validation
  expect(Array.isArray(users)).toBeTruthy();

  // Data integrity validation
  expect(users.length).toBeGreaterThan(0);

  console.log('**************** ALL USER DETAILS ****************');

  for (const user of users) {
    expect(user).toHaveProperty('id');
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('email');
    expect(user.email).toContain('@');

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

  const response = await apiContext.get(`/users/${userId}`);

  // Status code
  expect(response.status()).toBe(200);

  const user = await response.json();

  // Structure
  expect(typeof user).toBe('object');

  // Data validation
  expect(user.id).toBe(userId);
  expect(user).toHaveProperty('name');
  expect(user).toHaveProperty('email');
  expect(user.email).toContain('@');

  // Conditional console output
  if (user.id === userId) {
    console.log('*************** USER DETAILS FOUND ***************');
    console.log(`User ID: ${user.id}`);
    console.log(`Name: ${user.name}`);
    console.log(`Username: ${user.username}`);
    console.log(`Email: ${user.email}`);
    console.log(`Phone: ${user.phone}`);
    console.log(`Website: ${user.website}`);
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

  const response = await apiContext.get(`/users/${invalidUserId}`);

  expect(response.status()).toBe(404);

  // Conditional message for non-existing user
  if (response.status() === 404) {
    console.log(`User with ID ${invalidUserId} does not exist.`);
  }
});