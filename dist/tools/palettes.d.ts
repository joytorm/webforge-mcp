import type { ListPalettesResponse, PaletteDetailsResponse } from '../types.js';
/**
 * List all available design palettes
 */
export declare function listPalettes(): Promise<ListPalettesResponse>;
/**
 * Get detailed information about a specific palette
 */
export declare function getPaletteDetails(paletteId: string): Promise<PaletteDetailsResponse>;
/**
 * Search palettes by category, mood, or industry
 */
export declare function searchPalettes(params: {
    category?: string;
    mood?: string;
    industry?: string;
    limit?: number;
}): Promise<ListPalettesResponse>;
//# sourceMappingURL=palettes.d.ts.map