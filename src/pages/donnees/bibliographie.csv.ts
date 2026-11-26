import bib from '../../data/bibliographie.json';
import { toCSV, csvResponse } from '../../lib/csv';
export const GET = () => csvResponse(toCSV(bib as any));
