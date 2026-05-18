import {test,APIRequestContext} from '@playwright/test';

import { createAPIContext } from '../utils/apiClient';

import {validateStatusCode,validateResponseType} from '../utils/responseValidations';

import {validateUserData,validateEmailFormat,validateUserStructure} from '../utils/userValidations';

import { parseResponse } from '../utils/responseParse';

import { updateUser } from '../utils/apiHelpers';

import {updateUserPayload,invalidUserPayload} from '../data/userData';

let apiContext: APIRequestContext;

test.beforeAll(async () => {

    apiContext = await createAPIContext();

});

test.afterAll(async () => {

    await apiContext.dispose();

});

test.describe('PUT Users API Tests', () => {

    //******************************************************************************************************************************************
    // TEST SCENARIO 1: UPDATE EXISTING USER
    //******************************************************************************************************************************************

    test('01 Verify using PUT method able to update existing user successfully', async () => {

        const userId = 1;

        const response = await updateUser(
            apiContext,
            userId,
            updateUserPayload
        );

        // Validate Status Code
        await validateStatusCode(response, 200);

        // Parse Response
        const responseBody = await parseResponse(response);

        console.log(responseBody);

        // Validate Response Type
        validateResponseType(responseBody);

        // Validate Required Fields
        validateUserStructure(responseBody);

        // Validate Response Data
        validateUserData(responseBody, updateUserPayload);

        // Validate Email Format
        validateEmailFormat(responseBody.email);

    });

    //******************************************************************************************************************************************
    // TEST SCENARIO 2: UPDATE USER BY LEAVING NAME FIELD BLANK
    //******************************************************************************************************************************************

    test('02 Verify using PUT method able to update user by leaving name field blank', async () => {

        const userId = 1;

        const response = await updateUser(
            apiContext,
            userId,
            invalidUserPayload[0]
        );

        // Validate Status Code
        await validateStatusCode(response, 200);

        // Parse Response
        const responseBody = await parseResponse(response);

        console.log(responseBody);

        // Validate Response Type
        validateResponseType(responseBody);

        // Validate Required Fields
        validateUserStructure(responseBody);

        // Validate Response Data
        validateUserData(responseBody, invalidUserPayload[0]);

        // Validate Email Format
        validateEmailFormat(responseBody.email);

    });

    //******************************************************************************************************************************************
    // TEST SCENARIO 3: UPDATE USER BY LEAVING USERNAME FIELD BLANK
    //******************************************************************************************************************************************

    test('03 Verify using PUT method able to update user by leaving username field blank', async () => {

        const userId = 1;

        const response = await updateUser(
            apiContext,
            userId,
            invalidUserPayload[1]
        );

        // Validate Status Code
        await validateStatusCode(response, 200);

        // Parse Response
        const responseBody = await parseResponse(response);

        console.log(responseBody);

        // Validate Response Type
        validateResponseType(responseBody);

        // Validate Required Fields
        validateUserStructure(responseBody);

        // Validate Response Data
        validateUserData(responseBody, invalidUserPayload[1]);

        // Validate Email Format
        validateEmailFormat(responseBody.email);

    });

    //******************************************************************************************************************************************
    // TEST SCENARIO 4: UPDATE USER BY LEAVING EMAIL FIELD BLANK
    //******************************************************************************************************************************************

    test('04 Verify using PUT method able to update user by leaving email field blank', async () => {

        const userId = 1;

        const response = await updateUser(
            apiContext,
            userId,
            invalidUserPayload[2]
        );

        // Validate Status Code
        await validateStatusCode(response, 200);

        // Parse Response
        const responseBody = await parseResponse(response);

        console.log(responseBody);

        // Validate Response Type
        validateResponseType(responseBody);

        // Validate Required Fields
        validateUserStructure(responseBody);

        // Validate Response Data
        validateUserData(responseBody, invalidUserPayload[2]);

        // Email validation skipped because email is blank

    });

});