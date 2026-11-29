import type { Locale } from "@/types/common";
import type { PlaceKind, RouteUnavailableReason, TravelMode } from "@/types/explorer";

/**
 * UI strings for the world explorer, in every site language. A locale missing
 * here falls back to English.
 */

export interface ExplorerMessages {
  meta: { title: string; description: string };
  heading: string;
  intro: string;
  search: {
    label: string;
    placeholder: string;
    placeholderReplace: (name: string) => string;
    countries: string;
    places: string;
    noResults: string;
    error: string;
    searching: string;
    clear: string;
    cancelReplace: string;
    kinds: Record<PlaceKind, string>;
  };
  route: {
    heading: string;
    emptyTitle: string;
    emptyBody: string;
    example: string;
    exampleRoute: string;
    start: string;
    stop: (n: number) => string;
    remove: (name: string) => string;
    replace: (name: string) => string;
    moveUp: (name: string) => string;
    moveDown: (name: string) => string;
    dragHandle: (name: string) => string;
    clear: string;
    maxStops: (n: number) => string;
    addMore: string;
    legMode: (from: string, to: string) => string;
  };
  modes: Record<TravelMode, string>;
  leg: {
    loading: string;
    flightNote: string;
    borderNote: string;
    tryFlight: string;
    retry: string;
    reasons: Record<RouteUnavailableReason, string>;
  };
  summary: {
    heading: string;
    totalDistance: string;
    roadTime: string;
    legs: (n: number) => string;
    flightDistanceNote: string;
    estimatesNote: string;
    unrouted: (n: number) => string;
    duration: (hours: number, minutes: number) => string;
  };
  map: {
    loading: string;
    error: string;
    globe: string;
    flat: string;
    fitRoute: string;
    showPanel: string;
    hidePanel: string;
    expandPanel: string;
    collapsePanel: string;
    zoomIn: string;
    zoomOut: string;
    resetBearing: string;
    fullscreen: string;
    exitFullscreen: string;
    boundariesNote: string;
  };
  country: {
    close: string;
    capital: string;
    region: string;
    currency: string;
    languages: string;
    callingCode: string;
    area: string;
    landlocked: string;
    yes: string;
    no: string;
    addCapital: (capital: string) => string;
    capitalNotFound: string;
    source: string;
    mongoliaFeatured: string;
    mongoliaCta: string;
    mongoliaDestinations: string;
  };
  featured: {
    heading: string;
    body: string;
    approximate: string;
    view: string;
    addToRoute: string;
  };
  share: { button: string; copied: string; failed: string };
}

