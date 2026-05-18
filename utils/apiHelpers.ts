import {
    APIRequestContext,
    APIResponse
} from '@playwright/test';

import { apiRequest } from './apiClient';

export async function createUser(
    apiContext: APIRequestContext,
    payload: object
): Promise<APIResponse> {

    return await apiRequest(
        apiContext,
        'POST',
        '/users',
        payload
    );
}

export async function getUser(
    apiContext: APIRequestContext,
    userId: number
): Promise<APIResponse> {

    return await apiRequest(
        apiContext,
        'GET',
        `/users/${userId}`
    );
}

export async function updateUser(
    apiContext: APIRequestContext,
    userId: number,
    payload: object
): Promise<APIResponse> {

    return await apiRequest(
        apiContext,
        'PUT',
        `/users/${userId}`,
        payload
    );
}

export async function deleteUser(
    apiContext: APIRequestContext,
    userId: number
): Promise<APIResponse> {

    return await apiRequest(
        apiContext,
        'DELETE',
        `/users/${userId}`
    );
}