-- =========================================
-- 01. 처음 설정 (처음에 한 번만 실행)
-- 파일 전체를 복사해서 Supabase SQL Editor에 붙여 넣고 Run
-- 여러 번 실행해도 메뉴가 중복되지 않아요.
-- =========================================

-- 1) 메뉴 표 만들기
create table if not exists public.menus (
  id          bigint generated always as identity primary key,
  name        text    not null,             -- 메뉴 이름
  description text,                         -- 메뉴 설명
  price       integer not null,             -- 가격 (쉼표 없이 숫자만)
  image       text,                         -- 사진 위치
  sort_order  integer not null default 0    -- 보이는 순서 (작은 숫자가 먼저)
);

-- 2) 보안: 사이트 방문자는 메뉴를 "읽기만" 할 수 있게
alter table public.menus enable row level security;

revoke all on public.menus from anon, authenticated;
grant select on public.menus to anon, authenticated;

drop policy if exists "menus_read_only" on public.menus;
create policy "menus_read_only"
  on public.menus
  for select
  to anon, authenticated
  using (true);

-- 3) 지금 사이트에 있는 메뉴 5개 넣기 (표가 비어 있을 때만)
insert into public.menus (name, description, price, image, sort_order)
select *
from (values
  ('크림 라떼',        '부드러운 크림과 에스프레소가 어우러진 시그니처 라떼',   6500, 'images/cafe-latte.jpg',        1),
  ('딸기 라떼',        '생딸기를 갈아 넣어 달콤하고 부드러운 딸기 라떼',       6500, 'images/strawberry-latte.jpg',  2),
  ('클래식 티라미수',  '진한 마스카포네 크림과 커피 향을 담은 수제 티라미수', 7000, 'images/tiramisu.jpg',          3),
  ('멜로우 에이드',    '레몬과 허브를 사용한 상큼한 시그니처 에이드',         6000, 'images/lemon-ade.jpg',         4),
  ('라떼 & 쿠키 세트', '따뜻한 라떼와 직접 구운 초코칩 쿠키를 함께',           8500, 'images/latte-with-cookie.jpg', 5)
) as first_menus (name, description, price, image, sort_order)
where not exists (select 1 from public.menus);

-- 4) 결과 확인: 메뉴 5줄이 나오면 성공
select * from public.menus order by sort_order;
