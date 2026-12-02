/* Glueful Jobs auth bootstrap — exposes a session-capable Supabase client to injected job runtimes. */
(function(){
  'use strict';
  if(window.__GLUEFUL_JOBS_AUTH_BOOTSTRAP__) return;
  window.__GLUEFUL_JOBS_AUTH_BOOTSTRAP__=true;
  try{
    if(window.supabase && typeof window.supabase.createClient==='function' && !window.supabaseClient){
      window.supabaseClient=window.supabase.createClient(
        'https://egwhslmxlvinjtgnybij.supabase.co',
        'sb_publishable_sT0cKclGWoyOu1-N5mfvrw_NO9o2PA1',
        {auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}
      );
    }
  }catch(e){console.warn('[Glueful Jobs] auth bootstrap failed',e)}
})();
