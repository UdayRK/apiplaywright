import { expect, APIResponse } from '@playwright/test';

//***************************************************************************************************************************************
//                                                        RESPONSE STATUS CODE
//***************************************************************************************************************************************

export async function validateStatusCode(response: APIResponse,expectedStatus: number)
 {
    expect(response.status()).toBe(expectedStatus);
 }

//***************************************************************************************************************************************
//                                                        TO VALIDATE RESPONSE STATUS
//***************************************************************************************************************************************

export async function validateResponseOk(response: APIResponse)
 {
    expect(response.ok()).toBeTruthy();
 }

//***************************************************************************************************************************************
//                                                        TO VALIDATE USER STRUCTURE
//***************************************************************************************************************************************

 export async function validateResponseType(
    responseBody: any
) {
    expect(typeof responseBody).toBe('object');
}

//***************************************************************************************************************************************
//                                                        TO VALIDATE USER STRUCTURE
//***************************************************************************************************************************************

//  export function validateUserStructure(user: any) {

//     expect(user).toHaveProperty('id');

//     expect(user).toHaveProperty('name');

//     expect(user).toHaveProperty('username');

//     expect(user).toHaveProperty('email');

//     expect(user.email).toContain('@');

// }