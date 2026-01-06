# Planet Information API 🪐

A simple REST API providing information about planets in our solar system.

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Base URL
```
http://localhost:3000
```

### Available Endpoints

#### 1. Get All Planets
```
GET /planets
```
Returns a list of all planets in the solar system.

**Query Parameters:**
- `sortBy` - Sort by field (name, distanceFromSun, diameter, etc.)
- `order` - Sort order (asc, desc)

**Example:**
```
GET /planets?sortBy=distanceFromSun&order=asc
```

#### 2. Get Planet Details
```
GET /planets/{name}
```
Returns detailed information about a specific planet.

**Example:**
```
GET /planets/mars
```

#### 3. Get Planet Weather
```
GET /planets/{name}/weather
```
Returns current weather conditions for a planet.

**Example:**
```
GET /planets/earth/weather
```

#### 4. Search Planets
```
GET /planets/search
```
Filter planets based on various criteria.

**Query Parameters:**
- `habitable` - Filter by habitability (true/false)
- `minMoons` - Minimum number of moons
- `maxDistance` - Maximum distance from sun (million km)
- `hasAtmosphere` - Has substantial atmosphere (true/false)

**Examples:**
```
GET /planets/search?habitable=true
GET /planets/search?minMoons=1&maxDistance=500
GET /planets/search?hasAtmosphere=true
```

## Response Format

All responses follow this structure:

```json
{
  "success": true,
  "count": 8,
  "data": [...]
}
```

## Planet Data Structure

Each planet object contains:
- `id` - Unique identifier
- `name` - Planet name
- `distanceFromSun` - Distance in million kilometers
- `diameter` - Diameter in kilometers
- `mass` - Mass in 10^24 kg
- `moons` - Number of moons
- `orbitalPeriod` - Orbital period in Earth days
- `rotationPeriod` - Rotation period in Earth days
- `atmosphere` - Atmospheric composition
- `habitability` - Habitability status
- `description` - Brief description

## Example Usage

### Get all planets
```bash
curl http://localhost:3000/planets
```

### Get Mars details
```bash
curl http://localhost:3000/planets/mars
```

### Get Earth weather
```bash
curl http://localhost:3000/planets/earth/weather
```

### Search for habitable planets
```bash
curl http://localhost:3000/planets/search?habitable=true
```

## Development

This API is built with:
- Node.js
- Express.js
- CORS for cross-origin requests

To add new features or modify planet data, edit the `server.js` file.

## License

MIT
