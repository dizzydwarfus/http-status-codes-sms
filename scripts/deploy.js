const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

async function deploy() {
	console.log('🚀 Starting deployment...');

	try {
		// 1. Load environment variables
		const envPath = path.join(process.cwd(), '.env');
		if (!fs.existsSync(envPath)) {
			throw new Error('❌ .env file not found');
		}

		const envConfig = dotenv.parse(fs.readFileSync(envPath));
		console.log('✅ Loaded environment variables');

		// 2. Set Cloudflare secrets from .env.production
		console.log('🔐 Setting Cloudflare secrets...');

		// const secretsToSet = ['TWILIO_ACCOUNT_SID', 'TWILIO_AUTH_TOKEN', 'TWILIO_FROM_NUMBER', 'TWILIO_TO_NUMBER'];
		// for (const secretName of secretsToSet) {
		// 	if (envConfig[secretName]) {
		// 		console.log(`Setting secret: ${secretName}`);
		// 		execSync(`echo "${envConfig[secretName]}" | wrangler secret put ${secretName}`, { stdio: 'inherit' });
		// 	} else {
		// 		console.log(`⚠️  Warning: ${secretName} not found in .env`);
		// 	}
		// }
		console.log('🚀 Deploying to Cloudflare...');
		execSync('npx wrangler deploy', { stdio: 'inherit' });

		console.log('🎉 Deployment completed successfully!');
	} catch (error) {
		console.error('❌ Deployment failed:', error.message);
		process.exit(1);
	}
}

deploy();
