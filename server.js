const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample planet data
const planets = [
  {
    id: 1,
    name: 'Mercury',
    distanceFromSun: 57.9, // million km
    diameter: 4879, // km
    mass: 0.330, // 10^24 kg
    moons: 0,
    orbitalPeriod: 88, // Earth days
    rotationPeriod: 59, // Earth days
    atmosphere: 'Very thin (mostly oxygen, sodium, hydrogen)',
    habitability: 'Not habitable',
    description: 'The smallest planet and closest to the Sun'
  },
  {
    id: 2,
    name: 'Venus',
    distanceFromSun: 108.2,
    diameter: 12104,
    mass: 4.87,
    moons: 0,
    orbitalPeriod: 225,
    rotationPeriod: 243,
    atmosphere: 'Thick (96% carbon dioxide)',
    habitability: 'Not habitable',
    description: 'Hottest planet with extreme greenhouse effect'
  },
  {
    id: 3,
    name: 'Earth',
    distanceFromSun: 149.6,
    diameter: 12756,
    mass: 5.97,
    moons: 1,
    orbitalPeriod: 365,
    rotationPeriod: 1,
    atmosphere: 'Nitrogen (78%), Oxygen (21%)',
    habitability: 'Habitable',
    description: 'Our home planet, perfect for life'
  },
  {
    id: 4,
    name: 'Mars',
    distanceFromSun: 227.9,
    diameter: 6792,
    mass: 0.642,
    moons: 2,
    orbitalPeriod: 687,
    rotationPeriod: 1.03,
    atmosphere: 'Thin (95% carbon dioxide)',
    habitability: 'Potentially habitable',
    description: 'The Red Planet, target for human exploration'
  },
  {
    id: 5,
    name: 'Jupiter',
    distanceFromSun: 778.5,
    diameter: 142984,
    mass: 1898,
    moons: 95,
    orbitalPeriod: 4333,
    rotationPeriod: 0.41,
    atmosphere: 'Hydrogen (89%), Helium (10%)',
    habitability: 'Not habitable',
    description: 'Largest planet, gas giant with Great Red Spot'
  },
  {
    id: 6,
    name: 'Saturn',
    distanceFromSun: 1432,
    diameter: 120536,
    mass: 568,
    moons: 146,
    orbitalPeriod: 10759,
    rotationPeriod: 0.45,
    atmosphere: 'Hydrogen (96%), Helium (3%)',
    habitability: 'Not habitable',
    description: 'Famous for its spectacular ring system'
  },
  {
    id: 7,
    name: 'Uranus',
    distanceFromSun: 2867,
    diameter: 51118,
    mass: 86.8,
    moons: 27,
    orbitalPeriod: 30687,
    rotationPeriod: 0.72,
    atmosphere: 'Hydrogen (83%), Helium (15%), Methane (2%)',
    habitability: 'Not habitable',
    description: 'Ice giant that rotates on its side'
  },
  {
    id: 8,
    name: 'Neptune',
    distanceFromSun: 4515,
    diameter: 49528,
    mass: 102,
    moons: 16,
    orbitalPeriod: 60190,
    rotationPeriod: 0.67,
    atmosphere: 'Hydrogen (80%), Helium (19%), Methane (1%)',
    habitability: 'Not habitable',
    description: 'Windiest planet with speeds up to 2,100 km/h'
  }
];

// Mock weather data for planets
const weatherData = {
  'Mercury': { temperature: 167, condition: 'Extreme temperature variations', windSpeed: 0 },
  'Venus': { temperature: 464, condition: 'Acid rain and crushing pressure', windSpeed: 4 },
  'Earth': { temperature: 15, condition: 'Varied weather patterns', windSpeed: 10 },
  'Mars': { temperature: -65, condition: 'Dust storms and polar ice caps', windSpeed: 7 },
  'Jupiter': { temperature: -110, condition: 'Massive storms and lightning', windSpeed: 540 },
  'Saturn': { temperature: -140, condition: 'Hexagonal storm at north pole', windSpeed: 500 },
  'Uranus': { temperature: -195, condition: 'Methane clouds and extreme cold', windSpeed: 560 },
  'Neptune': { temperature: -200, condition: 'Fastest winds in solar system', windSpeed: 2100 }
};

