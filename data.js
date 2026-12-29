// 한국어 | English | 日本語 | 中文. 각 단계는 / 로 구분합니다.
const config={demo:false,base:'',photos:['photos/ac.jpg','photos/annex-ac-remote.jpg','photos/annex-heater.jpg','photos/boiler-on.jpg','photos/boiler-on.jpg','photos/washer.jpg','photos/dryer.jpg','photos/tv.jpg','photos/stanmore.webp','photos/induction.jpg','photos/nespresso.jpg','photos/kettle.jpg','photos/microwave.jpg','photos/bidet.jpg'],map:'',contact:''}
const pages=['stay','manual','local','guide']
const labels=[
'한옥 이야기|Our hanok|宿の紹介|韩屋故事',
'집안 사용법|Appliances|家電の使い方|家电使用',
'동네 산책|Explore|周辺散策|周边漫步',
'이용 안내|House guide|ご利用案内|入住须知']
const subtitles=[
'처마 아래, 잠시 쉬어 가세요.|Make yourself at home.|軒下でひと休み。|在屋檐下小憩片刻。',
'사용할 가전제품을 선택해 주세요.|Choose an appliance.|使いたい家電を選んでください。|请选择电器。',
'천천히 걷기 좋은 곳을 소개합니다.|A few ideas for a slow walk.|のんびり歩ける場所へ。|一起慢慢逛逛。',
'도착부터 퇴실까지 필요한 안내입니다.|From arrival to departure.|到着から出発まで。|从抵达到离店。']
const summerCooling = {
  title: '여름철 냉방 안내|Summer air conditioning|夏の冷房について|夏季空调使用',
  message: [
    '에어컨이 한옥의 나무 지붕 바로 아래에 있어요. 여름에는 1~2시간 사용하실 때마다 10분 이상 꺼 주시면 지붕 관리에 큰 도움이 됩니다.',
    'The air conditioner sits just below the wooden roof. To help us care for it in summer, please turn the AC off for at least 10 minutes after every 1 to 2 hours of use.',
    'エアコンは木造の屋根のすぐ下にあります。屋根を大切に保つため、夏は冷房を1〜2時間お使いになるごとに、10分以上電源をお切りいただけると助かります。',
    '空调安装在韩屋的木屋顶下方。为了养护木屋顶，夏季每使用空调1至2小时，请关机至少10分钟。感谢您的配合。'
  ].join('|')
}
const hairDryerLocations=[
  {
    "room": "침실 1 · 민화방|Bedroom 1 · Folk painting room|寝室1・民画の部屋|卧室1 · 民画房",
    "location": "침대 두 개가 있는 민화방에서 둥근 거울 아래 화장대 오른쪽 수납칸을 열어 주세요. 안쪽 천 주머니에 헤어드라이어가 있어요.|In the room with two beds, open the right-hand compartment of the vanity beneath the round mirror. The hair dryer is in the cloth pouch inside.|ベッドが2台ある民画の部屋で、丸い鏡の下の化粧台の右側の収納を開けてください。中の布袋にドライヤーが入っています。|在有两张床的民画房，打开圆镜下方梳妆台右侧的储物格。吹风机在里面的布袋里。",
    "photos": [
      [
        "photos/hair-dryer-vanity.webp",
        "둥근 거울 아래 화장대|Vanity beneath the round mirror|丸い鏡の下の化粧台|圆镜下方的梳妆台"
      ],
      [
        "photos/hair-dryer-vanity-pouch.webp",
        "오른쪽 수납칸 속 천 주머니|Cloth pouch in the right-hand compartment|右側の収納にある布袋|右侧储物格里的布袋"
      ]
    ]
  },
  {
    "room": "침실 3 · 마당방|Bedroom 3 · Courtyard room|寝室3・中庭に面した部屋|卧室3 · 庭院房",
    "location": "마당으로 바로 나가는 방에서 침대 옆 낮은 자개장의 가운데 문을 열어 주세요. 안쪽 천 주머니에 헤어드라이어가 있어요.|In the room that opens directly onto the courtyard, open the center doors of the low mother-of-pearl cabinet beside the bed. The hair dryer is in the cloth pouch inside.|中庭に直接出られる部屋で、ベッド横の低い螺鈿の棚の中央の扉を開けてください。中の布袋にドライヤーが入っています。|在房门直通庭院的房间，打开床边矮款螺钿柜的中间柜门。吹风机在里面的布袋里。",
    "photos": [
      [
        "photos/hair-dryer-cabinet.webp",
        "침대 옆 자개장 가운데 문 안쪽|Inside the center doors of the cabinet by the bed|ベッド横の螺鈿の棚の中央の扉の内側|床边螺钿柜的中间柜门内"
      ]
    ]
  }
]
const hairDryerItem=[
  '헤어드라이어|Hair dryer|ヘアドライヤー|吹风机',
  '침실 1 · 침실 3|Bedrooms 1 & 3|寝室1・3|卧室1和3',
  [0,1,2,3].map(lang=>hairDryerLocations.map(room=>room.location.split('|')[lang]).join('/')).join('|')
]

const hotWaterItem=[
  '온수(보일러)|Hot water|お湯（ボイラー）|热水（锅炉）',
  '벽 조절기(린나이)|Rinnai boiler · wall controls|壁の操作パネル（リンナイ）|墙上控制器（林内）',
  '화면이 꺼져 있으면 화면 아래 왼쪽 ‘전원’을 눌러 켜세요./화면 오른쪽에 빨간 수도꼭지 모양과 온도가 보이면 온수가 켜져 있는 거예요./안 보이면 오른쪽 끝의 수도꼭지 모양 버튼(온수)을 누르세요./바로 왼쪽 + −로 물 온도를 맞추세요. 물이 뜨거울 수 있으니 조금씩 올려 주세요./수도꼭지를 온수 쪽으로 틀고 잠시 기다리면 따뜻한 물이 나와요. 계속 차가우면 화면 오른쪽에 온도가 보이는지 다시 확인해 주세요.|If the screen is off, press “전원” (power) at the bottom left of the screen./A red faucet and a temperature on the right of the screen mean the hot water is on./If you don’t see them, press the faucet-shaped button (hot water) at the far right./Set the water temperature with the + − just to its left. Raise it a little at a time, as the water can get very hot./Turn the tap to hot and wait a moment. If the water stays cold, check again that a temperature shows on the right of the screen.|画面が消えている場合は、画面下の左にある「전원」（電源）を押します。/画面の右に赤い蛇口のマークと温度が出ていれば、給湯が入っています。/出ていない場合は、いちばん右の蛇口の形のボタン（給湯）を押します。/すぐ左の＋－でお湯の温度を設定します。熱くなることがあるので、少しずつ上げてください。/蛇口をお湯側にして少し待つと、お湯が出ます。冷たいままなら、画面の右に温度が出ているかもう一度ご確認ください。|如果屏幕没亮，请按屏幕下方左侧的“전원”（电源）。/屏幕右侧出现红色水龙头图标和温度，表示热水已开启。/如果没有出现，请按最右侧水龙头形状的按钮（热水）。/用它左边的＋－调节水温。水可能会很烫，请一点一点调高。/把水龙头转到热水一侧，稍等片刻就会出热水。如果水一直是凉的，请再确认屏幕右侧是否显示温度。'
]

