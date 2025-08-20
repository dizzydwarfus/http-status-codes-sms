# HTTP Status Codes SMS Learning Worker

A Cloudflare Worker that sends daily HTTP status code information via SMS using Twilio to help you learn and memorize HTTP status codes.

## Features

- 📅 **Daily SMS**: Scheduled SMS with HTTP status codes at your preferred time
- 🎲 **Random Codes**: Get random status codes from the complete HTTP specification
- ⭐ **Common Codes**: Focus on the most frequently used status codes
- 🔍 **Specific Lookup**: Look up specific status codes by number
- 📱 **SMS Integration**: Uses Twilio for reliable SMS delivery
- 📚 **Complete Database**: All HTTP status codes from Mozilla Developer Network

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <your-repo>
cd http-status-codes-sms
npm install
```

### 2. Twilio Setup

1. Create a [Twilio account](https://www.twilio.com/try-twilio)
2. Get a Twilio phone number
3. Note down your Account SID and Auth Token from the Twilio Console

### 3. Configure Environment Variables

Set your Twilio credentials as Cloudflare Worker secrets:

```bash
# Set your Twilio credentials
wrangler secret put TWILIO_ACCOUNT_SID
# Enter your Twilio Account SID when prompted

wrangler secret put TWILIO_AUTH_TOKEN
# Enter your Twilio Auth Token when prompted

wrangler secret put TWILIO_FROM_NUMBER
# Enter your Twilio phone number (e.g., +1234567890)

wrangler secret put TWILIO_TO_NUMBER
# Enter your phone number to receive SMS (e.g., +1987654321)
```

### 4. Configure Schedule (Optional)

Edit `wrangler.jsonc` to change the SMS schedule:

```jsonc
"triggers": {
  "crons": [
    "0 9 * * *"  // 9:00 AM UTC daily (change as needed)
  ]
}
```

Common cron patterns:

- `0 9 * * *` - 9:00 AM UTC daily
- `0 8 * * 1-5` - 8:00 AM UTC weekdays only
- `0 7,19 * * *` - 7:00 AM and 7:00 PM UTC daily

### 5. Development and Testing

```bash
# Start local development server
npm run dev

# Test the scheduled handler
curl "http://localhost:8787/__scheduled?cron=*+*+*+*+*"
```

### 6. Deploy

```bash
npm run deploy
```

## Customization

### Change Focus to Specific Categories

In `src/index.ts`, you can modify the scheduled handler to focus on specific categories:

```typescript
// For only client errors (4xx)
const clientErrors = getClientErrorCodes();
const todaysCode = clientErrors[Math.floor(Math.random() * clientErrors.length)];

// For only server errors (5xx)
const serverErrors = getServerErrorCodes();
const todaysCode = serverErrors[Math.floor(Math.random() * serverErrors.length)];

// For only successful responses (2xx)
const successCodes = getSuccessfulCodes();
const todaysCode = successCodes[Math.floor(Math.random() * successCodes.length)];
```

### Modify SMS Message Format

Edit the `formatStatusCodeForSMS` function in `src/http-status-codes.ts` to customize the message format.

## HTTP Status Codes Database

The complete database includes:

- **1xx Informational** (4 codes): 100-103
- **2xx Successful** (10 codes): 200-226
- **3xx Redirection** (9 codes): 300-308
- **4xx Client Error** (29 codes): 400-451
- **5xx Server Error** (12 codes): 500-511

Each status code includes:

- Code number
- Official name
- Detailed description
- Category
- Deprecation/experimental status
- Related protocols (WebDAV, etc.)

## Common Status Codes for Learning

The system includes a curated list of the most important status codes to learn:

- 200 (OK), 201 (Created), 204 (No Content)
- 301 (Moved Permanently), 302 (Found), 304 (Not Modified)
- 400 (Bad Request), 401 (Unauthorized), 403 (Forbidden), 404 (Not Found), 405 (Method Not Allowed), 429 (Too Many Requests)
- 500 (Internal Server Error), 502 (Bad Gateway), 503 (Service Unavailable)
