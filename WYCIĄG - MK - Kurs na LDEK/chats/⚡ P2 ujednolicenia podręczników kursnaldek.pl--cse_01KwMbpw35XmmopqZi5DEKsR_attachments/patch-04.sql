do $do$
declare h text;
begin
  -- zach-zac-20
  select md5(md) into h from notes where id = $p2$zach-zac-20$p2$;
  if h is distinct from 'c21d8dca128272d3dd432af69318c778' then raise exception 'md5 przed: % (zach-zac-20)', h; end if;
  update notes set md = overlay(overlay(md placing $p2$
Zob. też w$p2$||chr(160)||$p2$innych przedmiotach: :h[resorpcja wewnętrzna]{slug="ped-resorpcja-wewnetrzna" przedmiot="ldew-stomatologia-dziecieca"} (stomatologia dziecięca).

$p2$ from 6479 for 0) placing $p2$2$p2$ from 135 for 1), content_hash = $p2$ac5292b029d80bf3d4bd56e20f9158715fba1724e631b26c639d4d57699a29ce$p2$, word_count = 3126, version = $p2$1.0.2$p2$, reading_minutes = 16, updated_at = now() where id = $p2$zach-zac-20$p2$;
  select md5(md) into h from notes where id = $p2$zach-zac-20$p2$;
  if h is distinct from '7f8a473d0a373716906df62ba4add296' then raise exception 'md5 po: % (zach-zac-20)', h; end if;
  -- farm-w10-znieczulenie
  select md5(md) into h from notes where id = $p2$farm-w10-znieczulenie$p2$;
  if h is distinct from '305f70c41819bb627358f7d3d656e51c' then raise exception 'md5 przed: % (farm-w10-znieczulenie)', h; end if;
  update notes set md = overlay(md placing $p2$>
> Stomatologiczny wkład lidokainy 2% z adrenaliną 1:100 000 ma w ChPL niższy limit: **4,4 mg/kg mc., maksymalnie 300 mg** u dorosłego, czyli około 8 wkładów 1,8 ml (ChPL Xylodont 2% z adrenaliną 1:100 000, tekst z 19.04.2022). Przy fotelu licz z ChPL wkładu, którego używasz.
$p2$ from 33994 for 0), content_hash = $p2$07d879ed56b5069d027a94d39b46e4d2118956dd$p2$, word_count = 14693, version = $p2$2.2$p2$, updated_at = now() where id = $p2$farm-w10-znieczulenie$p2$;
  select md5(md) into h from notes where id = $p2$farm-w10-znieczulenie$p2$;
  if h is distinct from '698a8f05c7e4dac684d44ae50140536a' then raise exception 'md5 po: % (farm-w10-znieczulenie)', h; end if;
end
$do$;
