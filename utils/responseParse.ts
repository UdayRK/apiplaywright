import { APIResponse } from '@playwright/test';

export async function parseResponse(
    response: APIResponse
) {

    return await response.json();

}