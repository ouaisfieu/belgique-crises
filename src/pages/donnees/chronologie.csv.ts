import c from '../../data/chronologie.json';
import { toCSV, csvResponse } from '../../lib/csv';
export const GET = () => csvResponse(toCSV(c as any));
