# Mini College Predictor

A simple Next.js app that helps students find eligible colleges based on course, rank, preferred state, and annual fee.

## Features

- Predicts eligible colleges from a local dataset
- Supports B.Tech and MBA courses
- Filters by closing rank, state, and maximum annual fee
- Displays results with college details like name, closing rank, state, and fee
- Built with Next.js, React, and Bootstrap

## Project Structure

- `app/page.js` - main UI and prediction logic
- `app/components/CollegeForm.js` - search form for course, rank, state, and fee
- `app/components/CollegeCard.js` - result card display for each college
- `app/utils/predictor.js` - eligibility filtering and sorting logic
- `app/data/colleges.js` - sample college dataset
- `app/layout.js` - global layout, font setup, and styles

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## How to Use

1. Select a course (`B.Tech` or `MBA`)
2. Enter your rank
3. Choose a state (or `Any` for all states)
4. Enter your maximum annual fee
5. Click `Predict Colleges`

The app shows eligible colleges matching your criteria or a message if none are found.

## Scripts

- `npm run dev` - starts the development server
- `npm run build` - builds the production app
- `npm run start` - starts the production server
- `npm run lint` - runs ESLint

## Dependencies

- `next` `16.2.12`
- `react` `19.2.4`
- `react-dom` `19.2.4`
- `bootstrap` `5.3.8`

## Notes

- The eligibility rules use the college's `closingRank`, the selected course, and `annualFee`.
- State filtering is optional when `Any` is selected.
- Fees and ranks are validated in the UI before prediction.
