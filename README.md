# Analytics Tracking Demo

Simple implementation for navigation click and scroll depth tracking using GA4 + GTM.

## Files
- `index.html` - Main webpage with navigation and sections
- `tracking.js` - JavaScript for tracking navigation clicks and scroll depth
- `README.md` - This file

## Setup Instructions

1. Replace `GTM-XXXXXXX` in `index.html` with your actual GTM container ID
2. Configure GTM triggers and tags for:
   - `nav_click` event with `section_name` parameter
   - `scroll_depth` event with `scroll_percent` parameter
3. Open `index.html` in a browser to test

## Features
- Navigation click tracking (Home, About, Blog)
- Scroll depth tracking at 25%, 50%, 75%, 100%
- DataLayer events for GTM integration 