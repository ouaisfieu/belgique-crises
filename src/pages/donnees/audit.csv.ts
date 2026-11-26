import a from '../../data/audit.json';
import { toCSV, csvResponse } from '../../lib/csv';
export const GET = () => csvResponse(toCSV(a as any));