// Moon data for planets
const moonData = {
  'Mercury': [],
  'Venus': [],
  'Earth': [
    {
      name: 'Moon',
      diameter: 3474, // km
      distanceFromPlanet: 384400, // km
      orbitalPeriod: 27.3, // days
      discovered: 'Ancient times',
      type: 'Natural satellite',
      description: 'Earth\'s only natural satellite, responsible for tides'
    }
  ],
  'Mars': [
    {
      name: 'Phobos',
      diameter: 22.4,
      distanceFromPlanet: 9376,
      orbitalPeriod: 0.32,
      discovered: '1877',
      type: 'Natural satellite',
      description: 'Largest moon of Mars, irregularly shaped'
    },
    {
      name: 'Deimos',
      diameter: 12.4,
      distanceFromPlanet: 23463,
      orbitalPeriod: 1.26,
      discovered: '1877',
      type: 'Natural satellite',
      description: 'Smaller outer moon of Mars'
    }
  ],
  'Jupiter': [
    {
      name: 'Io',
      diameter: 3643,
      distanceFromPlanet: 421700,
      orbitalPeriod: 1.77,
      discovered: '1610',
      type: 'Galilean moon',
      description: 'Most volcanically active body in the solar system'
    },
    {
      name: 'Europa',
      diameter: 3122,
      distanceFromPlanet: 671034,
      orbitalPeriod: 3.55,
      discovered: '1610',
      type: 'Galilean moon',
      description: 'Icy moon with subsurface ocean, potential for life'
    },
    {
      name: 'Ganymede',
      diameter: 5268,
      distanceFromPlanet: 1070412,
      orbitalPeriod: 7.15,
      discovered: '1610',
      type: 'Galilean moon',
      description: 'Largest moon in the solar system, has its own magnetic field'
    },
    {
      name: 'Callisto',
      diameter: 4821,
      distanceFromPlanet: 1882709,
      orbitalPeriod: 16.69,
      discovered: '1610',
      type: 'Galilean moon',
      description: 'Heavily cratered, oldest surface in the solar system'
    }
  ],
  'Saturn': [
    {
      name: 'Titan',
      diameter: 5149,
      distanceFromPlanet: 1221830,
      orbitalPeriod: 15.95,
      discovered: '1655',
      type: 'Major moon',
      description: 'Dense atmosphere and liquid methane lakes'
    },
    {
      name: 'Enceladus',
      diameter: 504,
      distanceFromPlanet: 238020,
      orbitalPeriod: 1.37,
      discovered: '1789',
      type: 'Major moon',
      description: 'Ice geysers from south pole, subsurface ocean'
    },
    {
      name: 'Mimas',
      diameter: 396,
      distanceFromPlanet: 185539,
      orbitalPeriod: 0.94,
      discovered: '1789',
      type: 'Major moon',
      description: 'Large crater gives it Death Star appearance'
    }
  ],
  'Uranus': [
    {
      name: 'Miranda',
      diameter: 472,
      distanceFromPlanet: 129390,
      orbitalPeriod: 1.41,
      discovered: '1948',
      type: 'Major moon',
      description: 'Patchwork surface with extreme geological features'
    },
    {
      name: 'Ariel',
      diameter: 1158,
      distanceFromPlanet: 190900,
      orbitalPeriod: 2.52,
      discovered: '1851',
      type: 'Major moon',
      description: 'Brightest moon of Uranus with young surface'
    },
    {
      name: 'Titania',
      diameter: 1578,
      distanceFromPlanet: 436300,
      orbitalPeriod: 8.71,
      discovered: '1787',
      type: 'Major moon',
      description: 'Largest moon of Uranus'
    }
  ],
  'Neptune': [
    {
      name: 'Triton',
      diameter: 2707,
      distanceFromPlanet: 354759,
      orbitalPeriod: 5.88,
      discovered: '1846',
      type: 'Major moon',
      description: 'Largest moon, retrograde orbit, nitrogen geysers'
    },
    {
      name: 'Nereid',
      diameter: 340,
      distanceFromPlanet: 5513818,
      orbitalPeriod: 360.14,
      discovered: '1949',
      type: 'Irregular moon',
      description: 'Highly eccentric orbit'
    }
  ]
};

