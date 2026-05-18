import {
    request,
    APIRequestContext,
    APIResponse
} from '@playwright/test';

import { ENV } from '../config/env';

export async function createAPIContext(): Promise<APIRequestContext> {

    return await request.newContext({
        baseURL: ENV.BASE_URL,
        extraHTTPHeaders: {
            Accept: 'application/json'
        }
    });
}

export async function apiRequest(
    apiContext: APIRequestContext,
    method: string,
    endpoint: string,
    payload?: object
): Promise<APIResponse> {

    return await apiContext.fetch(endpoint, {
        method,
        data: payload
    });
}