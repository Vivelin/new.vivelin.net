export interface ApiErrorOptions extends ErrorOptions {
    /** The HTTP response from the API request. */
    response: Response;
}

/**
 * Represents errors that originate from the back-end API.
 */
export class ApiError extends Error {
    /** The HTTP response from the API. */
    public readonly response: Response;

    /** Gets the HTTP status code of the response. */
    public get status() {
        return this.response.status;
    }

    /** Gets the HTTP status text of the response. */
    public get statusText() {
        return this.response.statusText;
    }

    /**
     * Initializes a new instance of the {@link ApiError} with the specified message and options.
     * @param message A message that describes the error.
     * @param options Additional options for the error.
     */
    constructor(message: string, options: ApiErrorOptions) {
        super(message, options);
        Object.setPrototypeOf(this, ApiError.prototype);

        this.response = options.response;
    }
}

interface ApiFetchOptions<T> {
    /** A function that determines whether the response is of the expected type. */
    typeGuard?: (value: unknown) => value is T;
}

/**
 * Sends a GET request to the back-end API and returns the response.
 * @param relativeUrl The relative URL to the API resource to retrieve.
 * @returns The JSON-parsed object returned by the API.
 * @throws {ApiError} The API returned a non-successful status code.
 * @throws {SyntaxError} The API returned invalid JSON.
 * @throws {TypeError} The API returned value JSON, but the structure of the response did not match the expected type.
 */
export async function apiFetch<T = unknown>(
    relativeUrl: string,
    options?: ApiFetchOptions<T>,
) {
    const response = await fetch(`${process.env.API_BASE}${relativeUrl}`);
    const text = await response.text();

    let json: unknown;
    try {
        json = JSON.parse(text);
    } catch (e) {
        if (e instanceof SyntaxError) {
            throw new SyntaxError(
                `The call to ${response.url} returned ${response.status} ${response.statusText}, but the response is not valid JSON. Response: "${text}"`,
                { cause: e },
            );
        } else {
            throw new Error(
                `The call to ${response.url} returned ${response.status} ${response.statusText}, but an unknown error was caught while parsing the response. Response: "${text}"`,
                { cause: e },
            );
        }
    }

    if (!response.ok) {
        throw new ApiError(
            `The call to ${response.url} returned ${response.status} ${response.statusText}`,
            {
                cause: json, // Likely ProblemDetails
                response: response,
            },
        );
    }

    if (options?.typeGuard && !options.typeGuard(json)) {
        throw new TypeError(
            `The call to ${response.url} returned ${response.status} ${response.statusText}, but the structure of the response does not match the expected type.`,
        );
    }

    return json as T;
}
