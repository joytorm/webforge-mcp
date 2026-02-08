#!/usr/bin/env tsx
import { supabase } from './client.js';
async function testInsert() {
    console.log('🧪 Testing simple insert...');
    const serviceClient = supabase.getServiceClient();
    try {
        // Test with a simple style record
        const testStyle = {
            id: 'TEST01',
            name: 'Test Style',
            industry: 'Test',
            style_dna: { test: 'value' },
            dos: ['Test do'],
            donts: ['Test dont'],
            tokens: 'test tokens',
            raw_length: 100,
            businesses: ['Test Business'],
            category: 'test',
            category_label: 'Test Category'
        };
        console.log('📤 Inserting test style:', testStyle);
        const { data, error } = await serviceClient
            .from('design_styles')
            .insert(testStyle)
            .select();
        if (error) {
            console.error('❌ Insert error:', error);
            console.error('Error details:', JSON.stringify(error, null, 2));
        }
        else {
            console.log('✅ Insert successful:', data);
            // Now delete the test record
            const { error: deleteError } = await serviceClient
                .from('design_styles')
                .delete()
                .eq('id', 'TEST01');
            if (deleteError) {
                console.error('⚠️ Could not delete test record:', deleteError);
            }
            else {
                console.log('🗑️ Test record deleted');
            }
        }
    }
    catch (error) {
        console.error('💥 Test failed:', error);
    }
}
async function inspectSchema() {
    console.log('🔍 Inspecting table schema...');
    const client = supabase.getAnonClient();
    try {
        // Try to get existing records to understand the schema
        const { data, error } = await client
            .from('design_styles')
            .select('*')
            .limit(1);
        if (error) {
            console.error('❌ Schema inspection error:', error);
        }
        else {
            console.log('✅ Schema inspection:', data);
            if (data && data.length > 0) {
                console.log('📊 Example record structure:', Object.keys(data[0]));
            }
            else {
                console.log('📊 Table is empty');
            }
        }
    }
    catch (error) {
        console.error('💥 Schema inspection failed:', error);
    }
}
async function main() {
    console.log('🚀 Starting diagnostic tests...');
    try {
        const isConnected = await supabase.testConnection();
        if (!isConnected) {
            throw new Error('Failed to connect to Supabase');
        }
        await inspectSchema();
        await testInsert();
        console.log('🎉 Diagnostic tests completed!');
    }
    catch (error) {
        console.error('💥 Diagnostic failed:', error);
        process.exit(1);
    }
}
if (import.meta.url === `file://${process.argv[1]}`) {
    main();
}
//# sourceMappingURL=test-insert.js.map