/** biome-ignore-all lint/style/noExcessiveClassesPerFile: <ok> */
// Custom error classes for the DivinePride API wrapper

/**
 * Common error for the wrapper.
 */
export class DivinePrideError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DivinePrideError';
  }
}

/**
 * Error thrown when an invalid ID is provided.
 */
export class InvalidIdError extends DivinePrideError {
  constructor(id: unknown, message: string) {
    super(`Invalid ID: ${id}. ${message}.`);
    this.name = 'InvalidIdError';
  }
}

/**
 * Error thrown when an HTTP error occurs.
 */
export class HttpError extends DivinePrideError {
  status: number;
  responseBody: Response['body'];

  constructor(status: number, message: string, responseBody: Response['body']) {
    super(`HTTP error! status: ${status}. ${message}`);
    this.name = 'HttpError';
    this.status = status;
    this.responseBody = responseBody;
  }
}

/**
 * Error thrown when the API key is invalid/ missing.
 */
export class MissingApiKeyError extends DivinePrideError {
  constructor() {
    super(
      'Please provide DivinePride API key. You can get one here: https://www.divine-pride.net/account'
    );
    this.name = 'MissingApiKeyError';
  }
}

export class MissingApiArgumentsError extends DivinePrideError {
  constructor() {
    super(
      'Missing required API class arguments. You probably left something like this: new DivinePride()'
    );
    this.name = 'MissingApiArgumentsError';
  }
}