const en: ExplorerMessages = {
  meta: {
    title: "World Explorer & Route Planner",
    description:
      "Explore countries worldwide on an interactive map and plan multi-stop routes by road or illustrative flight lines — with Mongolia as our featured destination.",
  },
  heading: "Explore the world",
  intro: "Search any country, city or place, then build a route stop by stop.",
  search: {
    label: "Search places",
    placeholder: "Search a country, city or place",
    placeholderReplace: (name) => `Replace ${name} with…`,
    countries: "Countries",
    places: "Places",
    noResults: "No matches. Try a different spelling or a nearby city.",
    error: "Search is unavailable right now. Please try again shortly.",
    searching: "Searching…",
    clear: "Clear search",
    cancelReplace: "Cancel replacing",
    kinds: { country: "Country", region: "Region", city: "City", place: "Place" },
  },
  route: {
    heading: "Your route",
    emptyTitle: "Start a journey",
    emptyBody: "Search for a city or landmark above to add your first stop. Click any country on the map to learn about it.",
    example: "Try an example",
    exampleRoute: "Ulaanbaatar → Seoul → Tokyo → Osaka → Bangkok → Singapore",
    start: "Start",
    stop: (n) => `Stop ${n}`,
    remove: (name) => `Remove ${name}`,
    replace: (name) => `Replace ${name}`,
    moveUp: (name) => `Move ${name} earlier`,
    moveDown: (name) => `Move ${name} later`,
    dragHandle: (name) => `Drag to reorder ${name}`,
    clear: "Clear route",
    maxStops: (n) => `Routes can have up to ${n} stops.`,
    addMore: "Search above to add another stop.",
    legMode: (from, to) => `Travel mode from ${from} to ${to}`,
  },
  modes: { driving: "Drive", walking: "Walk", cycling: "Cycle", flight: "Flight" },
  leg: {
    loading: "Finding route…",
    flightNote: "Illustrative straight line, not an actual flight path. No schedules or fares are shown.",
    borderNote: "Crosses a border. Check entry rules and whether this crossing is open to travellers.",
    tryFlight: "Show as flight",
    retry: "Try again",
    reasons: {
      not_configured: "Road routing isn't set up on this site yet, so no road route is shown.",
      no_route: "No road connection was found. These stops may be separated by sea or a closed border.",
      no_road_nearby: "One of these stops is too far from a road to route from.",
      too_far: "This leg is longer than the routing service allows. Split it with a stop in between, or show it as a flight.",
      quota: "The routing service's daily limit has been reached. Please try again later.",
      rate_limited: "Too many route requests. Please wait a minute and try again.",
      provider_error: "The routing service didn't respond. Please try again.",
      invalid: "This leg couldn't be routed.",
    },
  },
  summary: {
    heading: "Journey summary",
    totalDistance: "Total distance",
    roadTime: "Time on the road",
    legs: (n) => `${n} ${n === 1 ? "leg" : "legs"}`,
    flightDistanceNote: "Flight legs count straight-line distance.",
    estimatesNote: "Road times are routing estimates without traffic, border waits or stops.",
    unrouted: (n) => `${n} ${n === 1 ? "leg has" : "legs have"} no route and ${n === 1 ? "is" : "are"} not counted.`,
    duration: (h, m) => (h > 0 ? `${h} h ${m} min` : `${m} min`),
  },
  map: {
    loading: "Loading world map…",
    error: "The map couldn't load. Your browser may not support WebGL, or the map service is unreachable.",
    globe: "Globe view",
    flat: "Flat map",
    fitRoute: "Fit route on map",
    showPanel: "Show planner",
    hidePanel: "Hide planner",
    expandPanel: "Expand planner",
    collapsePanel: "Collapse planner",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    resetBearing: "Reset north",
    fullscreen: "Full screen",
    exitFullscreen: "Exit full screen",
    boundariesNote: "Country shapes are simplified and do not imply any position on disputed borders.",
  },
  country: {
    close: "Close country details",
    capital: "Capital",
    region: "Region",
    currency: "Currency",
    languages: "Languages",
    callingCode: "Calling code",
    area: "Area",
    landlocked: "Landlocked",
    yes: "Yes",
    no: "No",
    addCapital: (capital) => `Add ${capital} to route`,
    capitalNotFound: "Couldn't find that city right now. Try searching for it above.",
    source: "Country facts: mledoze/countries (ODbL). Always check official travel advice before you go.",
    mongoliaFeatured: "Our home country",
    mongoliaCta: "Browse Mongolia tours",
    mongoliaDestinations: "Mongolia destinations",
  },
  featured: {
    heading: "Mongolia highlights",
    body: "The regions we know best. Pins mark a well-known site in each region.",
    approximate: "Approximate location",
    view: "View destination",
    addToRoute: "Add to route",
  },
  share: { button: "Copy route link", copied: "Link copied", failed: "Couldn't copy. Copy the address bar instead." },
};

