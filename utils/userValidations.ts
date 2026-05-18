import { expect } from '@playwright/test';

export function validateUserStructure(user: any) {

    expect(user).toHaveProperty('id');

    expect(user).toHaveProperty('name');

    expect(user).toHaveProperty('username');

    expect(user).toHaveProperty('email');
}


export function validateUserData(
    actualData: any,
    expectedData: any
) {

    expect(actualData.name)
        .toBe(expectedData.name);

    expect(actualData.username)
        .toBe(expectedData.username);

    expect(actualData.email)
        .toBe(expectedData.email);
}


export function validateEmailFormat(
    email: string
) {
    expect(email).toContain('@');
}