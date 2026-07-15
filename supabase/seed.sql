-- A conta do casal deve ser criada primeiro pelo fluxo normal do Supabase Auth.
-- Depois, um operador com service role deve cadastrar o único vínculo administrativo,
-- substituindo apenas o marcador de e-mail abaixo, sem versionar UUID ou credenciais:
--
-- insert into public.wedding_admins (user_id)
-- select id
-- from auth.users
-- where email = '<EMAIL_DA_CONTA_DO_CASAL>';

with seeded_wedding as (
  insert into public.weddings (slug, title, event_date)
  values ('thaiany-julio', 'Thaiany & Julio', '2026-10-17')
  on conflict (slug) do update
    set title = excluded.title,
        event_date = excluded.event_date,
        updated_at = now()
  returning id
)
insert into public.wedding_content (wedding_id, content)
select
  id,
  $json$
  {
    "couple": {
      "names": "Thaiany & Julio",
      "weddingDate": "2026-10-17",
      "church": "Igreja do Morro da Conceição",
      "reception": "Ballroom"
    },
    "timeline": [],
    "church": {
      "music": [],
      "notes": ""
    },
    "vendors": {
      "churchBand": {
        "name": "Banda da Igreja",
        "contactName": "",
        "contactPhone": "",
        "schedule": [],
        "music": [],
        "forbiddenSongs": [],
        "instructions": "",
        "playlistUrl": ""
      },
      "dj": {
        "name": "DJ da Casa",
        "contactName": "",
        "contactPhone": "",
        "schedule": [],
        "music": [],
        "forbiddenSongs": [],
        "instructions": "",
        "playlistUrl": ""
      },
      "band1": {
        "name": "1ª Banda",
        "contactName": "",
        "contactPhone": "",
        "schedule": [],
        "music": [],
        "forbiddenSongs": [],
        "instructions": "",
        "playlistUrl": ""
      },
      "band2": {
        "name": "2ª Banda",
        "contactName": "",
        "contactPhone": "",
        "schedule": [],
        "music": [],
        "forbiddenSongs": [],
        "instructions": "",
        "playlistUrl": ""
      }
    },
    "ceremonial": {
      "communication": {
        "emails": [],
        "phones": []
      },
      "locations": "",
      "familyNotes": "",
      "procession": [],
      "technicalSheet": "",
      "services": "",
      "preCeremony": {},
      "ceremony": {},
      "reception": {},
      "party": {},
      "protocolPhotos": [],
      "notes": ""
    },
    "contacts": [],
    "finance": {
      "suppliers": [
        {
          "id": "church-band",
          "name": "Banda da Igreja",
          "total": 0,
          "paid": 0,
          "dueDate": ""
        },
        {
          "id": "dj",
          "name": "DJ da Casa",
          "total": 0,
          "paid": 0,
          "dueDate": ""
        },
        {
          "id": "band-1",
          "name": "1ª Banda",
          "total": 0,
          "paid": 0,
          "dueDate": ""
        },
        {
          "id": "band-2",
          "name": "2ª Banda",
          "total": 0,
          "paid": 0,
          "dueDate": ""
        }
      ],
      "bankNotes": ""
    }
  }
  $json$::jsonb
from seeded_wedding
on conflict (wedding_id) do update
  set content = excluded.content,
      updated_at = now();
