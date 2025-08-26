# Catan Map Generator: Product Requirements Document

Date: August 26, 2025

1. Introduction

The goal of this project is to create a simple yet functional web application for generating random maps for the board game Catan. The application will be fully functional offline by leveraging Service Workers, allowing users to generate new maps without an internet connection.

2. Goal & Scope

Primary Goal: To build an intuitive tool for generating a random Catan board with a focus on fair distribution of terrain types and production numbers.

Project Scope:

Generation of a standard 19-hex Catan board.

Random placement of terrain hexes and production number tokens.

Validation of number placement, ensuring no adjacent "6" and "8" hexes.

A clean user interface for viewing and regenerating the map.

Full offline functionality, including map generation and asset loading.

3. Features

Map Generation: The application must generate a new, random map with a single button click.

Map Display: The map must be visually represented by a hexagonal grid with appropriate icons for each terrain type and the corresponding production numbers.

Offline Support:

A Service Worker must cache all necessary application assets (HTML, CSS, JavaScript, images).

The application must remain fully functional when offline.

4. Technical Requirements

Framework: Next.js for its optimization capabilities and ease of creating React applications.

Language: TypeScript for type safety and improved code organization.

Styling: Tailwind CSS with shadcn ui for basic components

Offline Functionality: Service Worker implementation for asset caching and offline access.

Hosting: Vercel.

5. Architecture and Design

Architecture: The application will be a Single Page Application (SPA) with Server-Side Rendering (SSR) capabilities provided by Next.js.

6. Success Metrics

The application is accessible and functions correctly in browsers, both online and offline.

The map generation algorithm works properly and creates Catan boards that follow the game's rules.

The application is intuitive and easy to use.