// Routes

// GET /planets - List all planets
app.get('/planets', (req, res) => {
  const { 
    sortBy, 
    order = 'asc', 
    page = 1, 
    pageSize = 10 
  } = req.query;
  
  let result = [...planets];
  
  // Sorting functionality
  if (sortBy && planets[0].hasOwnProperty(sortBy)) {
    result.sort((a, b) => {
      if (order === 'desc') {
        return b[sortBy] > a[sortBy] ? 1 : -1;
      }
      return a[sortBy] > b[sortBy] ? 1 : -1;
    });
  }
  
  // Pagination functionality
  const pageNum = parseInt(page, 10);
  const pageSizeNum = parseInt(pageSize, 10);
  const startIndex = (pageNum - 1) * pageSizeNum;
  const endIndex = startIndex + pageSizeNum;
  const paginatedResults = result.slice(startIndex, endIndex);
  
  res.json({
    success: true,
    page: pageNum,
    pageSize: pageSizeNum,
    count: paginatedResults.length,
    data: paginatedResults
  });
});

// GET /planets/search - Filter planets by criteria (MUST come before /planets/:name)
app.get('/planets/search', (req, res) => {
  const { habitable, minMoons, maxDistance, hasAtmosphere } = req.query;
  
  let filteredPlanets = [...planets];
  
  if (habitable === 'true') {
    filteredPlanets = filteredPlanets.filter(p => 
      p.habitability === 'Habitable' || p.habitability === 'Potentially habitable'
    );
  }
  
  if (minMoons) {
    filteredPlanets = filteredPlanets.filter(p => p.moons >= parseInt(minMoons));
  }
  
  if (maxDistance) {
    filteredPlanets = filteredPlanets.filter(p => p.distanceFromSun <= parseFloat(maxDistance));
  }
  
  if (hasAtmosphere === 'true') {
    filteredPlanets = filteredPlanets.filter(p => 
      !p.atmosphere.toLowerCase().includes('thin') && 
      !p.atmosphere.toLowerCase().includes('very thin')
    );
  }
  
  res.json({
    success: true,
    count: filteredPlanets.length,
    filters: req.query,
    data: filteredPlanets
  });
});

// GET /planets/{name} - Get planet details
app.get('/planets/:name', (req, res) => {
  const planetName = req.params.name.toLowerCase();
  const planet = planets.find(p => p.name.toLowerCase() === planetName);
  
  if (!planet) {
    return res.status(404).json({
      success: false,
      message: 'Planet not found'
    });
  }
  
  res.json({
    success: true,
    data: planet
  });
});

// GET /planets/{name}/weather - Get current weather conditions
app.get('/planets/:name/weather', (req, res) => {
  const planetName = req.params.name;
  const planet = planets.find(p => p.name.toLowerCase() === planetName.toLowerCase());
  
  if (!planet) {
    return res.status(404).json({
      success: false,
      message: 'Planet not found'
    });
  }
  
  const weather = weatherData[planet.name];
  
  res.json({
    success: true,
    planet: planet.name,
    data: {
      ...weather,
      temperatureUnit: 'Celsius',
      windSpeedUnit: 'km/h',
      lastUpdated: new Date().toISOString()
    }
  });
});

// GET /planets/{name}/moons - Get moons of a planet
app.get('/planets/:name/moons', (req, res) => {
  const planetName = req.params.name;
  const planet = planets.find(p => p.name.toLowerCase() === planetName.toLowerCase());
  
  if (!planet) {
    return res.status(404).json({
      success: false,
      message: 'Planet not found'
    });
  }
  
  const moons = moonData[planet.name] || [];
  
  res.json({
    success: true,
    planet: planet.name,
    moonCount: moons.length,
    data: moons
  });
});

