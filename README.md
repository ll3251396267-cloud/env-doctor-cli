# env-doctor-cli

Fast, zero-dependency `.env` configuration and `.gitignore` security auditor for Node.js, Python, and container projects.

## Checks
- Missing or empty variables compared with `.env.example`
- Unreplaced placeholder values (`your_api_key`, `changeme`, `todo`)
- `.gitignore` protection rules to prevent `.env` leaks

## Usage
```bash
node env_doctor.mjs
```

## License
MIT
