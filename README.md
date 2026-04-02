# ClearPath

ClearPath is a modern, community-driven incident reporting platform. It allows users to pinpoint real-time local issues—such as construction, road closures, or hazards—directly on an interactive map to help others navigate their surroundings safely and efficiently.

![App Main Interface](./public/screenshots/dashboard.png)

## Features

* **Interactive Pinpointing**: Skip the typing. Click anywhere on the map to accurately mark an incident location.
* **Live GPS Integration**: Automatically centers on your current location and reverse-geocodes your coordinates into readable addresses.
* **Smart Filtering**: Toggle between categories like Construction, Hazards, and Events to see only what matters to you.
* **System Boot Sequence**: A polished, modern loading experience that ensures all spatial data is synced before entry.
* **Responsive Design**: A sleek, SaaS-inspired UI built with Tailwind CSS that works across desktop and mobile.

## Tech Stack

* **Frontend**: React.js (Vite)
* **Styling**: Tailwind CSS
* **Mapping**: Leaflet.js & React-Leaflet
* **Geocoding**: OpenStreetMap (Nominatim API)

## Screenshots

### 1. Modern Boot Sequence
The app initializes with a clean, professional sync screen to fetch local network data.
![Boot Screen](./public/screenshots/dashboard.png)

### 2. Precise Reporting
Users can interact with the map to drop a "ghost marker" before confirming an incident.
![Reporting Modal](./public/screenshots/modal.png)

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone [https://github.com/your-username/clear-path.git](https://github.com/your-username/clear-path.git)
   ```
2. **Install dependencies**
  ```bash
  npm install
  ```
3. **Run the development server**
   ```bash
   npm run dev
   ```
