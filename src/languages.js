/* Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */
const rows=`Language|Langue|言語|언어|Ngôn ngữ|Idioma|Idioma|语言
Opening {0}…|Ouverture de {0}…|{0} を読み込み中…|{0} 불러오는 중…|Đang mở {0}…|Abriendo {0}…|Abrindo {0}…|正在打开 {0}…
Play song|Jouer la chanson|曲を再生|노래 재생|Phát bài hát|Reproducir canción|Tocar música|播放歌曲
Switch theme|Changer de thème|テーマを切り替え|테마 전환|Đổi giao diện|Cambiar tema|Alternar tema|切换主题
Workspace|Espace de travail|ワークスペース|작업 공간|Không gian làm việc|Espacio de trabajo|Espaço de trabalho|工作区
Focus viewport|Isoler la vue|ビューを拡大|화면 확대|Phóng to khung xem|Enfocar la vista|Focar na visualização|专注视图
Copy view link without local edits|Copier le lien sans les modifications locales|ローカルの変更を含めずにリンクをコピー|로컬 수정을 제외한 링크 복사|Sao chép liên kết không kèm chỉnh sửa cục bộ|Copiar enlace sin cambios locales|Copiar link sem edições locais|复制视图链接，不含本地更改
Editor tools|Outils|編集ツール|편집 도구|Công cụ chỉnh sửa|Herramientas|Ferramentas|编辑工具
Character|Personnage|キャラクター|캐릭터|Nhân vật|Personaje|Personagem|角色
View|Vue|ビュー|보기|Góc nhìn|Vista|Vista|视角
Alignment grid|Grille d’alignement|グリッド|격자|Lưới căn chỉnh|Cuadrícula|Grade de alinhamento|对齐网格
Save viewport PNG|Enregistrer la vue en PNG|ビューをPNGで保存|화면을 PNG로 저장|Lưu ảnh PNG|Guardar vista en PNG|Salvar vista em PNG|保存视图为 PNG
Timeline|Chronologie|タイムライン|타임라인|Dòng thời gian|Línea de tiempo|Linha do tempo|时间轴
More outfits|Plus de tenues|もっと衣装を見る|의상 더 보기|Thêm trang phục|Más conjuntos|Mais looks|更多服装
Ribbon dancer|Danseuse aux rubans|リボンの舞姫|리본 무희|Vũ nữ dải lụa|Bailarina de cintas|Dançarina das fitas|飘带舞者
Sky blue|Bleu ciel|空色|하늘색|Xanh da trời|Azul cielo|Azul-celeste|天蓝色
Cherry blossom|Fleur de cerisier|桜色|벚꽃색|Hồng hoa anh đào|Flor de cerezo|Flor de cerejeira|樱花粉
Starry night|Nuit étoilée|星空|별밤|Đêm sao|Noche estrellada|Noite estrelada|星夜
Karate fighter|Karatéka|空手家|가라테 선수|Võ sĩ karate|Karateka|Carateca|空手道选手
Kung fu fighter|Combattante de kung-fu|カンフーファイター|쿵후 파이터|Võ sĩ kung fu|Luchadora de kung fu|Lutadora de kung fu|功夫斗士
Fantasy swordsman|Épéiste fantastique|幻想の剣士|판타지 검사|Kiếm sĩ huyền ảo|Espadachín fantástico|Espadachim de fantasia|幻想剑士
Star mage|Mage des étoiles|星の魔道士|별의 마법사|Pháp sư ánh sao|Mago de las estrellas|Mago das estrelas|星辰法师
Costume color|Couleur du costume|衣装の色|의상 색|Màu trang phục|Color del disfraz|Cor da fantasia|服装颜色
Pink ears|Oreilles roses|ピンクの耳|분홍 귀|Tai hồng|Orejas rosas|Orelhas rosa|粉色耳朵
All pink|Tout rose|全部ピンク|전부 분홍|Toàn màu hồng|Todo rosa|Tudo rosa|全粉色
Loading more outfits…|Chargement des tenues…|衣装を読み込み中…|의상 불러오는 중…|Đang tải thêm trang phục…|Cargando más conjuntos…|Carregando mais looks…|正在加载更多服装…
Getting the outfit…|Téléchargement de la tenue…|衣装をダウンロード中…|의상 내려받는 중…|Đang tải trang phục…|Descargando el conjunto…|Baixando o look…|正在下载服装…
Try again|Réessayer|もう一度|다시 시도|Thử lại|Reintentar|Tentar de novo|重试
More outfits could not load.|Impossible de charger les tenues.|衣装を読み込めませんでした。|의상을 불러오지 못했습니다.|Không tải được thêm trang phục.|No se pudieron cargar los conjuntos.|Não foi possível carregar os looks.|无法加载更多服装。
Who made these outfits ↗|Qui a créé ces tenues ↗|衣装の作者 ↗|의상을 만든 사람들 ↗|Ai đã làm các trang phục này ↗|Quién hizo estos conjuntos ↗|Quem fez estes looks ↗|服装作者 ↗
The outfit could not load. Open the page again to try once more.|La tenue n’a pas pu être chargée. Rouvrez la page pour réessayer.|衣装を読み込めませんでした。ページを開き直してもう一度お試しください。|의상을 불러오지 못했습니다. 페이지를 다시 열어 시도하세요.|Không tải được trang phục. Hãy mở lại trang để thử lần nữa.|No se pudo cargar el conjunto. Vuelve a abrir la página para intentarlo.|Não foi possível carregar o look. Abra a página de novo para tentar.|服装无法加载。请重新打开页面再试。
Red qipao|Qipao rouge|赤いチーパオ|빨간 치파오|Sườn xám đỏ|Qipao rojo|Qipao vermelho|红色旗袍
Ballet dress|Tutu de ballet|バレエ衣装|발레복|Váy múa ba lê|Vestido de ballet|Vestido de balé|芭蕾舞裙
Sixties dress|Robe années 60|60年代ワンピース|60년대 원피스|Váy thập niên 60|Vestido de los sesenta|Vestido anos 60|六十年代连衣裙
White lace dress|Robe en dentelle blanche|白いレースのドレス|흰 레이스 원피스|Váy ren trắng|Vestido de encaje blanco|Vestido de renda branca|白色蕾丝连衣裙
Tennis dress|Robe de tennis|テニスウェア|테니스 원피스|Váy tennis|Vestido de tenis|Vestido de tênis|网球裙
Long skirt and sweater|Jupe longue et pull|ロングスカートとセーター|긴 치마와 스웨터|Chân váy dài và áo len|Falda larga y suéter|Saia longa e suéter|长裙配毛衣
Pink suit|Tailleur rose|ピンクのスーツ|분홍 정장|Bộ vest hồng|Traje rosa|Terno rosa|粉色套装
Goddess dress|Robe de déesse|女神のドレス|여신 드레스|Váy nữ thần|Vestido de diosa|Vestido de deusa|女神长裙
Dungarees|Salopette|オーバーオール|멜빵바지|Quần yếm|Peto|Macacão jardineira|背带裤
Office wear|Tenue de bureau|オフィスウェア|출근복|Đồ công sở|Ropa de oficina|Roupa de escritório|办公装
Navy suit|Costume marine|紺のスーツ|남색 정장|Bộ vest xanh navy|Traje azul marino|Terno azul-marinho|藏青西装
Dinner jacket|Veste de smoking|タキシード|턱시도|Áo dạ tiệc|Esmoquin|Smoking|晚礼服
Mechanic|Mécanicien|整備士|정비사|Thợ máy|Mecánico|Mecânico|机械师
Racing driver|Pilote de course|レーサー|레이서|Tay đua|Piloto de carreras|Piloto de corrida|赛车手
Embroidered tunic|Tunique brodée|刺繍チュニック|자수 튜닉|Áo thêu|Túnica bordada|Túnica bordada|刺绣上衣
Galactic warrior|Guerrier galactique|銀河の戦士|은하 전사|Chiến binh thiên hà|Guerrero galáctico|Guerreiro galáctico|银河战士
Monk|Moine|修道士|수도사|Tu sĩ|Monje|Monge|修士
Wizard|Magicien|魔法使い|마법사|Pháp sư|Mago|Mago|巫师
Viking|Viking|バイキング|바이킹|Viking|Vikingo|Viking|维京人
Ninja|Ninja|忍者|닌자|Ninja|Ninja|Ninja|忍者
Winter knitwear|Tricot d’hiver|冬のニット|겨울 니트|Đồ len mùa đông|Punto de invierno|Tricô de inverno|冬季针织
Explorer|Explorateur|探検家|탐험가|Nhà thám hiểm|Explorador|Explorador|探险家
Highlights|Mèches|ハイライト|하이라이트|Tóc highlight|Mechas|Mechas|挑染
Colored tips|Pointes colorées|毛先カラー|끝머리 염색|Nhuộm đuôi tóc|Puntas de color|Pontas coloridas|发尾染色
Highlight color|Couleur des mèches|ハイライトの色|하이라이트 색|Màu highlight|Color de las mechas|Cor das mechas|挑染颜色
Hair swing|Balancement des cheveux|髪の揺れ|머리카락 흔들림|Độ đung đưa của tóc|Balanceo del pelo|Balanço do cabelo|头发摆动
Design your own|Créez votre tenue|自分でデザイン|직접 디자인|Tự thiết kế|Diseña tu ropa|Crie sua roupa|自己设计
My outfits|Mes tenues|マイコーデ|내 의상|Trang phục của tôi|Mis conjuntos|Meus looks|我的服装
Summer dress|Robe d’été|サマードレス|여름 원피스|Váy mùa hè|Vestido de verano|Vestido de verão|夏日连衣裙
Sailor|Marin|マリン|마린룩|Thủy thủ|Marinero|Marinheiro|水手风
School|École|スクール|스쿨룩|Học đường|Escolar|Escolar|校园
Street|Streetwear|ストリート|스트리트|Đường phố|Urbano|Urbano|街头
Cozy|Douillet|ほっこり|포근한|Ấm áp|Acogedor|Aconchegante|舒适
Picnic|Pique-nique|ピクニック|피크닉|Dã ngoại|Pícnic|Piquenique|野餐
Garden|Jardin|ガーデン|정원|Khu vườn|Jardín|Jardim|花园
Office|Bureau|オフィス|오피스|Công sở|Oficina|Escritório|办公室
Sleeves|Manches|袖|소매|Tay áo|Mangas|Mangas|袖子
Top length|Longueur du haut|トップスの丈|상의 길이|Độ dài áo|Largo de la parte superior|Comprimento da parte de cima|上装长度
Loose fit|Ampleur|ゆったり感|넉넉함|Độ rộng|Holgura|Folga|宽松度
Trouser or skirt length|Longueur du bas|ボトムスの丈|하의 길이|Độ dài quần hoặc váy|Largo de pantalón o falda|Comprimento da calça ou saia|裤裙长度
Lower part|Bas|ボトムス|하의 종류|Phần dưới|Parte de abajo|Parte de baixo|下装类型
Trousers|Pantalon|パンツ|바지|Quần|Pantalón|Calça|裤子
Skirt|Jupe|スカート|치마|Chân váy|Falda|Saia|裙子
Pattern|Motif|柄|무늬|Họa tiết|Estampado|Estampa|图案
Pattern on|Motif sur|柄の場所|무늬 위치|Họa tiết trên|Estampado en|Estampa em|图案位置
Pattern color|Couleur du motif|柄の色|무늬 색|Màu họa tiết|Color del estampado|Cor da estampa|图案颜色
Both|Les deux|両方|둘 다|Cả hai|Ambos|Ambos|两者
Plain|Uni|無地|무지|Trơn|Liso|Liso|纯色
Stripes|Rayures|ボーダー|가로줄|Kẻ ngang|Rayas|Listras|横条纹
Pinstripes|Fines rayures|ピンストライプ|세로줄|Kẻ dọc mảnh|Raya diplomática|Risca de giz|细竖纹
Checks|Vichy|チェック|체크|Ca rô|Cuadros|Xadrez|格子
Plaid|Écossais|タータン|타탄|Kẻ caro lớn|Escocés|Tartan|苏格兰格
Dots|Pois|水玉|물방울|Chấm bi|Lunares|Bolinhas|波点
Stars|Étoiles|星|별|Ngôi sao|Estrellas|Estrelas|星星
Hearts|Cœurs|ハート|하트|Trái tim|Corazones|Corações|爱心
Flowers|Fleurs|花柄|꽃|Hoa|Flores|Flores|花朵
Top color|Couleur du haut|トップスの色|상의 색|Màu áo|Color de la parte superior|Cor da parte de cima|上装颜色
Trouser or skirt color|Couleur du bas|ボトムスの色|하의 색|Màu quần hoặc váy|Color de pantalón o falda|Cor da calça ou saia|裤裙颜色
Shoe color|Couleur des chaussures|靴の色|신발 색|Màu giày|Color de los zapatos|Cor dos sapatos|鞋子颜色
Save my outfit|Enregistrer ma tenue|コーデを保存|내 의상 저장|Lưu trang phục|Guardar mi conjunto|Salvar meu look|保存我的服装
Remove|Supprimer|削除|삭제|Xóa|Quitar|Remover|删除
This outfit is saved already.|Cette tenue est déjà enregistrée.|このコーデは保存済みです。|이미 저장된 의상입니다.|Trang phục này đã được lưu.|Este conjunto ya está guardado.|Este look já está salvo.|这套服装已保存。
You have 12 outfits. Remove one first.|Vous avez 12 tenues. Supprimez-en une d’abord.|コーデは12個までです。先に1つ削除してください。|의상이 12개입니다. 먼저 하나를 삭제하세요.|Bạn đã có 12 trang phục. Hãy xóa một bộ trước.|Tienes 12 conjuntos. Quita uno primero.|Você tem 12 looks. Remova um primeiro.|已有 12 套服装，请先删除一套。
Outfit saved. Every character can wear it.|Tenue enregistrée. Tous les personnages peuvent la porter.|保存しました。どのキャラクターも着られます。|의상을 저장했습니다. 모든 캐릭터가 입을 수 있습니다.|Đã lưu trang phục. Nhân vật nào cũng mặc được.|Conjunto guardado. Cualquier personaje puede llevarlo.|Look salvo. Qualquer personagem pode usar.|服装已保存，所有角色都能穿。
Outfit removed from the list.|Tenue retirée de la liste.|一覧から削除しました。|목록에서 의상을 삭제했습니다.|Đã xóa trang phục khỏi danh sách.|Conjunto quitado de la lista.|Look removido da lista.|已从列表中移除服装。
White|Blanc|白|흰색|Trắng|Blanco|Branco|白色
Black|Noir|黒|검정|Đen|Negro|Preto|黑色
Gray|Gris|グレー|회색|Xám|Gris|Cinza|灰色
Navy|Bleu marine|ネイビー|남색|Xanh hải quân|Azul marino|Azul-marinho|藏青
Sky|Bleu ciel|空色|하늘색|Xanh da trời|Azul cielo|Azul-céu|天蓝
Teal|Bleu canard|ティール|청록|Xanh mòng két|Verde azulado|Verde-azulado|蓝绿
Yellow|Jaune|黄|노랑|Vàng|Amarillo|Amarelo|黄色
Orange|Orange|オレンジ|주황|Cam|Naranja|Laranja|橙色
Purple|Violet|紫|보라|Tím|Morado|Roxo|紫色
Sand|Sable|サンド|모래색|Màu cát|Arena|Areia|沙色
Blonde|Blond|ブロンド|금발|Vàng óng|Rubio|Loiro|金色
Honey|Miel|ハニー|허니|Mật ong|Miel|Mel|蜜糖色
Copper|Cuivré|カッパー|구릿빛|Đồng|Cobrizo|Acobreado|铜色
Silver|Argent|シルバー|은색|Bạc|Plateado|Prateado|银色
Costume|Costume|コスチューム|코스튬|Hóa trang|Disfraz|Fantasia|服装造型
Superhero|Super-héros|スーパーヒーロー|슈퍼히어로|Siêu anh hùng|Superhéroe|Super-herói|超级英雄
Santa|Père Noël|サンタ|산타|Ông già Noel|Papá Noel|Papai Noel|圣诞老人
Pirate|Pirate|海賊|해적|Cướp biển|Pirata|Pirata|海盗
Chef|Chef cuisinier|シェフ|요리사|Đầu bếp|Chef|Chef de cozinha|厨师
Knight|Chevalier|騎士|기사|Hiệp sĩ|Caballero|Cavaleiro|骑士
Astronaut|Astronaute|宇宙飛行士|우주비행사|Phi hành gia|Astronauta|Astronauta|宇航员
Wolf|Loup|オオカミ|늑대|Sói|Lobo|Lobo|狼
Angel|Ange|天使|천사|Thiên thần|Ángel|Anjo|天使
Kimono|Kimono|着物|기모노|Kimono|Kimono|Quimono|和服
Hoodie|Sweat à capuche|パーカー|후드티|Áo hoodie|Sudadera|Moletom|连帽衫
Family story|Histoire en famille|家族のお話|가족 이야기|Chuyện gia đình|Historia en familia|História em família|家庭故事
Two people talk to each other in a small film|Deux personnes discutent dans un petit film|二人が会話する短い映像|두 사람이 대화하는 짧은 영상|Hai người trò chuyện trong một phim ngắn|Dos personas conversan en un cortometraje|Duas pessoas conversam em um curta|两个人对话的小短片
Expression timeline ready.|Chronologie des expressions prête.|表情のタイムラインを再生できます。|표정 타임라인 준비 완료.|Đã sẵn sàng phát biểu cảm.|Secuencia de expresiones lista.|Sequência de expressões pronta.|表情时间轴已就绪。
Body preset|Préréglage du corps|体型プリセット|체형 프리셋|Mẫu cơ thể|Tipo de cuerpo|Tipo de corpo|体型预设
Facial expressions|Expressions du visage|表情|얼굴 표정|Biểu cảm khuôn mặt|Expresiones faciales|Expressões faciais|面部表情
Support the studio ↗|Soutenir le studio ↗|スタジオを支援 ↗|스튜디오 후원 ↗|Ủng hộ studio ↗|Apoya al estudio ↗|Apoie o estúdio ↗|支持工作室 ↗
Studio|Studio|編集|편집|Studio|Estudio|Estúdio|工作室
Explore|Explorer|探索|탐험|Khám phá|Explorar|Explorar|探索
Reel|Démo|映像|영상|Video|Vídeo|Vídeo|短片
Focus|Isoler|集中|집중|Tập trung|Enfocar|Foco|专注
Exit|Quitter|戻る|종료|Thoát|Salir|Sair|退出
Share|Partager|共有|공유|Chia sẻ|Compartir|Partilhar|分享
Copied|Copié|コピー済|복사됨|Đã sao chép|Copiado|Copiado|已复制
Body|Corps|体型|체형|Cơ thể|Cuerpo|Corpo|身体
Face|Visage|顔|얼굴|Khuôn mặt|Cara|Rosto|面部
Motion|Action|動き|동작|Động tác|Acción|Ação|动作
Scene|Scène|シーン|장면|Cảnh|Escena|Cena|场景
Files|Fichiers|ファイル|파일|Tệp|Archivos|Arquivos|文件
Compare|Comparer|比較|비교|So sánh|Comparar|Comparar|对比
Camera|Caméra|カメラ|카메라|Máy quay|Cámara|Câmera|相机
Full body|Corps entier|全身|전신|Toàn thân|Cuerpo entero|Corpo inteiro|全身
Upper|Buste|上半身|상반신|Thân trên|Torso|Tronco|上半身
Portrait|Portrait|顔アップ|얼굴 확대|Chân dung|Retrato|Retrato|特写
Waist & hips|Taille et hanches|腰回り|허리와 골반|Eo và hông|Cintura y caderas|Cintura e quadril|腰臀
Left 45°|Gauche 45°|左45°|왼쪽 45°|Trái 45°|Izquierda 45°|Esquerda 45°|左45°
Right 45°|Droite 45°|右45°|오른쪽 45°|Phải 45°|Derecha 45°|Direita 45°|右45°
Side|Profil|横|옆면|Nghiêng|Perfil|Perfil|侧面
Back|Dos|背面|뒷면|Sau|Espalda|Costas|背面
360° view|Vue 360°|360°表示|360° 보기|Xem 360°|Vista 360°|Visão 360°|360°视图
Play|Lire|再生|재생|Phát|Reproducir|Reproduzir|播放
Pause|Pause|一時停止|일시 정지|Tạm dừng|Pausa|Pausa|暂停
End song|Arrêter|曲を停止|노래 종료|Dừng nhạc|Detener|Parar|停止歌曲
▶ Play motion|▶ Lire|▶ 動きを再生|▶ 동작 재생|▶ Phát động tác|▶ Animar|▶ Animar|▶ 播放动作
Skin color|Couleur de peau|肌の色|피부색|Màu da|Color de piel|Cor da pele|肤色
Eye color|Couleur des yeux|目の色|눈 색|Màu mắt|Color de ojos|Cor dos olhos|眼睛颜色
Lip color|Couleur des lèvres|唇の色|입술 색|Màu môi|Color de labios|Cor dos lábios|唇色
Cheek color|Couleur des joues|頬の色|볼 색|Màu má|Color de mejillas|Cor das bochechas|腮红颜色
Fair|Claire|明るい|밝은 톤|Trắng|Muy clara|Muito clara|白皙
Light|Claire dorée|やや明るい|연한 톤|Sáng|Clara|Clara|浅色
Light olive|Olive clair|明るいオリーブ|밝은 올리브|Ô liu sáng|Oliva claro|Oliva claro|浅橄榄
Medium|Moyenne|標準|중간 톤|Trung bình|Media|Média|中等
Tan|Hâlée|小麦色|태닝 톤|Rám nắng|Bronceada|Bronzeada|小麦色
Deep|Foncée|濃いめ|짙은 톤|Đậm|Oscura|Escura|深色
Rich|Brun foncé|濃い|아주 짙은 톤|Nâu sẫm|Morena intensa|Morena intensa|深棕
Deepest|Très foncée|とても濃い|가장 짙은 톤|Rất đậm|Muy oscura|Muito escura|最深
Dark brown|Brun foncé|濃い茶色|짙은 갈색|Nâu đậm|Marrón oscuro|Castanho-escuro|深棕色
Brown|Brun|茶色|갈색|Nâu|Marrón|Castanho|棕色
Light brown|Brun clair|薄い茶色|밝은 갈색|Nâu nhạt|Marrón claro|Castanho-claro|浅棕色
Amber|Ambre|琥珀色|호박색|Hổ phách|Ámbar|Âmbar|琥珀色
Hazel|Noisette|ヘーゼル|헤이즐|Nâu lục|Avellana|Avelã|榛色
Green|Vert|緑|초록|Xanh lá|Verde|Verde|绿色
Grey|Gris|グレー|회색|Xám|Gris|Cinza|灰色
Blue|Bleu|青|파랑|Xanh dương|Azul|Azul|蓝色
Light blue|Bleu clair|水色|하늘색|Xanh nhạt|Azul claro|Azul-claro|浅蓝色
Rose|Rosé|ローズ|로즈|Hồng đất|Rosa viejo|Rosa-antigo|玫瑰色
Coral|Corail|コーラル|코랄|San hô|Coral|Coral|珊瑚色
Red|Rouge|赤|빨강|Đỏ|Rojo|Vermelho|红色
Berry|Baie|ベリー|베리|Mận chín|Baya|Frutas vermelhas|浆果色
Pink|Rose|ピンク|핑크|Hồng|Rosa|Rosa|粉色
Peach|Pêche|ピーチ|복숭아색|Đào|Melocotón|Pêssego|桃色
Smooth|Lisse|なめらかさ|매끄러움|Mịn màng|Suavidad|Suavidade|光滑
Even tone|Teint uniforme|均一な肌色|고른 피부톤|Đều màu|Tono uniforme|Tom uniforme|均匀肤色
Glow|Éclat|つや|윤기|Rạng rỡ|Luminosidad|Brilho|光泽
Reset skin|Réinitialiser la peau|肌をリセット|피부 초기화|Đặt lại da|Restablecer piel|Redefinir pele|重置皮肤
Fine skin|Peau détaillée|細かい肌|세밀한 피부|Da chi tiết|Piel detallada|Pele detalhada|精细皮肤
Fine nails|Ongles détaillés|細かい爪|세밀한 손톱|Móng tay chi tiết|Uñas detalladas|Unhas detalhadas|精细指甲
For fine skin, set Detail to Detailed.|Pour une peau détaillée, réglez le niveau de détail sur Détaillé.|肌を細かく表示するには、「細かさ」を「細かい」にしてください。|피부를 세밀하게 보려면 세밀도를 ‘세밀하게’로 바꾸세요.|Để có làn da chi tiết, hãy đặt Độ chi tiết thành Chi tiết.|Para una piel detallada, pon el nivel de detalle en Detallado.|Para uma pele detalhada, defina o nível de detalhe como Detalhado.|想要精细皮肤，请将精细度设为“精细”。
Fine skin is switched off under Detail.|La peau détaillée est désactivée dans le niveau de détail.|「細かさ」で「細かい肌」がオフになっています。|세밀도에서 ‘세밀한 피부’가 꺼져 있습니다.|Da chi tiết đang tắt trong mục Độ chi tiết.|La piel detallada está desactivada en el nivel de detalle.|A pele detalhada está desativada no nível de detalhe.|“精细皮肤”已在精细度中关闭。
Changing the skin…|Changement de la peau…|肌を変更中…|피부를 바꾸는 중…|Đang đổi da…|Cambiando la piel…|Trocando a pele…|正在更换皮肤…
Skin changed.|Peau modifiée.|肌を変更しました。|피부를 바꿨습니다.|Đã đổi da.|Piel cambiada.|Pele alterada.|皮肤已更换。
Could not change the skin. Please retry.|Changement impossible. Réessayez.|肌を変更できませんでした。もう一度お試しください。|피부를 바꾸지 못했습니다. 다시 시도하세요.|Không đổi được da. Hãy thử lại.|No se pudo cambiar la piel. Inténtalo de nuevo.|Não foi possível alterar a pele. Tente de novo.|无法更换皮肤，请重试。
Reset face shape|Réinitialiser la forme|顔の形をリセット|얼굴형 초기화|Đặt lại dáng mặt|Restablecer la forma|Redefinir formato|重置脸型调整
Nose|Nez|鼻|코|Mũi|Nariz|Nariz|鼻子
Mouth|Bouche|口|입|Miệng|Boca|Boca|嘴
Jaw roundness|Rondeur de la mâchoire|あごの丸み|턱 둥글기|Độ tròn hàm|Redondez de la mandíbula|Arredondamento da mandíbula|下颌圆度
Chin length|Longueur du menton|あご先の長さ|턱끝 길이|Độ dài cằm|Largo del mentón|Comprimento do queixo|下巴长度
Eye opening|Ouverture des yeux|目の開き|눈 크기|Độ mở mắt|Apertura de los ojos|Abertura dos olhos|眼睛开合
Cheeks|Joues|頬|볼|Má|Mejillas|Bochechas|脸颊
Chin|Menton|あご|턱|Cằm|Barbilla|Queixo|下巴
Slim lower face|Bas du visage fin|フェイスラインを細く|갸름한 턱선|Mặt dưới thon|Parte baja fina|Parte inferior fina|瘦下半脸
Cheekbones|Pommettes|頬骨|광대뼈|Gò má|Pómulos|Maçãs do rosto|颧骨
Cheek fullness|Volume des joues|頬のふくらみ|볼살|Độ đầy của má|Volumen de mejillas|Volume das bochechas|脸颊饱满度
Chin forward|Menton en avant|あごの前後|턱 앞으로|Cằm nhô ra|Barbilla adelante|Queixo para a frente|下巴前突
Chin width|Largeur du menton|あごの幅|턱 끝 너비|Chiều rộng cằm|Ancho de la barbilla|Largura do queixo|下巴宽度
Eye tilt|Inclinaison des yeux|目の傾き|눈꼬리 각도|Độ xếch của mắt|Inclinación de los ojos|Inclinação dos olhos|眼角倾斜
Brow arch|Arc des sourcils|眉のアーチ|눈썹 아치|Độ cong lông mày|Arco de las cejas|Arco das sobrancelhas|眉峰
Ears|Oreilles|耳|귀|Tai|Orejas|Orelhas|耳朵
Eye size|Taille des yeux|目の大きさ|눈 크기|Kích thước mắt|Tamaño de los ojos|Tamanho dos olhos|眼睛大小
Eye distance|Écart des yeux|目の間隔|눈 사이 거리|Khoảng cách hai mắt|Distancia entre los ojos|Distância entre os olhos|眼距
Forehead|Front|額の丸み|이마 볼륨|Độ nhô của trán|Frente|Testa|额头饱满度
Temple width|Largeur des tempes|こめかみの幅|관자놀이 너비|Chiều rộng thái dương|Ancho de las sienes|Largura das têmporas|太阳穴宽度
Ear size|Taille des oreilles|耳の大きさ|귀 크기|Kích thước tai|Tamaño de las orejas|Tamanho das orelhas|耳朵大小
Ear angle|Angle des oreilles|耳の角度|귀 각도|Độ vểnh của tai|Ángulo de las orejas|Ângulo das orelhas|耳朵角度
Brow angle|Angle des sourcils|眉の角度|눈썹 각도|Độ nghiêng lông mày|Ángulo de las cejas|Ângulo das sobrancelhas|眉毛角度
Nose forward|Nez en avant|鼻の前後|코 앞으로|Mũi nhô ra|Nariz adelante|Nariz para a frente|鼻子前突
Nose tip height|Hauteur du bout du nez|鼻先の高さ|코끝 높이|Độ cao đầu mũi|Altura de la punta de la nariz|Altura da ponta do nariz|鼻尖高度
Nose length|Longueur du nez|鼻の長さ|코 길이|Chiều dài mũi|Largo de la nariz|Comprimento do nariz|鼻子长度
Upper lip|Lèvre supérieure|上唇|윗입술|Môi trên|Labio superior|Lábio superior|上唇
Lower lip|Lèvre inférieure|下唇|아랫입술|Môi dưới|Labio inferior|Lábio inferior|下唇
Mouth corners|Coins de la bouche|口角|입꼬리|Khóe miệng|Comisuras de la boca|Cantos da boca|嘴角
Mouth height|Hauteur de la bouche|口の高さ|입 높이|Vị trí cao thấp của miệng|Altura de la boca|Altura da boca|嘴巴高度
Defined|Marqué|くっきり|또렷함|Sắc nét|Definido|Definido|立体
Heart|Cœur|ハート形|하트형|Trái tim|Corazón|Coração|心形
Oval|Ovale|卵形|달걀형|Trái xoan|Ovalado|Oval|鹅蛋形
Soft|Doux|やわらか|부드러움|Mềm mại|Suave|Suave|柔和
Round|Rond|丸い|둥근형|Tròn|Redondo|Redondo|圆润
Start from a face shape|Partir d’une forme de visage|顔の形から始める|얼굴형에서 시작|Bắt đầu từ một dáng mặt|Empezar con una forma de rostro|Começar com um formato de rosto|从一种脸型开始
Nose bridge|Arête du nez|鼻筋の高さ|콧대|Sống mũi|Puente de la nariz|Ponte do nariz|鼻梁
Reset face fit|Réinitialiser le visage|顔をリセット|얼굴 초기화|Đặt lại mặt|Restablecer cara|Redefinir rosto|重置脸型
Photo preview · 5 points|Aperçu · 5 points|写真プレビュー・5点|사진 미리보기 · 5점|Xem ảnh · 5 điểm|Vista previa · 5 puntos|Prévia · 5 pontos|照片预览 · 5点
Use a straight-on portrait. Photo stays in this tab.|Utilisez un portrait de face. Il reste dans cet onglet.|正面の写真を使用してください。写真はこのタブ内に留まります。|정면 사진을 사용하세요. 사진은 이 탭에만 남습니다.|Dùng ảnh chụp chính diện. Ảnh chỉ ở trong thẻ này.|Usa un retrato frontal. La foto queda en esta pestaña.|Use uma foto de frente. Ela fica nesta aba.|请用正面照。照片仅保留在此标签页中。
Undo|Annuler|元に戻す|실행 취소|Hoàn tác|Deshacer|Desfazer|撤销
Redo|Rétablir|やり直す|다시 실행|Làm lại|Rehacer|Refazer|重做
Cancel|Annuler|キャンセル|취소|Hủy|Cancelar|Cancelar|取消
Apply fit|Appliquer|適用|적용|Áp dụng|Aplicar|Aplicar|应用
Hairstyle|Coiffure|髪型|헤어스타일|Kiểu tóc|Peinado|Penteado|发型
Original|Origine|元の状態|원본|Gốc|Original|Original|原始
Long hair|Cheveux longs|ロング|긴 머리|Tóc dài|Pelo largo|Cabelo longo|长发
Ponytail|Queue de cheval|ポニーテール|포니테일|Tóc đuôi ngựa|Coleta|Rabo de cavalo|马尾
Outfit|Tenue|服装|의상|Trang phục|Ropa|Roupa|服装
Tank top & shorts|Débardeur et short|タンクトップと短パン|민소매와 반바지|Áo ba lỗ và quần đùi|Camiseta de tirantes y pantalón corto|Regata e short|背心和短裤
Footwear|Chaussures|履物|신발|Giày dép|Calzado|Calçados|鞋履
Barefoot|Pieds nus|裸足|맨발|Chân trần|Descalza|Descalça|赤脚
Sneakers|Baskets|スニーカー|운동화|Giày thể thao|Zapatillas|Tênis|运动鞋
Natural|Naturel|ナチュラル|자연스럽게|Tự nhiên|Natural|Natural|自然
Sports bra fit|Maintien sport|スポーツブラ着用風|스포츠 브라 핏|Dáng áo ngực thể thao|Sujeción deportiva|Suporte esportivo|运动内衣效果
Match skin tone|Harmoniser le teint|肌の色を合わせる|피부색 맞추기|Khớp màu da|Igualar tono de piel|Ajustar tom de pele|匹配肤色
Jersey & shorts|Maillot et short|ユニフォームと短パン|유니폼과 반바지|Áo thể thao và quần đùi|Camiseta y pantalón corto|Camisa e short|球衣和短裤
Tee & leggings|T-shirt et legging|Tシャツとレギンス|티셔츠와 레깅스|Áo thun và quần bó|Camiseta y mallas|Camiseta e legging|T恤和紧身裤
Hair|Cheveux|髪|머리|Tóc|Pelo|Cabelo|头发
Top|Haut|トップス|상의|Áo|Parte superior|Parte de cima|上装
Bottom|Bas|ボトムス|하의|Quần|Parte inferior|Parte de baixo|下装
Reset wardrobe|Réinitialiser la tenue|服装をリセット|의상 초기화|Đặt lại trang phục|Restablecer ropa|Redefinir roupa|重置服装
Custom|Sur mesure|カスタム|사용자 설정|Tùy chỉnh|Personalizado|Personalizado|自定义
Bust volume|Volume de poitrine|バストの大きさ|가슴 크기|Kích thước ngực|Volumen del busto|Volume do busto|胸部大小
Reset|Réinitialiser|リセット|초기화|Đặt lại|Restablecer|Redefinir|重置
Save build|Enregistrer|体型を保存|체형 저장|Lưu dáng|Guardar físico|Salvar corpo|保存体型
Load build|Charger|体型を読込|체형 열기|Mở dáng|Cargar físico|Abrir corpo|加载体型
Show edits|Modifications|編集後を表示|수정본 보기|Xem chỉnh sửa|Ver cambios|Ver alterações|显示修改
Build|Morphologie|体格|체격|Vóc dáng|Complexión|Porte|体格
Neck & shoulders|Cou et épaules|首と肩|목과 어깨|Cổ và vai|Cuello y hombros|Pescoço e ombros|颈肩
Torso|Torse|胴体|몸통|Thân mình|Torso|Tronco|躯干
Waist & pelvis|Taille et bassin|腰と骨盤|허리와 골반|Eo và xương chậu|Cintura y pelvis|Cintura e pelve|腰和骨盆
Arms & hands|Bras et mains|腕と手|팔과 손|Cánh tay và bàn tay|Brazos y manos|Braços e mãos|手臂和手
Legs & feet|Jambes et pieds|脚と足|다리와 발|Chân và bàn chân|Piernas y pies|Pernas e pés|腿和脚
Choose a static, upright humanoid in A or T pose. Face forward (+Z), with feet apart and arms clear of the body.|Choisissez un humanoïde statique debout en A ou T, face à +Z, pieds écartés et bras éloignés du corps.|直立した静止モデルを選択。正面は+Z、足を開き、腕は体から離したAまたはTポーズにします。|+Z 정면을 향해 서 있는 정적 인체 모델을 선택하세요. 발을 벌리고 팔을 몸에서 뗀 A 또는 T 자세가 필요합니다.|Chọn mô hình người tĩnh đứng thẳng, tư thế A hoặc T. Mặt hướng +Z, hai chân cách nhau, tay tách khỏi thân.|Elige un humanoide estático de pie en A o T, mirando hacia +Z, con pies y brazos separados.|Escolha um humanoide estático em pé na pose A ou T, de frente para +Z, com os pés separados e os braços afastados do corpo.|选择直立的静态人形模型，面朝 +Z，双脚分开，手臂离开身体，呈 A 或 T 姿势。
Try sample character|Essayer le modèle|サンプルを試す|샘플 캐릭터 체험|Thử nhân vật mẫu|Probar el ejemplo|Testar personagem|试用示例角色
Your file stays on this device. Drag to orbit, pinch or scroll to zoom.|Le fichier reste ici. Glissez pour tourner, pincez ou défilez pour zoomer.|ファイルは端末内に残ります。ドラッグで回転、ピンチやスクロールで拡大縮小。|파일은 기기에 남습니다. 드래그로 회전하고 두 손가락이나 휠로 확대하세요.|Tệp chỉ ở trên thiết bị này. Kéo để xoay, chụm ngón tay hoặc cuộn để thu phóng.|El archivo queda en tu dispositivo. Arrastra para girar y usa dos dedos o la rueda para el zoom.|O arquivo fica neste dispositivo. Arraste para girar e use dois dedos ou a roda para ampliar.|文件保留在本机。拖动旋转，双指捏合或滚轮缩放。
Skeleton|Squelette|骨格|골격|Khung xương|Esqueleto|Esqueleto|骨架
Preview motion|Aperçu animé|動きを確認|동작 미리보기|Xem thử chuyển động|Ver movimiento|Prévia do movimento|预览动作
Include test motion in GLB|Inclure l’animation test dans le GLB|テスト動作をGLBに含める|GLB에 테스트 동작 포함|Lưu động tác thử vào GLB|Incluir animación de prueba en GLB|Incluir animação de teste no GLB|在 GLB 中包含测试动作
Download rigged GLB|Télécharger le GLB articulé|骨格付きGLBをダウンロード|리깅된 GLB 다운로드|Tải GLB đã gắn xương|Descargar GLB con esqueleto|Baixar GLB com esqueleto|下载绑定骨架的 GLB
Experimental · 21 body bones, no fingers or face. Use trusted, uncompressed GLBs with embedded assets only, up to 24 MB. No existing rigs, shape keys or extensions.|Expérimental · 21 os, sans doigts ni visage. GLB fiable non compressé, ressources intégrées, 24 Mo max. Sans squelette, morphing ni extensions.|試験版・体の骨21本。指と顔は対象外。信頼できる非圧縮GLB（素材内蔵、24 MB以下）専用。リグ、シェイプキー、拡張機能は不可。|실험용 · 몸 뼈 21개, 손가락과 얼굴 제외. 신뢰할 수 있는 비압축 GLB만 사용하세요. 리소스 내장, 최대 24MB. 기존 리그, 셰이프 키, 확장 제외.|Thử nghiệm · 21 xương, không gồm ngón tay và mặt. Chỉ dùng GLB không nén đáng tin cậy, nhúng sẵn tài nguyên, tối đa 24 MB. Không có xương sẵn, khóa hình dạng hay phần mở rộng.|Experimental · 21 huesos, sin dedos ni cara. Solo GLB fiables sin comprimir, con recursos incluidos, hasta 24 MB. Sin esqueleto, claves de forma ni extensiones.|Experimental · 21 ossos, sem dedos nem rosto. GLB confiável sem compressão, recursos incorporados, até 24 MB. Sem esqueleto, chaves de forma ou extensões.|实验版 · 21 根身体骨骼，不含手指和面部。仅使用可信且内嵌资源的未压缩 GLB，最大 24 MB。不可包含已有骨架、形态键或扩展。
Fitting locally…|Ajustement local…|端末で処理中…|기기에서 처리 중…|Đang xử lý trên máy…|Procesando en el dispositivo…|Processando no dispositivo…|正在本机拟合…
{0} vertices · {1} bones · {2} ms to rig. Check joints before export.|{0} sommets · {1} os · {2} ms. Vérifiez les articulations avant l’export.|頂点{0}個・骨{1}本・{2}ミリ秒。出力前に関節を確認してください。|정점 {0}개 · 뼈 {1}개 · {2}ms. 내보내기 전에 관절을 확인하세요.|{0} đỉnh · {1} xương · {2} ms. Kiểm tra khớp trước khi xuất.|{0} vértices · {1} huesos · {2} ms. Comprueba las articulaciones antes de exportar.|{0} vértices · {1} ossos · {2} ms. Confira as articulações antes de exportar.|{0} 个顶点 · {1} 根骨骼 · {2} 毫秒。导出前请检查关节。
Choose a GLB under 24 MB.|GLB de 24 Mo maximum.|24 MB以下のGLBを選択。|24MB 이하 GLB를 선택하세요.|Chọn GLB tối đa 24 MB.|Elige un GLB de hasta 24 MB.|Selecione um GLB de até 24 MB.|选择不超过 24 MB 的 GLB。
Choose a binary GLB.|Choisissez un GLB binaire.|バイナリGLBを選択。|바이너리 GLB를 선택하세요.|Chọn tệp GLB nhị phân.|Elige un GLB binario.|Escolha um GLB binário.|请选择二进制 GLB。
Already rigged or animated. Use a static model.|Déjà animé ou articulé. Utilisez un modèle statique.|リグまたは動作があります。静止モデルを使用してください。|이미 리그나 동작이 있습니다. 정적 모델을 사용하세요.|Đã có xương hoặc hoạt ảnh. Hãy dùng mô hình tĩnh.|Ya tiene esqueleto o animación. Usa un modelo estático.|Já tem esqueleto ou animação. Use um modelo estático.|已有骨架或动画。请使用静态模型。
Use 1–{0} vertices.|Utilisez de 1 à {0} sommets.|頂点数は1～{0}個。|정점 수는 1~{0}개입니다.|Dùng từ 1 đến {0} đỉnh.|Usa de 1 a {0} vértices.|Use de 1 a {0} vértices.|请使用 1 至 {0} 个顶点。
Model too complex for Lite.|Modèle trop complexe pour Lite.|Liteでは複雑すぎます。|Lite에서 처리하기에 너무 복잡합니다.|Mô hình quá phức tạp cho Lite.|Modelo demasiado complejo para Lite.|Modelo complexo demais para Lite.|模型太复杂，不适用于 Lite。
Export failed. Try a simpler file.|Échec de l’export. Essayez un fichier plus simple.|出力失敗。簡単なモデルを試してください。|내보내기 실패. 더 단순한 파일을 사용하세요.|Xuất thất bại. Hãy thử tệp đơn giản hơn.|Error al exportar. Prueba un archivo más sencillo.|Falha na exportação. Tente um arquivo mais simples.|导出失败。请尝试更简单的文件。
Use one upright person with arms spread, facing +Z.|Un seul personnage debout, bras écartés, face à +Z.|正面+Zの直立した1人のモデルで腕を広げてください。|+Z 방향을 보고 팔을 벌린 한 명만 사용하세요.|Dùng một người đứng thẳng, dang tay, nhìn về +Z.|Usa una persona de pie con brazos abiertos hacia +Z.|Use uma pessoa em pé de braços abertos voltada para +Z.|请使用一个面向 +Z、双臂张开的直立人形。
Cannot find separated arms, torso and legs. Use a complete A/T pose.|Membres mal séparés. Utilisez une pose A/T complète.|手足と胴体を識別できません。全身のA/Tポーズを使用してください。|팔다리와 몸통 구분 실패. 전신 A/T 자세를 사용하세요.|Không tách được tay, thân và chân. Dùng tư thế A/T toàn thân.|No se distinguen las extremidades. Usa una pose A/T completa.|Não foi possível separar os membros. Use a pose A/T completa.|无法区分四肢与躯干。请使用完整 A/T 姿势。
Action|Action|動作|행동|Hành động|Acción|Ação|动作
A-pose|Pose A|Aポーズ|A 포즈|Tư thế chữ A|Pose A|Pose A|A 姿势
T-pose|Pose T|Tポーズ|T 포즈|Tư thế chữ T|Pose T|Pose T|T 姿势
Starting pose|Pose de départ|開始ポーズ|시작 포즈|Tư thế ban đầu|Pose inicial|Pose inicial|起始姿势
Idle|Repos|待機|대기|Nghỉ|Reposo|Repouso|待机
Walk|Marcher|歩く|걷기|Đi bộ|Caminar|Andar|行走
Run|Courir|走る|달리기|Chạy|Correr|Correr|跑步
Skip|Sautiller|スキップ|깡충뛰기|Nhảy chân sáo|Saltar|Saltitar|蹦跳
Look around|Regarder autour|見回す|둘러보기|Nhìn quanh|Mirar alrededor|Olhar ao redor|环顾
Talk|Parler|話す|말하기|Nói|Hablar|Falar|说话
Sit|S’asseoir|座る|앉기|Ngồi|Sentarse|Sentar|坐下
Wave|Saluer|手を振る|손 흔들기|Vẫy tay|Saludar|Acenar|挥手
Dance|Danser|踊る|춤추기|Nhảy|Bailar|Dançar|跳舞
Sing|Chanter|歌う|노래|Hát|Cantar|Cantar|唱歌
Sing gesture|Geste de chant|歌うしぐさ|노래 동작|Động tác hát|Gesto de canto|Gesto de canto|唱歌动作
Sway|Se balancer|揺れる|흔들기|Đung đưa|Balancearse|Balançar|摇摆
Reach|Tendre le bras|手を伸ばす|손 뻗기|Vươn tay|Alcanzar|Estender o braço|伸手
Sit on bench|S’asseoir sur le banc|ベンチに座る|벤치에 앉기|Ngồi ghế đá|Sentarse en el banco|Sentar no banco|坐长椅
Record video|Enregistrer une vidéo|録画|녹화|Quay video|Grabar vídeo|Gravar vídeo|录制视频
Stop & save|Arrêter et sauver|停止して保存|중지 및 저장|Dừng và lưu|Parar y guardar|Parar e salvar|停止并保存
Eye contact · Off|Contact visuel · Non|視線追従・オフ|눈 맞춤 · 끔|Giao tiếp mắt · Tắt|Contacto visual · No|Contato visual · Não|眼神跟随 · 关
Eye contact · On|Contact visuel · Oui|視線追従・オン|눈 맞춤 · 켬|Giao tiếp mắt · Bật|Contacto visual · Sí|Contato visual · Sim|眼神跟随 · 开
Gaze|Regard|視線|시선|Ánh mắt|Mirada|Olhar|视线
Expression|Expression|表情|표정|Biểu cảm|Expresión|Expressão|表情
Hello|Bonjour|挨拶|인사|Xin chào|Hola|Olá|你好
Listen|Écouter|聞く|듣기|Lắng nghe|Escuchar|Ouvir|倾听
Set keyframe|Image clé|キーを設定|키프레임 설정|Đặt khung khóa|Fotograma clave|Quadro-chave|设关键帧
Save project|Enregistrer|保存|저장|Lưu dự án|Guardar|Salvar|保存项目
Open project|Ouvrir|開く|열기|Mở dự án|Abrir|Abrir|打开项目
Expression timeline|Chronologie des expressions|表情タイムライン|표정 타임라인|Dòng thời gian biểu cảm|Secuencia facial|Linha de expressões|表情时间轴
Recover|Récupérer|復元|복구|Khôi phục|Recuperar|Recuperar|恢复
Viewport|Vue|表示|화면|Khung nhìn|Vista|Visor|视图
Lighting|Éclairage|照明|조명|Ánh sáng|Iluminación|Iluminação|灯光
Daylight|Jour|昼光|주광|Ban ngày|Día|Dia|日光
Sunset|Coucher de soleil|夕日|노을|Hoàng hôn|Atardecer|Pôr do sol|日落
Cinematic|Cinéma|映画風|영화풍|Điện ảnh|Cine|Cinema|电影
Surface|Surface|表面|표면|Bề mặt|Superficie|Superfície|表面
Textured|Texturé|テクスチャ|텍스처|Có họa tiết|Textura|Textura|贴图
Clay|Argile|粘土|점토|Đất sét|Arcilla|Argila|黏土
Wire|Filaire|ワイヤー|와이어|Khung dây|Malla|Aramado|线框
Backdrop|Fond|背景|배경|Phông nền|Fondo|Fundo|背景
Slate|Ardoise|石板色|청회색|Xám đá|Pizarra|Ardósia|石板灰
Bunny|Lapin|バニー|토끼|Thỏ|Conejita|Coelhinha|兔子
Milk white|Blanc laiteux|ミルクホワイト|우윳빛|Trắng sữa|Blanco leche|Branco leite|牛奶白
Rosy white|Blanc rosé|ピンクホワイト|핑크빛 화이트|Trắng hồng|Blanco rosado|Branco rosado|粉白
Ivory|Ivoire|アイボリー|아이보리|Trắng ngà|Marfil|Marfim|象牙白
Porcelain|Porcelaine|磁器色|도자기색|Trắng sứ|Porcelana|Porcelana|瓷白
Warm grey|Gris chaud|暖灰色|따뜻한 회색|Xám ấm|Gris cálido|Cinza quente|暖灰色
Motion library|Mouvements|動作一覧|동작 목록|Thư viện động tác|Movimientos|Movimentos|动作库
Play all|Tout lire|全て再生|모두 재생|Phát tất cả|Ver todo|Ver tudo|全部播放
Speed|Vitesse|速度|속도|Tốc độ|Velocidad|Velocidade|速度
Support|Soutien|サポート|지원|Hỗ trợ|Apoyo|Apoio|支持
Licenses & support|Licences et soutien|ライセンスと支援|라이선스 및 후원|Giấy phép và hỗ trợ|Licencias y apoyo|Licenças e apoio|许可与支持
Financial support|Soutien financier|寄付|후원|Ủng hộ tài chính|Apoyo económico|Apoio financeiro|赞助
Support Bui Cong Nguyen on PayPal ↗|Soutenir Bui Cong Nguyen sur PayPal ↗|PayPalでBui Cong Nguyenを支援 ↗|PayPal로 Bui Cong Nguyen 후원 ↗|Ủng hộ Bui Cong Nguyen qua PayPal ↗|Apoya a Bui Cong Nguyen en PayPal ↗|Apoie Bui Cong Nguyen no PayPal ↗|通过 PayPal 支持 Bui Cong Nguyen ↗
Height|Taille|身長|키|Chiều cao|Altura|Altura|身高
Weight|Poids|体重|체중|Cân nặng|Peso|Peso|体重
Muscle|Muscles|筋肉|근육|Cơ bắp|Músculo|Músculos|肌肉
Proportions|Proportions|比率|비율|Tỷ lệ|Proporciones|Proporções|比例
Balanced|Équilibré|標準|균형|Cân đối|Equilibrado|Equilibrado|均衡
Athletic|Sportif|スポーツ|운동형|Thể thao|Atlético|Atlético|运动型
Petite|Menue|小柄|아담한 체형|Nhỏ nhắn|Menuda|Mignon|娇小
Long torso|Buste long|胴長|긴 상체|Thân dài|Torso largo|Tronco longo|长躯干
Lean|Mince|細身|슬림|Mảnh mai|Delgado|Magro|纤瘦
Fuller|Rond|ふくよか|통통|Đầy đặn|Robusto|Robusto|丰满
Long legs|Jambes longues|脚長|긴 다리|Chân dài|Piernas largas|Pernas longas|长腿
Curved|Galbé|曲線的|곡선형|Đường cong|Curvilíneo|Curvilíneo|曲线型
Broad shoulders|Épaules larges|広い肩|넓은 어깨|Vai rộng|Hombros anchos|Ombros largos|宽肩
Strong|Musclé|筋肉質|근육형|Cơ bắp|Fuerte|Forte|强壮
Broad frame|Carrure large|大柄|큰 체격|Khung rộng|Complexión ancha|Porte largo|宽骨架
Runner|Coureur|ランナー|러너|Chạy bộ|Corredor|Corredor|跑者
Smile|Sourire|笑顔|미소|Cười|Sonrisa|Sorriso|微笑
Blink|Cligner|まばたき|눈 깜박임|Chớp mắt|Parpadeo|Piscar|眨眼
Jaw|Mâchoire|顎|턱|Hàm|Mandíbula|Mandíbula|下巴
Brow|Sourcil|眉|눈썹|Lông mày|Ceja|Sobrancelha|眉毛
Turn|Rotation|回転|회전|Xoay|Giro|Giro|转头
Tilt|Inclinaison|傾き|기울기|Nghiêng đầu|Inclinación|Inclinação|倾斜
Opening character…|Chargement…|読込中…|불러오는 중…|Đang mở nhân vật…|Cargando…|Carregando…|正在加载角色…
Left stick to move · Drag to look|Joystick gauche pour avancer · Glissez pour regarder|左スティックで移動・ドラッグで視点変更|왼쪽 스틱 이동 · 드래그로 둘러보기|Cần trái để di chuyển · Kéo để nhìn|Palanca izquierda para moverse · Arrastra para mirar|Controle esquerdo para mover · Arraste para olhar|左摇杆移动 · 拖动查看
WASD to move  /  Shift to run  /  Drag to look|WASD : marcher / Maj : courir / Glisser : regarder|WASDで移動 / Shiftで走る / ドラッグで視点変更|WASD 이동 / Shift 달리기 / 드래그로 보기|WASD di chuyển / Shift chạy / Kéo để nhìn|WASD mover / Shift correr / Arrastrar para mirar|WASD mover / Shift correr / Arraste para olhar|WASD 移动 / Shift 跑步 / 拖动查看
‹ Studio|‹ Studio|‹ 編集|‹ 편집|‹ Studio|‹ Estudio|‹ Estúdio|‹ 工作室
Use a self-contained, uncompressed triangle GLB without extensions or shape keys.|GLB triangulé non compressé et autonome, sans extension ni morphing.|拡張やシェイプキーのない単体の非圧縮三角形GLBを使用。|확장 및 셰이프 키 없는 비압축 내장 삼각형 GLB를 사용하세요.|Dùng GLB lưới tam giác không nén, nhúng sẵn dữ liệu, không phần mở rộng hoặc khóa hình dạng.|GLB triangular autónomo sin comprimir, sin extensiones ni claves de forma.|GLB triangular autônomo sem compressão, extensões ou chaves de forma.|使用资源内嵌的未压缩三角网格 GLB，无扩展或形态键。
Sample unavailable. Try your own GLB.|Exemple indisponible. Essayez votre GLB.|サンプルを読み込めません。自分のGLBをお試しください。|샘플을 사용할 수 없습니다. 직접 GLB를 선택하세요.|Không tải được mẫu. Hãy chọn GLB của bạn.|Ejemplo no disponible. Prueba tu GLB.|Exemplo indisponível. Tente seu GLB.|示例不可用。请尝试自己的 GLB。
Rig worker unavailable.|Moteur indisponible.|処理を開始できません。|리깅을 시작할 수 없습니다.|Không thể khởi động bộ gắn xương.|Motor no disponible.|Motor indisponível.|绑定引擎不可用。
Use at most 128 mesh parts.|128 parties maximum.|メッシュは128個まで。|메시 최대 128개.|Tối đa 128 phần lưới.|Máximo 128 piezas.|Máximo de 128 partes.|网格部件最多128个。
Embedded data only.|Données intégrées uniquement.|埋め込みデータのみ。|내장 데이터만 가능.|Chỉ dùng dữ liệu nhúng.|Solo datos integrados.|Apenas dados incorporados.|仅支持内嵌数据。
Too many parts or images for Lite.|Trop de pièces ou d’images.|部品または画像が多すぎます。|부품 또는 이미지가 너무 많습니다.|Quá nhiều bộ phận hoặc ảnh.|Demasiadas piezas o imágenes.|Muitas peças ou imagens.|部件或图片过多。
Apply transforms and remove existing rigs or instances.|Appliquez les transformations, retirez squelettes et instances.|変換を適用しリグやインスタンスを削除してください。|변환을 적용하고 리그와 인스턴스를 제거하세요.|Áp dụng biến đổi và bỏ khung xương hoặc bản thể hiện.|Aplica transformaciones y elimina esqueletos o instancias.|Aplique transformações e remova rigs ou instâncias.|应用变换并移除骨架或实例。
Use standard float positions.|Positions flottantes standard requises.|標準の浮動小数点座標を使用。|표준 실수 좌표를 사용하세요.|Dùng tọa độ dấu phẩy động chuẩn.|Usa coordenadas de coma flotante estándar.|Use coordenadas de ponto flutuante padrão.|请使用标准浮点坐标。
Neutral|Neutre|無表情|무표정|Trung tính|Neutro|Neutro|自然
Friendly|Amical|親しみ|친근함|Thân thiện|Amistoso|Amigável|友好
Happy|Joyeux|喜び|행복|Vui vẻ|Feliz|Feliz|开心
Curious|Curieux|好奇心|호기심|Tò mò|Curioso|Curioso|好奇
Surprised|Surpris|驚き|놀람|Ngạc nhiên|Sorpresa|Surpresa|惊讶
Neck girth|Tour de cou|首周り|목둘레|Vòng cổ|Contorno de cuello|Circunferência do pescoço|颈围
Neck length|Longueur du cou|首の長さ|목 길이|Chiều dài cổ|Largo de cuello|Comprimento do pescoço|颈长
Shoulder width|Largeur des épaules|肩幅|어깨너비|Rộng vai|Ancho de hombros|Largura dos ombros|肩宽
Shoulder muscle|Muscles des épaules|肩の筋肉|어깨 근육|Cơ vai|Músculo de hombros|Músculo dos ombros|肩部肌肉
Chest width|Largeur du thorax|胸幅|가슴 너비|Rộng ngực|Ancho del pecho|Largura do peito|胸宽
Chest depth|Épaisseur du thorax|胸の厚み|가슴 두께|Độ dày ngực|Fondo del pecho|Profundidade do peito|胸厚
Torso length|Longueur du torse|胴の長さ|몸통 길이|Chiều dài thân|Largo de torso|Comprimento do tronco|躯干长度
Bust height|Hauteur de poitrine|バスト位置|가슴 높이|Độ cao ngực|Altura del busto|Altura do busto|胸部高度
Bust spacing|Écart de poitrine|バスト間隔|가슴 간격|Khoảng cách ngực|Separación de busto|Espaçamento do busto|胸距
Chest muscle|Pectoraux|胸筋|가슴 근육|Cơ ngực|Pectorales|Peitorais|胸肌
Back width|Largeur du dos|背幅|등 너비|Rộng lưng|Ancho de espalda|Largura das costas|背宽
Torso taper|Torse en V|胴の絞り|상체 경사|Độ thuôn thân|Torso en V|Tronco em V|躯干收窄
Waist|Tour de taille|ウエスト|허리|Eo|Cintura|Cintura|腰围
Abdomen|Ventre|腹部|복부|Bụng|Abdomen|Abdômen|腹部
Hip width|Largeur des hanches|腰幅|골반 너비|Rộng hông|Ancho de cadera|Largura do quadril|胯宽
Hip depth|Épaisseur des hanches|腰の厚み|골반 두께|Độ dày hông|Fondo de cadera|Profundidade do quadril|胯厚
Seat volume|Volume des fesses|ヒップの大きさ|엉덩이 크기|Kích thước mông|Volumen de glúteos|Volume dos glúteos|臀部大小
Upper arm length|Longueur du bras|上腕長|위팔 길이|Dài bắp tay|Largo del brazo|Comprimento do braço|上臂长度
Forearm length|Longueur de l’avant-bras|前腕長|아래팔 길이|Dài cẳng tay|Largo del antebrazo|Comprimento do antebraço|前臂长度
Upper arm girth|Tour de bras|上腕周り|위팔 둘레|Vòng bắp tay|Contorno de brazo|Circunferência do braço|上臂围
Forearm girth|Tour d’avant-bras|前腕周り|아래팔 둘레|Vòng cẳng tay|Contorno del antebrazo|Circunferência do antebraço|前臂围
Hand size|Taille des mains|手の大きさ|손 크기|Cỡ bàn tay|Tamaño de mano|Tamanho da mão|手掌大小
Finger length|Longueur des doigts|指の長さ|손가락 길이|Dài ngón tay|Largo de dedos|Comprimento dos dedos|手指长度
Thigh length|Longueur de cuisse|太ももの長さ|허벅지 길이|Dài đùi|Largo del muslo|Comprimento da coxa|大腿长度
Shin length|Longueur du tibia|すねの長さ|정강이 길이|Dài cẳng chân|Largo de tibia|Comprimento da canela|小腿长度
Thigh girth|Tour de cuisse|太もも周り|허벅지 둘레|Vòng đùi|Contorno de muslo|Circunferência da coxa|大腿围
Calf|Mollet|ふくらはぎ|종아리|Bắp chân|Pantorrilla|Panturrilha|小腿肚
Ankle|Cheville|足首|발목|Cổ chân|Tobillo|Tornozelo|脚踝
Foot width|Largeur du pied|足幅|발 너비|Rộng bàn chân|Ancho del pie|Largura do pé|脚宽
Foot length|Longueur du pied|足長|발 길이|Dài bàn chân|Largo del pie|Comprimento do pé|脚长
Short crop|Coupe courte|ショート|짧은 머리|Tóc ngắn|Corte corto|Corte curto|短发
Slicked back|Plaqué en arrière|オールバック|올백|Vuốt ngược|Hacia atrás|Penteado para trás|背头
Tee & straight jeans|T-shirt et jean droit|Tシャツとジーンズ|티셔츠와 청바지|Áo thun và quần jean|Camiseta y vaqueros|Camiseta e jeans|T恤和直筒牛仔裤
Jersey & sport shorts|Maillot et short de sport|ユニフォームと短パン|유니폼과 운동 반바지|Áo và quần đùi thể thao|Camiseta y pantalón deportivo|Camisa e short esportivo|球衣和运动短裤
Drag to turn · Pinch to zoom.|Glissez pour tourner · Pincez pour zoomer.|ドラッグで回転・ピンチでズーム。|드래그로 회전 · 두 손가락으로 확대.|Kéo để xoay · Chụm ngón tay để thu phóng.|Arrastra para girar · Pellizca para ampliar.|Arraste para girar · Pinça para ampliar.|拖动旋转 · 双指缩放。
Drag to turn · Space plays.|Glissez pour tourner · Espace pour lire.|ドラッグで回転・スペースで再生。|드래그로 회전 · 스페이스로 재생.|Kéo để xoay · Phím cách để phát.|Arrastra para girar · Espacio para reproducir.|Arraste para girar · Espaço para reproduzir.|拖动旋转 · 空格播放。
Choose static GLB|Choisir un GLB statique|静止GLBを選択|정적 GLB 선택|Chọn GLB tĩnh|Elegir GLB estático|Escolher GLB estático|选择静态 GLB
Show original face|Voir le visage initial|元の顔を表示|원래 얼굴 보기|Xem mặt gốc|Ver cara original|Ver rosto original|显示原始脸型
Use estimated colors|Utiliser les couleurs estimées|推定色を使用|추정 색상 사용|Dùng màu ước tính|Usar colores estimados|Usar cores estimadas|使用估计颜色
Auto|Auto|自動|자동|Tự động|Auto|Auto|自动
Manual · 5 points|Manuel · 5 points|手動・5点|수동 · 5점|Thủ công · 5 điểm|Manual · 5 puntos|Manual · 5 pontos|手动 · 5点
Detecting on this device…|Détection sur cet appareil…|端末で検出中…|기기에서 감지 중…|Đang nhận diện trên thiết bị…|Detectando en el dispositivo…|Detectando no dispositivo…|正在本机检测…
Face detected. Check the points and apply.|Visage détecté. Vérifiez les points et appliquez.|顔を検出。各点を確認し適用してください。|얼굴 감지 완료. 점을 확인하고 적용하세요.|Đã phát hiện mặt. Kiểm tra các điểm rồi áp dụng.|Cara detectada. Revisa los puntos y aplica.|Rosto detectado. Confira os pontos e aplique.|已检测到面部。确认标记后应用。
Open mouth: lip shape and face length skipped.|Bouche ouverte : lèvres et longueur du visage conservées.|口が開いているため唇と顔の長さは維持します。|입이 열려 입술과 얼굴 길이를 유지합니다.|Miệng mở: giữ nguyên môi và chiều dài mặt.|Boca abierta: se conservan los labios y la longitud facial.|Boca aberta: lábios e comprimento facial mantidos.|嘴巴张开：保留唇形和脸长。
Detector unavailable. Mark five points instead.|Détection indisponible. Marquez cinq points.|検出不可。5点を指定してください。|감지 불가. 다섯 점을 표시하세요.|Không thể tự động nhận diện. Hãy đánh dấu 5 điểm.|Detector no disponible. Marca cinco puntos.|Detector indisponível. Marque cinco pontos.|检测器不可用，请手动标记五点。
Use a photo of one person or mark five points.|Une seule personne ou marquez cinq points.|1人の写真を選ぶか5点を指定してください。|한 명의 사진을 쓰거나 다섯 점을 표시하세요.|Chọn ảnh một người hoặc đánh dấu 5 điểm.|Usa una foto individual o marca cinco puntos.|Use uma foto individual ou marque cinco pontos.|使用单人照或标记五点。
Use a closer, straight-on photo with open eyes or mark five points.|Choisissez un gros plan de face, yeux ouverts, ou marquez cinq points.|目を開けた正面の近影を使うか5点を指定してください。|눈을 뜬 정면 사진을 가깝게 찍거나 다섯 점을 표시하세요.|Dùng ảnh cận mặt chính diện, mở mắt hoặc đánh dấu 5 điểm.|Usa un primer plano frontal con ojos abiertos o marca cinco puntos.|Use um retrato de frente com olhos abertos ou marque cinco pontos.|使用睁眼的正面近照或标记五点。
Left pupil (your left)|Pupille à votre gauche|画面左の瞳孔|화면 왼쪽 동공|Đồng tử bên trái màn hình|Pupila a tu izquierda|Pupila à sua esquerda|画面左侧瞳孔
Right pupil|Pupille droite|右の瞳孔|오른쪽 동공|Đồng tử phải|Pupila derecha|Pupila direita|右侧瞳孔
Left outer cheek below the eye|Bord gauche de la joue sous l’œil|左目の下の頬の外側|왼쪽 눈 아래 볼 가장자리|Viền má trái dưới mắt|Borde de mejilla izquierda bajo el ojo|Borda da bochecha esquerda abaixo do olho|左眼下方脸颊外缘
Right outer cheek at the same height|Bord droit à la même hauteur|同じ高さの右頬の外側|같은 높이의 오른쪽 볼 가장자리|Viền má phải cùng độ cao|Mejilla derecha a la misma altura|Bochecha direita na mesma altura|同高度右脸颊外缘
Bottom of chin|Bas du menton|顎の下端|턱 끝|Đáy cằm|Base de la barbilla|Base do queixo|下巴底端
Face shape|Forme du visage|顔の形|얼굴형|Hình dáng mặt|Forma del rostro|Formato do rosto|脸型
Face width|Largeur du visage|顔幅|얼굴 너비|Chiều rộng mặt|Ancho del rostro|Largura do rosto|脸宽
Face length|Longueur du visage|顔の長さ|얼굴 길이|Chiều dài mặt|Largo del rostro|Comprimento do rosto|脸长
Jaw width|Largeur de la mâchoire|顎幅|턱 너비|Chiều rộng hàm|Ancho de mandíbula|Largura da mandíbula|下颌宽度
Nose width|Largeur du nez|鼻幅|코 너비|Chiều rộng mũi|Ancho de nariz|Largura do nariz|鼻宽
Mouth width|Largeur de la bouche|口幅|입 너비|Chiều rộng miệng|Ancho de boca|Largura da boca|嘴宽
Eye width|Largeur des yeux|目幅|눈 너비|Chiều rộng mắt|Ancho de ojos|Largura dos olhos|眼宽
Brow height|Hauteur des sourcils|眉の高さ|눈썹 높이|Độ cao lông mày|Altura de cejas|Altura das sobrancelhas|眉高
Lip fullness|Épaisseur des lèvres|唇の厚み|입술 두께|Độ dày môi|Grosor de labios|Espessura dos lábios|唇厚
Photo poses|Poses photo|撮影ポーズ|사진 포즈|Tạo dáng|Poses para fotos|Poses para fotos|拍照姿势
Relaxed|Détente|リラックス|편안하게|Thư giãn|Relajado|Relaxado|放松
Greeting|Salut|手を振る|인사|Chào hỏi|Saludo|Saudação|招手
Mid-stride|En marche|歩く姿|걷는 모습|Sải bước|Caminando|Caminhando|迈步
Seated portrait|Portrait assis|座り姿|앉은 모습|Ngồi|Retrato sentado|Retrato sentado|坐姿
Dance pose|Pose de danse|ダンスポーズ|댄스 포즈|Dáng nhảy|Pose de baile|Pose de dança|舞姿
Looking around|Regard de côté|見回す|둘러보기|Nhìn quanh|Mirar alrededor|Olhar ao redor|环顾
Photo desk|Atelier photo|撮影|사진 도구|Góc chụp ảnh|Estudio de fotos|Estúdio de fotos|摄影台
Transparent PNG|PNG transparent|透過PNG|투명 PNG|PNG nền trong|PNG transparente|PNG transparente|透明 PNG
5 angles · PNG|5 angles · PNG|5方向・PNG|5개 각도 · PNG|5 góc · PNG|5 ángulos · PNG|5 ângulos · PNG|5 个角度 · PNG
Saved on this device|Sur cet appareil|端末内の保存データ|이 기기에 저장|Lưu trên thiết bị|En este dispositivo|Neste dispositivo|本机存档
Save|Sauver|保存|저장|Lưu|Guardar|Salvar|保存
Open|Ouvrir|開く|열기|Mở|Abrir|Abrir|打开
Delete|Supprimer|削除|삭제|Xóa|Eliminar|Excluir|删除
Project name|Nom du projet|プロジェクト名|프로젝트 이름|Tên dự án|Nombre del proyecto|Nome do projeto|项目名
Preview speed|Vitesse de lecture|再生速度|미리보기 속도|Tốc độ xem|Velocidad de vista previa|Velocidade da prévia|预览速度
Previous frame|Image précédente|前のフレーム|이전 프레임|Khung trước|Fotograma anterior|Quadro anterior|上一帧
Next frame|Image suivante|次のフレーム|다음 프레임|Khung sau|Fotograma siguiente|Próximo quadro|下一帧
Pose paused. Save a PNG in Scene.|Pose figée. Enregistrez un PNG dans Scène.|シーンからPNGを保存できます。|장면에서 PNG로 저장하세요.|Đã dừng tạo dáng. Lưu PNG ở mục Cảnh.|Pose en pausa. Guarda un PNG en Escena.|Pose pausada. Salve um PNG em Cena.|已暂停。请在场景中保存 PNG。
Project saved on this device.|Projet enregistré sur cet appareil.|端末に保存しました。|이 기기에 저장했습니다.|Đã lưu dự án trên thiết bị.|Proyecto guardado aquí.|Projeto salvo neste dispositivo.|项目已保存在本机。
Viewport PNG|PNG de la vue|表示をPNG保存|화면 PNG|PNG khung nhìn|PNG de vista|PNG da tela|视图 PNG
5 portraits · PNG|5 portraits · PNG|顔5方向・PNG|얼굴 5컷 · PNG|5 ảnh mặt · PNG|5 retratos · PNG|5 retratos · PNG|5 张肖像 · PNG
Full view|Plein écran|大きく表示|크게 보기|Xem toàn màn|Vista completa|Tela cheia|全屏查看
Copy link|Copier le lien|リンクをコピー|링크 복사|Chép liên kết|Copiar enlace|Copiar link|复制链接
Choose a character|Choisissez un personnage|キャラクターを選ぶ|캐릭터 선택|Chọn nhân vật|Elige un personaje|Escolha um personagem|选择角色
Face from a photo|Visage à partir d’une photo|写真から顔を作る|사진으로 얼굴 만들기|Tạo mặt từ ảnh|Cara desde una foto|Rosto a partir de foto|用照片制作脸部
Rig your model|Animer votre modèle|自分のモデルに骨格を追加|내 모델에 뼈대 넣기|Gắn khung xương|Añadir esqueleto|Adicionar esqueleto|为模型添加骨架
Turn one portrait into a 3D head|Transformer un portrait en tête 3D|正面写真1枚から3Dの頭部を作ります|인물 사진 한 장으로 3D 머리를 만듭니다|Biến một ảnh chân dung thành đầu 3D|Convierte un retrato en una cabeza 3D|Transforme um retrato em uma cabeça 3D|将一张人像变成 3D 头部
Add a moving skeleton to your own GLB file|Ajouter un squelette animable à votre fichier GLB|手持ちのGLBに動く骨格を追加します|내 GLB 파일에 움직이는 뼈대를 추가합니다|Thêm khung xương chuyển động vào tệp GLB của bạn|Añade un esqueleto animable a tu archivo GLB|Adicione um esqueleto animável ao seu arquivo GLB|为您的 GLB 文件添加可动骨架
Mark five points on a portrait to adjust this face|Placez cinq points sur un portrait pour ajuster ce visage|写真に5点を付けて顔の形を合わせます|사진에 다섯 점을 찍어 이 얼굴을 맞춥니다|Đánh dấu năm điểm trên ảnh để chỉnh khuôn mặt này|Marca cinco puntos en un retrato para ajustar esta cara|Marque cinco pontos em um retrato para ajustar este rosto|在人像上标出五个点来调整此脸型
Walk in the park with this character|Se promener au parc avec ce personnage|このキャラクターで公園を歩く|이 캐릭터로 공원 산책하기|Đi dạo công viên cùng nhân vật này|Pasea por el parque con este personaje|Passeie no parque com este personagem|和这个角色一起逛公园
Watch finished examples|Voir des exemples terminés|完成例を見る|완성된 예시 보기|Xem các ví dụ hoàn chỉnh|Ver ejemplos terminados|Ver exemplos prontos|观看成品示例
Show two characters side by side|Afficher deux personnages côte à côte|2人を並べて表示|두 캐릭터를 나란히 보기|Xem hai nhân vật cạnh nhau|Mostrar dos personajes juntos|Mostrar dois personagens lado a lado|并排显示两个角色
Character. Drag to orbit, scroll or pinch to zoom.|Personnage. Faites glisser pour tourner, défilez ou pincez pour zoomer.|キャラクター。ドラッグで回転、スクロールかピンチで拡大。|캐릭터. 드래그하여 회전, 스크롤이나 두 손가락으로 확대.|Nhân vật. Kéo để xoay, cuộn hoặc chụm để thu phóng.|Personaje. Arrastra para girar, desplaza o pellizca para ampliar.|Personagem. Arraste para girar, role ou faça pinça para ampliar.|角色。拖动旋转，滚动或双指缩放。
Rendered fallback|Images de secours|画像で表示中|이미지로 표시 중|Ảnh thay thế|Imagen de respaldo|Imagem alternativa|备用图像
The live character could not load.|Le personnage 3D n’a pas pu se charger.|3Dキャラクターを読み込めませんでした。|3D 캐릭터를 불러오지 못했습니다.|Không tải được nhân vật 3D.|No se pudo cargar el personaje 3D.|Não foi possível carregar o personagem 3D.|无法加载 3D 角色。
Compare A06 and A08 →|Comparer A06 et A08 →|A06とA08を比較 →|A06과 A08 비교 →|So sánh A06 và A08 →|Comparar A06 y A08 →|Comparar A06 e A08 →|对比 A06 和 A08 →
Colors|Couleurs|色|색상|Màu sắc|Colores|Cores|颜色
Body mode|Mode du corps|ボディモード|바디 모드|Chế độ cơ thể|Modo de cuerpo|Modo do corpo|身体模式
Human|Humain|人間|사람|Người|Humano|Humano|真人
Android|Androïde|アンドロイド|안드로이드|Người máy|Androide|Androide|机器人
White Clay|Argile blanche|白いクレイ|화이트 클레이|Đất sét trắng|Arcilla blanca|Argila branca|白色黏土
Robot panels on the same skeleton. Face, hair, motion and songs stay the same.|Panneaux de robot sur le même squelette. Visage, cheveux, mouvements et chansons restent identiques.|同じ骨格にロボットのパネルを付けます。顔・髪・動き・歌はそのままです。|같은 골격에 로봇 패널을 입힙니다. 얼굴, 머리, 동작, 노래는 그대로입니다.|Vỏ robot trên cùng một bộ xương. Khuôn mặt, tóc, động tác và bài hát giữ nguyên.|Paneles de robot sobre el mismo esqueleto. La cara, el pelo, el movimiento y las canciones no cambian.|Painéis de robô no mesmo esqueleto. Rosto, cabelo, movimento e músicas continuam iguais.|同一副骨骼上的机器人外壳。脸、头发、动作和歌曲保持不变。
A smooth, plain figure on the same skeleton. Face, hair, motion and songs stay the same.|Une silhouette lisse et neutre sur le même squelette. Visage, cheveux, mouvements et chansons restent identiques.|同じ骨格に、なめらかで無地の体を付けます。顔・髪・動き・歌はそのままです。|같은 골격에 매끈하고 단순한 몸을 입힙니다. 얼굴, 머리, 동작, 노래는 그대로입니다.|Hình thể trơn, đơn giản trên cùng một bộ xương. Khuôn mặt, tóc, động tác và bài hát giữ nguyên.|Una figura lisa y neutra sobre el mismo esqueleto. La cara, el pelo, el movimiento y las canciones no cambian.|Uma figura lisa e neutra no mesmo esqueleto. Rosto, cabelo, movimento e músicas continuam iguais.|同一副骨骼上的光滑素净人形。脸、头发、动作和歌曲保持不变。
This body hides clothes. Your outfit is kept for Human.|Ce corps masque les vêtements. Votre tenue est conservée pour le corps humain.|このボディでは服が隠れます。服装は人間用に保存されています。|이 바디는 옷을 가립니다. 의상은 사람 모드에 그대로 남아 있습니다.|Cơ thể này che trang phục. Trang phục của bạn được giữ lại cho chế độ Người.|Este cuerpo oculta la ropa. Tu ropa se conserva para el modo humano.|Este corpo esconde as roupas. Sua roupa fica guardada para o modo humano.|此身体会隐藏服装。您的服装会为真人模式保留。
Dimmed sliders barely change the Android panels. Their values are kept.|Les curseurs grisés modifient à peine les panneaux. Leurs valeurs sont conservées.|薄い表示のスライダーはパネルをほとんど変えません。値は保存されています。|흐리게 표시된 슬라이더는 패널을 거의 바꾸지 않습니다. 값은 유지됩니다.|Thanh trượt mờ gần như không làm đổi vỏ robot. Giá trị vẫn được giữ.|Los controles atenuados apenas cambian los paneles. Sus valores se conservan.|Os controles esmaecidos quase não mudam os painéis. Os valores são mantidos.|变暗的滑块几乎不影响外壳，其数值会保留。
Changing the body…|Changement de corps…|ボディを切り替え中…|바디를 바꾸는 중…|Đang đổi cơ thể…|Cambiando el cuerpo…|Trocando o corpo…|正在切换身体…
Wait until the character is ready.|Attendez que le personnage soit prêt.|キャラクターの準備ができるまでお待ちください。|캐릭터가 준비될 때까지 기다려 주세요.|Hãy đợi đến khi nhân vật sẵn sàng.|Espera a que el personaje esté listo.|Aguarde até o personagem ficar pronto.|请等待角色准备就绪。
Stopped. The body stays as it was.|Arrêté. Le corps reste inchangé.|中止しました。ボディは元のままです。|중단했습니다. 바디는 그대로입니다.|Đã dừng. Cơ thể vẫn giữ nguyên.|Detenido. El cuerpo sigue igual.|Interrompido. O corpo continua igual.|已停止。身体保持不变。
Body changed.|Corps modifié.|ボディを切り替えました。|바디를 바꿨습니다.|Đã đổi cơ thể.|Cuerpo cambiado.|Corpo alterado.|身体已切换。
Could not load the Android body. Choose it again in Body.|Impossible de charger le corps androïde. Choisissez-le à nouveau dans Corps.|アンドロイドのボディを読み込めませんでした。「体型」でもう一度選んでください。|안드로이드 바디를 불러오지 못했습니다. 체형에서 다시 선택하세요.|Không tải được cơ thể người máy. Hãy chọn lại trong mục Cơ thể.|No se pudo cargar el cuerpo androide. Elígelo de nuevo en Cuerpo.|Não foi possível carregar o corpo androide. Escolha-o de novo em Corpo.|无法加载机器人身体。请在“身体”中重新选择。
Could not load the White Clay body. Choose it again in Body.|Impossible de charger le corps en argile blanche. Choisissez-le à nouveau dans Corps.|白いクレイのボディを読み込めませんでした。「体型」でもう一度選んでください。|화이트 클레이 바디를 불러오지 못했습니다. 체형에서 다시 선택하세요.|Không tải được cơ thể đất sét trắng. Hãy chọn lại trong mục Cơ thể.|No se pudo cargar el cuerpo de arcilla blanca. Elígelo de nuevo en Cuerpo.|Não foi possível carregar o corpo de argila branca. Escolha-o de novo em Corpo.|无法加载白色黏土身体。请在“身体”中重新选择。
Body type|Morphologie|体型タイプ|체형 유형|Kiểu dáng người|Tipo de cuerpo|Tipo de corpo|体型类型
Relative levels, not bra sizes.|Niveaux relatifs, pas des tailles de soutien-gorge.|相対的な段階で、下着のサイズではありません。|상대적인 단계이며 브라 사이즈가 아닙니다.|Các mức tương đối, không phải cỡ áo ngực.|Niveles relativos, no tallas de sujetador.|Níveis relativos, não tamanhos de sutiã.|仅为相对级别，并非内衣尺码。
Fine-tune|Ajuster en détail|細かく調整|세부 조정|Tinh chỉnh|Ajuste fino|Ajuste fino|细节调整
Show original|Voir l’original|元の体型を表示|원본 보기|Xem bản gốc|Ver original|Ver original|显示原始
Actions|Actions|動作|동작|Hành động|Acciones|Ações|动作
Salsa|Salsa|サルサ|살사|Salsa|Salsa|Salsa|萨尔萨舞
Charleston|Charleston|チャールストン|찰스턴|Charleston|Charlestón|Charleston|查尔斯顿舞
Lindy hop|Lindy hop|リンディホップ|린디 합|Lindy hop|Lindy hop|Lindy hop|林迪舞
Indian dance|Danse indienne|インド舞踊|인도 춤|Múa Ấn Độ|Danza india|Dança indiana|印度舞
Indian stage dance|Danse indienne de scène|インド舞台舞踊|인도 무대 춤|Múa Ấn Độ sân khấu|Danza india escénica|Dança indiana de palco|印度舞台舞
Modern dance|Danse moderne|モダンダンス|현대 무용|Múa hiện đại|Danza moderna|Dança moderna|现代舞
Spinning crescent kick|Coup de pied en croissant retourné|回転三日月蹴り|회전 반달차기|Đá lưỡi liềm xoay|Patada creciente con giro|Chute crescente giratório|旋身月牙踢
Capoeira kick|Coup de pied de capoeira|カポエイラの蹴り|카포에라 발차기|Đá capoeira|Patada de capoeira|Chute de capoeira|卡波耶拉踢
Jump kick|Coup de pied sauté|飛び蹴り|점프 차기|Đá bay|Patada con salto|Chute com salto|跳踢
Flying kick|Coup de pied volant|空中回し蹴り|공중 회전차기|Đá xoay trên không|Patada voladora|Voadora|飞踢
Jumping spin kick|Coup de pied sauté retourné|跳び後ろ回し蹴り|점프 뒤돌려차기|Nhảy đá xoay|Patada giratoria con salto|Chute giratório com salto|跳转踢
Fight combo|Enchaînement de combat|格闘コンボ|격투 콤보|Liên hoàn chiến đấu|Combo de combate|Combo de luta|格斗连招
Boxing combo|Enchaînement de boxe|ボクシングコンボ|복싱 콤보|Liên hoàn quyền Anh|Combo de boxeo|Combo de boxe|拳击连招
Flips and jumps|Saltos et sauts|宙返りとジャンプ|공중제비와 점프|Nhào lộn và nhảy|Volteretas y saltos|Mortais e saltos|空翻与跳跃
Backflip|Salto arrière|バク宙|백플립|Lộn ngược ra sau|Mortal hacia atrás|Mortal para trás|后空翻
Cartwheel and backflip|Roue et salto arrière|側転からバク宙|옆돌기와 백플립|Nhào lộn ngang và lộn ngược|Rueda y mortal hacia atrás|Estrela e mortal para trás|侧手翻接后空翻
Kick flip|Salto avec coup de pied|蹴り宙返り|킥 플립|Lộn đá|Voltereta con patada|Mortal com chute|踢腿空翻
Jump twist|Saut vrillé|ひねりジャンプ|비틀어 뛰기|Nhảy xoắn người|Salto con giro|Salto com giro|转体跳
Sword moves|Mouvements d’épée|剣の動き|검 동작|Động tác kiếm|Movimientos de espada|Movimentos de espada|剑术动作
Guard and cut|Garde et coupe|構えと斬り|방어와 베기|Thủ và chém|Guardia y corte|Guarda e corte|防守与劈砍
Attack|Attaque|攻撃|공격|Tấn công|Ataque|Ataque|进攻
Lunge|Fente|踏み込み突き|찌르기|Lao tới đâm|Estocada|Estocada|突刺
In the hand|Dans la main|手に持つもの|손에 든 것|Cầm trên tay|En la mano|Na mão|手持物品
None|Rien|なし|없음|Không có|Nada|Nada|无
Knife|Couteau|ナイフ|칼|Dao|Cuchillo|Faca|刀
Sword|Épée|剣|검|Kiếm|Espada|Espada|剑
Spear|Lance|槍|창|Giáo|Lanza|Lança|长矛
Two people|Deux personnes|二人の動き|두 사람|Hai người|Dos personas|Duas pessoas|双人动作
Two people together.|Deux personnes ensemble.|二人の動きです。|두 사람의 동작입니다.|Động tác hai người.|Dos personas juntas.|Duas pessoas juntas.|双人动作。
Handshake|Poignée de main|握手|악수|Bắt tay|Apretón de manos|Aperto de mão|握手
High five|Tope là|ハイタッチ|하이파이브|Đập tay|Choca esos cinco|Toca aqui|击掌
Conversation|Conversation|会話|대화|Trò chuyện|Conversación|Conversa|交谈
Argument|Dispute|口げんか|말다툼|Cãi nhau|Discusión|Discussão|争吵
Comfort|Réconfort|慰める|위로|An ủi|Consuelo|Consolo|安慰
Protect|Protection|かばう|감싸기|Che chở|Protección|Proteção|保护
Pull by the hand|Tirer par la main|手を引っぱる|손 잡아당기기|Kéo tay|Tirar de la mano|Puxar pela mão|拉手
Spin together|Tourner ensemble|一緒に回る|함께 돌기|Xoay cùng nhau|Girar juntos|Girar juntos|一起旋转
Salsa for two|Salsa à deux|二人のサルサ|둘이 추는 살사|Salsa đôi|Salsa en pareja|Salsa a dois|双人萨尔萨
Sparring|Entraînement au combat|組手|대련|Đấu tập|Combate de práctica|Luta de treino|对练
Boxing match|Match de boxe|ボクシングの試合|복싱 경기|Trận quyền Anh|Combate de boxeo|Luta de boxe|拳击赛
Sword duel|Duel à l’épée|剣の決闘|검 결투|Đấu kiếm|Duelo de espadas|Duelo de espadas|剑术对决
Hand signs|Signes de la main|ハンドサイン|손동작|Cử chỉ tay|Gestos con las manos|Gestos com as mãos|手势
Thumbs up|Pouce levé|いいね|엄지척|Giơ ngón cái|Pulgar arriba|Polegar para cima|点赞
Peace sign|Signe de la paix|ピース|브이|Chữ V|Paz|Paz e amor|比耶
OK sign|Signe OK|OKサイン|오케이|Dấu OK|Señal de OK|Sinal de OK|OK手势
Finger heart|Cœur avec les doigts|指ハート|손가락 하트|Tim ngón tay|Corazón con los dedos|Coração com os dedos|手指比心
Heart with both hands|Cœur avec les mains|両手でハート|양손 하트|Trái tim|Corazón|Coração|双手比心
Clap|Applaudir|拍手|박수|Vỗ tay|Aplaudir|Aplaudir|鼓掌
Thank you|Merci|ありがとう|감사|Cảm ơn|Gracias|Obrigado|谢谢
Point|Montrer du doigt|指さす|가리키기|Chỉ tay|Señalar|Apontar|指
Stop|Stop|ストップ|멈춰|Dừng lại|Alto|Pare|停
Come here|Viens ici|おいで|이리 와|Lại đây|Ven aquí|Venha cá|过来
Take it easy|Du calme|落ち着いて|진정해|Bình tĩnh|Calma|Calma|冷静
Count down|Compte à rebours|カウントダウン|카운트다운|Đếm ngược|Cuenta atrás|Contagem regressiva|倒数
Air quotes|Guillemets|引用のしぐさ|따옴표|Ngoặc kép|Comillas|Aspas|引号手势
Call me|Appelle-moi|電話してね|전화해|Gọi cho tôi|Llámame|Me liga|打电话给我
Rock on|Rock|ロック|록|Rock|Rock|Rock|摇滚
Partner|Partenaire|相手|파트너|Bạn diễn|Pareja|Par|搭档
Choose a partner, then a move.|Choisissez un partenaire, puis un mouvement.|相手を選んでから、動きを選びます。|파트너를 고른 다음 동작을 고르세요.|Chọn bạn diễn, rồi chọn động tác.|Elige una pareja y luego un movimiento.|Escolha um par e depois um movimento.|先选搭档，再选动作。
Hug|Étreinte|ハグ|포옹|Ôm|Abrazo|Abraço|拥抱
Long hug|Longue étreinte|長いハグ|긴 포옹|Ôm lâu|Abrazo largo|Abraço longo|长久拥抱
Kiss on the cheek|Baiser sur la joue|頬にキス|볼 뽀뽀|Hôn má|Beso en la mejilla|Beijo na bochecha|亲脸颊
Kiss on the forehead|Baiser sur le front|おでこにキス|이마 키스|Hôn trán|Beso en la frente|Beijo na testa|亲额头
Kiss|Baiser|キス|키스|Hôn|Beso|Beijo|亲吻
Hold hands|Se tenir les mains|手をつなぐ|손잡기|Nắm tay|Tomarse de las manos|Dar as mãos|牵手
Slow dance|Slow|スローダンス|슬로 댄스|Khiêu vũ chậm|Baile lento|Dança lenta|慢舞
Twirl|Tourner sous le bras|くるりと回る|빙글 돌기|Xoay vòng|Giro bajo el brazo|Giro sob o braço|牵手转圈
Photo together|Photo à deux|一緒に写真|함께 사진|Chụp ảnh chung|Foto juntos|Foto juntos|合影
Heart together|Cœur à deux|二人でハート|함께 하트|Cùng làm trái tim|Corazón juntos|Coração juntos|一起比心
Fist bump|Poing contre poing|グータッチ|주먹 인사|Cụng tay|Choque de puños|Soquinho|碰拳
Bow to each other|Se saluer en s’inclinant|お辞儀し合う|서로 인사|Cúi chào nhau|Saludarse con una reverencia|Curvar-se um ao outro|互相鞠躬
Strike effects|Effets de frappe|打撃エフェクト|타격 효과|Hiệu ứng ra đòn|Efectos de golpe|Efeitos de golpe|打击特效
Hair and chest bounce|Mouvement des cheveux et de la poitrine|髪と胸の揺れ|머리카락과 가슴 흔들림|Độ nảy của tóc và ngực|Movimiento del pelo y el pecho|Movimento do cabelo e do peito|头发与胸部摆动
Natural movement|Mouvement naturel|自然な動き|자연스러운 움직임|Chuyển động tự nhiên|Movimiento natural|Movimento natural|自然动作
Adults stand flat on their feet, with relaxed shoulders and a living face. Off shows them as before. Hair, skin and clothes: see Scene, Detail.|Les adultes posent bien les pieds, épaules détendues, visage vivant. Non : comme avant. Cheveux, peau et vêtements : voir Scène, Niveau de détail.|大人は足の裏を床につけて立ち、肩の力が抜け、表情も生き生きします。オフにすると以前の表示です。髪、肌、服は「シーン」の「細かさ」で切り替えます。|어른이 발바닥을 바닥에 붙이고 서며, 어깨의 힘이 빠지고 표정이 살아납니다. 끄면 이전 모습입니다. 머리카락, 피부, 옷은 장면의 세밀도에서 바꿉니다.|Người lớn đặt cả bàn chân xuống sàn, vai thả lỏng, nét mặt có hồn. Tắt để xem như trước. Tóc, da và quần áo: xem Cảnh, Độ chi tiết.|Los adultos apoyan bien los pies, con los hombros relajados y una cara viva. No: como antes. Pelo, piel y ropa: en Escena, Nivel de detalle.|Os adultos apoiam bem os pés, com os ombros relaxados e um rosto vivo. Não: como antes. Cabelo, pele e roupa: em Cena, Nível de detalhe.|成年人脚掌平放地面，肩膀放松，表情生动。关闭后与以前一样。头发、皮肤和衣服请看“场景”的“精细度”。
Feeling|Émotion|感情|감정|Cảm xúc|Emoción|Emoção|情绪
Calm|Calme|穏やか|차분함|Bình thản|Calma|Calma|平静
Laugh|Rire|大笑い|웃음|Cười lớn|Risa|Risada|大笑
Surprise|Surprise|驚き|놀람|Ngạc nhiên|Sorpresa|Surpresa|惊讶
Sad|Triste|悲しい|슬픔|Buồn|Triste|Triste|悲伤
Angry|En colère|怒り|화남|Tức giận|Enfado|Raiva|生气
Disgust|Dégoût|嫌悪|역겨움|Ghê tởm|Asco|Nojo|厌恶
Wink|Clin d’œil|ウインク|윙크|Nháy mắt|Guiño|Piscadela|眨眼
Keyframes of the time bar|Images clés de la barre de temps|時間バーのキーの表情|시간 막대의 키프레임|Khung khóa của thanh thời gian|Fotogramas clave de la barra de tiempo|Quadros-chave da barra de tempo|时间条的关键帧
The face at one moment of the time bar. Moving a slider here ends the feeling at the top.|Le visage à un instant de la barre de temps. Bouger un curseur ici met fin à l’émotion choisie en haut.|時間バーの一瞬の表情です。ここのスライダーを動かすと、上で選んだ感情は終わります。|시간 막대의 한 순간을 위한 표정입니다. 여기 슬라이더를 움직이면 위에서 고른 감정이 끝납니다.|Nét mặt tại một thời điểm trên thanh thời gian. Kéo thanh trượt ở đây thì cảm xúc đã chọn ở trên sẽ kết thúc.|La cara en un momento de la barra de tiempo. Al mover un control aquí termina la emoción elegida arriba.|O rosto em um momento da barra de tempo. Mover um controle aqui encerra a emoção escolhida no topo.|时间条上某一刻的表情。拖动这里的滑块会结束上方选择的情绪。
How strong|Intensité|強さ|세기|Mức độ|Intensidad|Intensidade|强度
For grown-ups, also while they move, talk or sing. Press again, and the time bar leads the face.|Pour les adultes, même en mouvement, en parlant ou en chantant. Appuyez encore pour rendre le visage à la chronologie.|大人の顔に表示され、動き・会話・歌の間も続きます。もう一度押すとタイムラインの表情に戻ります。|어른 얼굴에 나타나며 움직이거나 말하거나 노래할 때도 유지됩니다. 다시 누르면 타임라인의 표정으로 돌아갑니다.|Dành cho người lớn, cả khi cử động, nói hoặc hát. Bấm lại để khuôn mặt theo dòng thời gian.|Para adultos, también al moverse, hablar o cantar. Pulsa otra vez y la línea de tiempo guiará la cara.|Para adultos, também ao se mover, falar ou cantar. Toque de novo para a linha do tempo guiar o rosto.|用于成人，动作、说话或唱歌时也会保持。再按一次，表情交还给时间轴。
Detail|Niveau de détail|細かさ|세밀도|Độ chi tiết|Nivel de detalle|Nível de detalhe|精细度
Light (detail)|Léger|軽い|가볍게|Nhẹ|Ligero|Leve|轻量
Detailed|Détaillé|細かい|세밀하게|Chi tiết|Detallado|Detalhado|精细
Automatic|Automatique|自動|자동|Tự động|Automático|Automático|自动
Fine hair|Cheveux détaillés|細かい髪|세밀한 머리카락|Tóc chi tiết|Pelo detallado|Cabelo detalhado|精细头发
Fine brows and lashes|Sourcils et cils détaillés|細かい眉とまつ毛|세밀한 눈썹과 속눈썹|Lông mày và lông mi chi tiết|Cejas y pestañas detalladas|Sobrancelhas e cílios detalhados|精细眉毛和睫毛
Swinging hair|Cheveux en mouvement|揺れる髪|흔들리는 머리카락|Tóc đung đưa|Pelo con movimiento|Cabelo com movimento|会摆动的头发
Kimono and long coats hang|Kimono et longs manteaux qui tombent|着物と長いコートが垂れる|기모노와 긴 코트가 늘어짐|Kimono và áo khoác dài rủ xuống|Kimono y abrigos largos con caída|Quimono e casacos longos com caimento|和服和长外套自然垂坠
Soft body|Corps souple|やわらかな体|부드러운 몸|Cơ thể mềm mại|Cuerpo suave|Corpo macio|柔软的身体
Quick on every device.|Rapide sur tous les appareils.|どの端末でも速く動きます。|모든 기기에서 빠르게 움직입니다.|Chạy nhanh trên mọi thiết bị.|Rápido en cualquier dispositivo.|Rápido em qualquer aparelho.|在任何设备上都流畅。
Every hair by itself. Long hair, the kimono and long coats hang and swing. Fine skin and nails. For quick devices.|Chaque cheveu est dessiné. Les cheveux longs, le kimono et les longs manteaux tombent et se balancent. La peau et les ongles sont détaillés. Pour les appareils rapides.|髪を一本ずつ表示します。長い髪、着物、長いコートは垂れて揺れます。肌と爪も細かくなります。速い端末向けです。|머리카락을 한 올씩 보여 줍니다. 긴 머리, 기모노, 긴 코트는 늘어져 흔들립니다. 피부와 손톱도 세밀해집니다. 빠른 기기에 알맞습니다.|Hiện từng sợi tóc. Tóc dài, kimono và áo khoác dài rủ xuống và đung đưa. Da và móng tay cũng chi tiết hơn. Dành cho thiết bị nhanh.|Cada pelo por separado. El pelo largo, el kimono y los abrigos largos caen y se mueven. La piel y las uñas son detalladas. Para dispositivos rápidos.|Cada fio por si. O cabelo longo, o quimono e os casacos longos caem e balançam. A pele e as unhas são detalhadas. Para aparelhos rápidos.|逐根显示头发。长发、和服和长外套会下垂和摆动。皮肤和指甲也更精细。适合较快的设备。
Automatic chose Detailed for this device.|Le mode automatique a choisi Détaillé pour cet appareil.|自動で、この端末には「細かい」を選びました。|자동으로 이 기기에 ‘세밀하게’를 골랐습니다.|Chế độ tự động đã chọn Chi tiết cho thiết bị này.|El modo automático eligió Detallado para este dispositivo.|O modo automático escolheu Detalhado para este aparelho.|自动模式为此设备选择了“精细”。
Automatic chose Light for this device.|Le mode automatique a choisi Léger pour cet appareil.|自動で、この端末には「軽い」を選びました。|자동으로 이 기기에 ‘가볍게’를 골랐습니다.|Chế độ tự động đã chọn Nhẹ cho thiết bị này.|El modo automático eligió Ligero para este dispositivo.|O modo automático escolheu Leve para este aparelho.|自动模式为此设备选择了“轻量”。
Automatic is still finding out how quick this device is.|Le mode automatique mesure la rapidité de cet appareil.|自動で、この端末の速さを調べています。|자동으로 이 기기의 속도를 확인하고 있습니다.|Chế độ tự động đang đo tốc độ của thiết bị này.|El modo automático está midiendo la rapidez de este dispositivo.|O modo automático está medindo a rapidez deste aparelho.|自动模式正在检测此设备的速度。
Some details could not be loaded. The usual form is shown.|Certains détails n’ont pas pu être chargés. La forme habituelle est affichée.|一部の細かい表示を読み込めませんでした。通常の表示になっています。|일부 세밀한 표시를 불러오지 못했습니다. 기본 모습으로 보여 줍니다.|Không tải được một số chi tiết. Đang hiện dạng thường.|No se pudieron cargar algunos detalles. Se muestra la forma habitual.|Alguns detalhes não puderam ser carregados. A forma habitual é mostrada.|部分细节无法加载，正在显示普通外观。
Changing the detail…|Changement du niveau de détail…|細かさを切り替え中…|세밀도를 바꾸는 중…|Đang đổi độ chi tiết…|Cambiando el nivel de detalle…|Trocando o nível de detalhe…|正在切换精细度…
Detail changed.|Niveau de détail changé.|細かさを切り替えました。|세밀도를 바꿨습니다.|Đã đổi độ chi tiết.|Nivel de detalle cambiado.|Nível de detalhe trocado.|精细度已切换。
Could not change the detail. Please retry.|Changement impossible. Veuillez réessayer.|細かさを切り替えできませんでした。もう一度お試しください。|세밀도를 바꾸지 못했습니다. 다시 시도하세요.|Không đổi được độ chi tiết. Hãy thử lại.|No se pudo cambiar el nivel de detalle. Inténtalo de nuevo.|Não foi possível trocar o nível de detalhe. Tente de novo.|无法切换精细度，请重试。
The 3D picture stopped. If it does not come back, reload the page.|L’image 3D s’est arrêtée. Si elle ne revient pas, rechargez la page.|3Dの表示が止まりました。戻らないときはページを再読み込みしてください。|3D 화면이 멈췄습니다. 돌아오지 않으면 페이지를 새로고침하세요.|Hình 3D đã dừng. Nếu không hiện lại, hãy tải lại trang.|La imagen 3D se detuvo. Si no vuelve, recarga la página.|A imagem 3D parou. Se ela não voltar, recarregue a página.|3D 画面已停止。如果没有恢复，请重新加载页面。
The 3D picture is back.|L’image 3D est revenue.|3Dの表示が戻りました。|3D 화면이 돌아왔습니다.|Hình 3D đã hiện lại.|La imagen 3D ha vuelto.|A imagem 3D voltou.|3D 画面已恢复。
The 3D picture is back. If it stops again, choose Light under Detail.|L’image 3D est revenue. Si elle s’arrête encore, choisissez Léger sous Niveau de détail.|3Dの表示が戻りました。また止まるときは「細かさ」で「軽い」を選んでください。|3D 화면이 돌아왔습니다. 또 멈추면 ‘세밀도’에서 ‘가볍게’를 고르세요.|Hình 3D đã hiện lại. Nếu lại dừng, hãy chọn Nhẹ ở mục Độ chi tiết.|La imagen 3D ha vuelto. Si se detiene otra vez, elige Ligero en Nivel de detalle.|A imagem 3D voltou. Se parar de novo, escolha Leve em Nível de detalhe.|3D 画面已恢复。如果再次停止，请在“精细度”中选择“轻量”。
People are shown lighter, so that they move smoothly here.|Les personnages sont allégés pour bouger de façon fluide ici.|この端末でなめらかに動くように、軽い表示にしました。|이 기기에서 부드럽게 움직이도록 가볍게 보여 줍니다.|Nhân vật được hiện nhẹ hơn để chuyển động mượt trên máy này.|Las personas se muestran más ligeras para moverse con fluidez aquí.|As pessoas aparecem mais leves para se moverem com fluidez aqui.|为了在此设备上流畅运行，人物已改为轻量显示。
Detail in the file|Détail dans le fichier|ファイルの細かさ|파일의 세밀도|Độ chi tiết trong tệp|Detalle en el archivo|Detalhe no arquivo|文件的精细度
Detailed adds about {0} MB, or {1} MB with all fighting moves.|Détaillé ajoute environ {0} Mo, ou {1} Mo avec tous les mouvements de combat.|「細かい」は約 {0} MB、すべての格闘の動き入りでは約 {1} MB 大きくなります。|‘세밀하게’는 약 {0}MB, 모든 격투 동작을 넣으면 약 {1}MB 더 큽니다.|Chi tiết thêm khoảng {0} MB, hoặc {1} MB khi có mọi động tác chiến đấu.|Detallado añade unos {0} MB, o {1} MB con todos los movimientos de lucha.|Detalhado acrescenta cerca de {0} MB, ou {1} MB com todos os golpes de luta.|“精细”会增加约 {0} MB，包含全部格斗动作时约 {1} MB。
Changing the movement…|Changement du mouvement…|動きを切り替え中…|움직임을 바꾸는 중…|Đang đổi chuyển động…|Cambiando el movimiento…|Trocando o movimento…|正在切换动作…
Natural movement is on.|Le mouvement naturel est activé.|自然な動きをオンにしました。|자연스러운 움직임을 켰습니다.|Đã bật chuyển động tự nhiên.|Movimiento natural activado.|Movimento natural ativado.|已开启自然动作。
Natural movement is off.|Le mouvement naturel est désactivé.|自然な動きをオフにしました。|자연스러운 움직임을 껐습니다.|Đã tắt chuyển động tự nhiên.|Movimiento natural desactivado.|Movimento natural desativado.|已关闭自然动作。
Could not change the movement. Please retry.|Changement impossible. Réessayez.|切り替えできませんでした。もう一度お試しください。|움직임을 바꾸지 못했습니다. 다시 시도하세요.|Không đổi được chuyển động. Hãy thử lại.|No se pudo cambiar el movimiento. Inténtalo de nuevo.|Não foi possível trocar o movimento. Tente de novo.|无法切换动作，请重试。
Natural proportions|Proportions naturelles|自然なバランス|자연스러운 비율|Tỷ lệ tự nhiên|Proporciones naturales|Proporções naturais|自然比例
When you move a slider, others follow a little, as in real people. A slider you have moved stays where you put it, until you choose or open another body.|Quand vous déplacez un curseur, d’autres suivent un peu, comme chez de vraies personnes. Un curseur que vous avez déplacé reste où vous l’avez mis, jusqu’à ce que vous choisissiez ou ouvriez un autre corps.|スライダーを動かすと、実際の人のようにほかのスライダーも少し動きます。自分で動かしたスライダーは、別の体型を選ぶか開くまでその位置に残ります。|슬라이더를 움직이면 실제 사람처럼 다른 슬라이더도 조금 따라 움직입니다. 직접 움직인 슬라이더는 다른 체형을 고르거나 열 때까지 그 자리에 있습니다.|Khi bạn kéo một thanh trượt, các thanh khác đổi theo một chút, như ở người thật. Thanh bạn đã kéo sẽ giữ nguyên vị trí cho đến khi bạn chọn hoặc mở một cơ thể khác.|Al mover un control, otros lo siguen un poco, como en las personas reales. El control que ya moviste se queda donde lo pusiste, hasta que elijas o abras otro cuerpo.|Ao mover um controle, outros acompanham um pouco, como em pessoas reais. O controle que você já moveu fica onde você o deixou, até você escolher ou abrir outro corpo.|移动一个滑块时，其他滑块会像真人一样稍微跟着变化。您移动过的滑块会留在原处，直到您选择或打开另一种体型。
New natural body|Nouveau corps naturel|新しい自然な体型|새로운 자연스러운 체형|Tạo cơ thể tự nhiên mới|Nuevo cuerpo natural|Novo corpo natural|新的自然体型
Each tap makes another body near this character. Muscle, bust, face and clothes stay as they are.|Chaque appui crée un autre corps proche de ce personnage. Les muscles, la poitrine, le visage et les vêtements ne changent pas.|押すたびに、このキャラクターに近い別の体型になります。筋肉、胸、顔、服はそのままです。|누를 때마다 이 캐릭터와 비슷한 다른 체형을 만듭니다. 근육, 가슴, 얼굴, 옷은 그대로입니다.|Mỗi lần nhấn tạo một cơ thể khác gần với nhân vật này. Cơ bắp, ngực, khuôn mặt và quần áo giữ nguyên.|Cada toque crea otro cuerpo parecido al de este personaje. Los músculos, el pecho, la cara y la ropa no cambian.|Cada toque cria outro corpo próximo ao deste personagem. Músculos, busto, rosto e roupas continuam iguais.|每按一次都会生成与该角色相近的另一种体型。肌肉、胸部、脸和衣服保持不变。
New body. Undo brings back the previous one.|Nouveau corps. Annuler rétablit le précédent.|新しい体型です。元に戻すで前の体型に戻ります。|새 체형입니다. 실행 취소로 이전 체형으로 돌아갑니다.|Cơ thể mới. Hoàn tác để trở về cơ thể trước.|Cuerpo nuevo. Deshacer recupera el anterior.|Corpo novo. Desfazer traz o anterior de volta.|新体型。撤销可恢复之前的体型。
On|Oui|オン|켬|Bật|Sí|Sim|开
Off|Non|オフ|끔|Tắt|No|Não|关
Extra|Plus fort|強め|강하게|Mạnh hơn|Más|Mais|加强
Super|Très fort|最強|아주 강하게|Siêu mạnh|Súper|Super|超强
Fighting|Combat|格闘|격투|Chiến đấu|Combate|Luta|格斗
Guard|Garde|構え|가드 자세|Thủ thế|Guardia|Guarda|格斗架势
Jab|Jab|ジャブ|잽|Đấm thẳng tay trước|Jab|Jab|刺拳
Cross punch|Direct arrière|クロス|크로스|Đấm thẳng tay sau|Cruzado|Direto|后手直拳
Hook punch|Crochet|フック|훅|Đấm móc|Gancho|Gancho|勾拳
Left hook|Crochet gauche|左フック|레프트 훅|Đấm móc trái|Gancho izquierdo|Gancho esquerdo|左勾拳
Uppercut|Uppercut|アッパー|어퍼컷|Đấm móc lên|Uppercut|Uppercut|上勾拳
Backfist|Revers du poing|裏拳|백피스트|Đấm lưng nắm tay|Puño invertido|Soco de costas|背拳
Front kick|Coup de pied avant|前蹴り|앞차기|Đá trước|Patada frontal|Chute frontal|前踢
Side kick|Coup de pied latéral|横蹴り|옆차기|Đá ngang|Patada lateral|Chute lateral|侧踢
Roundhouse kick|Coup de pied circulaire|回し蹴り|돌려차기|Đá vòng cầu|Patada circular|Chute circular|回旋踢
Spin kick|Coup de pied retourné|後ろ回し蹴り|뒤돌려차기|Đá xoay|Patada giratoria|Chute giratório|转身踢
Axe kick|Coup de pied marteau|かかと落とし|내려차기|Đá chẻ|Patada de hacha|Chute machado|下劈腿
Double kick|Double coup de pied|二段蹴り|두 번 차기|Đá đôi|Doble patada|Chute duplo|双踢
Block|Parade|ガード|막기|Đỡ đòn|Bloqueo|Bloqueio|格挡
Dodge left|Esquive à gauche|左にかわす|왼쪽으로 피하기|Né trái|Esquivar a la izquierda|Esquivar à esquerda|向左闪避
Dodge right|Esquive à droite|右にかわす|오른쪽으로 피하기|Né phải|Esquivar a la derecha|Esquivar à direita|向右闪避
Duck|Se baisser|しゃがむ|숙이기|Cúi né|Agacharse|Abaixar|下蹲闪避
Taunt|Provocation|挑発|도발|Khiêu khích|Provocación|Provocação|挑衅
Game fighter · GLB|Combattant de jeu · GLB|ゲーム用ファイター · GLB|게임용 파이터 · GLB|Võ sĩ cho game · GLB|Luchador para juegos · GLB|Lutador para jogos · GLB|游戏格斗角色 · GLB
All fighting moves in one file, each as its own clip.|Tous les mouvements de combat dans un fichier, chacun dans son propre clip.|すべての格闘動作を1つのファイルに、動作ごとのクリップで。|모든 격투 동작을 한 파일에, 동작마다 따로 된 클립으로.|Mọi đòn đánh trong một tệp, mỗi đòn là một clip riêng.|Todos los golpes en un archivo, cada uno en su propio clip.|Todos os golpes em um arquivo, cada um em seu próprio clipe.|所有格斗动作在一个文件中，每个动作一个片段。
Dances|Danses|ダンス|댄스|Điệu nhảy|Bailes|Danças|舞蹈
Songs|Chansons|曲|노래|Bài hát|Canciones|Músicas|歌曲
Pick a dance, then a song, to dance and sing together.|Choisissez une danse, puis une chanson, pour danser et chanter.|ダンスを選んでから曲を選ぶと、踊りながら歌います。|댄스를 고른 뒤 노래를 고르면 춤추며 노래합니다.|Chọn điệu nhảy rồi chọn bài hát để vừa nhảy vừa hát.|Elige un baile y luego una canción para bailar y cantar.|Escolha uma dança e depois uma música para dançar e cantar.|先选舞蹈，再选歌曲，即可边唱边跳。
♪ Short melody|♪ Courte mélodie|♪ 短いメロディー|♪ 짧은 멜로디|♪ Giai điệu ngắn|♪ Melodía corta|♪ Melodia curta|♪ 短旋律
Your song file|Votre chanson|自分の曲|내 노래 파일|Bài hát của bạn|Tu canción|Sua música|您的歌曲
Glasses|Lunettes|メガネ|안경|Kính|Gafas|Óculos|眼镜
Frame color|Couleur de la monture|フレームの色|안경테 색|Màu gọng kính|Color de la montura|Cor da armação|镜框颜色
Square|Carrées|スクエア|사각|Vuông|Cuadradas|Quadrados|方框
Cat eye|Œil de chat|キャットアイ|캣아이|Mắt mèo|Ojo de gato|Gatinho|猫眼
Pilot sunglasses|Lunettes d’aviateur|パイロットサングラス|파일럿 선글라스|Kính phi công|Gafas de aviador|Óculos aviador|飞行员墨镜
Dark sunglasses|Lunettes de soleil|サングラス|선글라스|Kính râm|Gafas de sol|Óculos escuros|墨镜
Sport|Sport|スポーツ|스포츠|Thể thao|Deportivas|Esportivos|运动款
Gold|Or|ゴールド|금색|Vàng|Dorado|Dourado|金色
Hair color|Couleur des cheveux|髪の色|머리 색|Màu tóc|Color del pelo|Cor do cabelo|发色
Chestnut|Châtain|栗色|밤색|Nâu hạt dẻ|Castaño|Castanho-claro|栗色
Auburn|Auburn|赤褐色|적갈색|Nâu đỏ|Caoba|Acaju|红褐色
Ginger|Roux|オレンジ系の赤毛|주황빛 머리|Cam đỏ|Pelirrojo|Ruivo|姜红色
Honey blonde|Blond miel|ハニーブロンド|허니 블론드|Vàng mật ong|Rubio miel|Loiro mel|蜜金色
Golden blonde|Blond doré|ゴールデンブロンド|골든 블론드|Vàng ánh kim|Rubio dorado|Loiro dourado|金发色
Ash blonde|Blond cendré|アッシュブロンド|애쉬 블론드|Vàng khói|Rubio ceniza|Loiro acinzentado|灰金色
Strawberry blonde|Blond vénitien|ストロベリーブロンド|스트로베리 블론드|Vàng dâu|Rubio fresa|Loiro morango|草莓金
Pale blonde|Blond pâle|ペールブロンド|밝은 금발|Vàng nhạt|Rubio claro|Loiro claro|浅金色
Platinum|Platine|プラチナ|백금색|Bạch kim|Platino|Platinado|铂金色
Long waves|Longues ondulations|ロングウェーブ|긴 웨이브|Tóc dài gợn sóng|Ondas largas|Ondas longas|长波浪
Long curls|Longues boucles|ロングカール|긴 곱슬머리|Tóc xoăn dài|Rizos largos|Cachos longos|长卷发
Curly bob|Carré bouclé|カーリーボブ|곱슬 단발|Tóc bob xoăn|Bob rizado|Chanel cacheado|卷发波波头
Short curls|Boucles courtes|ショートカール|짧은 곱슬머리|Tóc xoăn ngắn|Rizos cortos|Cachos curtos|短卷发
Bob|Carré|ボブ|단발|Tóc bob|Bob|Chanel|波波头
Sleek bob|Carré lisse|ストレートボブ|매끈한 단발|Tóc bob thẳng|Bob liso|Chanel liso|直发波波头
Braid|Tresse|三つ編み|땋은 머리|Tóc tết|Trenza|Trança|辫子
Afro|Afro|アフロ|아프로|Tóc afro|Afro|Afro|爆炸头
Textured crop|Court texturé|無造作ショート|텍스처 숏컷|Tóc ngắn tự nhiên|Corto texturizado|Curto texturizado|层次短发
Side part|Raie sur le côté|七三分け|옆가르마|Tóc rẽ ngôi|Raya al lado|Risca lateral|侧分
Flame fighter|Combattant des flammes|炎のファイター|불꽃 파이터|Võ sĩ lửa|Luchador de fuego|Lutador das chamas|烈焰斗士
Street brawler|Bagarreur de rue|ストリートブローラー|거리의 싸움꾼|Võ sĩ đường phố|Luchador callejero|Brigão de rua|街头拳手
Arena commando|Commando d’arène|アリーナコマンドー|아레나 코만도|Biệt kích đấu trường|Comando de la arena|Comando da arena|竞技场突击队员
Children|Enfants|子ども|어린이|Trẻ em|Niños|Crianças|儿童
Children live in the Family story. Choose one to open it there.|Les enfants sont dans l’Histoire en famille. Choisissez-en un pour l’y ouvrir.|子どもは「家族のお話」にいます。選ぶとそこで開きます。|어린이는 가족 이야기에 있습니다. 고르면 그곳에서 열립니다.|Trẻ em ở trong Chuyện gia đình. Chọn một bé để mở ở đó.|Los niños están en la Historia en familia. Elige uno para abrirlo allí.|As crianças ficam na História em família. Escolha uma para abrir lá.|儿童在“家庭故事”中。选择一位即可在那里打开。
Girl, 4|Fille, 4 ans|女の子 4歳|여자아이 4세|Bé gái 4 tuổi|Niña, 4 años|Menina, 4 anos|女孩 4岁
Boy, 4|Garçon, 4 ans|男の子 4歳|남자아이 4세|Bé trai 4 tuổi|Niño, 4 años|Menino, 4 anos|男孩 4岁
Girl, 7|Fille, 7 ans|女の子 7歳|여자아이 7세|Bé gái 7 tuổi|Niña, 7 años|Menina, 7 anos|女孩 7岁
Boy, 7|Garçon, 7 ans|男の子 7歳|남자아이 7세|Bé trai 7 tuổi|Niño, 7 años|Menino, 7 anos|男孩 7岁
Girl, 11|Fille, 11 ans|女の子 11歳|여자아이 11세|Bé gái 11 tuổi|Niña, 11 años|Menina, 11 anos|女孩 11岁
Boy, 11|Garçon, 11 ans|男の子 11歳|남자아이 11세|Bé trai 11 tuổi|Niño, 11 años|Menino, 11 anos|男孩 11岁
Done|Terminé|完了|완료|Xong|Listo|Concluído|完成
Lyrics|Paroles|歌詞|가사|Lời bài hát|Letra|Letra|歌词
Save lyrics|Enregistrer les paroles|歌詞を保存|가사 저장|Lưu lời|Guardar letra|Salvar letra|保存歌词
Paste the lyrics|Collez les paroles|歌詞を貼り付け|가사 붙여넣기|Dán lời bài hát|Pega la letra|Cole a letra|粘贴歌词
Use these words|Utiliser ces paroles|この歌詞を使う|이 가사 사용|Dùng lời này|Usar esta letra|Usar esta letra|使用这些歌词
Tap when this line starts|Touchez quand cette ligne commence|この行が始まったらタップ|이 줄이 시작될 때 누르기|Chạm khi câu này bắt đầu|Toca cuando empiece esta línea|Toque quando esta linha começar|此行开始时点按
One line back|Ligne précédente|1行戻る|한 줄 뒤로|Lùi một câu|Una línea atrás|Voltar uma linha|返回一行
Lyrics and times stay on this device. Save lyrics for a copy.|Les paroles et leur minutage restent ici. Enregistrez-les pour en garder une copie.|歌詞とタイミングはこの端末に残ります。「歌詞を保存」でコピーを作れます。|가사와 시간은 이 기기에 남습니다. 가사 저장으로 복사본을 만드세요.|Lời và thời gian được giữ trên thiết bị này. Chọn Lưu lời để tạo bản sao.|La letra y los tiempos se guardan aquí. Guarda la letra para tener una copia.|A letra e os tempos ficam aqui. Salve a letra para ter uma cópia.|歌词和时间保存在此设备上。点按保存歌词以备份。
Lyrics and times restored from this device.|Paroles et minutage récupérés sur cet appareil.|この端末から歌詞とタイミングを復元しました。|이 기기에서 가사와 시간을 불러왔습니다.|Đã khôi phục lời và thời gian từ thiết bị này.|Letra y tiempos recuperados de este dispositivo.|Letra e tempos recuperados deste dispositivo.|已从此设备恢复歌词和时间。
Cannot keep the times on this device. Use Save lyrics.|Impossible de garder le minutage ici. Enregistrez les paroles.|端末に記録できません。「歌詞を保存」を使ってください。|이 기기에 시간을 보관할 수 없습니다. 가사 저장을 누르세요.|Không thể giữ thời gian trên thiết bị này. Hãy chọn Lưu lời.|No se pueden guardar los tiempos aquí. Usa Guardar letra.|Não foi possível guardar os tempos aqui. Use Salvar letra.|无法在此设备保存时间。请点按保存歌词。
Tap the button at the start of each line.|Touchez le bouton au début de chaque ligne.|各行の始まりでボタンをタップします。|각 줄이 시작될 때 버튼을 누르세요.|Chạm nút khi mỗi câu bắt đầu.|Toca el botón al empezar cada línea.|Toque no botão no início de cada linha.|每行开始时点按按钮。
The lips follow your words.|Les lèvres suivent vos paroles.|唇が歌詞に合わせて動きます。|입술이 가사를 따라 움직입니다.|Môi chuyển động theo lời của bạn.|Los labios siguen tu letra.|Os lábios seguem sua letra.|嘴唇跟随您的歌词。
Your words have their times. Save them to use them again.|Vos paroles sont calées. Enregistrez-les pour les réutiliser.|歌詞のタイミングが決まりました。保存すると次も使えます。|가사 시간이 정해졌습니다. 저장하면 다시 쓸 수 있습니다.|Lời đã khớp thời gian. Hãy lưu để dùng lại.|Tu letra ya tiene sus tiempos. Guárdala para usarla otra vez.|Sua letra já tem os tempos. Salve para usar de novo.|歌词已有时间。保存后可再次使用。
Paste the lyrics of the song first.|Collez d’abord les paroles.|先に歌詞を貼り付けてください。|먼저 가사를 붙여넣으세요.|Hãy dán lời bài hát trước.|Pega primero la letra.|Cole a letra primeiro.|请先粘贴歌词。
The lyrics file could not be read. Lips follow the sound instead.|Fichier de paroles illisible. Les lèvres suivent le son.|歌詞ファイルを読めません。唇は音に合わせて動きます。|가사 파일을 읽을 수 없습니다. 입술이 소리를 따릅니다.|Không đọc được tệp lời. Môi sẽ theo âm thanh.|No se pudo leer la letra. Los labios siguen el sonido.|Não foi possível ler a letra. Os lábios seguem o som.|无法读取歌词文件。嘴唇将跟随声音。
Your song stays on this device. Choose its lyrics too (.lyrics.json, .lrc or .txt), or add the words while it plays.|Votre chanson reste sur cet appareil. Choisissez aussi ses paroles (.lyrics.json, .lrc ou .txt), ou ajoutez-les pendant la lecture.|曲はこの端末から送信されません。歌詞(.lyrics.json、.lrc、.txt)も選ぶか、再生中に追加できます。|노래는 이 기기에만 남습니다. 가사(.lyrics.json, .lrc, .txt)도 함께 고르거나 재생 중에 추가하세요.|Bài hát chỉ ở trên thiết bị này. Chọn cả lời (.lyrics.json, .lrc hoặc .txt), hoặc thêm lời khi đang phát.|Tu canción se queda en este dispositivo. Elige también su letra (.lyrics.json, .lrc o .txt) o añádela mientras suena.|Sua música fica neste dispositivo. Escolha também a letra (.lyrics.json, .lrc ou .txt) ou adicione-a enquanto toca.|歌曲只保留在此设备上。可同时选择歌词（.lyrics.json、.lrc 或 .txt），或在播放时添加。
Motion credits ↗|Crédits des animations ↗|モーションのクレジット ↗|동작 출처 ↗|Nguồn chuyển động ↗|Créditos de animación ↗|Créditos das animações ↗|动作来源 ↗
Match face shape|Ajuster la forme du visage|顔の形を合わせる|얼굴형 맞추기|Khớp dáng mặt|Ajustar forma de la cara|Ajustar formato do rosto|匹配脸型
Eyes|Yeux|目|눈|Mắt|Ojos|Olhos|眼睛
Animate the face|Animer le visage|顔をアニメーション|얼굴 애니메이션|Tạo chuyển động mặt|Animar la cara|Animar o rosto|制作面部动画
Move the time bar, change the face, then press Set keyframe.|Déplacez la barre de temps, modifiez le visage, puis appuyez sur Image clé.|時間バーを動かし、表情を変えて「キーを設定」を押します。|시간 막대를 옮기고 표정을 바꾼 뒤 키프레임 설정을 누르세요.|Kéo thanh thời gian, đổi nét mặt, rồi nhấn Đặt khung khóa.|Mueve la barra de tiempo, cambia la cara y pulsa Fotograma clave.|Mova a barra de tempo, mude o rosto e toque em Quadro-chave.|拖动时间条，改变表情，然后点“设关键帧”。
Examples|Exemples|サンプル|예시|Ví dụ|Ejemplos|Exemplos|示例
Expression file|Fichier d’expressions|表情ファイル|표정 파일|Tệp biểu cảm|Archivo de expresiones|Arquivo de expressões|表情文件
Recover last|Récupérer|前回を復元|마지막 복구|Khôi phục|Recuperar|Recuperar|恢复上次
Picture and video|Image et vidéo|写真と動画|사진과 동영상|Ảnh và video|Imagen y vídeo|Imagem e vídeo|图片和视频
Save picture|Enregistrer l’image|画像を保存|사진 저장|Lưu ảnh|Guardar imagen|Salvar imagem|保存图片
Video records what is playing, with the song, for up to 90 seconds.|La vidéo capture ce qui est joué, avec la chanson, pendant 90 secondes maximum.|再生中の動きと曲を最長90秒録画します。|재생 중인 동작과 노래를 최대 90초까지 녹화합니다.|Video ghi lại phần đang phát, kèm bài hát, tối đa 90 giây.|El vídeo graba lo que se reproduce, con la canción, hasta 90 segundos.|O vídeo grava o que está tocando, com a música, por até 90 segundos.|视频会录制正在播放的内容和歌曲，最长 90 秒。
Project|Projet|プロジェクト|프로젝트|Dự án|Proyecto|Projeto|项目
3D model|Modèle 3D|3Dモデル|3D 모델|Mô hình 3D|Modelo 3D|Modelo 3D|3D 模型
Turn off Compare to save one character.|Désactivez Comparer pour enregistrer un seul personnage.|1人を保存するには比較をオフにします。|캐릭터 하나를 저장하려면 비교를 끄세요.|Tắt So sánh để lưu một nhân vật.|Desactiva Comparar para guardar un personaje.|Desative Comparar para salvar um personagem.|请关闭“对比”以保存单个角色。
Local files cannot be exported here.|Les fichiers locaux ne peuvent pas être exportés ici.|ローカルファイルはここから出力できません。|로컬 파일은 여기서 내보낼 수 없습니다.|Không thể xuất tệp cục bộ tại đây.|Los archivos locales no se pueden exportar aquí.|Arquivos locais não podem ser exportados aqui.|本地文件无法在此导出。
Still character · GLB|Personnage immobile · GLB|静止キャラクター · GLB|정지 캐릭터 · GLB|Nhân vật đứng yên · GLB|Personaje quieto · GLB|Personagem parado · GLB|静态角色 · GLB
With a skeleton, for Blender, Unity and games.|Avec squelette, pour Blender, Unity et les jeux.|骨格付き。Blender、Unity、ゲーム向け。|뼈대 포함. Blender, Unity, 게임용.|Có khung xương, dùng cho Blender, Unity và game.|Con esqueleto, para Blender, Unity y juegos.|Com esqueleto, para Blender, Unity e jogos.|带骨架，适用于 Blender、Unity 和游戏。
Moving character · GLB|Personnage animé · GLB|動くキャラクター · GLB|움직이는 캐릭터 · GLB|Nhân vật chuyển động · GLB|Personaje animado · GLB|Personagem animado · GLB|动态角色 · GLB
Adds the chosen action and face animation.|Ajoute l’action choisie et l’animation du visage.|選んだ動作と表情アニメーション付き。|고른 동작과 얼굴 애니메이션을 더합니다.|Thêm động tác đã chọn và chuyển động mặt.|Añade la acción elegida y la animación facial.|Inclui a ação escolhida e a animação do rosto.|包含所选动作和面部动画。
Avatar · VRM|Avatar · VRM|アバター · VRM|아바타 · VRM|Avatar · VRM|Avatar · VRM|Avatar · VRM|虚拟形象 · VRM
For VTuber and VR apps, in a T-pose.|Pour les applis VTuber et VR, en pose T.|VTuber・VRアプリ向け。Tポーズ。|VTuber 및 VR 앱용, T 포즈.|Dùng cho ứng dụng VTuber và VR, tư thế chữ T.|Para apps de VTuber y RV, en pose T.|Para apps de VTuber e RV, em pose T.|适用于 VTuber 和 VR 应用，T 姿势。
Export terms ↗|Conditions d’export ↗|出力の利用条件 ↗|내보내기 조건 ↗|Điều khoản xuất ↗|Condiciones de exportación ↗|Termos de exportação ↗|导出条款 ↗
Body shape only|Silhouette seule|体型だけ|체형만|Chỉ dáng người|Solo la forma del cuerpo|Só o formato do corpo|仅体型
About|À propos|このアプリについて|정보|Giới thiệu|Acerca de|Sobre|关于
Originals · local R26 files|Originaux · fichiers R26 locaux|オリジナル · ローカルのR26|원본 · 로컬 R26 파일|Bản gốc · tệp R26 cục bộ|Originales · archivos R26 locales|Originais · arquivos R26 locais|原版 · 本地 R26 文件
Open rigs|Ouvrir les fichiers|ファイルを開く|파일 열기|Mở tệp|Abrir archivos|Abrir arquivos|打开文件
Restore Community|Rétablir Community|Community版に戻す|Community로 되돌리기|Về bản Community|Restaurar Community|Restaurar Community|恢复 Community 版
Fictional Studio & Community editions ·|Personnages fictifs, éditions Studio et Community ·|架空の人物 · Studio版とCommunity版 ·|가상 인물 · Studio 및 Community 버전 ·|Nhân vật hư cấu, bản Studio và Community ·|Personajes ficticios, ediciones Studio y Community ·|Personagens fictícios, edições Studio e Community ·|虚构人物 · Studio 与 Community 版 ·
Drag to orbit. Pinch or scroll to zoom. Pan with two fingers or the right mouse button.|Faites glisser pour tourner. Pincez ou défilez pour zoomer. Deux doigts ou clic droit pour déplacer.|ドラッグで回転、ピンチかスクロールで拡大、2本指か右ボタンで移動します。|드래그하여 회전하고, 두 손가락이나 스크롤로 확대하고, 두 손가락이나 오른쪽 버튼으로 이동하세요.|Kéo để xoay. Chụm hoặc cuộn để thu phóng. Di chuyển bằng hai ngón hoặc chuột phải.|Arrastra para girar. Pellizca o desplaza para ampliar. Mueve con dos dedos o el botón derecho.|Arraste para girar. Use pinça ou role para ampliar. Mova com dois dedos ou o botão direito.|拖动旋转，双指或滚轮缩放，用两指或鼠标右键平移。
Next|Suite|次へ|다음|Tiếp|Siguiente|Próximo|下一步
Picture|Image|写真|사진|Ảnh|Imagen|Imagem|图片
Grid|Grille|グリッド|격자|Lưới|Cuadrícula|Grade|网格
Face animation saved on this device.|Animation du visage enregistrée sur cet appareil.|表情アニメーションをこの端末に保存しました。|얼굴 애니메이션을 이 기기에 저장했습니다.|Đã lưu chuyển động mặt trên thiết bị này.|Animación facial guardada en este dispositivo.|Animação do rosto salva neste dispositivo.|面部动画已保存在此设备上。
Preview only · Set keyframe keeps it.|Aperçu seulement · Image clé pour le garder.|プレビュー中 ·「キーを設定」で保存します。|미리보기 · 키프레임 설정을 누르면 유지됩니다.|Chỉ xem trước · Đặt khung khóa để giữ lại.|Solo vista previa · Fotograma clave la conserva.|Só uma prévia · Quadro-chave para manter.|仅为预览 · 点“设关键帧”保留。
Maximum 241 frames. Edit an existing key.|241 images clés au maximum. Modifiez-en une.|キーは最大241個です。既存のキーを編集してください。|키프레임은 최대 241개입니다. 기존 키를 수정하세요.|Tối đa 241 khung. Hãy sửa khung đã có.|Máximo 241 fotogramas. Edita uno existente.|Máximo de 241 quadros. Edite um existente.|最多 241 帧。请编辑已有关键帧。
Keyframe saved at {0} s.|Image clé enregistrée à {0} s.|{0}秒にキーを保存しました。|{0}초에 키프레임을 저장했습니다.|Đã lưu khung khóa tại {0} giây.|Fotograma clave guardado en {0} s.|Quadro-chave salvo em {0} s.|已在 {0} 秒保存关键帧。
Undid last edit.|Dernière modification annulée.|直前の編集を取り消しました。|마지막 편집을 취소했습니다.|Đã hoàn tác lần sửa cuối.|Último cambio deshecho.|Última alteração desfeita.|已撤销上次编辑。
No saved motion on this device.|Aucune animation enregistrée sur cet appareil.|この端末に保存された動きはありません。|이 기기에 저장된 동작이 없습니다.|Chưa có chuyển động nào lưu trên thiết bị này.|No hay animaciones guardadas en este dispositivo.|Nenhuma animação salva neste dispositivo.|此设备上没有已保存的动作。
Circles|Cercles|丸印|원|Vòng tròn|Círculos|Círculos|圆圈
Drag circles on the face to change its shape|Faites glisser les cercles du visage pour changer sa forme|顔の丸印をドラッグして形を変えます|얼굴의 원을 끌어 모양을 바꿉니다|Kéo các vòng tròn trên mặt để đổi hình dáng|Arrastra los círculos de la cara para cambiar su forma|Arraste os círculos no rosto para mudar o formato|拖动脸上的圆圈来改变脸型
Drag a circle to shape the face.|Faites glisser un cercle pour modeler le visage.|丸印をドラッグして顔の形を変えます。|원을 끌어 얼굴 모양을 바꾸세요.|Kéo một vòng tròn để chỉnh dáng mặt.|Arrastra un círculo para dar forma a la cara.|Arraste um círculo para dar forma ao rosto.|拖动圆圈来塑造脸型。
Move a slider to change the face.|Déplacez un curseur pour changer le visage.|スライダーを動かして表情を変えます。|슬라이더를 움직여 표정을 바꾸세요.|Kéo thanh trượt để đổi nét mặt.|Mueve un control para cambiar la cara.|Mova um controle para mudar o rosto.|拖动滑块改变表情。
Loaded {0} keyframes.|{0} images clés chargées.|キーを{0}個読み込みました。|키프레임 {0}개를 불러왔습니다.|Đã mở {0} khung khóa.|{0} fotogramas clave cargados.|{0} quadros-chave carregados.|已加载 {0} 个关键帧。
Could not open this file. Use an expression file saved here, under 128 KB.|Impossible d’ouvrir ce fichier. Utilisez un fichier d’expressions enregistré ici, de moins de 128 Ko.|開けませんでした。ここで保存した128KB未満の表情ファイルを選んでください。|파일을 열 수 없습니다. 여기서 저장한 128KB 미만의 표정 파일을 사용하세요.|Không mở được tệp. Hãy dùng tệp biểu cảm lưu từ đây, dưới 128 KB.|No se pudo abrir. Usa un archivo de expresiones guardado aquí, de menos de 128 KB.|Não foi possível abrir. Use um arquivo de expressões salvo aqui, com menos de 128 KB.|无法打开此文件。请使用在此保存的表情文件，且小于 128 KB。
Expression file saved.|Fichier d’expressions enregistré.|表情ファイルを保存しました。|표정 파일을 저장했습니다.|Đã lưu tệp biểu cảm.|Archivo de expresiones guardado.|Arquivo de expressões salvo.|表情文件已保存。
Same pose, time and view.|Même pose, même moment, même vue.|ポーズ・時間・視点を揃えて表示します。|같은 자세, 시간, 시점입니다.|Cùng tư thế, thời điểm và góc nhìn.|Misma pose, momento y vista.|Mesma pose, momento e vista.|姿势、时间和视角一致。
Could not load. Check your connection and try again.|Chargement impossible. Vérifiez la connexion et réessayez.|読み込めませんでした。接続を確認してもう一度お試しください。|불러오지 못했습니다. 연결을 확인하고 다시 시도하세요.|Không tải được. Hãy kiểm tra kết nối và thử lại.|No se pudo cargar. Revisa la conexión e inténtalo de nuevo.|Não foi possível carregar. Verifique a conexão e tente novamente.|无法加载。请检查网络后重试。
Dancing to the song.|Danse sur la chanson.|曲に合わせて踊ります。|노래에 맞춰 춤춥니다.|Đang nhảy theo bài hát.|Bailando con la canción.|Dançando com a música.|正随歌曲起舞。
Character changed. Choose the file again.|Le personnage a changé. Choisissez à nouveau le fichier.|キャラクターが変わりました。もう一度ファイルを選んでください。|캐릭터가 바뀌었습니다. 파일을 다시 고르세요.|Nhân vật đã đổi. Hãy chọn lại tệp.|El personaje cambió. Elige el archivo otra vez.|O personagem mudou. Escolha o arquivo novamente.|角色已更改，请重新选择文件。
Picture saved.|Image enregistrée.|画像を保存しました。|사진을 저장했습니다.|Đã lưu ảnh.|Imagen guardada.|Imagem salva.|图片已保存。
Picture could not be saved.|Impossible d’enregistrer l’image.|画像を保存できませんでした。|사진을 저장하지 못했습니다.|Không lưu được ảnh.|No se pudo guardar la imagen.|Não foi possível salvar a imagem.|无法保存图片。
Resume the song before recording.|Reprenez la chanson avant d’enregistrer.|録画の前に曲を再開してください。|녹화하기 전에 노래를 다시 재생하세요.|Hãy phát tiếp bài hát trước khi quay.|Reanuda la canción antes de grabar.|Retome a música antes de gravar.|录制前请先继续播放歌曲。
No frames recorded.|Aucune image enregistrée.|録画できませんでした。|녹화된 화면이 없습니다.|Chưa ghi được hình nào.|No se grabó nada.|Nada foi gravado.|没有录到画面。
Video saved · {0}|Vidéo enregistrée · {0}|動画を保存しました · {0}|동영상 저장됨 · {0}|Đã lưu video · {0}|Vídeo guardado · {0}|Vídeo salvo · {0}|视频已保存 · {0}
Recording · up to 90 seconds|Enregistrement · 90 secondes maximum|録画中 · 最長90秒|녹화 중 · 최대 90초|Đang quay · tối đa 90 giây|Grabando · hasta 90 segundos|Gravando · até 90 segundos|录制中 · 最长 90 秒
Recording unavailable. Try current Chrome.|Enregistrement indisponible. Essayez Chrome à jour.|録画できません。最新のChromeをお試しください。|녹화할 수 없습니다. 최신 Chrome을 사용해 보세요.|Không quay được. Hãy thử Chrome bản mới.|Grabación no disponible. Prueba Chrome actualizado.|Gravação indisponível. Tente o Chrome atualizado.|无法录制。请尝试最新版 Chrome。
Preparing your file…|Préparation du fichier…|ファイルを準備中…|파일 준비 중…|Đang chuẩn bị tệp…|Preparando el archivo…|Preparando o arquivo…|正在准备文件…
3D file saved · {0}|Fichier 3D enregistré · {0}|3Dファイルを保存しました · {0}|3D 파일 저장됨 · {0}|Đã lưu tệp 3D · {0}|Archivo 3D guardado · {0}|Arquivo 3D salvo · {0}|3D 文件已保存 · {0}
Could not save. Choose the character again and retry.|Enregistrement impossible. Choisissez à nouveau le personnage et réessayez.|保存できませんでした。キャラクターを選び直してください。|저장하지 못했습니다. 캐릭터를 다시 고른 뒤 시도하세요.|Không lưu được. Hãy chọn lại nhân vật rồi thử lại.|No se pudo guardar. Elige de nuevo el personaje y reinténtalo.|Não foi possível salvar. Escolha o personagem novamente e tente de novo.|无法保存。请重新选择角色后再试。
Changing the look…|Changement de tenue…|着替え中…|의상을 바꾸는 중…|Đang đổi trang phục…|Cambiando el aspecto…|Trocando o visual…|正在更换造型…
Look changed.|Tenue modifiée.|着替えました。|의상을 바꿨습니다.|Đã đổi trang phục.|Aspecto cambiado.|Visual alterado.|造型已更换。
Could not change the look. Please retry.|Changement impossible. Réessayez.|着替えできませんでした。もう一度お試しください。|의상을 바꾸지 못했습니다. 다시 시도하세요.|Không đổi được trang phục. Hãy thử lại.|No se pudo cambiar el aspecto. Inténtalo de nuevo.|Não foi possível trocar o visual. Tente de novo.|无法更换造型，请重试。
Project saved. Open it here to continue, or send it to a friend.|Projet enregistré. Ouvrez-le ici pour continuer ou envoyez-le à un ami.|保存しました。ここで開いて続けるか、友だちに送れます。|프로젝트를 저장했습니다. 여기서 다시 열거나 친구에게 보내세요.|Đã lưu dự án. Mở lại tại đây để làm tiếp hoặc gửi cho bạn bè.|Proyecto guardado. Ábrelo aquí para seguir o envíalo a un amigo.|Projeto salvo. Abra aqui para continuar ou envie a um amigo.|项目已保存。可在此打开继续，或发给朋友。
Project opened · press Play to preview.|Projet ouvert · appuyez sur Lire.|開きました · 再生を押してください。|프로젝트를 열었습니다 · 재생을 누르세요.|Đã mở dự án · nhấn Phát để xem.|Proyecto abierto · pulsa Reproducir.|Projeto aberto · toque em Reproduzir.|项目已打开 · 点播放预览。
Choose a valid .studio.json file. The limit is 128 KB, or 6 MB with a movement in it.|Choisissez un fichier .studio.json valide. La limite est de 128 Ko, ou 6 Mo avec un mouvement.|有効な.studio.jsonを選んでください。上限は128KB、動きを含む場合は6MBです。|올바른 .studio.json 파일을 고르세요. 최대 128KB, 동작이 들어 있으면 6MB입니다.|Hãy chọn tệp .studio.json hợp lệ. Giới hạn là 128 KB, hoặc 6 MB nếu có chuyển động bên trong.|Elige un archivo .studio.json válido. El límite es 128 KB, o 6 MB con un movimiento dentro.|Escolha um arquivo .studio.json válido. O limite é 128 KB, ou 6 MB com um movimento dentro.|请选择有效的 .studio.json 文件。上限为 128 KB，含动作时为 6 MB。
Your photo face is on A06. Now change anything you like.|Votre visage est sur A06. Modifiez maintenant ce que vous voulez.|写真の顔を A06 に適用しました。自由に変更できます。|사진 얼굴을 A06에 적용했습니다. 이제 원하는 대로 바꿔 보세요.|Khuôn mặt từ ảnh đã có trên A06. Giờ bạn có thể chỉnh mọi thứ.|Tu cara está en A06. Ahora cambia lo que quieras.|O seu rosto está em A06. Agora altere o que quiser.|照片脸部已应用到 A06，现在可以随意修改。
Face shape matched to your photo.|Forme du visage ajustée à votre photo.|写真に顔の形を合わせました。|사진에 얼굴형을 맞췄습니다.|Đã khớp dáng mặt theo ảnh.|Forma de la cara ajustada a tu foto.|Formato do rosto ajustado à sua foto.|已按照片匹配脸型。
Face shape matched. The two cheeks differ too much to match the skin.|Forme du visage ajustée. Les deux joues sont trop différentes pour adapter la peau.|顔の形を合わせました。左右の頬の色が違いすぎるため、肌の色は合わせられません。|얼굴형을 맞췄습니다. 양쪽 볼의 색이 너무 달라 피부색은 맞출 수 없습니다.|Đã khớp hình dạng khuôn mặt. Hai má khác màu quá nhiều nên không khớp được màu da.|Forma del rostro ajustada. Las dos mejillas son demasiado distintas para igualar la piel.|Formato do rosto ajustado. As duas bochechas são diferentes demais para igualar a pele.|脸型已匹配。两侧脸颊颜色相差过大，无法匹配肤色。
Face shape is back to the original.|Le visage a retrouvé sa forme d’origine.|顔の形を元に戻しました。|얼굴형을 원래대로 되돌렸습니다.|Dáng mặt đã về như ban đầu.|La cara vuelve a su forma original.|O rosto voltou ao formato original.|脸型已恢复原状。
Cannot save on this device. Changes last until you close the page.|Impossible d’enregistrer sur cet appareil. Les changements durent jusqu’à la fermeture de la page.|この端末に保存できません。変更はページを閉じるまで有効です。|이 기기에 저장할 수 없습니다. 변경 내용은 페이지를 닫을 때까지 유지됩니다.|Không lưu được trên thiết bị này. Thay đổi chỉ giữ đến khi đóng trang.|No se puede guardar en este dispositivo. Los cambios duran hasta cerrar la página.|Não é possível salvar neste dispositivo. As mudanças duram até fechar a página.|无法保存到此设备。更改仅保留到关闭页面为止。
Body shape opened. Undo brings back the previous one.|Silhouette chargée. Annuler rétablit la précédente.|体型を読み込みました。元に戻すで前の体型に戻ります。|체형을 불러왔습니다. 실행 취소로 이전 체형으로 돌아갑니다.|Đã mở dáng người. Hoàn tác để về dáng trước.|Forma del cuerpo abierta. Deshacer recupera la anterior.|Formato do corpo aberto. Desfazer volta ao anterior.|体型已加载。撤销可恢复之前的体型。
Choose a body shape file saved here, under 16 KB.|Choisissez un fichier de silhouette enregistré ici, de moins de 16 Ko.|ここで保存した16KB未満の体型ファイルを選んでください。|여기서 저장한 16KB 미만의 체형 파일을 고르세요.|Hãy chọn tệp dáng người lưu từ đây, dưới 16 KB.|Elige un archivo de cuerpo guardado aquí, de menos de 16 KB.|Escolha um arquivo de corpo salvo aqui, com menos de 16 KB.|请选择在此保存且小于 16 KB 的体型文件。
Tap play to start the sound.|Appuyez sur lecture pour activer le son.|再生を押すと音が出ます。|재생을 누르면 소리가 납니다.|Nhấn phát để bật âm thanh.|Pulsa reproducir para activar el sonido.|Toque em reproduzir para ativar o som.|点播放开启声音。
Could not play this audio. Try MP3 or WAV.|Lecture impossible. Essayez MP3 ou WAV.|この音声を再生できません。MP3かWAVをお試しください。|이 오디오를 재생할 수 없습니다. MP3나 WAV를 사용해 보세요.|Không phát được âm thanh này. Hãy thử MP3 hoặc WAV.|No se pudo reproducir. Prueba MP3 o WAV.|Não foi possível reproduzir. Tente MP3 ou WAV.|无法播放此音频。请尝试 MP3 或 WAV。
Ready · press Apply fit.|Prêt · appuyez sur Appliquer.|準備完了 · 適用を押してください。|준비 완료 · 적용을 누르세요.|Sẵn sàng · nhấn áp dụng.|Listo · pulsa aplicar.|Pronto · toque em aplicar.|准备就绪 · 请点应用。
Check point order and face angle. Undo to retry.|Vérifiez l’ordre des points et l’angle du visage. Annulez pour réessayer.|点の順番と顔の角度を確認し、元に戻してやり直してください。|점의 순서와 얼굴 각도를 확인하세요. 실행 취소 후 다시 하세요.|Kiểm tra thứ tự điểm và góc mặt. Hoàn tác để làm lại.|Revisa el orden de los puntos y el ángulo de la cara. Deshaz para reintentar.|Verifique a ordem dos pontos e o ângulo do rosto. Desfaça para tentar de novo.|请检查点的顺序和脸部角度，撤销后重试。
Choose a JPEG, PNG or WebP portrait under 16 MB.|Choisissez un portrait JPEG, PNG ou WebP de moins de 16 Mo.|16MB未満のJPEG・PNG・WebPの顔写真を選んでください。|16MB 미만의 JPEG, PNG, WebP 인물 사진을 고르세요.|Hãy chọn ảnh chân dung JPEG, PNG hoặc WebP dưới 16 MB.|Elige un retrato JPEG, PNG o WebP de menos de 16 MB.|Escolha um retrato JPEG, PNG ou WebP com menos de 16 MB.|请选择小于 16 MB 的 JPEG、PNG 或 WebP 人像。
Exact lip timing is on.|Synchronisation précise des lèvres activée.|正確な口の動きを使用中です。|정확한 입 모양을 사용합니다.|Đang dùng khớp môi chính xác.|Sincronización exacta de labios activada.|Sincronização labial exata ativada.|已启用精确口型。
The lip timing file is not valid. Lips follow the sound instead.|Fichier de synchronisation non valide. Les lèvres suivent le son.|口の動きのファイルが無効です。音に合わせて動かします。|입 모양 파일이 올바르지 않아 소리에 맞춰 움직입니다.|Tệp khớp môi không hợp lệ. Môi sẽ theo âm thanh.|El archivo de labios no es válido. Los labios siguen el sonido.|Arquivo de sincronização inválido. Os lábios seguem o som.|口型文件无效，嘴唇将跟随声音。
My movements|Mes mouvements|自分の動き|내 동작|Chuyển động của tôi|Mis movimientos|Meus movimentos|我的动作
Choose movement files|Choisir des fichiers de mouvement|動きのファイルを選ぶ|동작 파일 선택|Chọn tệp chuyển động|Elegir archivos de movimiento|Escolher arquivos de movimento|选择动作文件
Or drop them anywhere on this page.|Ou déposez-les n’importe où sur cette page.|このページのどこにドロップしても開けます。|또는 이 페이지 아무 곳에나 끌어다 놓으세요.|Hoặc thả vào bất cứ đâu trên trang này.|O suéltalos en cualquier parte de esta página.|Ou solte-os em qualquer lugar desta página.|也可以拖放到本页面的任意位置。
Your files stay on this device. Nothing is uploaded. Use only movements that you have the right to use.|Vos fichiers restent sur cet appareil. Rien n’est envoyé. N’utilisez que des mouvements que vous avez le droit d’utiliser.|ファイルはこの端末に残り、どこにも送信されません。使う権利のある動きだけを使ってください。|파일은 이 기기에만 남고 아무 데도 전송되지 않습니다. 사용할 권리가 있는 동작만 쓰세요.|Tệp của bạn ở lại trên thiết bị này. Không có gì được tải lên. Chỉ dùng chuyển động mà bạn có quyền sử dụng.|Tus archivos se quedan en este dispositivo. No se sube nada. Usa solo movimientos que tengas derecho a usar.|Seus arquivos ficam neste dispositivo. Nada é enviado. Use apenas movimentos que você tem o direito de usar.|文件只保留在此设备上，不会上传。请只使用您有权使用的动作。
BVH, GLB, glTF, VRMA and FBX files with one person, up to {0} MB. The first 2 minutes are used.|Fichiers BVH, GLB, glTF, VRMA et FBX avec une personne, jusqu’à {0} Mo. Les 2 premières minutes sont utilisées.|1人の動きが入ったBVH・GLB・glTF・VRMA・FBXファイル、{0}MBまで。最初の2分を使います。|한 사람이 든 BVH, GLB, glTF, VRMA, FBX 파일, 최대 {0}MB. 처음 2분을 사용합니다.|Tệp BVH, GLB, glTF, VRMA và FBX có một người, tối đa {0} MB. Trang dùng 2 phút đầu.|Archivos BVH, GLB, glTF, VRMA y FBX con una persona, hasta {0} MB. Se usan los primeros 2 minutos.|Arquivos BVH, GLB, glTF, VRMA e FBX com uma pessoa, até {0} MB. São usados os primeiros 2 minutos.|包含一个人的 BVH、GLB、glTF、VRMA 和 FBX 文件，最大 {0} MB。使用前 2 分钟。
Show one adult of the Studio, not two, to add a movement.|Affichez un seul adulte du Studio pour ajouter un mouvement.|動きを追加するには、スタジオの大人を1人だけ表示してください。|동작을 추가하려면 스튜디오의 성인을 한 명만 표시하세요.|Hãy hiện một người lớn của Studio, không phải hai, để thêm chuyển động.|Muestra un solo adulto del Studio para añadir un movimiento.|Mostre só um adulto do Studio para adicionar um movimento.|请只显示一位工作室的成人角色，再添加动作。
Reading {0}…|Lecture de {0}…|{0} を読み取り中…|{0} 읽는 중…|Đang đọc {0}…|Leyendo {0}…|Lendo {0}…|正在读取 {0}…
Movement added: {0}|Mouvement ajouté : {0}|動きを追加しました：{0}|동작 추가됨: {0}|Đã thêm chuyển động: {0}|Movimiento añadido: {0}|Movimento adicionado: {0}|已添加动作：{0}
{0} movements added.|{0} mouvements ajoutés.|{0}個の動きを追加しました。|동작 {0}개를 추가했습니다.|Đã thêm {0} chuyển động.|{0} movimientos añadidos.|{0} movimentos adicionados.|已添加 {0} 个动作。
There is no more room on this device. The new movement stays until you close the page.|Il n’y a plus de place sur cet appareil. Le nouveau mouvement reste jusqu’à la fermeture de la page.|この端末に空きがありません。新しい動きはページを閉じるまで残ります。|이 기기에 남은 공간이 없습니다. 새 동작은 페이지를 닫을 때까지 남습니다.|Thiết bị này đã hết chỗ. Chuyển động mới chỉ giữ đến khi bạn đóng trang.|No queda espacio en este dispositivo. El movimiento nuevo dura hasta que cierres la página.|Não há mais espaço neste dispositivo. O movimento novo fica até você fechar a página.|此设备空间不足。新动作只保留到关闭页面为止。
This browser keeps nothing here. Your movements last until you close the page.|Ce navigateur ne garde rien ici. Vos mouvements durent jusqu’à la fermeture de la page.|このブラウザーでは保存できません。動きはページを閉じるまで残ります。|이 브라우저는 여기에 아무것도 저장하지 않습니다. 동작은 페이지를 닫을 때까지 남습니다.|Trình duyệt này không lưu gì ở đây. Chuyển động của bạn chỉ giữ đến khi đóng trang.|Este navegador no guarda nada aquí. Tus movimientos duran hasta que cierres la página.|Este navegador não guarda nada aqui. Seus movimentos duram até você fechar a página.|此浏览器不会在这里保存内容。您的动作只保留到关闭页面为止。
Your movements take {0} on this device.|Vos mouvements occupent {0} sur cet appareil.|動きはこの端末で {0} を使っています。|내 동작이 이 기기에서 {0}를 사용합니다.|Chuyển động của bạn chiếm {0} trên thiết bị này.|Tus movimientos ocupan {0} en este dispositivo.|Seus movimentos ocupam {0} neste dispositivo.|您的动作在此设备上占用 {0}。
Your movements take {0} on this device. About {1} are free.|Vos mouvements occupent {0} sur cet appareil. Environ {1} sont libres.|動きはこの端末で {0} を使っています。空きは約 {1} です。|내 동작이 이 기기에서 {0}를 사용합니다. 약 {1}가 비어 있습니다.|Chuyển động của bạn chiếm {0} trên thiết bị này. Còn trống khoảng {1}.|Tus movimientos ocupan {0} en este dispositivo. Quedan libres unos {1}.|Seus movimentos ocupam {0} neste dispositivo. Cerca de {1} estão livres.|您的动作在此设备上占用 {0}，约剩余 {1}。
Wait until your file is saved.|Attendez que votre fichier soit enregistré.|ファイルの保存が終わるまでお待ちください。|파일이 저장될 때까지 기다리세요.|Hãy chờ đến khi tệp được lưu xong.|Espera a que se guarde tu archivo.|Espere até o arquivo ser salvo.|请等待文件保存完成。
Already in the list: {0}|Déjà dans la liste : {0}|すでに一覧にあります：{0}|이미 목록에 있음: {0}|Đã có trong danh sách: {0}|Ya está en la lista: {0}|Já está na lista: {0}|已在列表中：{0}
The page uses the first {0} movements of a file. Left out: {1}|La page utilise les {0} premiers mouvements d’un fichier. Laissés de côté : {1}|1つのファイルから最初の{0}個の動きを使います。使わない動き：{1}|파일의 처음 {0}개 동작만 사용합니다. 제외된 동작: {1}|Trang dùng {0} chuyển động đầu tiên của tệp. Bỏ qua: {1}|La página usa los primeros {0} movimientos de un archivo. Omitidos: {1}|A página usa os primeiros {0} movimentos de um arquivo. Deixados de fora: {1}|页面只使用文件中的前 {0} 个动作。未使用：{1}
Left out, because they are not movements of a person: {0}|Laissés de côté, car ce ne sont pas des mouvements d’une personne : {0}|人の動きではないため使わないもの：{0}|사람의 동작이 아니어서 제외됨: {0}|Bỏ qua vì không phải chuyển động của người: {0}|Omitidos porque no son movimientos de una persona: {0}|Deixados de fora porque não são movimentos de uma pessoa: {0}|因为不是人的动作而未使用：{0}
This part comes from the opened project. Your own part comes back when you choose another movement.|Cette partie vient du projet ouvert. La vôtre revient quand vous choisissez un autre mouvement.|この範囲は開いたプロジェクトのものです。別の動きを選ぶと、自分の範囲に戻ります。|이 구간은 열린 프로젝트의 것입니다. 다른 동작을 고르면 내 구간으로 돌아갑니다.|Đoạn này là của dự án vừa mở. Đoạn của bạn sẽ trở lại khi bạn chọn chuyển động khác.|Esta parte es del proyecto abierto. La tuya vuelve cuando eliges otro movimiento.|Esta parte é do projeto aberto. A sua volta quando você escolher outro movimento.|此片段来自打开的项目。选择其他动作后会恢复您自己的片段。
This movement is no longer stored on this device. Choose its file again.|Ce mouvement n’est plus enregistré sur cet appareil. Choisissez à nouveau son fichier.|この動きはもう端末に保存されていません。ファイルをもう一度選んでください。|이 동작은 더 이상 이 기기에 저장되어 있지 않습니다. 파일을 다시 선택하세요.|Chuyển động này không còn được lưu trên thiết bị. Hãy chọn lại tệp.|Este movimiento ya no está guardado en este dispositivo. Elige su archivo otra vez.|Este movimento não está mais salvo neste dispositivo. Escolha o arquivo de novo.|此动作已不在此设备上。请重新选择文件。
Delete all|Tout supprimer|すべて削除|모두 삭제|Xóa tất cả|Eliminar todo|Excluir tudo|全部删除
Name of the movement|Nom du mouvement|動きの名前|동작 이름|Tên chuyển động|Nombre del movimiento|Nome do movimento|动作名称
Movements of this file|Mouvements de ce fichier|このファイルの動き|이 파일의 동작|Các chuyển động trong tệp này|Movimientos de este archivo|Movimentos deste arquivo|此文件中的动作
Loop|En boucle|くり返す|반복|Lặp lại|En bucle|Repetir|循环
Once|Une fois|1回だけ|한 번|Một lần|Una vez|Uma vez|播放一次
Begin|Début|開始|시작|Bắt đầu|Inicio|Início|开始
End|Fin|終了|끝|Kết thúc|Fin|Fim|结束
Deleted:|Supprimé :|削除しました：|삭제됨:|Đã xóa:|Eliminado:|Excluído:|已删除：
Stays in place.|Reste sur place.|その場で動きます。|제자리에서 움직입니다.|Ở nguyên một chỗ.|No se desplaza.|Fica no lugar.|原地运动。
Goes {0} m.|Avance de {0} m.|{0} m 移動します。|{0}m 이동합니다.|Đi {0} m.|Avanza {0} m.|Anda {0} m.|移动 {0} 米。
In a loop the way back is part of the movement, so the feet slide.|En boucle, le retour fait partie du mouvement : les pieds glissent.|くり返すと元の位置へ戻る動きが入るため、足が滑ります。|반복하면 돌아오는 길도 동작에 들어가 발이 미끄러집니다.|Khi lặp lại, đoạn quay về là một phần của chuyển động nên bàn chân bị trượt.|En bucle, la vuelta forma parte del movimiento y los pies se deslizan.|Ao repetir, a volta faz parte do movimento e os pés deslizam.|循环时包含返回原位的过程，因此脚会滑动。
Only the first 2 minutes are used.|Seules les 2 premières minutes sont utilisées.|最初の2分だけを使います。|처음 2분만 사용합니다.|Chỉ dùng 2 phút đầu.|Solo se usan los primeros 2 minutos.|Só os primeiros 2 minutos são usados.|只使用前 2 分钟。
The file has more than one person. This is the first one.|Le fichier contient plusieurs personnes. Voici la première.|ファイルに複数の人が入っています。これは1人目です。|파일에 여러 사람이 있습니다. 첫 번째 사람입니다.|Tệp có nhiều người. Đây là người đầu tiên.|El archivo tiene más de una persona. Esta es la primera.|O arquivo tem mais de uma pessoa. Esta é a primeira.|文件中不止一个人。这是第一个人。
The names of the joints are unknown. The page found the arms and legs by their shape.|Les noms des articulations sont inconnus. La page a trouvé les bras et les jambes d’après leur forme.|関節の名前が不明なため、形から腕と脚を見つけました。|관절 이름을 알 수 없어 모양으로 팔과 다리를 찾았습니다.|Không rõ tên các khớp. Trang đã tìm tay và chân theo hình dạng.|Los nombres de las articulaciones son desconocidos. La página encontró los brazos y las piernas por su forma.|Os nomes das articulações são desconhecidos. A página encontrou os braços e as pernas pela forma.|关节名称未知。页面已根据形状找到手臂和腿。
Stays until you close the page.|Reste jusqu’à la fermeture de la page.|ページを閉じるまで残ります。|페이지를 닫을 때까지 남습니다.|Chỉ giữ đến khi bạn đóng trang.|Dura hasta que cierres la página.|Fica até você fechar a página.|保留到关闭页面为止。
This project uses a movement that is not on this device:|Ce projet utilise un mouvement absent de cet appareil :|このプロジェクトの動きは、この端末にありません：|이 프로젝트의 동작이 이 기기에 없습니다:|Dự án này dùng một chuyển động không có trên thiết bị này:|Este proyecto usa un movimiento que no está en este dispositivo:|Este projeto usa um movimento que não está neste dispositivo:|此项目使用的动作不在此设备上：
Choose its file, and the project is complete again.|Choisissez son fichier et le projet sera de nouveau complet.|そのファイルを選ぶと、プロジェクトが元どおりになります。|그 파일을 고르면 프로젝트가 다시 완전해집니다.|Hãy chọn tệp của nó, dự án sẽ đầy đủ trở lại.|Elige su archivo y el proyecto volverá a estar completo.|Escolha o arquivo dele e o projeto ficará completo de novo.|选择对应文件后，项目即可恢复完整。
Choose the file|Choisir le fichier|ファイルを選ぶ|파일 선택|Chọn tệp|Elegir el archivo|Escolher o arquivo|选择文件
Go on without it|Continuer sans|なしで続ける|없이 계속|Tiếp tục không có nó|Seguir sin él|Continuar sem ele|不用它，继续
The movement of the project is back.|Le mouvement du projet est de retour.|プロジェクトの動きが元に戻りました。|프로젝트의 동작이 돌아왔습니다.|Chuyển động của dự án đã trở lại.|El movimiento del proyecto ha vuelto.|O movimento do projeto voltou.|项目的动作已恢复。
This is another movement. The project needs “{0}”.|C’est un autre mouvement. Le projet a besoin de « {0} ».|別の動きです。プロジェクトに必要なのは「{0}」です。|다른 동작입니다. 프로젝트에는 ‘{0}’이(가) 필요합니다.|Đây là chuyển động khác. Dự án cần “{0}”.|Es otro movimiento. El proyecto necesita «{0}».|É outro movimento. O projeto precisa de “{0}”.|这是另一个动作。项目需要“{0}”。
Project opened. Its movement is not on this device.|Projet ouvert. Son mouvement n’est pas sur cet appareil.|プロジェクトを開きました。動きはこの端末にありません。|프로젝트를 열었습니다. 동작은 이 기기에 없습니다.|Đã mở dự án. Chuyển động của nó không có trên thiết bị này.|Proyecto abierto. Su movimiento no está en este dispositivo.|Projeto aberto. O movimento dele não está neste dispositivo.|项目已打开，但其动作不在此设备上。
Put my movement into the file, {0} more|Inclure mon mouvement dans le fichier, {0} de plus|自分の動きもファイルに入れる（{0} 増えます）|내 동작을 파일에 넣기, {0} 추가|Đưa chuyển động của tôi vào tệp, thêm {0}|Incluir mi movimiento en el archivo, {0} más|Incluir meu movimento no arquivo, mais {0}|将我的动作放入文件，增加 {0}
Keeps the character, look, body, motion and face in one small file. Audio is not included. A movement of your own is only named, unless you put it in.|Conserve le personnage, la tenue, le corps, l’action et le visage dans un petit fichier. Sans l’audio. Votre propre mouvement y est seulement nommé, sauf si vous l’incluez.|キャラクター、服装、体型、動き、表情を1つの小さなファイルに保存します。音声は含みません。自分の動きは、入れるように選ばない限り名前だけです。|캐릭터, 의상, 체형, 동작, 표정을 작은 파일 하나에 저장합니다. 오디오는 포함되지 않습니다. 내 동작은 직접 넣지 않으면 이름만 저장됩니다.|Giữ nhân vật, trang phục, dáng người, động tác và khuôn mặt trong một tệp nhỏ. Không gồm âm thanh. Chuyển động riêng của bạn chỉ được ghi tên, trừ khi bạn đưa vào.|Guarda el personaje, la ropa, el cuerpo, la acción y la cara en un archivo pequeño. No incluye audio. De tu propio movimiento solo guarda el nombre, salvo que lo incluyas.|Guarda o personagem, a roupa, o corpo, a ação e o rosto em um arquivo pequeno. Não inclui áudio. Do seu próprio movimento fica só o nome, a menos que você o inclua.|将角色、服装、体型、动作和表情保存为一个小文件。不含音频。您自己的动作只记录名称，除非您选择放入。
Audio is not included. With a movement of your own, you need the right to pass it on.|Sans l’audio. Avec votre propre mouvement, vous devez avoir le droit de le transmettre.|音声は含みません。自分の動きを使う場合は、それを人に渡す権利が必要です。|오디오는 포함되지 않습니다. 내 동작을 쓰면 그것을 전달할 권리가 있어야 합니다.|Không gồm âm thanh. Nếu dùng chuyển động riêng, bạn cần có quyền chia sẻ nó.|No incluye audio. Con un movimiento propio, necesitas el derecho de compartirlo.|Não inclui áudio. Com um movimento seu, você precisa ter o direito de repassá-lo.|不含音频。如使用您自己的动作，您需要有权分享它。
This file is empty.|Ce fichier est vide.|このファイルは空です。|빈 파일입니다.|Tệp này trống.|Este archivo está vacío.|Este arquivo está vazio.|此文件是空的。
This file is too large. The limit on this device is {0} MB.|Ce fichier est trop volumineux. La limite sur cet appareil est de {0} Mo.|ファイルが大きすぎます。この端末では {0}MB までです。|파일이 너무 큽니다. 이 기기에서는 최대 {0}MB입니다.|Tệp này quá lớn. Giới hạn trên thiết bị này là {0} MB.|Este archivo es demasiado grande. El límite en este dispositivo es de {0} MB.|Este arquivo é grande demais. O limite neste dispositivo é de {0} MB.|文件太大。此设备的上限是 {0} MB。
This is not a movement file the page can read. Use BVH, GLB, glTF, VRMA or FBX.|La page ne peut pas lire ce fichier. Utilisez BVH, GLB, glTF, VRMA ou FBX.|このページで読める動きのファイルではありません。BVH・GLB・glTF・VRMA・FBXを使ってください。|이 페이지가 읽을 수 있는 동작 파일이 아닙니다. BVH, GLB, glTF, VRMA, FBX를 사용하세요.|Đây không phải tệp chuyển động mà trang đọc được. Hãy dùng BVH, GLB, glTF, VRMA hoặc FBX.|La página no puede leer este archivo como movimiento. Usa BVH, GLB, glTF, VRMA o FBX.|A página não consegue ler este arquivo como movimento. Use BVH, GLB, glTF, VRMA ou FBX.|页面无法读取此动作文件。请使用 BVH、GLB、glTF、VRMA 或 FBX。
This file is damaged or not complete.|Ce fichier est endommagé ou incomplet.|ファイルが壊れているか、途中で切れています。|파일이 손상되었거나 완전하지 않습니다.|Tệp này bị hỏng hoặc không đầy đủ.|Este archivo está dañado o incompleto.|Este arquivo está danificado ou incompleto.|文件已损坏或不完整。
This file needs other files next to it. Save it as one GLB file.|Ce fichier a besoin d’autres fichiers. Enregistrez-le en un seul fichier GLB.|このファイルには別のファイルが必要です。1つのGLBファイルとして保存してください。|이 파일은 다른 파일이 함께 필요합니다. GLB 파일 하나로 저장하세요.|Tệp này cần các tệp khác đi kèm. Hãy lưu thành một tệp GLB.|Este archivo necesita otros archivos. Guárdalo como un solo archivo GLB.|Este arquivo precisa de outros arquivos. Salve-o como um único arquivo GLB.|此文件还需要其他文件。请将其保存为单个 GLB 文件。
The movement in this file is compressed in a way the page cannot read. Save it without compression.|Le mouvement de ce fichier est compressé d’une façon illisible ici. Enregistrez-le sans compression.|このファイルの動きは、ページで読めない方式で圧縮されています。圧縮せずに保存してください。|이 파일의 동작은 페이지가 읽을 수 없는 방식으로 압축되어 있습니다. 압축 없이 저장하세요.|Chuyển động trong tệp này được nén theo cách trang không đọc được. Hãy lưu không nén.|El movimiento de este archivo está comprimido de una forma que la página no puede leer. Guárdalo sin compresión.|O movimento deste arquivo está comprimido de um jeito que a página não lê. Salve-o sem compressão.|此文件中的动作使用了页面无法读取的压缩方式。请不压缩再保存。
There is no movement of a skeleton in this file.|Ce fichier ne contient aucun mouvement de squelette.|このファイルには骨格の動きが入っていません。|이 파일에는 뼈대의 동작이 없습니다.|Tệp này không có chuyển động của bộ xương.|Este archivo no contiene el movimiento de un esqueleto.|Este arquivo não tem o movimento de um esqueleto.|此文件中没有骨骼动作。
The page finds no person in this file: two arms, two legs and a head.|La page ne trouve personne dans ce fichier : deux bras, deux jambes et une tête.|このファイルに人（両腕、両脚、頭）が見つかりません。|이 파일에서 사람(두 팔, 두 다리, 머리)을 찾을 수 없습니다.|Trang không tìm thấy người trong tệp này: hai tay, hai chân và một đầu.|La página no encuentra a nadie en este archivo: dos brazos, dos piernas y una cabeza.|A página não encontra uma pessoa neste arquivo: dois braços, duas pernas e uma cabeça.|页面在此文件中找不到人体：双臂、双腿和头部。
This file has more joints than the page can read.|Ce fichier a plus d’articulations que la page ne peut en lire.|関節の数が多すぎて読めません。|관절이 너무 많아 읽을 수 없습니다.|Tệp này có nhiều khớp hơn mức trang đọc được.|Este archivo tiene más articulaciones de las que la página puede leer.|Este arquivo tem mais articulações do que a página consegue ler.|此文件的关节数量超出页面可读取的范围。
This file has numbers that are not valid.|Ce fichier contient des nombres non valides.|このファイルには正しくない数値があります。|이 파일에 올바르지 않은 숫자가 있습니다.|Tệp này có số không hợp lệ.|Este archivo tiene números no válidos.|Este arquivo tem números inválidos.|此文件包含无效数值。
The page cannot tell how this skeleton stands. Save the file with a T-pose or an A-pose as its rest pose.|La page ne sait pas comment ce squelette se tient. Enregistrez le fichier avec une pose de repos en T ou en A.|骨格の立ち方が分かりません。基本姿勢をTポーズかAポーズにして保存してください。|이 뼈대가 어떻게 서 있는지 알 수 없습니다. 기본 자세를 T 포즈나 A 포즈로 저장하세요.|Trang không biết bộ xương này đứng thế nào. Hãy lưu tệp với tư thế nghỉ là T-pose hoặc A-pose.|La página no sabe cómo está de pie este esqueleto. Guarda el archivo con una pose de reposo en T o en A.|A página não sabe como este esqueleto fica em pé. Salve o arquivo com a pose de repouso em T ou em A.|页面无法判断此骨架的站姿。请以 T 姿势或 A 姿势作为静止姿势保存。
Reading this file took too long. Try a shorter one.|La lecture de ce fichier a pris trop de temps. Essayez-en un plus court.|読み取りに時間がかかりすぎました。短いファイルをお試しください。|파일을 읽는 데 너무 오래 걸렸습니다. 더 짧은 파일을 사용해 보세요.|Đọc tệp này mất quá nhiều thời gian. Hãy thử tệp ngắn hơn.|Leer este archivo tardó demasiado. Prueba uno más corto.|A leitura deste arquivo demorou demais. Tente um mais curto.|读取此文件用时过长。请尝试较短的文件。
There was not enough memory to read this file. Try a smaller one.|Mémoire insuffisante pour lire ce fichier. Essayez-en un plus petit.|メモリが足りず読み取れません。小さいファイルをお試しください。|메모리가 부족해 파일을 읽지 못했습니다. 더 작은 파일을 사용해 보세요.|Không đủ bộ nhớ để đọc tệp này. Hãy thử tệp nhỏ hơn.|No había memoria suficiente para leer este archivo. Prueba uno más pequeño.|Não havia memória suficiente para ler este arquivo. Tente um menor.|内存不足，无法读取此文件。请尝试较小的文件。
A part of the page for this kind of file could not load. Check your connection and try again.|Une partie de la page pour ce type de fichier n’a pas pu se charger. Vérifiez votre connexion et réessayez.|この種類のファイルに必要な部分を読み込めませんでした。接続を確認して、もう一度お試しください。|이 파일 종류에 필요한 부분을 불러오지 못했습니다. 연결을 확인하고 다시 시도하세요.|Không tải được phần trang dành cho loại tệp này. Hãy kiểm tra kết nối rồi thử lại.|No se pudo cargar la parte de la página para este tipo de archivo. Comprueba la conexión e inténtalo de nuevo.|Não foi possível carregar a parte da página para este tipo de arquivo. Verifique a conexão e tente de novo.|无法加载读取此类文件所需的部分。请检查网络后重试。`;

