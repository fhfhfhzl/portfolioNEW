'use strict';


const roster = {
    singers: [
        {
            name: 'FT아일랜드', title: 'FT 아일랜드', image: 'img/artist/ftisland.jpeg', date: '2007년 6월 7일 데뷔',
            bio: '이홍기, 이재진, 최민환으로 이루어진 3인조 밴드 그룹. 2007년 데뷔곡 ‘사랑앓이’로 큰 인기를 얻었으며, 이후 ‘천둥’, ‘너 올 때까지’, ‘바래’, ‘사랑 사랑 사랑’, ‘지독하게’ 등 수많은 히트곡을 발표했다. 이홍기의 호소력 짙은 보컬과 강렬한 밴드 사운드가 특징이며, 록 발라드부터 하드 록까지 폭넓은 음악적 스펙트럼을 보여주고 있다. 국내뿐만 아니라 일본을 비롯한 해외에서도 꾸준히 활동하며 K-밴드를 대표하는 그룹 중 하나로 자리매김했다.',
            works: '사랑앓이, 바래, 지독하게, 사랑사랑사랑 등'
        },
        {
            name: '씨엔블루', image: 'img/artist/cnblue.webp', date: '2010년 1월 14일 데뷔',
            bio: '정용화, 강민혁, 이정신으로 이루어진 3인조 밴드 그룹. 데뷔곡 ‘외톨이야’로 큰 인기를 얻었으며, 이후 ‘LOVE’, ‘직감’, ‘Hey You’, ‘I’m Sorry’, ‘Can’t Stop’ 등 수많은 히트곡을 발표했다. 세련된 밴드 사운드와 대중적인 멜로디가 특징이며, 멤버들의 작사·작곡 참여를 통해 자신들만의 음악적 색깔을 구축해 왔다. 음악뿐만 아니라 연기 등 다양한 분야에서도 활발하게 활동하고 있다.',
            works: '외톨이야, 직감, Hey You, LOVE 등'
        },
        {
            name: '엔플라잉', image: 'img/artist/nflying.jpg', date: '2015년 5월 20일 데뷔',
            bio: '이승협, 차훈, 김재현, 유회승, 서동성으로 이루어진 5인조 밴드 그룹. 데뷔곡 ‘기가 막혀’를 통해 강렬한 랩과 록을 결합한 음악을 선보였으며, 2019년 ‘옥탑방’이 음원 차트에서 역주행하며 큰 인기를 얻었다. 이후 ‘봄이 부시게’, ‘굿밤’, ‘아 진짜요.’, ‘Blue Moon’ 등 다양한 곡을 발표했다. 이승협의 랩과 보컬, 유회승의 폭발적인 가창력이 특징이며, 멤버들의 작사·작곡 참여를 통해 청춘의 사랑과 고민, 희망을 담은 음악을 선보이고 있다.',
            works: '옥탑방, 아진짜요, Blue Moon 등'
        },
        {
            name: 'SF9', image: 'img/artist/sf9.webp', date: '2016년 10월 5일 데뷔',
            bio: '영빈, 인성, 재윤, 다원, 주호, 유태양, 휘영, 찬희로 이루어진 8인조 보이 그룹. FNC엔터테인먼트에서 처음으로 선보인 남성 댄스 아이돌 그룹으로, 데뷔곡 ‘팡파레’를 시작으로 ‘부르릉’, ‘오솔레미오’, ‘질렀어’, ‘예뻐지지 마’, ‘Good Guy’, ‘여름 향기가 날 춤추게 해’ 등 다양한 곡을 발표했다. 세련되고 감각적인 음악과 절제된 섹시미, 화려한 퍼포먼스가 특징이며, 음악 활동뿐만 아니라 드라마, 영화, 뮤지컬 등 다양한 분야에서도 활약하고 있다.',
            works: '오솔레미오, Good Guy, 팡파레 등'
        },
        {
            name: 'P1Harmony', image: 'img/artist/p1harmony.jpg', date: '2020년 10월 28일 데뷔',
            bio: '기호, 테오, 지웅, 인탁, 소울, 종섭으로 이루어진 6인조 보이 그룹. 데뷔곡 ‘SIREN’을 시작으로 ‘겁나니’, ‘Do It Like This’, ‘Back Down’, ‘Jump’, ‘때깔(Killin’ It)’, ‘SAD SONG’ 등 다양한 곡을 발표했다. 힙합을 기반으로 한 강렬한 음악과 뛰어난 라이브 실력, 역동적인 퍼포먼스가 특징이다. 멤버들이 꾸준히 작사·작곡에 참여하며 자신들만의 음악적 색깔을 구축하고 있으며, 미국 빌보드 차트 진입과 월드투어 등을 통해 글로벌 인지도를 높여가고 있다.',
            works: 'SAD SONG, 때깔(Killin’ It) 등'
        },
        {
            name: 'AMPERS&ONE', image: 'img/artist/ampersandone.jpg', date: '2023년 11월 15일 데뷔',
            bio: '나캠든, 브라이언, 최지호, 윤시윤, 카이렐, 마카야, 김승모로 이루어진 7인조 다국적 보이 그룹. 데뷔곡 ‘On And On’을 시작으로 ‘Broken Heart’, ‘He + She = We’, ‘Kick Start’ 등 다양한 곡을 발표했다. 청량하고 에너지 넘치는 음악과 역동적인 퍼포먼스가 특징이며, 청춘의 설렘과 도전, 성장에 관한 이야기를 음악에 담아내고 있다. 그룹명에는 서로 다른 개성을 지닌 멤버들이 하나로 모여 꿈을 이루어 나간다는 의미가 담겨 있다.',
            works: 'One And One, Broken Heart 등'
        },
        {
            name: 'Hi-Fi Un!corn', image: 'img/artist/hifiunicorn.webp', date: '2023년 6월 26일 데뷔',
            bio: '김현율, 엄태민, 후쿠시마 슈토, 손기윤, 허민으로 이루어진 5인조 한일 합작 밴드 그룹. SBS M과 일본 TBS의 밴드 오디션 프로그램 ‘THE IDOL BAND : BOY’S BATTLE’에서 최종 우승을 차지하며 결성되었다. 데뷔곡 ‘Over the Rainbow’를 시작으로 ‘U&I’, ‘ABC is’, ‘PHANTOM PAIN’ 등 다양한 곡을 발표했다. 두 보컬의 조화로운 음색과 청량하면서도 에너지 넘치는 밴드 사운드가 특징이며, 한국과 일본을 중심으로 활발하게 활동하고 있다.',
            works: 'Over the Rainbow, PHANTOM PAIN 등'
        },
        {
            name: 'AxMxP', image: 'img/artist/axmxp.jpg', date: '2025년 9월 10일 데뷔',
            bio: '하유준, 김신, 크루, 주환으로 이루어진 4인조 밴드 그룹. FNC엔터테인먼트에서 엔플라잉 이후 10년 만에 선보인 밴드로, 첫 정규 앨범 ‘AxMxP’와 트리플 타이틀곡 ‘I Did It’, ‘Shocking Drama’, ‘너는 나를 시인으로 만들어’를 통해 데뷔했다. 힙합과 펑크 록, 서정적인 록 발라드를 아우르는 다채로운 음악과 청춘의 솔직한 감정을 담은 가사가 특징이다. 그룹명은 ‘Amplify Music Power’의 약자로, 음악의 힘을 증폭시켜 세상과 소통하겠다는 의미를 담고 있다.',
            works: 'I Did It, 너는 나를 시인으로 만들어 등'
        },
        {
            name: 'FLARE U', image: 'img/artist/flareu.jpg', date: '2026년 5월 13일 데뷔',
            bio: '최립우, 강우진으로 이루어진 2인조 보이 그룹. Mnet 서바이벌 오디션 프로그램 ‘보이즈 2 플래닛’ 출신 멤버들로 결성되었으며, 데뷔곡 ‘WAY 2 U’를 시작으로 ‘Hyper’, ‘우니까 (Don’t Cry)’, ‘너의 계절이 찾아와 (Bloom)’ 등 다양한 곡을 발표했다. 청량한 음색과 감각적인 퍼포먼스가 특징이며, 청춘의 설렘과 우정, 사랑, 성장에 관한 이야기를 음악에 담아내고 있다. 그룹명에는 서로 다른 개성을 지닌 두 사람이 만나 하나의 빛을 이루고, 팬들과 함께 더욱 밝게 빛난다는 의미가 담겨 있다.',
            works: 'WAY 2 U, 너의 계절이 찾아와 (Bloom) 등'
        }
    ],
    actors: [
        {
            name: '강설', image: 'img/artist/kangseol.jpg', date: '1996년 6월 13일 출생',
            bio: '2020년 넷플릭스 드라마 ‘인간수업’을 통해 데뷔한 대한민국의 배우이자 전 태권도 국가대표 선수. 2016년 아시아태권도품새선수권대회에서 여자 개인전과 페어전 금메달을 획득한 이력이 있다. 배우로 전향한 이후 드라마 ‘모범택시 2’, ‘밤이 되었습니다’, ‘치킨게임’, 영화 ‘걸스 인 더 케이지’ 등 다양한 작품에 출연했다. 태권도 선수 출신의 뛰어난 신체 능력과 액션 연기, 개성 있는 마스크가 특징이며, 다양한 장르의 작품을 통해 연기 활동을 이어가고 있다.',
            works: '모범택시2, 밤이 되었습니다 등'
        },
        {
            name: '김보라', image: 'img/artist/kim-bora.jpg', date: '1999년 3월 3일 출생',
            bio: '2019년 1월 21일 걸그룹 체리블렛의 메인보컬로 데뷔한 대한민국의 가수 겸 배우. 2024년 체리블렛 해체 이후 배우로 활동 영역을 넓혔으며, 드라마 ‘사랑의 안단테’, ‘어쩌다 재벌 신부’와 뮤지컬 ‘페이지니’, ‘문을 넘어’, ‘6시 퇴근’, ‘최애가 사라졌다’ 등 다양한 작품에 출연하며 활발한 연기 활동을 이어가고 있다.',
            works: '사랑의 안단테, 어쩌다 재벌 신부 등'
        },
        {
            name: '김서하', image: 'img/artist/kim-seoha.webp', date: '1993년 9월 23일 출생',
            bio: '대한민국의 배우로, 2017년 영화 ‘쓰리고덜트’, 2018년 웹드라마 ‘당신은 동화를 믿나요?’ 등에 출연하며 연기 활동을 시작했다. 이후 ‘선배, 그 립스틱 바르지 마요’, ‘연모’, ‘금수저’, ‘성스러운 아이돌’, ‘세작, 매혹된 자들’, ‘사계의 봄’, ‘모범택시 3’, ‘이런 엿같은 사랑’ 등 다양한 작품에 출연했다. 훤칠한 키와 뚜렷한 이목구비가 특징이며, 현대극과 사극을 넘나들며 다양한 캐릭터를 소화하고 있다.',
            works: '금수저, 사계의 봄, 모범택시3 등'
        },
        {
            name: '김세연', image: 'img/artist/kim-seyeon.webp', date: '1998년 11월 17일 출생',
            bio: '대한민국의 미스코리아 출신 방송인. 2019년 6월 3일 미스코리아 미주 대회에서 진(眞)으로 선발되었으며, 같은 해 7월 11일 제63회 미스코리아 선발대회에서 진(眞)을 차지했다. 해외 지역 참가자 최초로 미스코리아 진에 당선되었으며, 미국 아트센터 디자인 대학교에서 그래픽 디자인을 전공했다. 2020년 TV조선 ‘내일은 미스터트롯’에 심사위원으로 출연하였다.',
            works: '내일은 미스터트롯'
        },
        {
            name: '문성현', image: 'img/artist/moon-sunghyun.webp', date: '2006년 6월 2일 출생',
            bio: '2021년 2월 17일 KBS2 드라마 ‘안녕? 나야!’를 통해 데뷔한 대한민국의 배우. 이후 ‘빈센조’, ‘갯마을 차차차’, ‘환혼’, ‘슈룹’, ‘재벌집 막내아들’, ‘눈물의 여왕’, ‘미녀와 순정남’, ‘원경’ 등 다양한 작품에 출연했다. 아역 배우로 탄탄한 연기 경력을 쌓았으며, 2024년 웹드라마 ‘이사장님은 9등급’을 통해 첫 주연을 맡았다. 같은 해 KBS 연기대상에서 남자 청소년 연기상을 수상하며 연기력을 인정받았다. SBS ‘인기가요’ MC와 연극 등으로 활동 영역을 넓히며 차세대 배우로 성장하고 있다.',
            works: '빈센조, 갯마을차차차, 슈룹 등'
        },
        {
            name: '박광재', image: 'img/artist/박광재.webp', date: '1980년 9월 10일 출생',
            bio: '대한민국의 프로농구 선수 출신 배우. 2003년 창원 LG 세이커스에 입단해 프로농구 선수로 활동했으며, 2012년 은퇴 후 배우로 전향했다. 2013년 뮤지컬 ‘몬테크리스토’와 드라마 ‘빠스껫 볼’을 통해 연기 활동을 시작했으며, 이후 ‘킹덤 시즌 2’, ‘스위트홈’, ‘범죄도시 2’, ‘무빙’, ‘비질란테’, ‘뉴토피아’, ‘트리거’ 등 다양한 작품에 출연했다. 압도적인 체격과 강렬한 존재감이 특징이며, ‘천하제일장사’, ‘피지컬: 100 시즌 2’ 등 예능 프로그램에서도 활약하며 다방면으로 활동하고 있다.',
            works: '스위트홈, 범죄도시 2, 무빙 등'
        },
        {
            name: '박지원', image: 'img/artist/박지원.webp', date: '1997년 9월 25일 출생',
            bio: '대한민국의 모델 겸 배우. 2017년 KBS2 오디션 프로그램 ‘아이돌 리부팅 프로젝트 - 더 유닛’에 출연했으며, 이후 배우로 활동 영역을 넓혔다. 2020년 웹드라마 ‘잘 하고 싶어’에서 주연을 맡았으며, 이후 ‘아름다웠던 우리에게’, ‘너의 밤이 되어줄게’, ‘왜 오수재인가’, ‘커튼콜’, ‘혼례대첩’, ‘종말의 바보’ 등 다양한 작품에 출연했다. 현대극과 사극을 넘나들며 연기 경력을 쌓고 있으며, 광고와 뮤직비디오 등 다양한 분야에서도 활동하고 있다.',
            works: '왜 오수재인가, 혼례대첩 등'
        },
        {
            name: '박채린', image: 'img/artist/박채린.webp', date: '2002년 3월 13일 출생',
            bio: '2019년 1월 21일 걸그룹 체리블렛의 메인댄서로 데뷔한 대한민국의 가수 출신 배우. 뛰어난 춤 실력과 건강하고 활기찬 이미지가 특징이며, 2020년 웹드라마 ‘연애혁명’을 시작으로 ‘유튜버 클라쓰’, ‘첫번째 열일곱’, ‘슈룹’, ‘판도라: 조작된 낙원’, 넷플릭스 시리즈 ‘엑스오, 키티’ 등 다양한 작품에 출연했다. 2023년 Mnet ‘퀸덤퍼즐’에 참가해 퍼포먼스 실력을 선보였으며, 2024년 체리블렛 해체 이후 배우 활동을 이어가고 있다.',
            works: '슈룹, 연애혁명, 엑스오, 키티 등'
        },
        {
            name: '이지연', image: 'img/artist/이지연.webp', date: '1999년 6월 12일 출생',
            bio: '2022년 7월 웹드라마 ‘사랑에도 공식이 있나요?’를 통해 데뷔한 대한민국의 배우 겸 모델. 이후 ‘집착 결혼’, ‘남장비서’, ‘퍼스트레이디’, ‘마리와 별난 아빠들’, ‘로맨틱 아일랜드’, ‘피치못할 게이다!’, ‘당신의 입술로 퇴마하겠습니다’ 등 다양한 작품에 출연했다. 2024년 SBS 예능 프로그램 ‘빛 나는 SOLO’에 출연하며 얼굴을 알렸으며, 2025년 9월 FNC엔터테인먼트와 전속계약을 체결했다. 드라마뿐만 아니라 광고와 뮤직비디오 등 다양한 분야에서 활동하며 연기 경력을 쌓아가고 있다.',
            works: '남장비서, 로맨틱 아일랜드, 엑스오, 빛 나는 SOLO 등'
        },
        {
            name: '정해인', image: 'img/artist/정해인.webp', date: '1988년 4월 1일 출생',
            bio: '2013년 7월 26일 AOA 블랙의 ‘MOYA(모야)’ 뮤직비디오를 통해 데뷔한 대한민국의 배우. FNC엔터테인먼트가 직접 발굴하고 육성한 1호 배우로, 2014년 드라마 ‘백년의 신부’를 통해 본격적인 연기 활동을 시작했다. 이후 ‘도깨비’, ‘당신이 잠든 사이에’, ‘슬기로운 감빵생활’, ‘밥 잘 사주는 예쁜 누나’, ‘봄밤’, ‘D.P.’, ‘설강화’, ‘엄마친구아들’ 등 수많은 작품에 출연했다. 부드러운 이미지와 섬세한 감정 연기가 특징이며, 영화 ‘베테랑2’에서 파격적인 악역 연기를 선보여 2024년 제45회 청룡영화상 남우조연상을 수상했다. 로맨스부터 액션, 스릴러까지 폭넓은 연기 스펙트럼을 보여주며 국내외에서 많은 사랑을 받고 있다.',
            works: '슬기로운 감빵생활, 밥 잘 사주는 예쁜 누나, D.P 등'
        },
        {
            name: '최유주', image: 'img/artist/최유주.webp', date: '1997년 3월 5일 출생',
            bio: '2019년 1월 21일 걸그룹 체리블렛의 보컬 및 래퍼로 데뷔한 대한민국의 가수 출신 배우. 2020년 12월 23일 웹드라마 ‘반오십’을 통해 연기 활동을 시작했으며, 이후 ‘오늘부터 계약연애’, ‘국가대표 와이프’, ‘징크스’, ‘나의 X같은 스무살’, ‘7인의 탈출’, ‘7인의 부활’, ‘나미브’, ‘이런 엿같은 사랑’ 등 다양한 작품에 출연했다. 2024년 체리블렛 해체 이후 본격적으로 배우 활동에 전념했으며, 같은 해 SBS 연기대상에서 여자 신인 연기상을 수상하며 연기력을 인정받았다. 드라마와 영화를 넘나들며 배우로서 입지를 넓혀가고 있다.',
            works: '7인의 부활, 7인의 부활 등'
        }
    ],
    others: [
        {
            name: '이형택', image: 'img/artist/이형택.jpg', date: '1976년 1월 3일 출생',
            bio: '대한민국의 전 테니스 국가대표 선수이자 방송인. 1995년 프로에 데뷔했으며, 2000년과 2007년 US 오픈에서 16강에 진출했다. 2003년 시드니 인터내셔널에서 한국인 최초로 ATP 투어 단식 우승을 차지했으며, 2007년 8월 6일 세계 랭킹 36위를 기록했다. 1998년 방콕 아시안게임과 2006년 도하 아시안게임에서 단체전 금메달을 획득하는 등 한국 테니스의 발전을 이끈 대표적인 선수다. 은퇴 이후 테니스 지도자 및 해설위원으로 활동했으며, ‘뭉쳐야 찬다’, ‘뭉쳐야 쏜다’ 등 다양한 예능 프로그램에 출연하며 방송인으로서도 활약하고 있다.',
            works: '뭉쳐야 찬다, 뭉쳐야 쏜다 등'
        },
        {
            name: '김성용', image: 'img/artist/kim-sungyong.jpg', date: '',
            bio: '대한민국의 드라마 PD 겸 연출가. MBC 프로듀서 출신으로, 2011년 드라마 ‘계백’의 조연출을 시작으로 ‘빛과 그림자’, ‘앙큼한 돌싱녀’, ‘화정’, ‘옥중화’ 등 다양한 작품의 제작에 참여했다. 2018년 ‘내사랑 치유기’의 메인 연출을 맡았으며, 이후 ‘검은태양’, ‘연인’, ‘사계의 봄’ 등을 연출했다. 섬세한 감정 표현과 몰입도 높은 연출력이 특징이며, 특히 ‘연인’은 2024년 제60회 백상예술대상에서 TV부문 드라마 작품상을 수상했다.',
            works: '사계의 봄, 연인 등'
        }
    ]
};

