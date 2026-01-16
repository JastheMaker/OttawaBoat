import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ewfgrwdqchijddjhanch.supabase.co';
const supabaseKey = 'sb_publishable_t2__K3OsK7-bntZnpKAE9Q_cW0LRuDm';

export const supabase = createClient(supabaseUrl, supabaseKey);