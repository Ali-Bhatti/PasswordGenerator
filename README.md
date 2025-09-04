# 🔐 Password Generator

A modern, secure, and visually stunning password generator built with React and TailwindCSS. Generate strong, customizable passwords with an elegant glassmorphism UI design.


## ✨ Features

- **🎨 Modern UI Design**: Beautiful glassmorphism interface with gradient backgrounds
- **🔒 Secure Password Generation**: Cryptographically random password generation
- **⚙️ Customizable Options**: 
  - Adjustable length (1-20 characters)
  - Include/exclude numbers
  - Include/exclude special characters
- **📋 One-Click Copy**: Copy passwords to clipboard with visual feedback
- **💪 Password Strength Indicator**: Visual strength meter with color coding
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **⚡ Real-time Updates**: Passwords update automatically when settings change
- **🎯 Smooth Animations**: Micro-interactions and hover effects for better UX

## 🛠️ Technologies Used

- **React** - Frontend framework
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Modern icon library
- **JavaScript** - Core functionality

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/password-generator.git
cd password-generator
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
password-generator/
├── src/
│   ├── components/
│   │   └── PasswordGenerator.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── public/
│   └── icon.svg
├── package.json
└── README.md
```

## 🎯 Usage

1. **Set Password Length**: Use the slider to choose your desired password length (1-20 characters)
2. **Choose Character Types**: 
   - Toggle "Include Numbers" to add digits (0-9)
   - Toggle "Include Special Characters" to add symbols (!@#$%^&*)
3. **Generate Password**: Click "Generate New Password" or adjust settings for auto-generation
4. **Copy Password**: Click the copy button to save the password to your clipboard
5. **Check Strength**: View the password strength indicator for security assessment

