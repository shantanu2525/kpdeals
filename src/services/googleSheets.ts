// Google Sheets Integration
// To use this, you need to:
// 1. Create a Google Sheet with properties and locations data
// 2. Publish the sheet to the web (File > Share > Publish to web)
// 3. Replace SHEET_ID with your actual Google Sheet ID
// 4. Make sure sheet names match: "Properties" and "Locations"

import { BUSINESS_CONFIG } from '../config';

const SHEET_ID = BUSINESS_CONFIG.googleSheets.sheetId; // Google Sheet ID

// Sheet URLs for fetching data
const getSheetUrl = (sheetName: string) => 
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(sheetName)}`;

// Parse Google Sheets JSON response
const parseGoogleSheetsResponse = (text: string): unknown[][] => {
  try {
    // Google Sheets returns JSONP, we need to extract the JSON
    const jsonString = text.match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\);?$/);
    if (!jsonString || !jsonString[1]) {
      throw new Error('Invalid response format');
    }
    
    const json = JSON.parse(jsonString[1]);
    const rows: unknown[][] = [];
    
    if (json.table && json.table.rows) {
      json.table.rows.forEach((row: { c: Array<{ v: unknown } | null> }) => {
        const rowData = row.c.map((cell: { v: unknown } | null) => {
          if (cell === null) return '';
          return cell.v ?? '';
        });
        rows.push(rowData);
      });
    }
    
    return rows;
  } catch (error) {
    console.error('Error parsing Google Sheets response:', error);
    return [];
  }
};

// Property interface
export interface SheetProperty {
  id: number;
  title: string;
  type: 'Flat' | 'Independent House' | 'Villa' | 'Plot';
  status: 'For Sale' | 'Sold';
  price: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  floor: string;
  parking: string;
  furnishing: string;
  age: string;
  images: string[];
  description: string;
  featured: boolean;
}

// Location interface
export interface SheetLocation {
  name: string;
  description: string;
  propertyTypes: string;
  highlight: string;
}

// Fetch properties from Google Sheets
export const fetchPropertiesFromSheet = async (): Promise<SheetProperty[]> => {
  try {
    const response = await fetch(getSheetUrl('Properties'));
    const text = await response.text();
    const rows = parseGoogleSheetsResponse(text);
    
    // Skip header row (first row) and map data
    // Expected columns: ID, Title, Type, Status, Price, Location, Bedrooms, Bathrooms, 
    // Area, Floor, Parking, Furnishing, Age, Images (comma-separated URLs), Description, Featured
    const properties: SheetProperty[] = rows.slice(0).map((row, index) => ({
      id: Number(row[0]) || index + 1,
      title: String(row[1] || ''),
      type: (String(row[2] || 'Flat') as SheetProperty['type']),
      status: (String(row[3] || 'For Sale') as SheetProperty['status']),
      price: String(row[4] || 'Contact for Price'),
      location: String(row[5] || ''),
      bedrooms: Number(row[6]) || 0,
      bathrooms: Number(row[7]) || 0,
      area: String(row[8] || ''),
      floor: String(row[9] || 'NA'),
      parking: String(row[10] || 'NA'),
      furnishing: String(row[11] || 'NA'),
      age: String(row[12] || 'NA'),
      images: String(row[13] || '').split(',').map(url => url.trim()).filter(Boolean),
      description: String(row[14] || ''),
      featured: String(row[15]).toLowerCase() === 'true' || String(row[15]) === '1' || String(row[15]).toLowerCase() === 'yes',
    })).filter(p => p.title); // Filter out empty rows
    
    return properties;
  } catch (error) {
    console.error('Error fetching properties from Google Sheets:', error);
    return [];
  }
};

// Fetch locations from Google Sheets
export const fetchLocationsFromSheet = async (): Promise<SheetLocation[]> => {
  try {
    const response = await fetch(getSheetUrl('Locations'));
    const text = await response.text();
    const rows = parseGoogleSheetsResponse(text);
    
    // Expected columns: Name, Description, PropertyTypes, Highlight
    const locations: SheetLocation[] = rows.slice(0).map((row) => ({
      name: String(row[0] || ''),
      description: String(row[1] || ''),
      propertyTypes: String(row[2] || ''),
      highlight: String(row[3] || ''),
    })).filter(l => l.name); // Filter out empty rows
    
    return locations;
  } catch (error) {
    console.error('Error fetching locations from Google Sheets:', error);
    return [];
  }
};

// Check if Google Sheets is configured
export const isGoogleSheetsConfigured = (): boolean => {
  return SHEET_ID.length > 10 && !SHEET_ID.includes('YOUR_GOOGLE');
};

// Get current Sheet ID for display
export const getSheetId = (): string => SHEET_ID;
