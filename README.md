# Stock Dashboard

A mobile-responsive React web application for displaying NVDA stock information with dummy data.

## Features

- 📱 **Mobile-first responsive design** - Works seamlessly on phones, tablets, and desktops
- 📊 **Real-time stock metrics** - Price, change, volume, market cap, and more
- 📈 **Historical data view** - Recent price history at a glance
- 🎨 **Modern UI** - Gradient design with smooth animations

## Prerequisites

Before running this application, ensure you have:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

## Installation

1. Open a terminal in the project directory
2. Install dependencies:

```powershell
npm install
```

## Running the Application

Start the development server:

```powershell
npm run dev
```

The app will automatically open in your browser at `http://localhost:3000`

## Project Structure

```
Vibecoding/
├── src/
│   ├── data/
│   │   └── nvda-stock.json    # Dummy NVDA stock data
│   ├── App.jsx                # Main dashboard component
│   ├── App.css                # Dashboard styling
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite configuration
└── README.md                  # This file
```

## Next Steps

To integrate with a real API:

1. Install axios: `npm install axios`
2. Replace the JSON import with an API call in `App.jsx`:

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [stockData, setStockData] = useState(null);

  useEffect(() => {
    // Replace with your API endpoint
    axios.get('YOUR_API_ENDPOINT')
      .then(response => setStockData(response.data))
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  if (!stockData) return <div>Loading...</div>;
  
  // Rest of component...
}
```

## Building for Production

Create an optimized production build:

```powershell
npm run build
```

The built files will be in the `dist/` directory.

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Responsive styling with CSS Grid and Flexbox