const annexAcItem=[
  '별채 냉난방기|Annex AC & heating|離れのエアコン（冷暖房）|别栋空调（冷暖）',
  '침실 3 · 마당방|Bedroom 3 · Courtyard room|寝室3・中庭に面した部屋|卧室3 · 庭院房',
  '리모컨은 벽 스위치 옆에 걸려 있어요. 본체 쪽으로 들고 전원 버튼을 누르세요. 본체에 온도가 나오면 켜진 거예요./따뜻하게 지내려면 ‘모드’를 여러 번 눌러 리모컨 화면에 ‘난방’이, 시원하게 지내려면 ‘냉방’이 나오게 하세요./‘온도’ 버튼을 위로 올리면 온도가 높아지고, 아래로 내리면 낮아져요. 바람 세기는 바로 옆 ‘풍량’으로 똑같이 맞추세요./난방을 켜면 3분에서 5분쯤 바람이 안 나올 수 있어요. 찬 바람이 나오지 않게 먼저 데우는 중이니 잠시 기다려 주세요./본체에 보이는 온도는 지금 방의 온도예요. 맞춘 온도는 리모컨 화면에 나와요. 외출할 때는 전원을 꺼 주세요.|The remote is in the holder beside the light switch. Point it at the wall unit and press the power button. A number on the unit means it is on./Press “모드” (Mode) until the remote shows “난방” for heating or “냉방” for cooling./Push the “온도” (temperature) switch up to raise it or down to lower it. Set the fan speed the same way with “풍량” next to it./When heating starts, there may be no air for about 3 to 5 minutes. The unit is warming up first so it does not blow cold air./The number on the wall unit is the current room temperature. The temperature you set shows on the remote. Please switch off when you go out.|リモコンは壁のスイッチの横のホルダーにあります。本体に向けて電源ボタンを押します。本体に数字が出ればオンです。/「모드」（モード）を何回か押し、暖房なら「난방」、冷房なら「냉방」をリモコンの画面に出します。/「온도」（温度）を上に押すと上がり、下に押すと下がります。風の強さは隣の「풍량」（風量）で同じように調節します。/暖房をつけてから3分から5分ほどは、風が出ないことがあります。冷たい風を出さないよう先に温めていますので、少しお待ちください。/本体に出る数字は今の室温です。設定した温度はリモコンの画面に出ます。外出時は電源を切ってください。|遥控器在墙上开关旁边的架子里。请对准空调按电源键，空调上出现数字即为开启。/反复按“모드”（模式），直到遥控器屏幕显示“난방”（制热）或“냉방”（制冷）。/把“온도”（温度）往上推是升温，往下推是降温。旁边的“풍량”（风量）也用同样的方法调节。/打开制热后，大约3到5分钟可能不出风。这是为了避免吹出冷风而先预热，请稍等。/空调上的数字是当前室温，您设定的温度显示在遥控器屏幕上。外出时请关机。',[
['전원','켜기 · 끄기|Turns the unit on or off|電源オン・オフ|开机或关机'],
['모드','누를 때마다 자동 · 냉방 · 제습 · 송풍 · 난방 순서로 바뀌어요|Each press moves through auto, cooling (냉방), dry, fan and heating (난방)|押すたびに自動・冷房（냉방）・除湿・送風・暖房（난방）の順に変わります|每按一次依次切换：自动、制冷（냉방）、除湿、送风、制热（난방）'],
['온도','위로 올리면 높아지고 아래로 내리면 낮아져요|Push up to raise the temperature, down to lower it|上に押すと温度が上がり、下に押すと下がります|往上推升温，往下推降温'],
['풍량','바람 세기를 올리고 내려요|Turns the fan speed up or down|風の強さを上げ下げします|调高或调低风量'],
['무풍','냉방할 때 바람이 몸에 직접 닿지 않게 해요. 난방에는 쓰지 않아요.|Cooling without a direct draught. Not for heating.|冷房のとき、風が直接当たらないようにします。暖房では使いません。|制冷时让风不直接吹到身上，制热时不使用。'],
['MAX','가장 센 바람으로 빨리 따뜻하거나 시원하게 해요. 쓰는 동안에는 온도와 풍량 조절이 안 돼요.|Heats or cools at full power. You cannot change the temperature or fan speed while it is on.|最も強い運転で早く暖めたり冷やしたりします。使用中は温度と風量を変えられません。|以最大功率快速制热或制冷。运行时不能调节温度和风量。'],
['<svg width="17" height="17" viewBox="0 0 20 20" aria-label="물방울" style="display:block;fill:none;stroke:currentColor;stroke-width:1.5"><path d="M8 3C5 7 3.200 9.300 3.200 12a4.800 4.800 0 0 0 9.600 0C12.800 9.300 11 7 8 3z"/><path d="M14.800 9.200c1.100-1.100 2.200 1.100 3.700 0M14.800 13c1.100-1.100 2.200 1.100 3.700 0"/></svg>','습할 때 방을 보송하게 해요. 난방에는 쓰지 않아요.|Takes the damp out of the air. Not for heating.|湿気が多いときに部屋をさらっとさせます。暖房では使いません。|潮湿时为房间除湿，制热时不使用。'],
['AI · 부가기능','누르지 않아도 돼요|No need to touch these|押さなくて大丈夫です|无需操作']],summerCooling
]

