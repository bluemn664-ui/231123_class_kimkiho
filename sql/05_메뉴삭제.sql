-- 05. 메뉴 삭제 (되돌릴 수 없으니 이름을 꼭 확인하세요)
-- 메뉴 이름을 고친 뒤 실행하세요. where 줄은 지우면 안 돼요.

delete from public.menus
where name = '삭제할 메뉴 이름'
returning *;