const mn: ExplorerMessages = {
  meta: {
    title: "Дэлхийн аялал ба маршрут төлөвлөгч",
    description:
      "Дэлхийн улс орнуудыг интерактив газрын зураг дээр судалж, олон зогсоолтой маршрутаа авто зам эсвэл нислэгийн жишээ шугамаар төлөвлөөрэй. Монгол бол бидний онцлох чиглэл.",
  },
  heading: "Дэлхийг нээ",
  intro: "Улс, хот, газар хайж, маршрутаа зогсоол бүрээр бүтээгээрэй.",
  search: {
    label: "Газар хайх",
    placeholder: "Улс, хот эсвэл газар хайх",
    placeholderReplace: (name) => `${name}-г солих…`,
    countries: "Улсууд",
    places: "Газрууд",
    noResults: "Илэрц олдсонгүй. Өөрөөр бичиж эсвэл ойролцоох хотоор хайна уу.",
    error: "Хайлт одоогоор ажиллахгүй байна. Түр хүлээгээд дахин оролдоно уу.",
    searching: "Хайж байна…",
    clear: "Хайлтыг арилгах",
    cancelReplace: "Солихоо цуцлах",
    kinds: { country: "Улс", region: "Бүс нутаг", city: "Хот", place: "Газар" },
  },
  route: {
    heading: "Таны маршрут",
    emptyTitle: "Аяллаа эхлүүлэх",
    emptyBody: "Эхний зогсоолоо нэмэхийн тулд дээрээс хот эсвэл үзэсгэлэнт газар хайна уу. Газрын зураг дээрх аль ч улсыг дарж мэдээлэл аваарай.",
    example: "Жишээ үзэх",
    exampleRoute: "Улаанбаатар → Сөүл → Токио → Осака → Бангкок → Сингапур",
    start: "Эхлэл",
    stop: (n) => `Зогсоол ${n}`,
    remove: (name) => `${name}-г хасах`,
    replace: (name) => `${name}-г солих`,
    moveUp: (name) => `${name}-г өмнө нь шилжүүлэх`,
    moveDown: (name) => `${name}-г дараа нь шилжүүлэх`,
    dragHandle: (name) => `${name}-г чирж дараалал өөрчлөх`,
    clear: "Маршрутыг цэвэрлэх",
    maxStops: (n) => `Маршрут хамгийн ихдээ ${n} зогсоолтой байна.`,
    addMore: "Өөр зогсоол нэмэхийн тулд дээрээс хайна уу.",
    legMode: (from, to) => `${from}-с ${to} хүрэх аяллын хэлбэр`,
  },
  modes: { driving: "Машин", walking: "Явган", cycling: "Дугуй", flight: "Нислэг" },
  leg: {
    loading: "Маршрут хайж байна…",
    flightNote: "Жишээ шулуун шугам бөгөөд бодит нислэгийн зам биш. Хуваарь, үнэ харуулахгүй.",
    borderNote: "Хил дамжина. Нэвтрэх журам болон энэ боомт аялагчдад нээлттэй эсэхийг шалгана уу.",
    tryFlight: "Нислэгээр харуулах",
    retry: "Дахин оролдох",
    reasons: {
      not_configured: "Энэ сайтад авто замын маршрут тооцоолол хараахан тохируулагдаагүй тул замын маршрут харуулахгүй.",
      no_route: "Авто замын холболт олдсонгүй. Эдгээр зогсоол далай эсвэл хаалттай хилээр тусгаарлагдсан байж магадгүй.",
      no_road_nearby: "Зогсоолуудын нэг нь замаас хэт хол байгаа тул маршрут тооцох боломжгүй.",
      too_far: "Энэ хэсэг маршрутын үйлчилгээний зөвшөөрөх хэмжээнээс урт байна. Дунд нь зогсоол нэмэх эсвэл нислэгээр харуулна уу.",
      quota: "Маршрутын үйлчилгээний өдрийн хязгаар дууссан. Дараа дахин оролдоно уу.",
      rate_limited: "Хэт олон хүсэлт илгээлээ. Нэг минут хүлээгээд дахин оролдоно уу.",
      provider_error: "Маршрутын үйлчилгээ хариу өгсөнгүй. Дахин оролдоно уу.",
      invalid: "Энэ хэсгийн маршрутыг тооцох боломжгүй.",
    },
  },
  summary: {
    heading: "Аяллын хураангуй",
    totalDistance: "Нийт зай",
    roadTime: "Замд зарцуулах хугацаа",
    legs: (n) => `${n} хэсэг`,
    flightDistanceNote: "Нислэгийн хэсгийг шулуун зайгаар тооцсон.",
    estimatesNote: "Замын хугацаа нь түгжрэл, хилийн хүлээлт, зогсолтыг тооцоогүй ойролцоо тооцоо.",
    unrouted: (n) => `${n} хэсэгт маршрут олдоогүй тул тооцоонд ороогүй.`,
    duration: (h, m) => (h > 0 ? `${h} цаг ${m} мин` : `${m} мин`),
  },
  map: {
    loading: "Дэлхийн газрын зургийг ачаалж байна…",
    error: "Газрын зураг ачаалагдсангүй. Таны хөтөч WebGL дэмждэггүй эсвэл газрын зургийн үйлчилгээнд холбогдож чадсангүй.",
    globe: "Бөмбөрцөг харагдац",
    flat: "Хавтгай газрын зураг",
    fitRoute: "Маршрутыг бүтнээр харуулах",
    showPanel: "Төлөвлөгчийг харуулах",
    hidePanel: "Төлөвлөгчийг нуух",
    expandPanel: "Төлөвлөгчийг дэлгэх",
    collapsePanel: "Төлөвлөгчийг хураах",
    zoomIn: "Ойртуулах",
    zoomOut: "Холдуулах",
    resetBearing: "Хойд зүг рүү эргүүлэх",
    fullscreen: "Бүтэн дэлгэц",
    exitFullscreen: "Бүтэн дэлгэцээс гарах",
    boundariesNote: "Улсын хил хялбаршуулсан бөгөөд маргаантай хилийн талаар байр суурь илэрхийлэхгүй.",
  },
  country: {
    close: "Улсын мэдээллийг хаах",
    capital: "Нийслэл",
    region: "Бүс",
    currency: "Мөнгөн тэмдэгт",
    languages: "Хэл",
    callingCode: "Утасны код",
    area: "Талбай",
    landlocked: "Далайд гарцгүй",
    yes: "Тийм",
    no: "Үгүй",
    addCapital: (capital) => `${capital}-г маршрутад нэмэх`,
    capitalNotFound: "Энэ хотыг одоогоор олж чадсангүй. Дээрх хайлтаар хайж үзнэ үү.",
    source: "Улсын мэдээлэл: mledoze/countries (ODbL). Аялахаасаа өмнө албан ёсны аялалын зөвлөмжийг заавал шалгана уу.",
    mongoliaFeatured: "Бидний эх орон",
    mongoliaCta: "Монголын аяллууд үзэх",
    mongoliaDestinations: "Монголын чиглэлүүд",
  },
  featured: {
    heading: "Монголын онцлох газрууд",
    body: "Бидний хамгийн сайн мэддэг бүс нутгууд. Тэмдэг бүр тухайн бүсийн алдартай газрыг заана.",
    approximate: "Ойролцоо байршил",
    view: "Чиглэлийг үзэх",
    addToRoute: "Маршрутад нэмэх",
  },
  share: { button: "Маршрутын холбоос хуулах", copied: "Холбоос хуулагдлаа", failed: "Хуулж чадсангүй. Хаягийн мөрөөс хуулна уу." },
};

