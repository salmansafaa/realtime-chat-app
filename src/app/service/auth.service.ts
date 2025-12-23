import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
 private supabase!: SupabaseClient
  constructor() {
    this.supabase = createClient(
      environment.supabaseKey,
      environment.supabaseKey
    )
   }
}
