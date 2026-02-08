import { SupabaseClient } from '@supabase/supabase-js';
export declare class SupabaseManager {
    private anonClient;
    private serviceClient;
    constructor();
    /**
     * Get the anonymous client for regular operations
     */
    getAnonClient(): SupabaseClient;
    /**
     * Get the service client for admin operations (seeding, etc.)
     */
    getServiceClient(): SupabaseClient;
    /**
     * Test database connection
     */
    testConnection(): Promise<boolean>;
    /**
     * Check if required tables exist
     */
    checkTables(): Promise<{
        exists: string[];
        missing: string[];
    }>;
    /**
     * Log an operation with timestamp
     */
    log(message: string, level?: 'info' | 'warn' | 'error'): void;
}
export declare const supabase: SupabaseManager;
//# sourceMappingURL=client.d.ts.map