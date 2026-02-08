export interface Style {
    id: string;
    name: string;
    industry: string;
    styleDNA: StyleDNA;
    dos: string[];
    donts: string[];
    tokens: string;
    rawLength: number;
    businesses: string[];
    category: string;
    categoryLabel: string;
}
export interface StyleDNA {
    palette: string;
    typo: string;
    radius: string;
    shadow: string;
    border: string;
    patterns: string;
    motion: string;
}
export interface Palette {
    id: string;
    name: string;
    mood: string[];
    industries: string[];
    category: string;
    primaryLight: string;
    primaryDark: string;
    accentLight: string;
    heading: string;
    body: string;
    radius: string;
}
export interface CompatibilityMatrix {
    styleId: string;
    styleName: string;
    styleCategory: string;
    businesses: string[];
    topPalettes: CompatibilityScore[];
    allScores: CompatibilityScore[];
}
export interface CompatibilityScore {
    id: string;
    name?: string;
    score: number;
}
export interface DesignRecommendation {
    styleId: string;
    styleName: string;
    paletteId: string;
    paletteName: string;
    score: number;
    reason: string;
}
export interface Project {
    id?: string;
    user_id?: string;
    name: string;
    business_type: string;
    description?: string;
    style_id?: string;
    palette_id?: string;
    domain?: string;
    status: 'draft' | 'published' | 'archived';
    created_at?: string;
    updated_at?: string;
}
export interface CreateProjectRequest {
    name: string;
    business_type: string;
    description?: string;
    style_id?: string;
    palette_id?: string;
    domain?: string;
}
export interface UpdateProjectRequest {
    name?: string;
    business_type?: string;
    description?: string;
    style_id?: string;
    palette_id?: string;
    domain?: string;
    status?: 'draft' | 'published' | 'archived';
}
export interface DesignStyle {
    id: string;
    name: string;
    industry: string;
    style_dna: Record<string, string>;
    dos: string[];
    donts: string[];
    tokens: string;
    raw_length: number;
    businesses: string[];
    category: string;
    category_label: string;
    created_at?: string;
}
export interface DesignPalette {
    id: string;
    name: string;
    mood: string[];
    industries: string[];
    category: string;
    primary_light: string;
    primary_dark: string;
    accent_light: string;
    heading_font: string;
    body_font: string;
    border_radius: string;
    created_at?: string;
}
export interface StylePaletteCompatibility {
    style_id: string;
    palette_id: string;
    score: number;
    created_at?: string;
}
export interface ListStylesResponse {
    styles: Array<{
        id: string;
        name: string;
        category: string;
        categoryLabel: string;
        industry: string;
        businesses: string[];
    }>;
    total: number;
}
export interface ListPalettesResponse {
    palettes: Array<{
        id: string;
        name: string;
        category: string;
        mood: string[];
        industries: string[];
    }>;
    total: number;
}
export interface StyleDetailsResponse {
    id: string;
    name: string;
    industry: string;
    category: string;
    categoryLabel: string;
    businesses: string[];
    styleDNA: StyleDNA;
    dos: string[];
    donts: string[];
    tokens: string;
    rawLength: number;
}
export interface PaletteDetailsResponse {
    id: string;
    name: string;
    category: string;
    mood: string[];
    industries: string[];
    colors: {
        primaryLight: string;
        primaryDark: string;
        accentLight: string;
    };
    typography: {
        heading: string;
        body: string;
    };
    borderRadius: string;
}
//# sourceMappingURL=types.d.ts.map