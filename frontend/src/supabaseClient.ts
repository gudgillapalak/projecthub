import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://saakzotbhknswlrouglh.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNhYWt6b3RiaGtuc3dscm91Z2xoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxODQ0MDYsImV4cCI6MjA5MTc2MDQwNn0.9CcpaAdnBrlNAHBlW0f6zIyFHRFsZ6N6mKKjHSb1qmc";

export const supabase = createClient(supabaseUrl, supabaseKey);