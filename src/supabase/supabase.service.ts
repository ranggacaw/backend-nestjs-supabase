import { Injectable } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE;
    
    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Supabase URL and service role key must be provided in environment variables');
    }
    
    this.supabase = createClient(supabaseUrl, supabaseKey);
  }

  get client() {
    return this.supabase;
  }

  async getBlogData() {
    const { data, error } = await this.supabase
      .from('blog') // Assuming your table is named 'blog'
      .select('*');
    
    if (error) {
      throw new Error(`Error fetching blog data: ${error.message}`);
    }
    
    return data;
  }
}