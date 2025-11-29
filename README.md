# InfoViz: Viral Spread Visualization

This project visualizes the propagation of **Misinformation** (Red) versus **Verified News** (Blue) across a network of users in the United States. It uses **Deck.gl** and **Mapbox** for high-performance geospatial visualization.

## 🌟 Features

### Visualization Layers
-   **User Nodes (`ScatterplotLayer`)**:
    -   Represents individual users clustered around major US cities.
    -   **Visuals**: Nodes pulse and expand when "infected" by information.
    -   **Color Coding**:
        -   🔴 **Red**: Infected by Misinformation.
        -   🔵 **Blue**: Received Verified News.
        -   ⚪ **Grey**: Neutral/Uninformed.
-   **Information Flow (`TripsLayer`)**:
    -   Visualizes the transmission of information as animated "packets" moving from a source user to a target user.
    -   **Animation**: Packets travel over a fixed duration, creating a dynamic "flying" effect that highlights the velocity and direction of spread.
-   **Geotags (`TextLayer`)**:
    -   Displays labels for major cities to provide geographic context.

### Interactive UI
-   **Timeline Control**: A slider to scrub through the simulation time (Day 0 to Day 100).
-   **Playback Controls**: Play, Pause, and Reset the simulation.
-   **Live Event Feed**: A scrolling log that simulates real-time detection of viral events (e.g., "Misinformation spike in New York").
-   **Legend**: Clearly distinguishes between Misinformation and Verified News.

## 🛠️ Technical Implementation

### Tech Stack
-   **Frontend**: React, Vite
-   **Styling**: Tailwind CSS v4
-   **Visualization**: Deck.gl, React Map GL, Mapbox GL JS
-   **Data Generation**: Custom simulation logic (`src/utils/dataGenerator.js`)

### Key Components
-   **`App.jsx`**: Manages the application state (data, time, playback status) and the main animation loop using `requestAnimationFrame`.
-   **`MapViz.jsx`**: Renders the Deck.gl layers.
    -   Uses `useMemo` to efficiently filter active interactions and update user states based on the current `time`.
    -   Implements `TripsLayer` for the trail animation.
-   **`Controls.jsx`**: A split-layout UI overlay (Bottom Bar + Top Right Panel) designed to maximize the map's visible area.

### Simulation Logic
The data is generated client-side:
1.  **Users** are spawned around specific city coordinates.
2.  **Patient Zero** nodes are selected for both Misinformation and Verified News.
3.  **Spread**: In each time step, infected users have a probability to "infect" nearby neutral users.
    -   *Misinformation* is configured to spread faster (higher probability) than Verified News.

## 🚀 Setup & Run

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Environment Variables**:
    -   Ensure you have a `.env` file with your Mapbox token:
        ```
        VITE_MAPBOX_TOKEN=your_token_here
        ```
3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
4.  **Build for Production**:
    ```bash
    npm run build
    ```
