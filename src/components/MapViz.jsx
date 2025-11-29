import React, { useMemo } from 'react';
import DeckGL from '@deck.gl/react';
import { ScatterplotLayer, TextLayer } from '@deck.gl/layers';
import { TripsLayer } from '@deck.gl/geo-layers';
import { CITIES } from '../utils/dataGenerator';
import Map from 'react-map-gl/mapbox';
import 'mapbox-gl/dist/mapbox-gl.css';

// Colors
const COLOR_NEUTRAL = [100, 100, 100, 100];
const COLOR_FAKE = [255, 50, 50]; // Red
const COLOR_REAL = [50, 100, 255]; // Blue

const MapViz = ({ data, time, viewState, onViewStateChange }) => {
    const { users, interactions } = data;

    // Prepare trips data
    // Each interaction becomes a trip: Source -> Target
    // We assume travel time is fixed, e.g., 5 units
    const tripsData = useMemo(() => {
        return interactions.map(i => ({
            vendor: i.type === 'infected_fake' ? 0 : 1, // 0 for fake, 1 for real
            path: [i.source, i.target],
            timestamps: [i.timestamp, i.timestamp + 5], // 5 units travel time
            color: i.type === 'infected_fake' ? COLOR_FAKE : COLOR_REAL
        }));
    }, [interactions]);

    // Update user status based on time
    const activeUsers = useMemo(() => {
        return users.map(u => {
            let color = COLOR_NEUTRAL;
            let radius = 3000; // Base radius

            if (u.infectedTime !== -1 && u.infectedTime <= time) {
                color = u.status === 'infected_fake' ? COLOR_FAKE : COLOR_REAL;
                // Pulse effect: make radius larger when just infected
                const age = time - u.infectedTime;
                if (age < 5) {
                    radius += (5 - age) * 2000;
                }
            }
            return { ...u, color, radius };
        });
    }, [users, time]);

    const layers = [
        new ScatterplotLayer({
            id: 'users',
            data: activeUsers,
            getPosition: d => d.position,
            getFillColor: d => d.color,
            getRadius: d => d.radius,
            radiusMinPixels: 2,
            radiusMaxPixels: 30,
            updateTriggers: {
                getFillColor: [time],
                getRadius: [time]
            },
            transitions: {
                getFillColor: 1000,
                getRadius: 1000
            }
        }),
        new TripsLayer({
            id: 'trips',
            data: tripsData,
            getPath: d => d.path,
            getTimestamps: d => d.timestamps,
            getColor: d => d.color,
            opacity: 0.8,
            widthMinPixels: 3,
            rounded: true,
            trailLength: 2, // Length of the "packet"
            currentTime: time,
            shadowEnabled: false
        }),
        new TextLayer({
            id: 'cities',
            data: CITIES,
            getPosition: d => [d.lon, d.lat],
            getText: d => d.name,
            getSize: 14,
            getColor: [255, 255, 255, 200],
            getAngle: 0,
            getTextAnchor: 'middle',
            getAlignmentBaseline: 'center',
            pixelOffset: [0, -15], // Offset above the dot
            fontFamily: 'Inter, sans-serif',
            fontWeight: 'bold'
        })
    ];

    return (
        <DeckGL
            viewState={viewState}
            onViewStateChange={onViewStateChange}
            controller={true}
            layers={layers}
            getTooltip={({ object }) => object && object.city && `${object.city}`}
        >
            <Map
                mapboxAccessToken={import.meta.env.VITE_MAPBOX_TOKEN}
                mapStyle="mapbox://styles/mapbox/dark-v11"
                reuseMaps
            />
        </DeckGL>
    );
};

export default MapViz;
