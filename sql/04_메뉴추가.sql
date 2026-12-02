-- 04. 메뉴 추가
-- 따옴표 안의 내용과 가격을 고친 뒤 한 번만 실행하세요.
-- 사진 파일은 먼저 images 폴더에 넣어야 해요.
-- 사진이 없으면 'images/파일이름.jpg' 를 null 로 바꾸세요.
-- 새 메뉴는 자동으로 맨 뒤에 들어가요.

insert into public.menus (name, description, price, image, sort_order)
values (
  '새 메뉴 이름',
  '팝업창에 보일 메뉴 설명',
  5000,                      -- 가격 (쉼표 없이 숫자만)
  'images/파일이름.jpg',      -- 사진 위치
  (select coalesce(max(sort_order), 0) + 1 from public.menus)
)
returning *;
