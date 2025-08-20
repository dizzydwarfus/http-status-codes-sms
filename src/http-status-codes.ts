/**
 * HTTP Status Codes
 * Compiled from Mozilla Developer Network (MDN) documentation
 * https://developer.mozilla.org/en-US/docs/Web/HTTP/Status
 *
 * This file contains all standard HTTP status codes organized by category
 * for use in learning applications and API development.
 */

export interface HttpStatusCode {
	code: number;
	name: string;
	description: string;
	category: 'Informational' | 'Successful' | 'Redirection' | 'Client Error' | 'Server Error';
	isDeprecated?: boolean;
	isExperimental?: boolean;
	relatedProtocol?: string;
}

export const HTTP_STATUS_CODES: HttpStatusCode[] = [
	// 1xx Informational responses
	{
		code: 100,
		name: 'Continue',
		description:
			'This interim response indicates that the client should continue the request or ignore the response if the request is already finished.',
		category: 'Informational',
	},
	{
		code: 101,
		name: 'Switching Protocols',
		description:
			'This code is sent in response to an Upgrade request header from the client and indicates the protocol the server is switching to.',
		category: 'Informational',
	},
	{
		code: 102,
		name: 'Processing',
		description:
			'This code was used in WebDAV contexts to indicate that a request has been received by the server, but no status was available at the time of the response.',
		category: 'Informational',
		isDeprecated: true,
		relatedProtocol: 'WebDAV',
	},
	{
		code: 103,
		name: 'Early Hints',
		description:
			'This status code is primarily intended to be used with the Link header, letting the user agent start preloading resources while the server prepares a response.',
		category: 'Informational',
	},

	// 2xx Successful responses
	{
		code: 200,
		name: 'OK',
		description:
			'The request succeeded. The result meaning depends on the HTTP method: GET (resource fetched), HEAD (headers included), PUT/POST (resource describing result), TRACE (message body contains request).',
		category: 'Successful',
	},
	{
		code: 201,
		name: 'Created',
		description:
			'The request succeeded, and a new resource was created as a result. This is typically the response sent after POST requests, or some PUT requests.',
		category: 'Successful',
	},
	{
		code: 202,
		name: 'Accepted',
		description:
			'The request has been received but not yet acted upon. It is noncommittal, since there is no way in HTTP to later send an asynchronous response indicating the outcome of the request.',
		category: 'Successful',
	},
	{
		code: 203,
		name: 'Non-Authoritative Information',
		description:
			'This response code means the returned metadata is not exactly the same as is available from the origin server, but is collected from a local or a third-party copy.',
		category: 'Successful',
	},
	{
		code: 204,
		name: 'No Content',
		description:
			'There is no content to send for this request, but the headers are useful. The user agent may update its cached headers for this resource with the new ones.',
		category: 'Successful',
	},
	{
		code: 205,
		name: 'Reset Content',
		description: 'Tells the user agent to reset the document which sent this request.',
		category: 'Successful',
	},
	{
		code: 206,
		name: 'Partial Content',
		description: 'This response code is used in response to a range request when the client has requested a part or parts of a resource.',
		category: 'Successful',
	},
	{
		code: 207,
		name: 'Multi-Status',
		description: 'Conveys information about multiple resources, for situations where multiple status codes might be appropriate.',
		category: 'Successful',
		relatedProtocol: 'WebDAV',
	},
	{
		code: 208,
		name: 'Already Reported',
		description:
			'Used inside a <dav:propstat> response element to avoid repeatedly enumerating the internal members of multiple bindings to the same collection.',
		category: 'Successful',
		relatedProtocol: 'WebDAV',
	},
	{
		code: 226,
		name: 'IM Used',
		description:
			'The server has fulfilled a GET request for the resource, and the response is a representation of the result of one or more instance-manipulations applied to the current instance.',
		category: 'Successful',
		relatedProtocol: 'HTTP Delta encoding',
	},

	// 3xx Redirection messages
	{
		code: 300,
		name: 'Multiple Choices',
		description:
			'In agent-driven content negotiation, the request has more than one possible response and the user agent or user should choose one of them.',
		category: 'Redirection',
	},
	{
		code: 301,
		name: 'Moved Permanently',
		description: 'The URL of the requested resource has been changed permanently. The new URL is given in the response.',
		category: 'Redirection',
	},
	{
		code: 302,
		name: 'Found',
		description:
			'This response code means that the URI of requested resource has been changed temporarily. Further changes in the URI might be made in the future.',
		category: 'Redirection',
	},
	{
		code: 303,
		name: 'See Other',
		description: 'The server sent this response to direct the client to get the requested resource at another URI with a GET request.',
		category: 'Redirection',
	},
	{
		code: 304,
		name: 'Not Modified',
		description:
			'This is used for caching purposes. It tells the client that the response has not been modified, so the client can continue to use the same cached version.',
		category: 'Redirection',
	},
	{
		code: 305,
		name: 'Use Proxy',
		description:
			'Defined in a previous version of the HTTP specification to indicate that a requested response must be accessed by a proxy. It has been deprecated due to security concerns.',
		category: 'Redirection',
		isDeprecated: true,
	},
	{
		code: 306,
		name: 'unused',
		description: 'This response code is no longer used; but is reserved. It was used in a previous version of the HTTP/1.1 specification.',
		category: 'Redirection',
		isDeprecated: true,
	},
	{
		code: 307,
		name: 'Temporary Redirect',
		description:
			'The server sends this response to direct the client to get the requested resource at another URI with the same method that was used in the prior request.',
		category: 'Redirection',
	},
	{
		code: 308,
		name: 'Permanent Redirect',
		description: 'This means that the resource is now permanently located at another URI, specified by the Location response header.',
		category: 'Redirection',
	},

	// 4xx Client error responses
	{
		code: 400,
		name: 'Bad Request',
		description:
			'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
		category: 'Client Error',
	},
	{
		code: 401,
		name: 'Unauthorized',
		description:
			'Although the HTTP standard specifies "unauthorized", semantically this response means "unauthenticated". That is, the client must authenticate itself to get the requested response.',
		category: 'Client Error',
	},
	{
		code: 402,
		name: 'Payment Required',
		description:
			'The initial purpose of this code was for digital payment systems, however this status code is rarely used and no standard convention exists.',
		category: 'Client Error',
	},
	{
		code: 403,
		name: 'Forbidden',
		description:
			'The client does not have access rights to the content; that is, it is unauthorized, so the server is refusing to give the requested resource.',
		category: 'Client Error',
	},
	{
		code: 404,
		name: 'Not Found',
		description:
			'The server cannot find the requested resource. In the browser, this means the URL is not recognized. This response code is probably the most well known due to its frequent occurrence on the web.',
		category: 'Client Error',
	},
	{
		code: 405,
		name: 'Method Not Allowed',
		description:
			'The request method is known by the server but is not supported by the target resource. For example, an API may not allow DELETE on a resource, or the TRACE method entirely.',
		category: 'Client Error',
	},
	{
		code: 406,
		name: 'Not Acceptable',
		description:
			"This response is sent when the web server, after performing server-driven content negotiation, doesn't find any content that conforms to the criteria given by the user agent.",
		category: 'Client Error',
	},
	{
		code: 407,
		name: 'Proxy Authentication Required',
		description: 'This is similar to 401 Unauthorized but authentication is needed to be done by a proxy.',
		category: 'Client Error',
	},
	{
		code: 408,
		name: 'Request Timeout',
		description:
			'This response is sent on an idle connection by some servers, even without any previous request by the client. It means that the server would like to shut down this unused connection.',
		category: 'Client Error',
	},
	{
		code: 409,
		name: 'Conflict',
		description: 'This response is sent when a request conflicts with the current state of the server.',
		category: 'Client Error',
	},
	{
		code: 410,
		name: 'Gone',
		description: 'This response is sent when the requested content has been permanently deleted from server, with no forwarding address.',
		category: 'Client Error',
	},
	{
		code: 411,
		name: 'Length Required',
		description: 'Server rejected the request because the Content-Length header field is not defined and the server requires it.',
		category: 'Client Error',
	},
	{
		code: 412,
		name: 'Precondition Failed',
		description: 'In conditional requests, the client has indicated preconditions in its headers which the server does not meet.',
		category: 'Client Error',
	},
	{
		code: 413,
		name: 'Content Too Large',
		description:
			'The request body is larger than limits defined by server. The server might close the connection or return an Retry-After header field.',
		category: 'Client Error',
	},
	{
		code: 414,
		name: 'URI Too Long',
		description: 'The URI requested by the client is longer than the server is willing to interpret.',
		category: 'Client Error',
	},
	{
		code: 415,
		name: 'Unsupported Media Type',
		description: 'The media format of the requested data is not supported by the server, so the server is rejecting the request.',
		category: 'Client Error',
	},
	{
		code: 416,
		name: 'Range Not Satisfiable',
		description:
			"The ranges specified by the Range header field in the request cannot be fulfilled. It's possible that the range is outside the size of the target resource's data.",
		category: 'Client Error',
	},
	{
		code: 417,
		name: 'Expectation Failed',
		description: 'This response code means the expectation indicated by the Expect request header field cannot be met by the server.',
		category: 'Client Error',
	},
	{
		code: 418,
		name: "I'm a teapot",
		description:
			"The server refuses the attempt to brew coffee with a teapot. This is a reference to Hyper Text Coffee Pot Control Protocol defined in April Fools' jokes in 1998 and 2014.",
		category: 'Client Error',
	},
	{
		code: 421,
		name: 'Misdirected Request',
		description:
			'The request was directed at a server that is not able to produce a response. This can be sent by a server that is not configured to produce responses for the combination of scheme and authority.',
		category: 'Client Error',
	},
	{
		code: 422,
		name: 'Unprocessable Content',
		description: 'The request was well-formed but was unable to be followed due to semantic errors.',
		category: 'Client Error',
		relatedProtocol: 'WebDAV',
	},
	{
		code: 423,
		name: 'Locked',
		description: 'The resource that is being accessed is locked.',
		category: 'Client Error',
		relatedProtocol: 'WebDAV',
	},
	{
		code: 424,
		name: 'Failed Dependency',
		description: 'The request failed due to failure of a previous request.',
		category: 'Client Error',
		relatedProtocol: 'WebDAV',
	},
	{
		code: 425,
		name: 'Too Early',
		description: 'Indicates that the server is unwilling to risk processing a request that might be replayed.',
		category: 'Client Error',
		isExperimental: true,
	},
	{
		code: 426,
		name: 'Upgrade Required',
		description:
			'The server refuses to perform the request using the current protocol but might be willing to do so after the client upgrades to a different protocol.',
		category: 'Client Error',
	},
	{
		code: 428,
		name: 'Precondition Required',
		description:
			"The origin server requires the request to be conditional. This response is intended to prevent the 'lost update' problem.",
		category: 'Client Error',
	},
	{
		code: 429,
		name: 'Too Many Requests',
		description: 'The user has sent too many requests in a given amount of time (rate limiting).',
		category: 'Client Error',
	},
	{
		code: 431,
		name: 'Request Header Fields Too Large',
		description:
			'The server is unwilling to process the request because its header fields are too large. The request may be resubmitted after reducing the size of the request header fields.',
		category: 'Client Error',
	},
	{
		code: 451,
		name: 'Unavailable For Legal Reasons',
		description: 'The user agent requested a resource that cannot legally be provided, such as a web page censored by a government.',
		category: 'Client Error',
	},

	// 5xx Server error responses
	{
		code: 500,
		name: 'Internal Server Error',
		description:
			'The server has encountered a situation it does not know how to handle. This error is generic, indicating that the server cannot find a more appropriate 5XX status code to respond with.',
		category: 'Server Error',
	},
	{
		code: 501,
		name: 'Not Implemented',
		description:
			'The request method is not supported by the server and cannot be handled. The only methods that servers are required to support are GET and HEAD.',
		category: 'Server Error',
	},
	{
		code: 502,
		name: 'Bad Gateway',
		description:
			'This error response means that the server, while working as a gateway to get a response needed to handle the request, got an invalid response.',
		category: 'Server Error',
	},
	{
		code: 503,
		name: 'Service Unavailable',
		description:
			'The server is not ready to handle the request. Common causes are a server that is down for maintenance or that is overloaded.',
		category: 'Server Error',
	},
	{
		code: 504,
		name: 'Gateway Timeout',
		description: 'This error response is given when the server is acting as a gateway and cannot get a response in time.',
		category: 'Server Error',
	},
	{
		code: 505,
		name: 'HTTP Version Not Supported',
		description: 'The HTTP version used in the request is not supported by the server.',
		category: 'Server Error',
	},
	{
		code: 506,
		name: 'Variant Also Negotiates',
		description:
			'The server has an internal configuration error: during content negotiation, the chosen variant is configured to engage in content negotiation itself, which results in circular references.',
		category: 'Server Error',
	},
	{
		code: 507,
		name: 'Insufficient Storage',
		description:
			'The method could not be performed on the resource because the server is unable to store the representation needed to successfully complete the request.',
		category: 'Server Error',
		relatedProtocol: 'WebDAV',
	},
	{
		code: 508,
		name: 'Loop Detected',
		description: 'The server detected an infinite loop while processing the request.',
		category: 'Server Error',
		relatedProtocol: 'WebDAV',
	},
	{
		code: 510,
		name: 'Not Extended',
		description:
			'The client request declares an HTTP Extension that should be used to process the request, but the extension is not supported.',
		category: 'Server Error',
	},
	{
		code: 511,
		name: 'Network Authentication Required',
		description: 'Indicates that the client needs to authenticate to gain network access.',
		category: 'Server Error',
	},
];

