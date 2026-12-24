-- Artist identity for Md Mamun Hossen Limon. Parent applies after verify; not applied by preparer.
update public.site_content
set value = jsonb_set(
  jsonb_set(value, '{profile,role}', '{"en":"Front-End Developer, UI Designer, Singer, Musician, Artist & Producer","bn":"ফ্রন্ট-এন্ড ডেভেলপার, UI ডিজাইনার, গায়ক, মিউজিশিয়ান, আর্টিস্ট ও প্রডিউসার"}'::jsonb),
  '{profile,intro,en}',
  to_jsonb('I''m Md Mamun Hossen Limon, a Bangladeshi front-end developer, UI designer, singer, musician, artist and producer, and the creator of MeetBook. My Hindi heartbreak song KHEL KHATAM, written, sung and produced by him, is on YouTube (https://youtu.be/eaDf2rq-PvY), SoundCloud, Bandcamp and Genius.'::text)
)
where key = 'profile';