const ja: ExplorerMessages = {
  meta: {
    title: "世界エクスプローラー&ルートプランナー",
    description: "インタラクティブな地図で世界の国々を探索し、道路や参考用の飛行ラインで複数の経由地を結ぶルートを計画 — 特集はモンゴルです。",
  },
  heading: "世界を探索する",
  intro: "国、都市、場所を検索して、経由地をひとつずつ加えてルートをつくりましょう。",
  search: {
    label: "場所を検索",
    placeholder: "国、都市、場所を検索",
    placeholderReplace: (name) => `${name} を置き換える…`,
    countries: "国",
    places: "場所",
    noResults: "一致する結果がありません。別の綴りや近くの都市でお試しください。",
    error: "現在検索を利用できません。しばらくしてからもう一度お試しください。",
    searching: "検索中…",
    clear: "検索をクリア",
    cancelReplace: "置き換えをキャンセル",
    kinds: { country: "国", region: "地域", city: "都市", place: "場所" },
  },
  route: {
    heading: "あなたのルート",
    emptyTitle: "旅を始める",
    emptyBody: "上で都市や名所を検索して最初の経由地を追加しましょう。地図上の国をクリックすると詳しい情報が見られます。",
    example: "例を試す",
    exampleRoute: "ウランバートル → ソウル → 東京 → 大阪 → バンコク → シンガポール",
    start: "出発",
    stop: (n) => `経由地 ${n}`,
    remove: (name) => `${name} を削除`,
    replace: (name) => `${name} を置き換え`,
    moveUp: (name) => `${name} を前へ移動`,
    moveDown: (name) => `${name} を後ろへ移動`,
    dragHandle: (name) => `ドラッグして ${name} を並べ替え`,
    clear: "ルートをクリア",
    maxStops: (n) => `ルートの経由地は最大 ${n} か所です。`,
    addMore: "上で検索して経由地を追加しましょう。",
    legMode: (from, to) => `${from} から ${to} への移動手段`,
  },
  modes: { driving: "車", walking: "徒歩", cycling: "自転車", flight: "飛行機" },
  leg: {
    loading: "ルートを検索中…",
    flightNote: "参考用の直線で、実際の飛行経路ではありません。時刻表や運賃は表示されません。",
    borderNote: "国境を越えます。入国規則と、この国境が旅行者に開かれているかをご確認ください。",
    tryFlight: "飛行機で表示",
    retry: "もう一度試す",
    reasons: {
      not_configured: "このサイトでは道路ルート検索がまだ設定されていないため、道路ルートは表示されません。",
      no_route: "道路でのつながりが見つかりませんでした。海や閉鎖された国境で隔てられている可能性があります。",
      no_road_nearby: "経由地のひとつが道路から遠すぎてルートを引けません。",
      too_far: "この区間はルート検索サービスの上限より長すぎます。間に経由地を入れるか、飛行機で表示してください。",
      quota: "ルート検索サービスの1日の上限に達しました。後でもう一度お試しください。",
      rate_limited: "ルート検索のリクエストが多すぎます。1分ほど待ってからもう一度お試しください。",
      provider_error: "ルート検索サービスが応答しませんでした。もう一度お試しください。",
      invalid: "この区間のルートを作成できませんでした。",
    },
  },
  summary: {
    heading: "旅の概要",
    totalDistance: "総距離",
    roadTime: "移動時間",
    legs: (n) => `${n} 区間`,
    flightDistanceNote: "飛行機の区間は直線距離で計算しています。",
    estimatesNote: "道路の所要時間は、渋滞、国境での待ち時間、休憩を含まない推定値です。",
    unrouted: (n) => `${n} 区間はルートがなく、計算に含まれていません。`,
    duration: (h, m) => (h > 0 ? `${h}時間${m}分` : `${m}分`),
  },
  map: {
    loading: "世界地図を読み込み中…",
    error: "地図を読み込めませんでした。ブラウザが WebGL に対応していないか、地図サービスに接続できません。",
    globe: "地球儀表示",
    flat: "平面地図",
    fitRoute: "ルート全体を表示",
    showPanel: "プランナーを表示",
    hidePanel: "プランナーを隠す",
    expandPanel: "プランナーを広げる",
    collapsePanel: "プランナーをたたむ",
    zoomIn: "拡大",
    zoomOut: "縮小",
    resetBearing: "北を上に戻す",
    fullscreen: "全画面",
    exitFullscreen: "全画面を終了",
    boundariesNote: "国の形は簡略化されており、係争中の国境についていかなる立場も示すものではありません。",
  },
  country: {
    close: "国の詳細を閉じる",
    capital: "首都",
    region: "地域",
    currency: "通貨",
    languages: "言語",
    callingCode: "国番号",
    area: "面積",
    landlocked: "内陸国",
    yes: "はい",
    no: "いいえ",
    addCapital: (capital) => `${capital} をルートに追加`,
    capitalNotFound: "いまはその都市が見つかりませんでした。上で検索してみてください。",
    source: "国データ:mledoze/countries(ODbL)。出発前に必ず公式の渡航情報をご確認ください。",
    mongoliaFeatured: "私たちの国",
    mongoliaCta: "モンゴルのツアーを見る",
    mongoliaDestinations: "モンゴルの旅先",
  },
  featured: {
    heading: "モンゴルのハイライト",
    body: "私たちが最もよく知る地域。ピンは各地域の有名な場所を示しています。",
    approximate: "おおよその位置",
    view: "旅先を見る",
    addToRoute: "ルートに追加",
  },
  share: { button: "ルートのリンクをコピー", copied: "リンクをコピーしました", failed: "コピーできませんでした。アドレスバーからコピーしてください。" },
};