// GET /planets/{name}/moons/orbits - Get detailed moon orbital information
app.get('/planets/:name/moons/orbits', (req, res) => {
  const planetName = req.params.name;
  const planet = planets.find(p => p.name.toLowerCase() === planetName.toLowerCase());
  
  if (!planet) {
    return res.status(404).json({
      success: false,
      message: 'Planet not found'
    });
  }
  
  const moons = moonData[planet.name] || [];
  
  if (moons.length === 0) {
    return res.json({
      success: true,
      planet: planet.name,
      message: `${planet.name} has no known moons`,
      data: []
    });
  }
  
  // Calculate additional orbital mechanics for each moon
  const moonOrbits = moons.map(moon => {
    // Calculate orbital velocity (simplified circular orbit formula: v = 2πr/T)
    const orbitalVelocity = (2 * Math.PI * moon.distanceFromPlanet) / (moon.orbitalPeriod * 24 * 3600); // m/s
    
    // Calculate orbital circumference
    const orbitalCircumference = 2 * Math.PI * moon.distanceFromPlanet;
    
    // Estimate gravitational force (simplified, assuming circular orbit)
    // F = mv²/r, but we'll show relative values
    const relativeGravitationalForce = Math.pow(orbitalVelocity, 2) / moon.distanceFromPlanet;
    
    // Calculate angular velocity (radians per day)
    const angularVelocity = (2 * Math.PI) / moon.orbitalPeriod;
    
    return {
      name: moon.name,
      basicInfo: {
        diameter: moon.diameter,
        distanceFromPlanet: moon.distanceFromPlanet,
        orbitalPeriod: moon.orbitalPeriod,
        discovered: moon.discovered,
        type: moon.type,
        description: moon.description
      },
      orbitalMechanics: {
        orbitalVelocity: {
          value: Math.round(orbitalVelocity),
          unit: 'm/s',
          description: 'Average orbital speed around the planet'
        },
        orbitalCircumference: {
          value: Math.round(orbitalCircumference),
          unit: 'km',
          description: 'Total distance traveled in one complete orbit'
        },
        angularVelocity: {
          value: parseFloat(angularVelocity.toFixed(6)),
          unit: 'radians/day',
          description: 'Rate of angular change in orbit'
        },
        relativeGravitationalForce: {
          value: parseFloat(relativeGravitationalForce.toExponential(2)),
          unit: 'relative units',
          description: 'Relative gravitational force experienced by the moon'
        },
        orbitalFrequency: {
          value: parseFloat((1 / moon.orbitalPeriod).toFixed(6)),
          unit: 'orbits/day',
          description: 'Number of complete orbits per Earth day'
        }
      },
      orbitalClassification: {
        category: moon.distanceFromPlanet < 100000 ? 'Close orbit' : 
                 moon.distanceFromPlanet < 500000 ? 'Medium orbit' : 'Distant orbit',
        tidally_locked: moon.orbitalPeriod > 1 ? 'Likely tidally locked' : 'Possibly not tidally locked',
        stability: 'Stable circular orbit (assumed)'
      }
    };
  });
  
  res.json({
    success: true,
    planet: planet.name,
    moonCount: moons.length,
    data: moonOrbits,
    metadata: {
      calculations: 'Orbital mechanics calculated using simplified circular orbit formulas',
      assumptions: 'Assumes circular orbits and standard gravitational mechanics',
      units: {
        distance: 'km',
        time: 'Earth days',
        velocity: 'm/s',
        angular_velocity: 'radians/day'
      }
    }
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Planet Information API! 🪐',
    version: '1.0.0',
    endpoints: [
      'GET /planets - List all planets',
      'GET /planets/{name} - Get planet details',
      'GET /planets/{name}/weather - Get planet weather',
      'GET /planets/{name}/moons - Get planet moons',
      'GET /planets/{name}/moons/orbits - Get detailed moon orbital mechanics',
      'GET /planets/search - Search planets with filters'
    ],
    examples: [
      '/planets',
      '/planets/mars',
      '/planets/earth/weather',
      '/planets/jupiter/moons',
      '/planets/earth/moons/orbits',
      '/planets/jupiter/moons/orbits',
      '/planets/search?habitable=true',
      '/planets/search?minMoons=1&maxDistance=500'
    ]
  });
});

// Error handling middleware
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Planet Information API is running on port ${PORT}`);
  console.log(`🌍 Visit http://localhost:${PORT} to get started`);
});

module.exports = app;
