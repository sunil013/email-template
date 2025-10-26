# Work Timings Email Generator

A modern React-based application for generating pre-filled mailto links with daily or weekly work timings.

## Features

- **Modern Material-UI Design**: Beautiful, responsive interface built with Material-UI
- **Date & Time Pickers**: Native date and time pickers for easy time entry
- **Multiple Day Selection**: Add as many timing entries as needed
- **Editable Templates**: Customize both subject and body templates
- **Two Action Options**:
  - **Copy Email**: Copy the formatted email content to your clipboard
  - **Send Mail**: Open your email client with pre-filled mailto link
- **Local Storage Persistence**: Automatically saves your configurations
- **Smart Notifications**: Toast notifications for user feedback

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to the URL shown in the terminal (typically `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## Deployment to GitHub Pages

### Quick Deploy (Automatic)

1. **Push your code to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository → Settings → Pages
   - Under "Source", select **GitHub Actions**
   - The app will be available at: `https://YOUR_USERNAME.github.io/email-template/`

### Manual Deploy

1. **Update homepage in package.json:**
   Replace `YOUR_USERNAME` with your GitHub username

2. **Deploy:**
   ```bash
   npm run deploy
   ```

For more details, see [DEPLOY.md](./DEPLOY.md)

## Usage

1. **Email Configuration**: Enter the recipient's email address
2. **Add Timings**: Click "Add Day" to add timing entries with date, login, and logout times
3. **Customize Template**: Edit the subject and body. Use `[TIMINGS_TABLE]` as a placeholder for timings
4. **Copy or Send**:
   - Click "Copy Email" to copy the formatted content to your clipboard
   - Click "Send Mail" to open your email client with pre-filled fields

## How It Works

### Copy Email
- Formats all timing entries into a readable structure
- Injects them into your template at the `[TIMINGS_TABLE]` placeholder
- Copies the complete email content to your clipboard
- You can paste it anywhere you need

### Send Mail
- Formats all timing entries into a readable structure
- Injects them into your template at the `[TIMINGS_TABLE]` placeholder
- Creates a properly encoded mailto link
- Opens your default email client with all fields pre-filled

## Local Storage

The following data is automatically saved to your browser's local storage:
- Recipient email address
- Subject template
- Body template

Your settings will persist between sessions!

## Technologies Used

- **React 18** - UI Framework
- **Material-UI (MUI)** - Component library
- **MUI X Date Pickers** - Date and time pickers
- **Day.js** - Date manipulation
- **React Hooks** - State management
- **Vite** - Build tool
- **Local Storage API** - Data persistence

