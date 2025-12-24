import { useState, useEffect, useCallback } from 'react';
import { 
  fetchPropertiesFromSheet, 
  fetchLocationsFromSheet, 
  isGoogleSheetsConfigured,
  SheetProperty,
  SheetLocation
} from '../services/googleSheets';
import { properties as staticProperties, areas as staticAreas } from '../data/properties';

interface UseSheetDataReturn {
  properties: SheetProperty[];
  locations: SheetLocation[];
  isLoading: boolean;
  error: string | null;
  isUsingGoogleSheets: boolean;
  refetch: () => Promise<void>;
  lastUpdated: Date | null;
}

export const useSheetData = (): UseSheetDataReturn => {
  const [properties, setProperties] = useState<SheetProperty[]>([]);
  const [locations, setLocations] = useState<SheetLocation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isUsingGoogleSheets, setIsUsingGoogleSheets] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    // Check if Google Sheets is configured
    if (isGoogleSheetsConfigured()) {
      try {
        // Fetch data from Google Sheets
        const [sheetProperties, sheetLocations] = await Promise.all([
          fetchPropertiesFromSheet(),
          fetchLocationsFromSheet()
        ]);

        // If we got data from Google Sheets, use it
        if (sheetProperties.length > 0) {
          setProperties(sheetProperties);
          setIsUsingGoogleSheets(true);
        } else {
          // Fallback to static data
          setProperties(staticProperties);
          setIsUsingGoogleSheets(false);
        }

        if (sheetLocations.length > 0) {
          setLocations(sheetLocations);
        } else {
          setLocations(staticAreas);
        }

        setLastUpdated(new Date());
      } catch (err) {
        console.error('Error fetching from Google Sheets:', err);
        setError('Failed to load data from Google Sheets. Using cached data.');
        // Fallback to static data
        setProperties(staticProperties);
        setLocations(staticAreas);
        setIsUsingGoogleSheets(false);
      }
    } else {
      // Use static data if Google Sheets is not configured
      setProperties(staticProperties);
      setLocations(staticAreas);
      setIsUsingGoogleSheets(false);
      setLastUpdated(new Date());
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    properties,
    locations,
    isLoading,
    error,
    isUsingGoogleSheets,
    refetch: fetchData,
    lastUpdated
  };
};

export type { SheetProperty, SheetLocation };
