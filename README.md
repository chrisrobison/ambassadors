# Admin Portal for Airtable

An admin portal for managing events and announcements backed by Airtable, plus an example Node.js/Express proxy (`server.js`) for the Airtable API.

## 📋 Overview

This project provides a complete solution for organizations to manage and display events and announcements. It consists of a public-facing page for visitors and a secure admin portal for content management. See "Security status" below before deploying anything publicly.

![Admin Portal Screenshot](https://via.placeholder.com/800x450?text=Admin+Portal+Screenshot)

## ✨ Features

- **Airtable Integration**: an example Node.js proxy (`server.js`) can hold the Airtable credentials server-side
- **Dashboard**: At-a-glance statistics and recent activity tracking
- **Event Management**: Create, edit, and delete events with detailed information
- **Announcement System**: Manage public announcements with draft/published status
- **Responsive Design**: Fully responsive interface works on desktop and mobile
- **Proxy hardening (partial)**: API rate limiting and error sanitization in `server.js`; no authentication

## 🛠️ Tech Stack

- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **Backend**: Node.js, Express
- **Database**: Airtable
- **Security**: dotenv, express-rate-limit
- **API Communication**: Axios

## Security status (read before deploying)

- **A server-side proxy is required for the admin pages.** `announcements-admin.html` and `events-admin.html` (repo root) currently call the Airtable API directly from the browser using a token read from `config.js`. Any token placed in a browser-loaded file is visible to every visitor who can load that page, so do not host these pages publicly with a real token in `config.js`. To deploy them, rewrite them to call a server-side proxy instead.
- `server.js` is an example proxy that keeps the token in `.env`. It has **no authentication or authorization**: anyone who can reach it can read and modify the Airtable base through it. Put it behind your own authentication (and restrict CORS) before exposing it. `public/portal.html` and `public/index.html` use this proxy for Events/Announcements but still contain legacy direct-Airtable code paths that read the token from `config.js`.
- Credentials are not stored in the repository. Copy `config.example.js` to `config.js` (and `public/config.example.js` to `public/config.js`) and fill in your own values; `config.js` and `.env` are gitignored.
- An earlier version of this repository committed an Airtable token. Anything committed earlier must be treated as compromised and rotated; it remains in git history.

## 🚀 Getting Started

### Prerequisites

- Node.js v14 or higher
- npm (Node Package Manager)
- Airtable account with appropriate base configuration
- Personal Access Token (PAT) for Airtable API access

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/admin-portal.git
   cd admin-portal
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with your Airtable credentials:
   ```
   AIRTABLE_PERSONAL_ACCESS_TOKEN=your_personal_access_token
   AIRTABLE_BASE_ID=your_base_id
   PORT=2415
   ```

   For the browser pages, also copy `config.example.js` to `config.js` (and `public/config.example.js` to `public/config.js`).

4. Start the server:
   ```bash
   npm start
   ```

5. Access the application:
   - Public page: `http://localhost:2415/`
   - Admin portal: `http://localhost:2415/portal`

### Airtable Base Structure

This application requires the following Airtable base structure:

**Events Table:**
- Event Name (Text)
- Date and Time (DateTime)
- Description (Long Text)
- Chapter (Link to Chapters table)
- Attendance (Number)
- Group Photo (Attachment)
- All Photos (URL)
- Email List (URL)

**Announcements Table:**
- Title (Text)
- Content (Long Text)
- Status (Single Select: "Draft" or "Published")
- Image (URL)
- Chapters (Link to Chapters table)
- People (Link to People table)

## 🔒 Security Features

- **Credential handling**: when the proxy is used, Airtable credentials are read server-side from `.env`
- **Rate Limiting**: Prevents API abuse (100 requests per 15 minutes per IP)
- **Error Sanitization**: Prevents exposure of sensitive information in errors
- **CORS Configuration**: Configurable access control for API endpoints

## 🌐 API Endpoints

The proxy server provides these endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/:table` | Get all records from a table |
| GET | `/api/:table/:id` | Get a specific record |
| POST | `/api/:table` | Create new record(s) |
| PATCH | `/api/:table` | Update record(s) |
| DELETE | `/api/:table/:id` | Delete a record |

## 🔧 Configuration Options

### Environment Variables

- `AIRTABLE_PERSONAL_ACCESS_TOKEN`: Your Airtable Personal Access Token
- `AIRTABLE_BASE_ID`: Your Airtable Base ID
- `PORT`: Server port (default: 2415)
- `NODE_ENV`: Set to "production" for production mode

### Customizing the UI

The admin portal UI can be customized by modifying CSS variables:

```css
:root {
    --primary-yellow: #ffdd00;
    --dark-text: #1a1a1a;
    /* other variables */
}
```

## 🚢 Deployment

### For Production

1. Set up your server environment (Node.js v14+)
2. Clone the repository
3. Install dependencies: `npm install --production`
4. Set up environment variables securely
5. Start with a process manager: `pm2 start server.js --name admin-portal`
6. Configure a reverse proxy (Nginx/Apache) with HTTPS

### Security Recommendations

1. Always use HTTPS in production
2. Implement authentication for the admin portal and the proxy (not provided)
3. Restrict CORS to your specific domains
4. Regularly update dependencies
5. Set up proper logging

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👏 Acknowledgements

- [Airtable](https://airtable.com/) for the flexible database
- [Express](https://expressjs.com/) for the server framework
- [Axios](https://axios-http.com/) for HTTP requests
