# Climate-Driven Infectious Disease Prediction Platform

An AI-powered web system designed to forecast the spread of climate-sensitive infectious diseases (malaria and dengue) 1-2 weeks in advance.

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Styling with earth-tone color palette
- **Vanilla JavaScript** - Form validation and interactive features
- **Static JSON** - Sample prediction data (mocked AI model)

## Project Structure

```
├── index.html          # Home page with risk map dashboard
├── about.html          # About page with technical details
├── contact.html        # Contact page with form validation
├── css/
│   └── styles.css      # All styling with earth-tone palette
├── js/
│   └── script.js       # JavaScript for interactions and validation
└── data/
    └── predictions.json # Sample risk prediction data
```

## Features

### Must-Have Features (Implemented)

✅ **Interactive Risk Map Dashboard**
- Displays predicted hotspots with color-coded overlays
- Shows risk levels (Low, Medium, High, Critical)
- Clickable cards with detailed information
- Loads data from static JSON file

✅ **Three-Page Website Structure**
- **Home (index.html)**: Overview, risk map, key features, quick stats
- **About (about.html)**: Technical description, model inputs, system architecture
- **Contact (contact.html)**: Contact form with JavaScript validation

✅ **JavaScript-Based Interaction**
- Form validation on Contact page (real-time and on-submit)
- Map interaction (clickable risk cards)
- Dynamic data loading from JSON
- Error handling and user feedback

✅ **Basic Layout and Styling**
- Clean, minimal layout with earth-tone color palette
- Responsive design
- Clear visual hierarchy
- Navigation bar on all pages
- Accessible font sizes

## Getting Started

### Running Locally

1. **Simple HTTP Server** (Python 3):
```bash
python3 -m http.server 8000
```

2. **Or using Node.js http-server**:
```bash
npx http-server -p 8000
```

3. **Or using PHP**:
```bash
php -S localhost:8000
```

4. Open [http://localhost:8000](http://localhost:8000) in your browser.

### File Structure

- All HTML files are in the root directory
- CSS is in `css/styles.css`
- JavaScript is in `js/script.js`
- Sample data is in `data/predictions.json`

## Design Guidelines

- **Color Palette**: Earth-tone colors (browns, tans, greens)
- **Layout**: Clean, minimal design
- **Typography**: Clear visual hierarchy
- **Accessibility**: Accessible font sizes, semantic HTML

## Data Format

The `data/predictions.json` file contains:
- `predictions`: Array of risk prediction objects
- `stats`: Quick statistics for the dashboard

Each prediction includes:
- Region name
- Disease type (Malaria/Dengue)
- Risk level (Low/Medium/High/Critical)
- Risk score (0-100)
- Forecast date
- Climate data (temperature, humidity, rainfall)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Uses Fetch API for loading JSON data

## Notes

- The AI model is mocked with static JSON data
- No backend required - fully static website
- Form submissions are logged to console (no actual email sending)
- All interactions are client-side only

## License

This project is created for educational purposes as part of Assignment 3.