const annexHeaterItem=[
  '별채 보조 온풍기|Annex space heater|離れの補助温風ヒーター|别栋辅助暖风机',
  '침실 3 · 마당방|Bedroom 3 · Courtyard room|寝室3・中庭に面した部屋|卧室3 · 庭院房',
  '위쪽 판의 ‘전원’을 한 번 누르면 약한 온풍으로 켜지고, 곧 따뜻한 바람이 나와요./더 따뜻하게 하려면 ‘풍속설정’을 누르세요. 누를 때마다 약한 온풍, 강한 온풍, 바람만(난방 없음) 순서로 바뀌어요./+ −로 원하는 방 온도를 맞추세요./끌 때는 ‘전원’을 다시 누르세요. 기계를 식히는 바람이 30초쯤 더 나오다가 멈춰요./뜨거운 바람이 나오니 커튼, 이불, 방석과 떨어뜨려 놓고 위를 덮지 마세요. 외출할 때는 꼭 꺼 주세요.|Press “전원” (power) on the top panel once. The heater starts in Low Heat, and warm air follows shortly./For more warmth, press “풍속설정” (mode). Each press moves through Low Heat, High Heat and Fan Only (no heating)./Set the room temperature you want with + and −./To switch off, press “전원” again. The fan runs for about 30 seconds to cool the heater, then stops./The air is hot, so keep the heater away from curtains, bedding and cushions, and never cover it. Please switch it off when you go out.|上のパネルの「전원」（電源）を1回押すと弱い温風で始まり、まもなく暖かい風が出ます。/もっと暖かくするには「풍속설정」（モード）を押します。押すたびに弱い温風、強い温風、風だけ（暖房なし）の順に変わります。/＋と－で希望の室温に合わせます。/切るときは「전원」をもう一度押します。本体を冷ます風が30秒ほど出てから止まります。/熱い風が出ますので、カーテンや寝具、座布団から離して置き、上に物をかけないでください。外出時は必ず電源を切ってください。|按一下顶部面板的“전원”（电源），会以弱暖风启动，很快就会吹出暖风。/想更暖和，请按“풍속설정”（模式）。每按一次依次切换：弱暖风、强暖风、只送风（不加热）。/用＋和－设定想要的室温。/关机时再按一次“전원”。风扇会再吹约30秒给机器降温，然后停止。/吹出的风很热，请与窗帘、被褥、坐垫保持距离，也不要在上面盖东西。外出时请务必关机。',[
['전원','켜기 · 끄기|Turns the heater on or off|電源オン・オフ|开机或关机'],
['풍속설정','누를 때마다 약한 온풍 · 강한 온풍 · 바람만 순서로 바뀌어요|Each press moves through Low Heat, High Heat and Fan Only|押すたびに弱い温風・強い温風・風だけの順に変わります|每按一次依次切换：弱暖风、强暖风、只送风'],
['+ −','원하는 방 온도(10~49도). 방이 2도 넘게 차가우면 강한 온풍, 그보다 가까우면 약한 온풍으로 저절로 바뀌어요.|Target room temperature (10 to 49°C). It runs High Heat when the room is more than 2°C below it and Low Heat when it is closer.|希望の室温（10〜49℃）。室温が設定より2℃を超えて低いと強い温風、それより近いと弱い温風に自動で変わります。|目标室温（10至49℃）。室温比设定低超过2℃时自动用强暖风，更接近时用弱暖风。'],
['타이머','누른 뒤 + −로 저절로 꺼질 시간을 맞춰요(최대 12시간). 0으로 맞추면 취소돼요.|Press, then use + and − to set the shut-off time (up to 12 hours). Set it to 0 to cancel.|押してから＋－で自動で切れるまでの時間を設定します（最大12時間）。0にすると取り消せます。|按下后用＋－设定自动关机时间（最长12小时），设为0即取消。'],
['회전','좌우로 돌기 시작하거나 멈춰요. 손으로 돌리지 마세요.|Starts or stops side-to-side turning. Please do not turn it by hand.|左右の首振りを始めたり止めたりします。手で回さないでください。|开始或停止左右摆动。请勿用手转动。']],{
  title:'찬 바람이 나올 때|If the air feels cold|冷たい風が出るとき|出冷风时',
  message:'+를 눌러 맞춘 온도를 지금 방 온도보다 높게 올려 주세요. 방이 맞춘 온도가 되면 열은 멈추고 바람만 나와요. 그래도 차가우면 ‘바람만’으로 되어 있을 수 있으니 ‘풍속설정’을 눌러 온풍으로 바꿔 주세요.|Press + until the set temperature is above the current room temperature. Once the room reaches the set temperature, heating stops and only the fan runs. If the air is still cold, the heater may be in Fan Only, so press “풍속설정” (mode) to change to Low or High Heat.|＋を押して、設定温度を今の室温より高くしてください。部屋が設定温度になると暖房は止まり、風だけが出ます。それでも冷たいときは「風だけ」になっている場合がありますので、「풍속설정」（モード）を押して温風に切り替えてください。|请按＋，把设定温度调到高于当前室温。房间达到设定温度后会停止加热，只出风。如果还是冷风，可能处于只送风模式，请按“풍속설정”（模式）切换到暖风。'
}
]

const floorHeatingItem=['바닥 난방(보일러)|Underfloor heating|床暖房（ボイラー）|地暖（锅炉）','벽 조절기(린나이)|Rinnai boiler · wall controls|壁の操作パネル（リンナイ）|墙上控制器（林内）','화면이 꺼져 있으면 화면 아래 왼쪽 ‘전원’을 눌러 켜세요./화면 왼쪽에 빨간 집 모양이 보이면 난방이 켜져 있는 거예요./안 보이면 왼쪽 끝의 집 모양 버튼(난방)을 누르세요./바로 오른쪽 + −로 원하는 온도를 맞추세요. ‘현재’라고 나오는 온도는 지금 실내 온도예요./바닥이 데워지기까지 시간이 걸려요. 외출할 때는 온도를 조금 낮춰 주세요.|If the screen is off, press “전원” (power) at the bottom left of the screen./A red house on the left of the screen means the heating is on./If you don’t see it, press the house-shaped button (heating) at the far left./Set the temperature with the + − just to its right. A number marked “현재” (now) is the current room temperature./The floor takes a while to warm up. Please turn it down a little when you go out.|画面が消えている場合は、画面下の左にある「전원」（電源）を押します。/画面の左に赤い家のマークが出ていれば、暖房が入っています。/出ていない場合は、いちばん左の家の形のボタン（暖房）を押します。/すぐ右の＋－で温度を設定します。「현재」（現在）と表示された数字は、今の室温です。/床が温まるまで少し時間がかかります。外出時は温度を少し下げてください。|如果屏幕没亮，请按屏幕下方左侧的“전원”（电源）。/屏幕左侧出现红色房子图标，表示采暖已开启。/如果没有出现，请按最左侧房子形状的按钮（采暖）。/用它右边的＋－设定温度。标有“현재”（当前）的数字是现在的室温。/地板需要一段时间才会变暖。外出时请把温度调低一些。']

