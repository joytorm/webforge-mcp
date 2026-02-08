import type { DesignRecommendation } from '../types.js';
/**
 * Recommend design combinations based on business type
 */
export declare function recommendDesign(businessType: string): Promise<{
    recommendations: DesignRecommendation[];
    total: number;
}>;
//# sourceMappingURL=recommend.d.ts.map