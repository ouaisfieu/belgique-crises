import sources from '../../data/sources.json';
import { toCSV, csvResponse } from '../../lib/csv';
export const GET = () => csvResponse(toCSV(sources));