const items=[
['시스템 에어컨(냉난방)|AC & heating|システムエアコン（冷暖房）|中央空调（冷暖）','별채 외 각 방 · 벽 조절기|All rooms except the annex · wall controller|離れ以外の各部屋・壁の操作パネル|别栋以外各房间 · 墙上控制器','벽 조절기의 덮개를 내리고 ‘에어컨’ 칸 왼쪽 위의 전원 버튼을 누르세요. 초록 불이 켜지면 켜진 거예요./‘모드’를 눌러 냉방이나 난방을 고르세요. 지금 모드는 화면 위쪽에 나와요./‘온도’ + −로 온도를, ‘바람세기’로 바람을 맞추세요. 외출할 때는 전원을 꺼 주세요.|Lower the cover of the wall controller and press the power button at the top left of the “에어컨” (AC) block. A green light means it is on./Press “모드” (Mode) to choose cooling (냉방) or heating (난방). The current mode shows at the top of the screen./Set the temperature with “온도” + − and the fan with “바람세기”. Please switch off when you go out.|壁の操作パネルのカバーを下ろし、「에어컨」（エアコン）欄の左上の電源ボタンを押します。緑のランプがつけばオンです。/「모드」（モード）を押して冷房（냉방）か暖房（난방）を選びます。今のモードは画面の上に出ます。/「온도」の＋－で温度を、「바람세기」で風の強さを調節します。外出時は電源を切ってください。|放下墙上控制器的盖板，按“에어컨”（空调）区左上角的电源键。绿灯亮起即为开启。/按“모드”（模式）选择制冷（냉방）或制热（난방），当前模式显示在屏幕上方。/用“온도”＋－调节温度，用“바람세기”调节风量。外出时请关机。',[
['전원','에어컨 켜기 · 끄기|Turns the AC on or off|エアコンの電源オン・オフ|开关空调'],
['모드','누를 때마다 냉방 · 제습 · 송풍 · 난방 등으로 바뀌어요|Each press changes the mode: cooling, dry, fan, heating and so on|押すたびに冷房・除湿・送風・暖房などに切り替わります|每按一次切换模式：制冷、除湿、送风、制热等'],
['온도 + −','원하는 온도(화면의 ‘희망온도’)|Target temperature (shown on the screen)|設定温度（画面の「희망온도」）|设定温度（屏幕上的“희망온도”）'],
['바람세기','바람의 세기(약 · 중 · 강 · 자동)|Fan speed (low, medium, high, auto)|風量（弱・中・強・自動）|风速（弱、中、强、自动）'],
['바람방향','바람이 나오는 방향을 바꿔요|Changes the air direction|風向きを変えます|改变出风方向'],
['무풍','바람이 몸에 직접 닿지 않게 은은하게 시원해져요|Gentle cooling without a direct draught|風が直接当たらない、やさしい冷房|无风感制冷，风不会直接吹到身上'],
['정음/취침','소리를 줄여 조용히, 잘 때 쓰는 모드|Quiet or sleep mode|静音・おやすみモード|静音或睡眠模式'],
['실내온도','지금 방 온도를 보여 줘요|Shows the current room temperature|今の室温を表示します|显示当前室温'],
['예약설정 · 예약삭제','켜고 끌 시간을 예약하거나 취소해요|Sets or cancels an on or off timer|オン・オフのタイマーを設定・解除します|设置或取消定时开关'],
['청소 · 필터리셋 · 상세설정','관리용 버튼이라 누르지 않아도 돼요|Maintenance buttons, no need to touch|お手入れ用のボタンなので操作不要です|维护用按钮，无需操作'],
['환기 칸','환기 장치용 버튼이에요. 화면에 ‘조작무효’가 뜨면 이 집에 연결되지 않은 기능이에요.|Buttons for a ventilation unit. If the screen shows “조작무효”, that function is not connected here.|換気装置用のボタンです。画面に「조작무효」と出たら、この家ではつながっていない機能です。|换气装置用的按钮。屏幕显示“조작무효”表示此处未连接该功能。']], summerCooling],
annexAcItem,
annexHeaterItem,
floorHeatingItem,
hotWaterItem,
['세탁기|Washer|洗濯機|洗衣机','다용도실 · 아래|Laundry room · bottom|洗濯室・下段|洗衣房 · 下层','빨래를 넣고 문을 닫으세요. 세제는 패널 왼쪽 서랍(세제함)에 넣어 주세요./전원을 켜고 다이얼 왼쪽의 ‘세탁기’를 눌러 표시등이 켜졌는지 확인하세요. 화면에 다른 코스가 표시되면 가운데 다이얼을 돌려 ‘표준세탁’을 맞추세요./다이얼 오른쪽의 시작 버튼(▷‖)을 3초간 길게 누르세요. 세탁기가 빨래 무게를 잰 뒤 남은 시간이 화면에 표시됩니다.|Load the laundry and close the door. Put detergent in the drawer at the left of the panel./Switch on the power. Tap “세탁기” (Washer) to the left of the dial and check that it lights up. If the screen shows a different cycle, turn the center dial to “표준세탁” (Normal wash)./Press and hold the Start button (▷‖) to the right of the dial for 3 seconds. The washer weighs the load, then shows the time remaining.|洗濯物を入れて扉を閉めます。洗剤はパネル左の引き出し（洗剤ケース）に入れてください。/電源を入れ、ダイヤル左の「세탁기」（洗濯機）を押して点灯を確認します。表示が「표준세탁」（標準洗濯）以外なら、中央のダイヤルを回してコースを合わせます。/ダイヤル右側のスタートボタン（▷‖）を3秒間長押ししてください。洗濯物の重さを量ったあと、残り時間が表示されます。|放入衣物并关好门。洗涤剂请放进面板左侧的抽屉（洗涤剂盒）。/打开电源，按旋钮左侧的“세탁기”（洗衣机），确认指示灯亮起。如果屏幕显示其他程序，请转动中央旋钮选择“표준세탁”（标准洗）。/长按旋钮右侧的启动键（▷‖）3秒。洗衣机称重后会显示剩余时间。'],
['건조기|Dryer|乾燥機|烘干机','다용도실 · 위|Laundry room · top|洗濯室・上段|洗衣房 · 上层','빨래를 위쪽 건조기로 옮기고 문을 닫으세요. 먼지 필터는 한 번씩 비워 주세요./위쪽 건조기의 전원을 켜고 화면에 ‘표준건조’가 표시되는지 확인하세요. 아래 패널을 쓰는 경우에는 다이얼 왼쪽의 ‘건조기’를 눌러 표시등을 켜세요. 코스는 가운데 다이얼로 바꿀 수 있어요./지금 조작하는 패널에서 다이얼 오른쪽의 시작 버튼(▷‖)을 3초간 길게 누르세요.|Move the laundry to the dryer on top and close the door. Please empty the lint filter now and then./Turn on the upper dryer and check that the display says “표준건조” (Normal dry). If you use the lower panel, tap “건조기” (Dryer) to the left of its dial and check that it lights up. Use the center dial to change the cycle./Press and hold the Start button (▷‖) to the right of the dial on the panel you’re using for 3 seconds.|洗濯物を上の乾燥機に移して扉を閉めます。糸くずフィルターはときどき空にしてください。/上段の乾燥機の電源を入れ、「표준건조」（標準乾燥）の表示を確認します。下段のパネルを使う場合は、ダイヤル左の「건조기」（乾燥機）を押して点灯させます。コースは中央のダイヤルで変更できます。/操作しているパネルで、ダイヤル右側のスタートボタン（▷‖）を3秒間長押ししてください。|把衣物移到上层的烘干机并关好门。请不时清理滤网上的绒毛。/打开上方烘干机的电源，确认屏幕显示“표준건조”（标准烘干）。如果使用下方的面板，请按旋钮左侧的“건조기”（烘干机），确认指示灯亮起。转动中央旋钮可更换程序。/在当前使用的面板上，长按旋钮右侧的启动键（▷‖）3秒。'],
['TV (LG 스탠바이미)|TV (LG StanbyME)|テレビ（LG StanbyME）|电视（LG StanbyME）','식사 공간|Dining area|ダイニング|餐厅','리모컨으로 전원을 켜세요. 화면을 손가락으로 눌러 조작할 수도 있어요./홈 화면에서 보고 싶은 앱을 고르세요./바퀴 달린 받침대라 원하는 자리로 옮길 수 있어요. 개인 계정은 퇴실 전에 로그아웃해 주세요.|Turn it on with the remote. You can also use the touch screen./Choose an app from the home screen./It stands on wheels, so you can move it where you like. Please sign out of personal accounts before you leave.|リモコンで電源を入れます。画面を指でタッチして操作することもできます。/ホーム画面から見たいアプリを選びます。/キャスター付きのスタンドなので、好きな場所へ移動できます。個人アカウントは退室前にログアウトしてください。|用遥控器开机，也可以直接触摸屏幕操作。/在主页选择想看的应用。/支架带轮子，可以推到想要的位置。离店前请退出个人账号。'],
["마샬 블루투스 스피커|Marshall Bluetooth speaker|Marshall Bluetoothスピーカー|Marshall 蓝牙音箱","Stanmore III · 식사 공간|Stanmore III · Dining area|Stanmore III · ダイニング|Stanmore III · 用餐区","POWER 스위치로 전원을 켜고 VOLUME을 낮게 맞추세요./SOURCE 버튼을 짧게 눌러 블루투스 표시등을 선택하세요. 같은 버튼을 길게 눌러 빨간 불이 천천히 깜빡이면 연결할 수 있어요./휴대폰 설정의 블루투스 목록에서 STANMORE III를 선택하세요. 음악을 틀고 VOLUME을 조금씩 올리세요./목록에 안 뜨면 다른 휴대폰이 연결돼 있는지 확인한 뒤 SOURCE를 다시 길게 눌러보세요.|Turn on the POWER switch and set VOLUME low./Press SOURCE to select Bluetooth. Hold the same button until the Bluetooth light slowly flashes red./In your phone’s Bluetooth settings, select STANMORE III. Start playing music and turn VOLUME up gradually./If the speaker doesn’t appear, check whether another phone is connected, then hold SOURCE again.|POWERスイッチを入れ、VOLUMEを小さくします。/SOURCEを短く押してBluetoothを選び、同じボタンを長押しして赤いランプがゆっくり点滅するまで待ちます。/スマートフォンのBluetooth設定でSTANMORE IIIを選びます。音楽を再生し、VOLUMEを少しずつ上げます。/一覧に表示されない場合は、ほかのスマートフォンがつながっていないか確認し、SOURCEをもう一度長押しします。|拨动 POWER 开关开机，并将 VOLUME 调低。/短按 SOURCE 选择蓝牙，再长按同一按钮，直到蓝牙指示灯缓慢闪红。/在手机的蓝牙设置中选择 STANMORE III。播放音乐后，慢慢调高 VOLUME。/如果找不到音箱，请先确认是否有其他手机已连接，再长按 SOURCE。",[["VOLUME","전체 음량을 조절해요.|Overall volume.|音量を調整します。|调节总音量。"],["BASS","저음의 세기를 조절해요.|Adjusts the low tones.|低音を調整します。|调节低音。"],["TREBLE","고음의 세기를 조절해요.|Adjusts the high tones.|高音を調整します。|调节高音。"],["⏮ · ⏯ · ⏭","가운데를 누르면 재생 또는 일시정지, 좌우로 밀면 이전 곡과 다음 곡으로 이동해요.|Press the center to play or pause. Move left or right to skip tracks.|中央を押すと再生・一時停止、左右に倒すと曲を切り替えます。|按下中央可播放或暂停，向左或向右拨动可切换曲目。"]]],
['인덕션|Induction hob|IHコンロ|电磁炉','주방|Kitchen|台所|厨房','인덕션용 냄비를 화구 가운데 놓으세요./전원을 켜고 화구를 선택해 화력을 조절하세요./사용 후 전원을 끄고 잔열에 주의하세요.|Center an induction pan on the ring./Turn on the hob, select the ring and adjust the heat./Switch off after use. The surface may still be hot.|対応鍋を中央に置きます。/電源を入れ、加熱口と火力を選びます。/使用後は電源を切り、余熱に注意してください。|把适用锅具放在炉圈中央。/开机，选择炉区并调节火力。/使用后关机，注意余热。'],
['네스프레소 커피머신|Nespresso machine|ネスプレッソ|奈斯派索咖啡机','주방|Kitchen|台所|厨房','뒤쪽 물통에 물을 채우고, 위의 버튼 하나를 눌러 켜세요. 불빛이 깜빡이다 멈추면 준비된 거예요./레버를 들어 올려 준비된 캡슐을 넣고, 레버를 내린 뒤 컵을 놓으세요./작은 컵 버튼은 에스프레소, 큰 컵 버튼은 룽고입니다. 다 쓴 캡슐은 레버를 다시 올리면 안쪽 통으로 떨어져요.|Fill the water tank at the back and press either button to switch on. When the light stops blinking, it is ready./Lift the lever, drop in a capsule (provided), close the lever and place a cup./Press the small cup for espresso or the large cup for lungo. The used capsule drops into the container inside when you lift the lever again.|後ろの水タンクに水を入れ、上のボタンのどちらかを押して電源を入れます。ランプの点滅が止まれば準備完了です。/レバーを上げて備え付けのカプセルを入れ、レバーを下ろしてカップを置きます。/小さいカップのボタンはエスプレッソ、大きいカップのボタンはルンゴです。使ったカプセルは、次にレバーを上げると中の容器に落ちます。|在后方水箱加水，按上面任一按钮开机。指示灯停止闪烁即可使用。/抬起拉杆，放入备好的胶囊，压下拉杆，放好杯子。/小杯按钮是浓缩咖啡，大杯按钮是长萃咖啡。再次抬起拉杆时，用过的胶囊会掉进内部的容器。'],
['전기 주전자|Electric kettle|電気ケトル|电热水壶','주방|Kitchen|台所|厨房','MIN과 MAX 사이까지 물을 채우세요./받침대에 올리고 손잡이 아래 스위치를 켜세요./물이 끓으면 저절로 꺼집니다.|Fill with water between MIN and MAX./Place it on the base and press the switch under the handle./It switches off by itself when the water boils.|MINとMAXの間まで水を入れます。/台座に置き、取っ手の下のスイッチを入れます。/沸騰すると自動で切れます。|加水至MIN与MAX之间。/放在底座上，按下把手下方的开关。/水烧开后会自动断电。'],
['전자레인지|Microwave|電子レンジ|微波炉','주방 수납장|Kitchen cabinet|台所の棚|厨房柜子','전자레인지용 그릇에 담아 넣고 문을 닫으세요. 금속이나 호일은 넣지 마세요./위 다이얼(Power)로 세기를 고르세요. 눈송이 표시는 해동입니다./아래 다이얼(Timer)을 원하는 분까지 돌리면 시작되고, 0으로 돌아오면 끝나요.|Put the food in a microwave-safe dish and close the door. No metal or foil./Choose the power with the upper dial (Power). The snowflake means defrost./Turn the lower dial (Timer) to the minutes you want. It starts at once and stops when it returns to 0.|電子レンジ対応の器に入れて扉を閉めます。金属やアルミホイルは入れないでください。/上のダイヤル（Power）で出力を選びます。雪の印は解凍です。/下のダイヤル（Timer）を必要な分数まで回すと始まり、0に戻ると終わります。|把食物放进微波炉专用器皿并关门。请勿放入金属或锡纸。/用上方旋钮（Power）选择火力，雪花标志是解冻。/把下方旋钮（Timer）转到需要的分钟数即开始加热，回到0时结束。'],
['비데 · 물 내림|Bidet & flush|ビデ・トイレの流し方|智能马桶盖 · 冲水','욕실 벽|Bathroom wall|浴室の壁|浴室墙上','앉은 채로 ‘세정’(뒤) 또는 ‘비데’(앞)를 누르세요. 빨간 네모 ‘정지’를 누르면 멈춥니다./+ −로 온도와 수압을, ‘노즐 위치’ 옆 위·아래 버튼으로 노즐 위치를 맞출 수 있어요./물은 왼쪽 동그란 버튼으로 내립니다. ‘대’는 많이, ‘소’는 적게 내려요.|While seated, press “세정” (rear wash) or “비데” (front wash, woman icon). Press the red square “정지” to stop./Adjust temperature and pressure with + −, and the nozzle position with the up and down buttons next to “노즐 위치”./Flush with the round buttons on the left: “대” for a full flush, “소” for a small flush.|座ったまま「세정」（おしり）か「비데」（ビデ、女性の絵）を押します。赤い四角の「정지」で止まります。/＋－で温度と水圧を、「노즐 위치」横の上下ボタンでノズルの位置を調節できます。/水は左の丸いボタンで流します。「대」は大、「소」は小です。|坐着按“세정”（臀洗）或“비데”（妇洗，女性图标）。按红色方块“정지”即可停止。/用＋－调节水温和水压，用“노즐 위치”旁的上下键调节喷嘴位置。/用左侧圆形按钮冲水：“대”为大冲，“소”为小冲。',[
['대 · 소','물 내림: ‘대’는 물을 많이, ‘소’는 적게|Flush: “대” is a full flush, “소” a small one|水を流す：「대」は大、「소」は小|冲水：“대”大冲，“소”小冲'],
['정지 ■','하던 동작을 모두 멈춰요|Stops whatever is running|動作をすべて止めます|停止所有功能'],
['세정','뒤쪽을 씻어요|Rear wash|おしり洗浄|臀部清洗'],
['비데','앞쪽을 씻어요(여성용)|Front wash (for women)|ビデ（女性用）|妇洗（女性用）'],
['쾌변','조금 센 물줄기로 배변을 도와줘요|A stronger stream that helps bowel movements|やや強めの水流で排便を助けます|较强水流，帮助排便'],
['건조','따뜻한 바람으로 말려요|Dries with warm air|温風で乾かします|暖风烘干'],
['수온','씻는 물의 온도|Water temperature|洗浄水の温度|冲洗水温'],
['수압','씻는 물의 세기|Water pressure|洗浄水の勢い|冲洗水压'],
['변좌','앉는 자리(변좌)의 온도|Seat temperature|便座の温度|座圈温度'],
['온도 · 수압 + −','세기를 올리고 내려요. 점 다섯 개가 단계를 보여 줘요.|Turns the level up or down. The five dots show the level.|強さを上げ下げします。5つの点が段階を表します。|调高或调低档位，5个圆点表示档位。'],
['노즐 위치 ↑ ↓','물이 나오는 위치를 앞뒤로 옮겨요|Moves the spray forward or back|ノズルの位置を前後に動かします|前后调整喷嘴位置'],
['노즐청소','노즐을 꺼내 씻어요|Extends the nozzle for cleaning|ノズルを出して洗浄します|伸出喷嘴进行清洁'],
['절전','변좌 보온을 줄여 전기를 아껴요|Power saving: less seat heating|節電：便座の保温を控えめにします|节电：降低座圈保温']]],hairDryerItem]
const sections=[
[['창살이 그리는 시간|Time in the shadows|光と影の時間|光影里的时光','창가의 긴 탁자에 앉아 차 한 잔을 따라 보세요. 잔을 비울 즈음이면, 바닥에 드리운 창살 그림자가 처음과는 조금 다른 자리에 있을 거예요.|Pour yourself some tea at the long table by the window. By your last sip, the shadows of the window lattice will have shifted across the floor.|窓辺の長いテーブルでお茶を一杯。飲み終える頃には、床に映る格子の影が少し移動していることでしょう。|在窗边的长桌旁为自己倒一杯茶。喝完时，地上的窗格影子已悄悄挪了位置。']],[],
[['아침 · 돌담길|Morning walk|朝の散歩|清晨散步','대문 밖 돌담을 따라 골목을 천천히 걸어 보세요.|Follow the stone walls through the lanes.|石垣沿いの路地を歩いてみましょう。|沿着石墙漫步小巷。'],['점심 · 동네 한 끼|Local lunch|昼ごはん|当地午餐','근처 한식당에서 제철 반찬이 나오는 백반을 찾아보세요.|Try a Korean set meal with seasonal sides.|旬のおかずが並ぶ韓国定食をどうぞ。|尝尝配有时令小菜的韩式套餐。'],['오후 · 찻집|Afternoon tea|午後のお茶|午后品茶','한옥 찻집에서 따뜻한 대추차와 한과를 즐겨 보세요.|Try jujube tea and traditional sweets.|韓屋の茶屋でなつめ茶と韓菓をどうぞ。|在韩屋茶馆品尝红枣茶与韩果。']],
[['입실과 퇴실|Arrival and departure|入退室|入住与退房','입실 15:00 · 퇴실 11:00|Check-in 15:00 · Check-out 11:00|チェックイン 15:00 · チェックアウト 11:00|入住 15:00 · 退房 11:00'],
['Wi-Fi','이름과 비밀번호는 집 안의 안내 카드에 있어요. 카드가 안 보이면 에어비앤비 메시지로 알려 주세요.|The network name and password are on the guide card inside the house. If you can’t find it, message us on Airbnb.|ネットワーク名とパスワードは室内の案内カードにあります。見当たらないときは、Airbnbのメッセージでお知らせください。|网络名称和密码在屋内的指南卡片上。如果找不到，请通过爱彼迎（Airbnb）消息联系我们。'],
['신발은 벗고 들어와 주세요|Shoes off indoors|室内では靴をお脱ぎください|进屋请脱鞋','한옥은 따뜻한 바닥에 앉아 쉬는 집이에요. 집 안으로 들어오실 때 신발을 벗어 주세요.|In a hanok, people sit and lie on the warm floor. Please take off your shoes before you step inside.|韓屋は、温かい床に座ったり横になったりして過ごす家です。家に上がるときは靴を脱いでください。|在韩屋里，人们会在温暖的地板上坐卧休息。进屋前请先脱鞋。'],
['주차|Parking|駐車|停车','전용 주차 공간은 없습니다. 가까운 공영주차장을 이용해 주세요.|There is no private parking. Please use a nearby public car park.|専用の駐車場はありません。近くの公営駐車場をご利用ください。|这里没有专用停车位，请使用附近的公共停车场。'],['조용한 밤|Quiet hours|夜間のお願い|夜间须知','밤 10시부터는 마당에서 대화를 줄여 주세요. 한옥 전체는 금연입니다.|Please keep your voice down in the courtyard after 10 pm. Smoking is prohibited throughout the property.|22時以降は中庭での会話はお控えめにお願いします。敷地内はすべて禁煙です。|晚上10点后，请在庭院里轻声交谈。室内外均禁止吸烟。'],
[summerCooling.title, summerCooling.message],
['나가기 전|Before leaving|出発前|离店前','조명과 에어컨을 끄고 대문을 잠가 주세요.|Please turn off the lights and AC, and lock the gate.|照明とエアコンを消し、門を施錠してください。|请关闭灯和空调，锁好大门。'],
['쓰레기|Rubbish|ごみ|垃圾','음식물 쓰레기와 재활용을 버릴 수 있는 분리수거함이 준비되어 있어요. 머무시는 동안 쓰레기가 많아 불편하시면 편하게 넣어 주세요.|Bins for food waste and recycling are provided. If rubbish piles up during your stay, feel free to use them.|生ごみと資源ごみ用の分別ボックスを用意しています。滞在中にごみが多くて気になるときは、ご自由にお使いください。|备有厨余垃圾和可回收物的分类垃圾桶。住宿期间垃圾较多时，可随意投放。'],
['문의|Contact|お問い合わせ|联系方式','궁금한 점은 에어비앤비 메시지로 언제든 연락 주세요. 호스트 부부와 영어·중국어로도 통화하실 수 있습니다.|Message us on Airbnb anytime. You can also call us in English or Chinese.|ご不明な点は、いつでもAirbnbのメッセージでご連絡ください。お電話では英語・中国語でも対応しています。|如有疑问，请随时通过爱彼迎（Airbnb）消息联系我们。也可以用英语或中文与房东夫妇通电话。'],
['등록 정보|Registration|登録情報|登记信息','종로구 한옥체험업 등록 제2026-000063호|Registered hanok stay, Jongno-gu, No. 2026-000063|鍾路区 韓屋体験業 登録 第2026-000063号|钟路区韩屋体验业登记 第2026-000063号']]]

