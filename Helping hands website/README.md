# HelpingHands - Donation Website

HelpingHands is a full-stack donation website built with Node.js, Express, MySQL, and modern web technologies. The website allows users to make donations and contact the organization.

## Features

- **Full-Stack Architecture**: Node.js backend with Express and MySQL database
- **Donation System**: Simple donation form with backend API integration
- **Contact System**: Contact form with backend storage
- **Modern UI**: Clean design with Baloo Bhai 2 font and custom color palette
- **Responsive Design**: Mobile and desktop friendly
- **Animations**: Smooth background gradients and cursor effects
- **Google Maps Integration**: Embedded map showing organization location

## Tech Stack

### Backend
- Node.js
- Express.js
- MySQL
- CORS

### Frontend
- HTML5
- CSS3
- JavaScript
- Bootstrap 3
- Google Fonts (Baloo Bhai 2)

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd helpinghands-donation-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MySQL Database**
   - Install MySQL Server if not already installed
   - Create a new database:
     ```sql
     CREATE DATABASE helpinghands;
     ```
   - Run the SQL script to create tables:
     ```bash
     mysql -u root -p helpinghands < config/database.sql
     ```
   - Update database credentials in `server.js` if needed (default: root user, no password)

4. **Start the server**
   ```bash
   npm start
   ```

5. **Open in browser**
   - Frontend: `http://localhost:3000/index.html`
   - API endpoints will be available at `http://localhost:3000/api/`

## API Endpoints

### Donations
- `POST /api/donate` - Submit a donation
- `GET /api/donations` - Get all donations with contact info (JOIN query)

### Contact
- `POST /api/contact` - Submit a contact message

## Project Structure

```
helpinghands-donation-website/
├── server.js                 # Main server file
├── package.json             # Dependencies and scripts
├── config/
│   └── database.sql         # Database setup script
├── controllers/
│   ├── donationController.js
│   └── contactController.js
├── routes/
│   ├── donations.js
│   └── contacts.js
├── index.html               # Home page
├── about.html               # About page
├── contact.html             # Contact page
├── donate.html              # Donation page
├── thankyou.html            # Thank you page
├── style.css                # Main stylesheet
├── images/                  # Image assets
└── README.md                # This file
```

## Color Palette

- Dark Blue: #16213e, #0f3460, #1a1a2e
- White: #ffffff
- Grey: #adb5bd
- Cream: #f8f9fa
- Black: #000000
- Red Accent: #e94560

## Development

- The backend runs on port 3000
- Static files are served from the root directory
- Database connection uses MySQL2 with promises
- CORS is enabled for cross-origin requests

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License. 
