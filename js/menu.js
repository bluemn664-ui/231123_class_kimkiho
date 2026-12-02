// 메뉴 불러오기, 페이지 나누기, 설명 팝업

const MENUS_PER_PAGE = 12; // 한 페이지에 보여줄 메뉴 수

// config.js 가 비어 있는 동안에만 보이는 메뉴 (연결하면 쓰지 않음)
const SAMPLE_MENUS = [
  { name: '크림 라떼', description: '부드러운 크림과 에스프레소가 어우러진 시그니처 라떼', price: 6500, image: 'images/cafe-latte.jpg' },
  { name: '딸기 라떼', description: '생딸기를 갈아 넣어 달콤하고 부드러운 딸기 라떼', price: 6500, image: 'images/strawberry-latte.jpg' },
  { name: '클래식 티라미수', description: '진한 마스카포네 크림과 커피 향을 담은 수제 티라미수', price: 7000, image: 'images/tiramisu.jpg' },
  { name: '멜로우 에이드', description: '레몬과 허브를 사용한 상큼한 시그니처 에이드', price: 6000, image: 'images/lemon-ade.jpg' },
  { name: '라떼 & 쿠키 세트', description: '따뜻한 라떼와 직접 구운 초코칩 쿠키를 함께', price: 8500, image: 'images/latte-with-cookie.jpg' },
  { name: '핸드드립 커피', description: '주문 후 한 잔씩 천천히 내리는 커피', price: 6000, image: 'images/hand-drip-coffee.jpg' },
  { name: '아메리카노', description: '에스프레소에 물을 더해 깔끔하게 즐기는 커피', price: 4500, image: 'images/americano-temp.jpg' },
  { name: '바닐라 라떼', description: '은은한 바닐라 향을 더한 부드러운 라떼', price: 6000, image: 'images/vanilla-latte-temp.jpg' },
];

const menuSection = document.getElementById('menu');
const menuMessage = document.getElementById('menu-message');
const menuList = document.getElementById('menu-list');
const menuPages = document.getElementById('menu-pages');
const menuDialog = document.getElementById('menu-dialog');

let menus = [];

// 6500 → 6,500
function formatPrice(price) {
  return Number(price).toLocaleString('ko-KR');
}

// 사진이 없는 메뉴는 사진 자리를 베이지색으로 비워 둠
function setImage(img, menu) {
  if (menu.image) {
    img.src = menu.image;
  } else {
    img.removeAttribute('src');
  }
}

// ---------- Supabase에서 메뉴 가져오기 ----------
async function fetchMenus() {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    return SAMPLE_MENUS;
  }

  const address = SUPABASE_URL.replace(/\/+$/, '');
  const query = 'select=name,description,price,image&order=sort_order.asc,id.asc';
  const response = await fetch(address + '/rest/v1/menus?' + query, {
    headers: { apikey: SUPABASE_KEY },
  });

  if (!response.ok) {
    throw new Error('Supabase 오류 ' + response.status + ': ' + (await response.text()));
  }

  return response.json();
}

// ---------- 메뉴 한 칸 만들기 ----------
function createMenuItem(menu) {
  const item = document.createElement('li');
  const button = document.createElement('button');
  const img = document.createElement('img');
  const name = document.createElement('span');
  const price = document.createElement('span');

  button.type = 'button';
  button.className = 'menu-item';
  button.setAttribute('aria-haspopup', 'dialog');

  img.alt = '';
  setImage(img, menu);

  name.className = 'menu-name';
  name.textContent = menu.name;

  price.className = 'menu-price';
  price.textContent = formatPrice(menu.price);

  button.append(img, name, price);
  button.addEventListener('click', function () {
    openDialog(menu);
  });

  item.append(button);
  return item;
}

// ---------- 페이지 보여주기 ----------
function showPage(page) {
  const start = (page - 1) * MENUS_PER_PAGE;
  const pageMenus = menus.slice(start, start + MENUS_PER_PAGE);

  menuList.replaceChildren(...pageMenus.map(createMenuItem));
  showPageButtons(page);
}

function showPageButtons(currentPage) {
  const pageCount = Math.ceil(menus.length / MENUS_PER_PAGE);
  menuPages.replaceChildren();

  // 메뉴가 12개 이하면 페이지 번호를 보여주지 않음
  if (pageCount <= 1) {
    return;
  }

  for (let page = 1; page <= pageCount; page++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = page;

    if (page === currentPage) {
      button.setAttribute('aria-current', 'page');
    }

    button.addEventListener('click', function () {
      showPage(page);
      menuPages.children[page - 1].focus({ preventScroll: true });
      menuSection.scrollIntoView({ behavior: 'smooth' });
    });

    menuPages.append(button);
  }
}

// ---------- 설명 팝업 ----------
function openDialog(menu) {
  const image = document.getElementById('dialog-image');
  setImage(image, menu);
  image.alt = menu.image ? menu.name : '';

  document.getElementById('dialog-name').textContent = menu.name;
  document.getElementById('dialog-desc').textContent = menu.description || '';
  document.getElementById('dialog-price').textContent = formatPrice(menu.price);

  menuDialog.showModal();
}

document.getElementById('dialog-close').addEventListener('click', function () {
  menuDialog.close();
});

// 팝업 바깥을 누르면 닫기 (Esc 키는 브라우저가 알아서 닫아 줌)
menuDialog.addEventListener('click', function (event) {
  if (event.target === menuDialog) {
    menuDialog.close();
  }
});

// ---------- 시작 ----------
async function startMenu() {
  menuMessage.textContent = '메뉴를 불러오는 중입니다.';

  try {
    menus = await fetchMenus();
    menuMessage.textContent = menus.length ? '' : '등록된 메뉴가 없습니다.';
    showPage(1);
  } catch (error) {
    console.error(error);
    menuMessage.textContent = '메뉴를 불러오지 못했습니다.';
  }
}

startMenu();