const ko: ExplorerMessages = {
  meta: {
    title: "세계 탐험 & 경로 플래너",
    description: "인터랙티브 지도로 전 세계 나라를 둘러보고 도로나 참고용 비행선으로 여러 경유지를 잇는 경로를 계획하세요 — 대표 여행지는 몽골입니다.",
  },
  heading: "세계를 탐험하세요",
  intro: "나라, 도시, 장소를 검색한 뒤 경유지를 하나씩 더해 경로를 만드세요.",
  search: {
    label: "장소 검색",
    placeholder: "나라, 도시, 장소 검색",
    placeholderReplace: (name) => `${name} 바꾸기…`,
    countries: "나라",
    places: "장소",
    noResults: "일치하는 결과가 없습니다. 다른 철자나 가까운 도시로 검색해 보세요.",
    error: "지금은 검색을 사용할 수 없습니다. 잠시 후 다시 시도해 주세요.",
    searching: "검색 중…",
    clear: "검색 지우기",
    cancelReplace: "바꾸기 취소",
    kinds: { country: "나라", region: "지역", city: "도시", place: "장소" },
  },
  route: {
    heading: "나의 경로",
    emptyTitle: "여행 시작하기",
    emptyBody: "위에서 도시나 명소를 검색해 첫 경유지를 추가하세요. 지도에서 나라를 클릭하면 정보를 볼 수 있습니다.",
    example: "예시 보기",
    exampleRoute: "울란바토르 → 서울 → 도쿄 → 오사카 → 방콕 → 싱가포르",
    start: "출발",
    stop: (n) => `경유지 ${n}`,
    remove: (name) => `${name} 삭제`,
    replace: (name) => `${name} 바꾸기`,
    moveUp: (name) => `${name} 앞으로 이동`,
    moveDown: (name) => `${name} 뒤로 이동`,
    dragHandle: (name) => `끌어서 ${name} 순서 변경`,
    clear: "경로 지우기",
    maxStops: (n) => `경로에는 최대 ${n}개의 경유지를 넣을 수 있습니다.`,
    addMore: "위에서 검색해 경유지를 더 추가하세요.",
    legMode: (from, to) => `${from}에서 ${to}까지 이동 수단`,
  },
  modes: { driving: "자동차", walking: "도보", cycling: "자전거", flight: "비행기" },
  leg: {
    loading: "경로 찾는 중…",
    flightNote: "참고용 직선이며 실제 비행 경로가 아닙니다. 시간표나 요금은 표시되지 않습니다.",
    borderNote: "국경을 넘습니다. 입국 규정과 이 국경이 여행자에게 열려 있는지 확인하세요.",
    tryFlight: "비행기로 표시",
    retry: "다시 시도",
    reasons: {
      not_configured: "이 사이트에는 아직 도로 경로 검색이 설정되지 않아 도로 경로가 표시되지 않습니다.",
      no_route: "도로 연결을 찾지 못했습니다. 바다나 닫힌 국경으로 떨어져 있을 수 있습니다.",
      no_road_nearby: "경유지 중 한 곳이 도로에서 너무 멀어 경로를 만들 수 없습니다.",
      too_far: "이 구간은 경로 서비스가 허용하는 길이보다 깁니다. 중간에 경유지를 넣거나 비행기로 표시하세요.",
      quota: "경로 서비스의 일일 한도에 도달했습니다. 나중에 다시 시도해 주세요.",
      rate_limited: "경로 요청이 너무 많습니다. 1분 정도 기다린 뒤 다시 시도해 주세요.",
      provider_error: "경로 서비스가 응답하지 않았습니다. 다시 시도해 주세요.",
      invalid: "이 구간의 경로를 만들 수 없습니다.",
    },
  },
  summary: {
    heading: "여행 요약",
    totalDistance: "총 거리",
    roadTime: "이동 시간",
    legs: (n) => `${n}개 구간`,
    flightDistanceNote: "비행 구간은 직선거리로 계산합니다.",
    estimatesNote: "도로 소요 시간은 교통 체증, 국경 대기, 휴식을 제외한 추정치입니다.",
    unrouted: (n) => `${n}개 구간은 경로가 없어 계산에 포함되지 않았습니다.`,
    duration: (h, m) => (h > 0 ? `${h}시간 ${m}분` : `${m}분`),
  },
  map: {
    loading: "세계 지도 불러오는 중…",
    error: "지도를 불러오지 못했습니다. 브라우저가 WebGL을 지원하지 않거나 지도 서비스에 연결할 수 없습니다.",
    globe: "지구본 보기",
    flat: "평면 지도",
    fitRoute: "경로 전체 보기",
    showPanel: "플래너 보기",
    hidePanel: "플래너 숨기기",
    expandPanel: "플래너 펼치기",
    collapsePanel: "플래너 접기",
    zoomIn: "확대",
    zoomOut: "축소",
    resetBearing: "북쪽으로 맞추기",
    fullscreen: "전체 화면",
    exitFullscreen: "전체 화면 종료",
    boundariesNote: "나라 모양은 단순화된 것이며 분쟁 중인 국경에 대한 어떠한 입장도 나타내지 않습니다.",
  },
  country: {
    close: "나라 정보 닫기",
    capital: "수도",
    region: "지역",
    currency: "통화",
    languages: "언어",
    callingCode: "국가 번호",
    area: "면적",
    landlocked: "내륙국",
    yes: "예",
    no: "아니요",
    addCapital: (capital) => `${capital}을(를) 경로에 추가`,
    capitalNotFound: "지금은 그 도시를 찾지 못했습니다. 위에서 검색해 보세요.",
    source: "국가 정보: mledoze/countries (ODbL). 떠나기 전에 반드시 공식 여행 안내를 확인하세요.",
    mongoliaFeatured: "저희의 고향",
    mongoliaCta: "몽골 투어 둘러보기",
    mongoliaDestinations: "몽골 여행지",
  },
  featured: {
    heading: "몽골 하이라이트",
    body: "저희가 가장 잘 아는 지역들. 핀은 각 지역의 잘 알려진 장소를 표시합니다.",
    approximate: "대략적인 위치",
    view: "여행지 보기",
    addToRoute: "경로에 추가",
  },
  share: { button: "경로 링크 복사", copied: "링크가 복사되었습니다", failed: "복사하지 못했습니다. 주소창에서 복사해 주세요." },
};