const list = document.querySelector('.artist-list');
const tabs = [...document.querySelectorAll('[data-category]')];
const photo = document.querySelector('.photo-placeholder img');
const placeholder = document.querySelector('.photo-placeholder span');
const description = document.querySelector('.description');
let currentCategory = 'singers';

function updateURL(category, name) {
    const url = new URL(location.href);
    url.searchParams.set('category', category);
    url.searchParams.set('artist', name);
    try { history.replaceState(null, '', url); } catch (_) {}
}

function selectArtist(entry, button, writeURL = true) {
    list.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    description.querySelector('h1').textContent = entry.title || entry.name;
    const date = description.querySelector('.debut');
    date.textContent = entry.date;
    date.hidden = !entry.date;
    description.querySelector('.bio').textContent = entry.bio;
    description.querySelector('.songs').textContent = (currentCategory === 'singers' ? '대표곡: ' : '대표작: ') + entry.works;
    photo.hidden = true;
    placeholder.hidden = false;
    placeholder.textContent = entry.name + ' 이미지';
    photo.alt = entry.name;
    photo.onload = () => { photo.hidden = false; placeholder.hidden = true; };
    photo.onerror = () => { photo.hidden = true; placeholder.hidden = false; };
    photo.src = entry.image;
    if (photo.complete && photo.naturalWidth) photo.onload();
    if (writeURL) updateURL(currentCategory, entry.name);
}

function selectCategory(category, selectedName, writeURL = true) {
    currentCategory = Object.hasOwn(roster, category) ? category : 'singers';
    tabs.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.category === currentCategory)));
    list.replaceChildren();
    const entries = roster[currentCategory];
    const selected = entries.find(entry => entry.name === selectedName) || entries[0];
    entries.forEach((entry, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = entry.name;
        button.setAttribute('aria-pressed', 'false');
        button.addEventListener('click', () => selectArtist(entry, button));
        list.append(button);
        // 시안의 6개 / 나머지 버튼 줄바꿈 유지
        if (i === 5 && entries.length > 6) {
            const line = document.createElement('span');
            line.className = 'list-break';
            line.setAttribute('aria-hidden', 'true');
            list.append(line);
        }
        if (entry === selected) selectArtist(entry, button, writeURL);
    });
}

tabs.forEach(button => button.addEventListener('click', () => selectCategory(button.dataset.category)));
const params = new URLSearchParams(location.search);
selectCategory(params.get('category') || 'singers', params.get('artist'), false);

