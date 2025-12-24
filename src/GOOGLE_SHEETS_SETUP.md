# Google Sheets Integration Setup Guide

This website supports dynamic data from Google Sheets. Follow these steps to connect your own Google Sheet for properties and locations.

## Step 1: Create Your Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Rename it to something like "Kolhapur Property Deals Data"

## Step 2: Create the "Properties" Sheet

Create a sheet named **Properties** with the following columns (in order):

| Column | Header | Example Value |
|--------|--------|---------------|
| A | ID | 1 |
| B | Title | 2 BHK Flat for Sale in Tarabai Park, Kolhapur |
| C | Type | Flat |
| D | Status | For Sale |
| E | Price | ₹45,00,000 |
| F | Location | Tarabai Park |
| G | Bedrooms | 2 |
| H | Bathrooms | 2 |
| I | Area | 950 sq.ft |
| J | Floor | 3rd of 5 floors |
| K | Parking | 1 Covered Parking |
| L | Furnishing | Semi-Furnished |
| M | Age | 2 Years |
| N | Images | https://example.com/img1.jpg,https://example.com/img2.jpg |
| O | Description | Beautiful 2 BHK flat in prime location... |
| P | Featured | TRUE |

### Column Details:
- **ID**: Unique number for each property
- **Title**: Full property title with location
- **Type**: One of: `Flat`, `Independent House`, `Villa`, `Plot`
- **Status**: One of: `For Sale`, `Sold`
- **Price**: Price with ₹ symbol or "Contact for Price"
- **Location**: Area name (e.g., Tarabai Park)
- **Bedrooms**: Number (use 0 for plots)
- **Bathrooms**: Number (use 0 for plots)
- **Area**: Size with unit (e.g., 950 sq.ft)
- **Floor**: Floor details or "NA" for plots/houses
- **Parking**: Parking details or "NA"
- **Furnishing**: One of: `Furnished`, `Semi-Furnished`, `Unfurnished`, `NA`
- **Age**: Property age (e.g., "2 Years", "New Construction", "NA")
- **Images**: Comma-separated image URLs (no spaces after comma)
- **Description**: Detailed property description
- **Featured**: `TRUE`, `FALSE`, `YES`, `NO`, `1`, or `0`

## Step 3: Create the "Locations" Sheet

Create another sheet named **Locations** with the following columns:

| Column | Header | Example Value |
|--------|--------|---------------|
| A | Name | Tarabai Park |
| B | Description | One of the most sought-after residential areas... |
| C | PropertyTypes | 2-3 BHK Flats, Independent Houses |
| D | Highlight | Premium Locality |

## Step 4: Publish Your Sheet to the Web

1. Click **File** → **Share** → **Publish to web**
2. In the popup:
   - Select "Entire Document"
   - Choose "Web page" format
   - Click **Publish**
3. Confirm by clicking "OK"

## Step 5: Get Your Sheet ID

Your Google Sheet URL looks like this:
```
https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit#gid=0
```

Copy the long string between `/d/` and `/edit` - that's your Sheet ID.

## Step 6: Update the Code

Open `src/services/googleSheets.ts` and replace:

```typescript
const SHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE';
```

With your actual Sheet ID:

```typescript
const SHEET_ID = '1abc123xyz...'; // Your Sheet ID
```

## Step 7: Test the Integration

1. Save the file
2. Refresh your website
3. You should see a green banner saying "📊 Live data from Google Sheets"

## Troubleshooting

### Data not loading?
- Make sure the sheet is published to the web
- Verify sheet names are exactly "Properties" and "Locations"
- Check that column order matches the documentation
- Ensure there are no extra spaces in column headers

### Images not showing?
- Use direct image URLs (ending in .jpg, .png, etc.)
- Use publicly accessible image URLs
- Separate multiple URLs with commas (no spaces)

### Featured properties not showing?
- Use TRUE/FALSE, YES/NO, or 1/0 in the Featured column
- Make sure at least some properties have Featured = TRUE

## Sample Data Template

You can copy this sample data to get started:

### Properties Sheet Sample:
```
ID | Title | Type | Status | Price | Location | Bedrooms | Bathrooms | Area | Floor | Parking | Furnishing | Age | Images | Description | Featured
1 | 2 BHK Flat in Tarabai Park | Flat | For Sale | ₹45,00,000 | Tarabai Park | 2 | 2 | 950 sq.ft | 3rd of 5 | 1 Covered | Semi-Furnished | 2 Years | https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800 | Beautiful flat in prime location | TRUE
```

### Locations Sheet Sample:
```
Name | Description | PropertyTypes | Highlight
Tarabai Park | Premium residential area near Rankala Lake | 2-3 BHK Flats, Houses | Premium Locality
Rajarampuri | Peaceful family-friendly neighborhood | Houses, Flats | Family-Friendly
```

## Notes

- The website will automatically fall back to static data if Google Sheets is unavailable
- Data is fetched fresh each time the page loads
- Use the refresh button in the status banner to manually reload data
- **Do NOT include header row in your data** - start data from row 1

## Need Help?

Contact the developer if you need assistance setting up the Google Sheets integration.