export const languages={en:'English',fr:'Français',ja:'日本語',ko:'한국어',vi:'Tiếng Việt',es:'Español',pt:'Português (BR)',zh:'简体中文'};
export function preferred(saved,browser){
 if(Object.hasOwn(languages,saved))return saved;
 const base=browser?.toLowerCase().split('-')[0];
 return Object.hasOwn(languages,base)?base:'en';
}
const columns=Object.keys(languages);
export const entries=new Map();
for(const row of rows.split('\n')){
 const cells=row.split('|');
 if(cells.length!==columns.length||entries.has(cells[0]))throw Error('Invalid locale: '+cells[0]);
 entries.set(cells[0],cells);
}
const patterns=[
 [/^Opening ([A-Z]\d+.*)…$/,'Opening {0}…'],
 [/^(.+) vertices · (\d+) bones · (\d+) ms to rig\. Check joints before export\.$/,'{0} vertices · {1} bones · {2} ms to rig. Check joints before export.'],
 [/^Use 1–(\d+) vertices\.$/,'Use 1–{0} vertices.'],
 [/^Keyframe saved at ([\d.]+) s\.$/,'Keyframe saved at {0} s.'],
 [/^Loaded (\d+) keyframes\.$/,'Loaded {0} keyframes.'],
 [/^Video saved · (.+)$/,'Video saved · {0}'],
 [/^Detailed adds about (.+) MB, or (.+) MB with all fighting moves\.$/,'Detailed adds about {0} MB, or {1} MB with all fighting moves.'],
 [/^3D file saved · (.+)$/,'3D file saved · {0}'],
 [/^BVH, GLB, glTF, VRMA and FBX files with one person, up to (\d+) MB\. The first 2 minutes are used\.$/,'BVH, GLB, glTF, VRMA and FBX files with one person, up to {0} MB. The first 2 minutes are used.'],
 [/^Reading (.+)…$/,'Reading {0}…'],
 [/^Movement added: (.+)$/,'Movement added: {0}'],
 [/^(\d+) movements added\.$/,'{0} movements added.'],
 [/^Already in the list: (.+)$/,'Already in the list: {0}'],
 [/^The page uses the first (\d+) movements of a file\. Left out: (\d+)$/,'The page uses the first {0} movements of a file. Left out: {1}'],
 [/^Left out, because they are not movements of a person: (\d+)$/,'Left out, because they are not movements of a person: {0}'],
 [/^Your movements take (\S+ \S+) on this device\.$/,'Your movements take {0} on this device.'],
 [/^Your movements take (\S+ \S+) on this device\. About (\S+ \S+) are free\.$/,'Your movements take {0} on this device. About {1} are free.'],
 [/^Goes ([\d.]+) m\.$/,'Goes {0} m.'],
 [/^This is another movement\. The project needs “(.+)”\.$/,'This is another movement. The project needs “{0}”.'],
 [/^Put my movement into the file, (.+) more$/,'Put my movement into the file, {0} more'],
 [/^This file is too large\. The limit on this device is (\d+) MB\.$/,'This file is too large. The limit on this device is {0} MB.']
];
export function translate(text,lang){
 if(lang==='en')return text;
 const i=columns.indexOf(lang);
 if(entries.has(text))return entries.get(text)[i]??text;
 for(const [pattern,key] of patterns){
  const match=text.match(pattern);
  if(match)return (entries.get(key)?.[i]??key).replace(/\{(\d+)\}/g,(_,n)=>match[+n+1]);
 }
 return text;
}