const zh: ExplorerMessages = {
  meta: {
    title: "世界探索与路线规划",
    description: "在交互式地图上探索世界各国,规划经公路或示意航线串联多站的路线——以蒙古为特色目的地。",
  },
  heading: "探索世界",
  intro: "搜索任意国家、城市或地点,然后一站一站地规划路线。",
  search: {
    label: "搜索地点",
    placeholder: "搜索国家、城市或地点",
    placeholderReplace: (name) => `替换 ${name} 为…`,
    countries: "国家",
    places: "地点",
    noResults: "没有匹配结果。请尝试其他拼写或附近的城市。",
    error: "搜索暂时不可用。请稍后再试。",
    searching: "正在搜索…",
    clear: "清除搜索",
    cancelReplace: "取消替换",
    kinds: { country: "国家", region: "地区", city: "城市", place: "地点" },
  },
  route: {
    heading: "您的路线",
    emptyTitle: "开始一段旅程",
    emptyBody: "在上方搜索城市或地标来添加第一站。点击地图上的任意国家即可了解详情。",
    example: "试试示例",
    exampleRoute: "乌兰巴托 → 首尔 → 东京 → 大阪 → 曼谷 → 新加坡",
    start: "起点",
    stop: (n) => `第 ${n} 站`,
    remove: (name) => `移除 ${name}`,
    replace: (name) => `替换 ${name}`,
    moveUp: (name) => `将 ${name} 前移`,
    moveDown: (name) => `将 ${name} 后移`,
    dragHandle: (name) => `拖动以调整 ${name} 的顺序`,
    clear: "清除路线",
    maxStops: (n) => `路线最多可有 ${n} 站。`,
    addMore: "在上方搜索以添加更多站点。",
    legMode: (from, to) => `从 ${from} 到 ${to} 的出行方式`,
  },
  modes: { driving: "驾车", walking: "步行", cycling: "骑行", flight: "飞机" },
  leg: {
    loading: "正在查找路线…",
    flightNote: "示意直线,并非实际飞行航线。不显示航班时刻或票价。",
    borderNote: "需要过境。请核实入境规定以及该口岸是否对旅行者开放。",
    tryFlight: "显示为航线",
    retry: "重试",
    reasons: {
      not_configured: "本站尚未设置公路路线规划,因此不显示公路路线。",
      no_route: "未找到公路连接。这些站点之间可能隔着大海或关闭的边境。",
      no_road_nearby: "其中一个站点离道路太远,无法规划路线。",
      too_far: "这一段超出了路线服务允许的长度。请在中间加一站,或显示为航线。",
      quota: "路线服务已达到每日上限。请稍后再试。",
      rate_limited: "路线请求过多。请等待一分钟后再试。",
      provider_error: "路线服务没有响应。请重试。",
      invalid: "无法为这一段规划路线。",
    },
  },
  summary: {
    heading: "行程概览",
    totalDistance: "总距离",
    roadTime: "路上时间",
    legs: (n) => `${n} 段`,
    flightDistanceNote: "航线段按直线距离计算。",
    estimatesNote: "公路用时为路线估算,不含堵车、过境等候或停留时间。",
    unrouted: (n) => `${n} 段没有路线,未计入统计。`,
    duration: (h, m) => (h > 0 ? `${h} 小时 ${m} 分钟` : `${m} 分钟`),
  },
  map: {
    loading: "正在加载世界地图…",
    error: "地图无法加载。您的浏览器可能不支持 WebGL,或无法连接地图服务。",
    globe: "地球视图",
    flat: "平面地图",
    fitRoute: "在地图上显示整条路线",
    showPanel: "显示规划面板",
    hidePanel: "隐藏规划面板",
    expandPanel: "展开规划面板",
    collapsePanel: "收起规划面板",
    zoomIn: "放大",
    zoomOut: "缩小",
    resetBearing: "重置为正北",
    fullscreen: "全屏",
    exitFullscreen: "退出全屏",
    boundariesNote: "国家轮廓经过简化,不代表对任何争议边界的立场。",
  },
  country: {
    close: "关闭国家详情",
    capital: "首都",
    region: "地区",
    currency: "货币",
    languages: "语言",
    callingCode: "国际区号",
    area: "面积",
    landlocked: "内陆国",
    yes: "是",
    no: "否",
    addCapital: (capital) => `将 ${capital} 加入路线`,
    capitalNotFound: "暂时找不到该城市。请在上方搜索。",
    source: "国家资料:mledoze/countries(ODbL)。出行前请务必查看官方旅行建议。",
    mongoliaFeatured: "我们的祖国",
    mongoliaCta: "浏览蒙古行程",
    mongoliaDestinations: "蒙古目的地",
  },
  featured: {
    heading: "蒙古亮点",
    body: "我们最熟悉的地区。图钉标出了每个地区的一处知名地点。",
    approximate: "大致位置",
    view: "查看目的地",
    addToRoute: "加入路线",
  },
  share: { button: "复制路线链接", copied: "链接已复制", failed: "无法复制。请直接复制地址栏中的网址。" },
};