// Helper functions for easy access to status codes by category
export const getInformationalCodes = (): HttpStatusCode[] => HTTP_STATUS_CODES.filter((code) => code.category === 'Informational');

export const getSuccessfulCodes = (): HttpStatusCode[] => HTTP_STATUS_CODES.filter((code) => code.category === 'Successful');

export const getRedirectionCodes = (): HttpStatusCode[] => HTTP_STATUS_CODES.filter((code) => code.category === 'Redirection');

export const getClientErrorCodes = (): HttpStatusCode[] => HTTP_STATUS_CODES.filter((code) => code.category === 'Client Error');

export const getServerErrorCodes = (): HttpStatusCode[] => HTTP_STATUS_CODES.filter((code) => code.category === 'Server Error');

// Get a random status code from all or a specific category
export const getRandomStatusCode = (category?: HttpStatusCode['category']): HttpStatusCode => {
	const codes = category ? HTTP_STATUS_CODES.filter((code) => code.category === category) : HTTP_STATUS_CODES;

	const randomIndex = Math.floor(Math.random() * codes.length);
	return codes[randomIndex];
};

// Get status code by code number
export const getStatusCodeByNumber = (code: number): HttpStatusCode | undefined => {
	return HTTP_STATUS_CODES.find((statusCode) => statusCode.code === code);
};

// Get all status codes in a specific range
export const getStatusCodesInRange = (min: number, max: number): HttpStatusCode[] => {
	return HTTP_STATUS_CODES.filter((code) => code.code >= min && code.code <= max);
};

// Get commonly used status codes (most important ones to learn)
export const getCommonStatusCodes = (): HttpStatusCode[] => {
	const commonCodes = [200, 201, 204, 301, 302, 304, 400, 401, 403, 404, 405, 429, 500, 502, 503];
	return HTTP_STATUS_CODES.filter((code) => commonCodes.includes(code.code));
};

// Format status code for SMS message
export const formatStatusCodeForSMS = (statusCode: HttpStatusCode): string => {
	const deprecated = statusCode.isDeprecated ? ' (DEPRECATED)' : '';
	const experimental = statusCode.isExperimental ? ' (EXPERIMENTAL)' : '';
	const protocol = statusCode.relatedProtocol ? ` [${statusCode.relatedProtocol}]` : '';

	return `${statusCode.code} ${statusCode.name}${deprecated}${experimental}${protocol}\n\n${statusCode.description}`;
};
