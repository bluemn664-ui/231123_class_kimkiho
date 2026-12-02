-- 06. 메뉴 3개 추가 (01번을 먼저 실행한 뒤, 전체를 복사해서 실행하세요)
-- 이름, 설명, 가격은 임시 내용이니 실행하기 전에 고쳐도 돼요.
-- 같은 이름의 메뉴가 이미 있으면 다시 넣지 않아요.

insert into public.menus (name, description, price, image, sort_order)
select
  n.name, n.description, n.price, n.image,
  (select coalesce(max(sort_order), 0) from public.menus) + n.no
from (values
  (1, '핸드드립 커피', '주문 후 한 잔씩 천천히 내리는 커피',       6000, 'images/hand-drip-coffee.jpg'),
  (2, '아메리카노',    '에스프레소에 물을 더해 깔끔하게 즐기는 커피', 4500, 'images/americano-temp.jpg'),
  (3, '바닐라 라떼',   '은은한 바닐라 향을 더한 부드러운 라떼',       6000, 'images/vanilla-latte-temp.jpg')
) as n (no, name, description, price, image)
where not exists (
  select 1 from public.menus m where m.name = n.name
);

-- 사진 없이 먼저 넣었던 메뉴에 임시 사진 넣기
update public.menus set image = 'images/americano-temp.jpg'
where name = '아메리카노' and image is null;

update public.menus set image = 'images/vanilla-latte-temp.jpg'
where name = '바닐라 라떼' and image is null;

-- 결과 확인
select * from public.menus order by sort_order;