const ru: ExplorerMessages = {
  meta: {
    title: "Исследователь мира и планировщик маршрутов",
    description: "Исследуйте страны мира на интерактивной карте и планируйте маршруты с несколькими остановками по дорогам или условными линиями перелётов — с Монголией как главным направлением.",
  },
  heading: "Исследуйте мир",
  intro: "Найдите любую страну, город или место и постройте маршрут остановка за остановкой.",
  search: {
    label: "Поиск мест",
    placeholder: "Страна, город или место",
    placeholderReplace: (name) => `Заменить ${name} на…`,
    countries: "Страны",
    places: "Места",
    noResults: "Ничего не найдено. Попробуйте другое написание или соседний город.",
    error: "Поиск сейчас недоступен. Попробуйте чуть позже.",
    searching: "Поиск…",
    clear: "Очистить поиск",
    cancelReplace: "Отменить замену",
    kinds: { country: "Страна", region: "Регион", city: "Город", place: "Место" },
  },
  route: {
    heading: "Ваш маршрут",
    emptyTitle: "Начните путешествие",
    emptyBody: "Найдите выше город или достопримечательность, чтобы добавить первую остановку. Нажмите на любую страну на карте, чтобы узнать о ней.",
    example: "Попробовать пример",
    exampleRoute: "Улан-Батор → Сеул → Токио → Осака → Бангкок → Сингапур",
    start: "Старт",
    stop: (n) => `Остановка ${n}`,
    remove: (name) => `Удалить ${name}`,
    replace: (name) => `Заменить ${name}`,
    moveUp: (name) => `Переместить ${name} раньше`,
    moveDown: (name) => `Переместить ${name} позже`,
    dragHandle: (name) => `Перетащите, чтобы переставить ${name}`,
    clear: "Очистить маршрут",
    maxStops: (n) => `В маршруте может быть до ${n} остановок.`,
    addMore: "Найдите выше, чтобы добавить ещё одну остановку.",
    legMode: (from, to) => `Способ передвижения от ${from} до ${to}`,
  },
  modes: { driving: "Авто", walking: "Пешком", cycling: "Велосипед", flight: "Самолёт" },
  leg: {
    loading: "Поиск маршрута…",
    flightNote: "Условная прямая линия, а не реальный путь перелёта. Расписания и цены не показываются.",
    borderNote: "Маршрут пересекает границу. Проверьте правила въезда и открыт ли этот пункт пропуска для путешественников.",
    tryFlight: "Показать как перелёт",
    retry: "Попробовать снова",
    reasons: {
      not_configured: "Прокладка дорожных маршрутов на сайте ещё не настроена, поэтому дорожный маршрут не показан.",
      no_route: "Дорожное сообщение не найдено. Возможно, остановки разделены морем или закрытой границей.",
      no_road_nearby: "Одна из остановок слишком далеко от дороги, чтобы проложить маршрут.",
      too_far: "Этот участок длиннее, чем допускает сервис маршрутов. Разделите его промежуточной остановкой или покажите как перелёт.",
      quota: "Достигнут дневной лимит сервиса маршрутов. Попробуйте позже.",
      rate_limited: "Слишком много запросов маршрутов. Подождите минуту и попробуйте снова.",
      provider_error: "Сервис маршрутов не ответил. Попробуйте ещё раз.",
      invalid: "Не удалось проложить маршрут для этого участка.",
    },
  },
  summary: {
    heading: "Сводка путешествия",
    totalDistance: "Общее расстояние",
    roadTime: "Время в дороге",
    legs: (n) => `Участков: ${n}`,
    flightDistanceNote: "Для перелётов учитывается расстояние по прямой.",
    estimatesNote: "Время в пути — оценка без учёта пробок, ожидания на границе и остановок.",
    unrouted: (n) => `Участков без маршрута: ${n} — они не учтены.`,
    duration: (h, m) => (h > 0 ? `${h} ч ${m} мин` : `${m} мин`),
  },
  map: {
    loading: "Загрузка карты мира…",
    error: "Не удалось загрузить карту. Возможно, ваш браузер не поддерживает WebGL или сервис карт недоступен.",
    globe: "Глобус",
    flat: "Плоская карта",
    fitRoute: "Показать весь маршрут",
    showPanel: "Показать планировщик",
    hidePanel: "Скрыть планировщик",
    expandPanel: "Развернуть планировщик",
    collapsePanel: "Свернуть планировщик",
    zoomIn: "Приблизить",
    zoomOut: "Отдалить",
    resetBearing: "Север вверх",
    fullscreen: "Во весь экран",
    exitFullscreen: "Выйти из полноэкранного режима",
    boundariesNote: "Контуры стран упрощены и не выражают никакой позиции по спорным границам.",
  },
  country: {
    close: "Закрыть сведения о стране",
    capital: "Столица",
    region: "Регион",
    currency: "Валюта",
    languages: "Языки",
    callingCode: "Телефонный код",
    area: "Площадь",
    landlocked: "Нет выхода к морю",
    yes: "Да",
    no: "Нет",
    addCapital: (capital) => `Добавить ${capital} в маршрут`,
    capitalNotFound: "Сейчас не удалось найти этот город. Попробуйте поиск выше.",
    source: "Данные о странах: mledoze/countries (ODbL). Перед поездкой всегда проверяйте официальные рекомендации.",
    mongoliaFeatured: "Наша родина",
    mongoliaCta: "Смотреть туры по Монголии",
    mongoliaDestinations: "Направления в Монголии",
  },
  featured: {
    heading: "Главное в Монголии",
    body: "Регионы, которые мы знаем лучше всего. Метки отмечают известное место в каждом регионе.",
    approximate: "Примерное расположение",
    view: "Смотреть направление",
    addToRoute: "Добавить в маршрут",
  },
  share: { button: "Скопировать ссылку на маршрут", copied: "Ссылка скопирована", failed: "Не удалось скопировать. Скопируйте адрес из адресной строки." },
};

const dictionaries: Partial<Record<Locale, ExplorerMessages>> = { en, mn, ja, ko, zh, ru };

export function getExplorerMessages(locale: Locale): ExplorerMessages {
  return dictionaries[locale] ?? en;
}