sections[3].unshift(['한유담 서촌|Hanyudam Seochon|ハニュダム 西村|Hanyudam · 西村','서울특별시 종로구 자하문로9길 34-4 (누하동)|34-4, Jahamun-ro 9-gil, Jongno-gu, Seoul|ソウル特別市 鍾路区 紫霞門路9ギル 34-4|首尔市钟路区紫霞门路9街34-4','https://map.naver.com/p/search/'+encodeURIComponent('서울 종로구 자하문로9길 34-4'),'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('서울 종로구 자하문로9길 34-4')])
const house={
kicker:'집 소개|About the house|宿のご紹介|关于韩屋',
title:'서울의 중심에서 만나는 고요한 쉼|A quiet retreat in the heart of Seoul|ソウルの真ん中で過ごす静かな時間|在首尔中心，享受一份宁静',
body:['서촌 골목 안의 한옥, 한유담입니다. ㄷ자로 앉은 집이 연못과 돌 정원을 품은 마당을 감싸고, 침실 세 곳과 욕조실이 모두 마당을 바라봅니다. 한 팀만 머무는 독채라 집 전체를 오롯이 쓰실 수 있어요.|Hanyudam is a hanok tucked into the lanes of Seochon. The U-shaped house wraps around a courtyard with a pond and stone garden, and all three bedrooms and the room with the stone bath look out onto it. Only one group stays at a time, so the whole house is yours.|西村の路地にたたずむ韓屋、ハニュダムです。コの字型の家が池と石庭のある中庭を囲み、三つの寝室と浴槽室はどれも中庭に面しています。一日一組の一棟貸しなので、家全体を貸し切りでお使いいただけます。|Hanyudam是一座藏在西村小巷里的韩屋。“匚”字形的房子环抱着带池塘和石庭的庭院，三间卧室和浴池间都面向庭院。每次只接待一组客人，整栋房子由您独享。',
'아침에는 창살 사이로 드는 햇살 아래 차 한 잔을, 밤에는 불 밝힌 정원을 내다보며 돌 욕조에 몸을 담가 보세요. 경복궁과 통인시장, 서촌의 카페와 갤러리까지 모두 걸어서 닿습니다.|Enjoy a cup of tea in the morning light that falls through the lattice, and at night soak in the stone bath while gazing at the lit garden. Gyeongbokgung Palace, Tongin Market and the cafés and galleries of Seochon are all within walking distance.|朝は格子越しの日差しの中でお茶を一杯、夜は灯りのともる庭を眺めながら石の浴槽に浸かってみてください。景福宮や通仁市場、西村のカフェやギャラリーへも歩いて行けます。|清晨在窗格间洒下的阳光里喝一杯茶，夜晚望着灯光点亮的庭院泡进石浴池。景福宫、通仁市场以及西村的咖啡馆和画廊都在步行范围内。'],
facts:'침실 3 · 퀸 침대 4 · 욕실 2 · 화강석 욕조실 · 방마다 냉난방|3 bedrooms · 4 queen beds · 2 bathrooms · granite bath · heating and cooling in every room|寝室3・クイーンベッド4・浴室2・御影石の浴槽・全室冷暖房|3间卧室 · 4张大床 · 2间浴室 · 花岗岩浴池 · 每个房间都有冷暖空调',
rooms:[
['yard','마당|Courtyard|中庭|庭院','연못과 돌 정원. 해가 지면 은은한 조명이 켜집니다.|A pond and stone garden, softly lit after sunset.|池と石庭。日が暮れるとやわらかな灯りがともります。|池塘与石庭，日落后亮起柔和的灯光。'],
['dining','식사 공간 · 주방|Dining room and kitchen|ダイニング・キッチン|餐厅 · 厨房','긴 원목 식탁과 벤치, 다기 세트. 인덕션과 네스프레소, 전기 주전자를 갖췄어요.|A long wooden table with benches and a tea set, plus an induction hob, a Nespresso machine and an electric kettle.|長い無垢材のテーブルとベンチ、茶器セット。IHコンロ、ネスプレッソ、電気ケトルもあります。|长木餐桌、长凳和茶具，另备电磁炉、奈斯派索咖啡机和电热水壶。'],
['bed1','침실 1|Bedroom 1|寝室1|卧室1','민화 두 점이 걸린 방. 퀸 침대 둘.|Two Korean folk paintings on the wall. Two queen beds.|民画が二点かかる部屋。クイーンベッド2台。|挂着两幅民画的房间，两张大床。'],
['bed2','침실 2|Bedroom 2|寝室2|卧室2','보름달 조명과 자개장이 있는 방. 퀸 침대 하나.|A full-moon lamp and a mother-of-pearl cabinet. One queen bed.|満月の照明と螺鈿の箪笥がある部屋。クイーンベッド1台。|满月灯与螺钿柜，一张大床。'],
['bed3','침실 3|Bedroom 3|寝室3|卧室3','마당으로 문이 열리는 방. 퀸 침대 하나.|Doors open straight onto the courtyard. One queen bed.|中庭へ扉が開く部屋。クイーンベッド1台。|房门直接通向庭院，一张大床。'],
['bath','욕조실|Stone bath|浴槽室|浴池间','정원을 향해 창이 난 화강석 욕조.|A granite bath with a window onto the garden.|庭に向かって窓のある御影石の浴槽。|面向庭院开窗的花岗岩浴池。'],
['shower','욕실|Bathrooms|浴室|浴室','욕실 두 곳, 샤워기와 비데 변기.|Two bathrooms with showers and bidet toilets.|浴室は2か所、シャワーと温水洗浄便座付き。|两间浴室，配淋浴和智能马桶。']],
arch:{
intro:"한유담의 둥근 굴도리와 오량 지붕틀은 조선 시대 사대부들이 살던 최고급 한옥에서도 볼 수 있어요. 안동 임청각의 별당인 군자정에도 이 두 가지가 함께 쓰였습니다.|Hanyudam’s five rows of round purlins recall some of the finest homes of scholars and officials in the Joseon era. You’ll find the same two details at Gunjajeong, the pavilion at Imcheonggak in Andong.|ハニュダムの丸い桁と五樑の屋根組みは、朝鮮王朝時代の士大夫が暮らした格式の高い韓屋にも見られます。安東の臨清閣にある別棟、君子亭にも、この二つがそろっています。|在朝鲜王朝时期士大夫居住的上乘韩屋里，也能见到和 Hanyudam 一样的圆檩与五梁屋架。安东临清阁的别堂君子亭就兼具这两个特点。",
invitation:"다른 한옥에 들르실 때도 잠시 고개를 들어 보세요. 도리가 둥근지 네모난지, 한쪽 처마에서 맞은편 처마까지 몇 줄이 놓였는지 한유담과 비교해 보세요.|Next time you visit another hanok, look up and compare it with Hanyudam. Are the purlins round or square? How many rows can you count from one eave to the other?|ほかの韓屋を訪れたときも、ぜひ天井を見上げてみてください。桁は丸いでしょうか、四角いでしょうか。片方の軒から反対側の軒まで何本あるか、ハニュダムと比べてみてください。|下次走进另一座韩屋时，也请抬头仔细看看。檩条是圆的还是方的？从一侧屋檐到另一侧，能数出几道檩条？不妨和 Hanyudam 比一比。",
title:'좋은 한옥을 알아보는 법|How to read a well-built hanok|良い韓屋の見分け方|如何看懂一座好韩屋',items:[{photo:'rafters.jpg',w:1125,h:1500,pos:'50% 40%',title:'굴도리, 나무의 모양을 보세요|Gul-dori: look at the shape of the timber|グルドリ、木の形を見てください|圆檩：看看木头的形状',body:'각진 기둥을 따라 눈길을 올려 보세요. 나란히 놓인 서까래를 가로로 받치는 긴 나무가 도리예요. 단면이 네모나면 납도리, 둥글면 굴도리라고 부릅니다. 한유담에서는 곧은 기둥과 둥근 굴도리가 만나는 모습을 볼 수 있어요.|Let your eyes travel up a square post. The long timber laid crosswise under the row of rafters is a purlin, or do-ri. If its cross-section is square it is a nap-dori; if it is round, a gul-dori. At Hanyudam you can see straight posts meeting round gul-dori.|角柱に沿って、視線を上げてみてください。並んだ垂木を横から受ける長い木が桁（ドリ）です。断面が四角ければナプドリ、丸ければグルドリと呼びます。ハニュダムでは、まっすぐな柱と丸いグルドリが出会う姿を見ることができます。|顺着方柱把目光往上移。横向承托一排椽子的长木叫作檩。截面方的叫方檩，圆的叫圆檩。在Hanyudam，您可以看到笔直的木柱与圆檩相接。',cap:'창 위로 지나는 도리와 서까래|Purlin and rafters above a window|窓の上を通る桁と垂木|窗户上方的檩与椽'},{photo:'rooms/ceiling.jpg',w:1000,h:917,pos:'50% 45%',diagram:true,title:'오량, 도리를 세어 보세요|Five purlins: count them|五樑（オリャン）、桁を数えてみてください|五梁：数一数檩条',body:'지붕을 옆에서 본 그림에서 점을 세어 보세요. 양쪽 처마에 한 줄씩, 지붕 꼭대기에 한 줄을 더하면 삼량입니다. 그 사이에 한 줄씩 더 놓으면 한유담처럼 오량이 돼요. 한유담은 굵은 대들보 위에 종보를 한 번 더 얹어, 나무를 다듬고 맞추는 데 그만큼 공이 들었어요.|Count the dots in the side views of the roof below. One purlin at each eave and one at the ridge make a three-purlin house. Add one more between each and you have five, as at Hanyudam. Here a second beam, the jongbo, sits on top of the thick main beam, so shaping and fitting the timber took that much more work.|屋根を横から見た図の点を数えてみてください。両側の軒に一本ずつ、棟にもう一本で三樑です。その間に一本ずつ加えると、ハニュダムのような五樑になります。ハニュダムは太い大梁の上にもう一段、宗梁を載せていて、木を削り組み合わせるのにそれだけ手間がかかりました。|数一数屋顶侧面图上的圆点。两侧屋檐各一根，屋脊再加一根，就是三梁。在它们之间各加一根，就成了像Hanyudam这样的五梁。Hanyudam在粗大的大梁上又架了一道宗梁，木料的加工与拼合也因此多费了一番功夫。',cap:'고개를 들면 보이는 한유담 천장|Hanyudam’s ceiling, looking straight up|見上げたハニュダムの天井|抬头看到的Hanyudam天花板'}],three:'삼량|Three purlins|三樑|三梁',five:'오량 · 한유담|Five purlins · Hanyudam|五樑・ハニュダム|五梁 · Hanyudam',legend:'● 도리 · 굵은 선 대들보 · 가는 선 종보|● purlin · thick line: main beam · thin line: upper beam (jongbo)|● 桁・太線：大梁・細線：宗梁|● 檩条 · 粗线：大梁 · 细线：宗梁'},
hostTitle:'호스트 소개|Your hosts|ホストについて|关于房东',
host:'중국과 미국에서 오래 유학한 부부가 한유담을 운영합니다. 필요한 것이 있으면 에어비앤비 메시지로 언제든 연락 주세요. 영어와 중국어로도 편하게 통화하실 수 있어요.|Hanyudam is run by a couple who studied for many years in China and the US. Message us on Airbnb any time you need anything. We are also happy to talk on the phone in English or Chinese.|中国とアメリカに長く留学していた夫婦がハニュダムを営んでいます。ご用の際はいつでもAirbnbのメッセージでご連絡ください。英語・中国語でのお電話も大丈夫です。|Hanyudam由一对曾在中国和美国长期留学的夫妇经营。如有需要，请随时通过爱彼迎（Airbnb）消息联系我们，也可以用英语或中文通电话。',
closing:'한유담에서의 하룻밤이 서울 여행의 가장 따뜻한 기억으로 남기를 바랍니다.|We hope a night at Hanyudam becomes your warmest memory of Seoul.|ハニュダムでの一夜が、ソウル旅行のいちばん温かな思い出になりますように。|愿在Hanyudam度过的夜晚，成为您首尔之行最温暖的回忆。',
notesTitle:'한옥에서 지내는 법|Living in a hanok|韓屋で過ごすために|入住韩屋须知',
notes:[
'집 안에서는 신발을 벗어 주세요. 바닥에 앉아 쉬는 한옥이라 실내에서는 신발을 신지 않아요.|Please take your shoes off inside. We sit and lie on the floor in a hanok, so shoes are never worn indoors.|室内では靴を脱いでお過ごしください。床に座ったり横になったりする韓屋では、家の中で靴を履きません。|室内请脱鞋。韩屋里人们会在地板上坐卧，所以屋内不穿鞋。',
'나무와 흙으로 지은 집이라 집 안팎 모두 금연이에요. 촛불처럼 불을 쓰는 것도 삼가 주세요.|The house is built of wood and earth: no smoking anywhere, indoors or out, and please no candles or open flames.|木と土でできた家のため、屋内外とも禁煙です。ろうそくなど火の使用もご遠慮ください。|房屋由木头和泥土建成，室内外均禁烟，也请勿使用蜡烛等明火。',
'아파트보다 소리가 잘 울려요. 밤 10시 이후에는 이웃을 위해 조용히 지내 주세요.|Sound carries more than in an apartment. Please keep quiet after 10 pm for the neighbours.|マンションより音が響きます。夜10時以降はご近所のため静かにお過ごしください。|声音比公寓更容易传开，晚上十点后请为邻居保持安静。',
'창살과 한지는 쉽게 상해요. 테이프나 풍선을 붙이지 말아 주세요.|The lattice and hanji paper are delicate. Please don’t stick tape or balloons on them.|格子と韓紙は傷みやすいので、テープや風船を貼らないでください。|窗格和韩纸容易损坏，请勿粘贴胶带或气球。',
'연못과 욕조 주변은 미끄러울 수 있어요. 아이와 함께라면 살펴 주세요.|The pond and bath areas can be slippery. Please keep an eye on children.|池と浴槽のまわりは滑りやすいので、お子さま連れの方はご注意ください。|池塘和浴池周围可能湿滑，带孩子的客人请多留意。']}
