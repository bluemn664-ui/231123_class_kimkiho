-- 03. 가격 바꾸기
-- 가격(쉼표 없이 숫자만)과 메뉴 이름을 고친 뒤 실행하세요.
-- 예: price = 7000, name = '크림 라떼'

update public.menus
set price = 0
where name = '메뉴 이름'
returning *;
