import axios from 'axios';
import { getConfig } from './config.js';

function getBaseURL() {
  const configuredUrl = getConfig('baseUrl');
  return configuredUrl || 'https://6-dot-authentiqio.appspot.com';
}

function getHeaders() {
  const headers = {
    'Content-Type': 'application/json'
  };

  const apiKey = getConfig('apiKey');
  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`;
  }

  return headers;
}

async function request(endpoint, method = 'GET', data = null) {
  const baseURL = getBaseURL();
  try {
    const config = {
      method,
      url: `${baseURL}${endpoint}`,
      headers: getHeaders()
    };

    if (data) {
      config.data = data;
    }

    const response = await axios(config);
    return response.data;
  } catch (error) {
    if (error.response?.data) {
      throw new Error(`API Error: ${JSON.stringify(error.response.data)}`);
    }
    throw new Error(`Request failed: ${error.message}`);
  }
}

// ============================================================
// API Methods
// ============================================================

/**
 * /key
 */
export async function key_revoke_nosecret(params = {}) {
  const endpoint = '/key';
  return await request(endpoint, 'DELETE', params);
}

/**
 * /key
 */
export async function key_register(params = {}) {
  const endpoint = '/key';
  return await request(endpoint, 'POST', params);
}

/**
 * /key/{PK}
 */
export async function key_revoke(params = {}) {
  const endpoint = '/key/{PK}';
  return await request(endpoint, 'DELETE', params);
}

/**
 * /key/{PK}
 */
export async function key_retrieve(params = {}) {
  const endpoint = '/key/{PK}';
  return await request(endpoint, 'GET', params);
}

/**
 * /key/{PK}
 */
export async function key_update(params = {}) {
  const endpoint = '/key/{PK}';
  return await request(endpoint, 'POST', params);
}

/**
 * /key/{PK}
 */
export async function key_bind(params = {}) {
  const endpoint = '/key/{PK}';
  return await request(endpoint, 'PUT', params);
}

/**
 * /login
 */
export async function push_login_request(params = {}) {
  const endpoint = '/login';
  return await request(endpoint, 'POST', params);
}

/**
 * /scope
 */
export async function sign_request(params = {}) {
  const endpoint = '/scope';
  return await request(endpoint, 'POST', params);
}

/**
 * /scope/{job}
 */
export async function sign_delete(params = {}) {
  const endpoint = '/scope/{job}';
  return await request(endpoint, 'DELETE', params);
}

/**
 * /scope/{job}
 */
export async function sign_retrieve(params = {}) {
  const endpoint = '/scope/{job}';
  return await request(endpoint, 'GET', params);
}

