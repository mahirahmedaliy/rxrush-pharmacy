/* Supabase project "rx rush pharmacy". The anon key is public by design:
   row-level security on every table limits each player to their own rows. */
window.RX_CONFIG={
  url:'https://cxlbatetlqfxbifwzalq.supabase.co',
  anonKey:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN4bGJhdGV0bHFmeGJpZnd6YWxxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4NzgzNzQsImV4cCI6MjExMTQ1NDM3NH0.0lGl8me5ujbS8qWuTvCeWWH5iXnTGnsha-ud13qXHIM',
  /* Whop plans shown on the paywall. Paste each plan's ID from Whop
     (Dashboard > your product > pricing > plan_...). Leave empty to hide checkout. */
  whopPlans:[
    {id:'plan_ByIr2g1biKujS', label:'Yearly',  price:'$29.99 / year', tag:'Save 75%'},
    {id:'plan_BO98tLhAYChki', label:'Monthly', price:'$9.99 / month'},
  ],
  freePatients:5
};
