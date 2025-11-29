import { scaleLinear } from 'd3-scale';

// Utils
const randomInRange = (min, max) => Math.random() * (max - min) + min;

// Constants
const US_BOUNDS = {
    minLon: -125, maxLon: -66,
    minLat: 24, maxLat: 49
};

export const CITIES = [
    { name: "New York", lon: -74.006, lat: 40.7128, pop: 8000000 },
    { name: "Los Angeles", lon: -118.2437, lat: 34.0522, pop: 4000000 },
    { name: "Chicago", lon: -87.6298, lat: 41.8781, pop: 2700000 },
    { name: "Houston", lon: -95.3698, lat: 29.7604, pop: 2300000 },
    { name: "Phoenix", lon: -112.0740, lat: 33.4484, pop: 1600000 },
    { name: "Philadelphia", lon: -75.1652, lat: 39.9526, pop: 1500000 },
    { name: "San Antonio", lon: -98.4936, lat: 29.4241, pop: 1500000 },
    { name: "San Diego", lon: -117.1611, lat: 32.7157, pop: 1400000 },
    { name: "Dallas", lon: -96.7970, lat: 32.7767, pop: 1300000 },
    { name: "San Jose", lon: -121.8863, lat: 37.3382, pop: 1000000 },
    { name: "Austin", lon: -97.7431, lat: 30.2672, pop: 960000 },
    { name: "Jacksonville", lon: -81.6557, lat: 30.3322, pop: 900000 },
    { name: "San Francisco", lon: -122.4194, lat: 37.7749, pop: 880000 },
    { name: "Seattle", lon: -122.3321, lat: 47.6062, pop: 740000 },
    { name: "Denver", lon: -104.9903, lat: 39.7392, pop: 710000 },
    { name: "Washington", lon: -77.0369, lat: 38.9072, pop: 700000 },
    { name: "Boston", lon: -71.0589, lat: 42.3601, pop: 690000 },
];

export const generateData = (numUsers = 2000, duration = 100) => {
    const users = [];
    const interactions = [];

    // 1. Generate Users (clustered around cities)
    for (let i = 0; i < numUsers; i++) {
        const city = CITIES[Math.floor(Math.random() * CITIES.length)];
        // Add some noise to distribute around city
        const spread = 2.0; // degrees
        const lon = city.lon + randomInRange(-spread, spread);
        const lat = city.lat + randomInRange(-spread, spread);

        users.push({
            id: i,
            position: [lon, lat],
            city: city.name,
            status: 'neutral', // neutral, infected_fake, infected_real
            infectedTime: -1
        });
    }

    // 2. Simulate Spread
    // Start with patient zero for Fake News and Truth
    const patientZeroFake = Math.floor(Math.random() * numUsers);
    const patientZeroReal = Math.floor(Math.random() * numUsers);

    users[patientZeroFake].status = 'infected_fake';
    users[patientZeroFake].infectedTime = 0;

    users[patientZeroReal].status = 'infected_real';
    users[patientZeroReal].infectedTime = 5; // Truth starts a bit later

    const activeSpreaders = [users[patientZeroFake], users[patientZeroReal]];

    // Simulation loop
    for (let t = 0; t < duration; t++) {
        const newSpreaders = [];

        activeSpreaders.forEach(spreader => {
            // Chance to spread
            const spreadChance = spreader.status === 'infected_fake' ? 0.4 : 0.2; // Fake news spreads faster
            const numTargets = Math.floor(randomInRange(1, 5));

            if (Math.random() < spreadChance) {
                for (let k = 0; k < numTargets; k++) {
                    // Pick a random target
                    const targetId = Math.floor(Math.random() * numUsers);
                    const target = users[targetId];

                    if (target.status === 'neutral') {
                        // Infect
                        target.status = spreader.status;
                        target.infectedTime = t;
                        newSpreaders.push(target);

                        // Record interaction
                        interactions.push({
                            source: spreader.position,
                            target: target.position,
                            timestamp: t,
                            type: spreader.status
                        });
                    }
                }
            }
        });

        activeSpreaders.push(...newSpreaders);
    }

    return { users, interactions };
};
