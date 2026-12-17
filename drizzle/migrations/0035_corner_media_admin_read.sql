DROP POLICY IF EXISTS "Corner media readable" ON storage.objects;
CREATE POLICY "Admins read corner media" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'corner-media' AND (select public.has_role((select auth.uid()), 'admin'::public.app_role)));