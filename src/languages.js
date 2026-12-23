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
Front view|Vue de face|正面|정면|Chính diện|Vista frontal|Vista frontal|正面
Face close-up|Gros plan du visage|顔を拡大|얼굴 확대|Cận mặt|Primer plano|Rosto em close|面部特写
Alignment grid|Grille d’alignement|グリッド|격자|Lưới căn chỉnh|Cuadrícula|Grade de alinhamento|对齐网格
Save viewport PNG|Enregistrer la vue en PNG|ビューをPNGで保存|화면을 PNG로 저장|Lưu ảnh PNG|Guardar vista en PNG|Salvar vista em PNG|保存视图为 PNG
Timeline|Chronologie|タイムライン|타임라인|Dòng thời gian|Línea de tiempo|Linha do tempo|时间轴
Expression timeline ready.|Chronologie des expressions prête.|表情のタイムラインを再生できます。|표정 타임라인 준비 완료.|Đã sẵn sàng phát biểu cảm.|Secuencia de expresiones lista.|Sequência de expressões pronta.|表情时间轴已就绪。
Face Fit · Photo to 3D ↗|Visage · Photo en 3D ↗|顔写真を3Dに ↗|얼굴 사진을 3D로 ↗|Tạo mặt 3D từ ảnh ↗|Rostro · Foto a 3D ↗|Rosto · Foto em 3D ↗|人脸 · 照片转 3D ↗
Body preset|Préréglage du corps|体型プリセット|체형 프리셋|Mẫu cơ thể|Tipo de cuerpo|Tipo de corpo|体型预设
A–G are relative levels, not bra sizes. Fine-tune in Torso.|A–G sont des niveaux relatifs, pas des tailles de soutien-gorge. Ajustez dans Torse.|A〜Gは相対的な段階で、下着のサイズではありません。胴体で微調整できます。|A–G는 상대적인 단계이며 브라 사이즈가 아닙니다. 몸통에서 조정하세요.|A–G là các mức tương đối, không phải cỡ áo ngực. Tinh chỉnh ở phần thân trên.|A–G son niveles relativos, no tallas de sujetador. Ajusta en Torso.|A–G são níveis relativos, não tamanhos de sutiã. Ajuste em Tronco.|A–G 是相对等级，不是内衣尺寸。可在躯干中微调。
Reset returns to Balanced. Use Camera → Side to check depth. Use Files to save your project or export a 3D model.|Réinitialisez pour retrouver les proportions équilibrées. Vérifiez le profil avec Caméra → Côté. Dans Fichiers, enregistrez ou exportez en 3D.|リセットで標準体型に戻ります。カメラの側面で厚みを確認し、ファイルから保存や3D出力ができます。|초기화하면 기본 체형으로 돌아갑니다. 카메라의 측면 보기로 두께를 확인하세요. 파일에서 저장하거나 3D 모델을 내보내세요.|Đặt lại để trở về dáng cân đối. Chọn góc nhìn bên để xem độ dày. Vào Tệp để lưu dự án hoặc xuất mô hình 3D.|Restablece las proporciones equilibradas. Comprueba el perfil con la cámara lateral. En Archivos puedes guardar el proyecto o exportar el modelo 3D.|Redefina para voltar às proporções equilibradas. Confira o perfil na câmera lateral. Em Arquivos, salve o projeto ou exporte o modelo 3D.|重置可恢复均衡体型。使用相机侧视图检查厚度。在文件中保存项目或导出 3D 模型。
Facial expressions|Expressions du visage|表情|얼굴 표정|Biểu cảm khuôn mặt|Expresiones faciales|Expressões faciais|面部表情
Pose|Pose|ポーズ|포즈|Tư thế|Pose|Pose|姿势
Support the studio ↗|Soutenir le studio ↗|スタジオを支援 ↗|스튜디오 후원 ↗|Ủng hộ studio ↗|Apoya al estudio ↗|Apoie o estúdio ↗|支持工作室 ↗
Club · Choose a routine in Action, then start a song to dance and sing.|Club · Choisissez une danse dans Action, puis lancez une chanson.|クラブ · アクションでダンスを選び、曲を再生すると歌って踊ります。|클럽 · 동작에서 춤을 고르고 노래를 재생하면 함께 춤추고 노래합니다.|Club · Chọn điệu nhảy trong mục hành động rồi phát nhạc để vừa hát vừa nhảy.|Club · Elige un baile en Acción y reproduce una canción para bailar y cantar.|Clube · Escolha uma dança em Ação e toque uma música para dançar e cantar.|舞厅 · 在动作中选择舞蹈，然后播放歌曲即可边唱边跳。
Local motion · GLB / FBX|Animation locale · GLB / FBX|ローカルモーション · GLB / FBX|로컬 동작 · GLB / FBX|Chuyển động cục bộ · GLB / FBX|Movimiento local · GLB / FBX|Movimento local · GLB / FBX|本地动作 · GLB / FBX
Studio|Studio|編集|편집|Studio|Estudio|Estúdio|工作室
Explore|Explorer|探索|탐험|Khám phá|Explorar|Explorar|探索
Reel|Démo|映像|영상|Video|Vídeo|Vídeo|短片
Focus|Isoler|集中|집중|Tập trung|Enfocar|Foco|专注
Exit|Quitter|戻る|종료|Thoát|Salir|Sair|退出
Link|Lien|リンク|링크|Liên kết|Enlace|Link|链接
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
Hair, wardrobe & photo|Coiffure, tenue et photo|髪型・服装・写真|머리, 의상 및 사진|Tóc, trang phục và ảnh|Pelo, ropa y foto|Cabelo, roupas e foto|发型、服装和照片
Fit from one photo|Ajuster avec une photo|写真から調整|사진으로 맞추기|Khớp theo ảnh|Ajustar con foto|Ajustar por foto|根据照片调整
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
Jersey & shorts|Maillot et short|ユニフォームと短パン|유니폼과 반바지|Áo thể thao và quần đùi|Camiseta y pantalón corto|Camisa e short|球衣和短裤
Tee & leggings|T-shirt et legging|Tシャツとレギンス|티셔츠와 레깅스|Áo thun và quần bó|Camiseta y mallas|Camiseta e legging|T恤和紧身裤
Hair|Cheveux|髪|머리|Tóc|Pelo|Cabelo|头发
Top|Haut|トップス|상의|Áo|Parte superior|Parte de cima|上装
Bottom|Bas|ボトムス|하의|Quần|Parte inferior|Parte de baixo|下装
Reset wardrobe|Réinitialiser la tenue|服装をリセット|의상 초기화|Đặt lại trang phục|Restablecer ropa|Redefinir roupa|重置服装
Body proportions|Proportions|体のバランス|신체 비율|Tỷ lệ cơ thể|Proporciones|Proporções|身体比例
Custom build|Sur mesure|カスタム体型|사용자 체형|Tùy chỉnh|Personalizado|Personalizado|自定义体型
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
Performance|Animation|演技|공연|Biểu diễn|Actuación|Atuação|表演
Action|Action|動作|행동|Hành động|Acción|Ação|动作
Still|Immobile|静止|정지|Đứng yên|Quieto|Parado|静止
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
Sing along|Karaoké|一緒に歌う|따라 부르기|Hát theo|Cantar juntos|Cantar junto|跟唱
♪ Sing demo|♪ Démo|♪ 歌のデモ|♪ 노래 데모|♪ Hát thử|♪ Demo|♪ Demo|♪ 试唱
Choose song|Choisir un titre|曲を選択|노래 선택|Chọn bài|Elegir canción|Escolher música|选择歌曲
Record video|Enregistrer une vidéo|録画|녹화|Quay video|Grabar vídeo|Gravar vídeo|录制视频
Stop & save|Arrêter et sauver|停止して保存|중지 및 저장|Dừng và lưu|Parar y guardar|Parar e salvar|停止并保存
Eye contact · Off|Contact visuel · Non|視線追従・オフ|눈 맞춤 · 끔|Giao tiếp mắt · Tắt|Contacto visual · No|Contato visual · Não|眼神跟随 · 关
Eye contact · On|Contact visuel · Oui|視線追従・オン|눈 맞춤 · 켬|Giao tiếp mắt · Bật|Contacto visual · Sí|Contato visual · Sim|眼神跟随 · 开
Gaze|Regard|視線|시선|Ánh mắt|Mirada|Olhar|视线
Expression|Expression|表情|표정|Biểu cảm|Expresión|Expressão|表情
Animation tracks|Pistes d’animation|アニメーション|애니메이션 트랙|Kênh hoạt ảnh|Pistas de animación|Faixas de animação|动画轨道
Hello|Bonjour|挨拶|인사|Xin chào|Hola|Olá|你好
Listen|Écouter|聞く|듣기|Lắng nghe|Escuchar|Ouvir|倾听
Set keyframe|Image clé|キーを設定|키프레임 설정|Đặt khung khóa|Fotograma clave|Quadro-chave|设关键帧
Studio project|Projet Studio|プロジェクト|프로젝트|Dự án Studio|Proyecto|Projeto|工作室项目
Save project|Enregistrer|保存|저장|Lưu dự án|Guardar|Salvar|保存项目
Open project|Ouvrir|開く|열기|Mở dự án|Abrir|Abrir|打开项目
· Rig a static GLB|· Articuler un GLB statique|· 静止GLBに骨格を追加|· 정적 GLB 리깅|· Gắn xương cho GLB tĩnh|· Articular GLB estático|· Rig de GLB estático|· 绑定静态 GLB
Character export|Export du personnage|キャラクター出力|캐릭터 내보내기|Xuất nhân vật|Exportar personaje|Exportar personagem|导出角色
Rig GLB|GLB articulé|リグGLB|리깅 GLB|GLB có xương|GLB con rig|GLB com rig|骨架 GLB
Animated GLB|GLB animé|動画GLB|동작 GLB|GLB động|GLB animado|GLB animado|动画 GLB
Expression timeline|Chronologie des expressions|表情タイムライン|표정 타임라인|Dòng thời gian biểu cảm|Secuencia facial|Linha de expressões|表情时间轴
Import|Importer|読込|가져오기|Nhập|Importar|Importar|导入
Save JSON|Sauver JSON|JSON保存|JSON 저장|Lưu JSON|Guardar JSON|Salvar JSON|保存 JSON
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
Porcelain|Porcelaine|磁器色|도자기색|Trắng sứ|Porcelana|Porcelana|瓷白
Warm grey|Gris chaud|暖灰色|따뜻한 회색|Xám ấm|Gris cálido|Cinza quente|暖灰色
Motion library|Mouvements|動作一覧|동작 목록|Thư viện động tác|Movimientos|Movimentos|动作库
Play all|Tout lire|全て再生|모두 재생|Phát tất cả|Ver todo|Ver tudo|全部播放
Speed|Vitesse|速度|속도|Tốc độ|Velocidad|Velocidade|速度
Support|Soutien|サポート|지원|Hỗ trợ|Apoyo|Apoio|支持
Licenses & support|Licences et soutien|ライセンスと支援|라이선스 및 후원|Giấy phép và hỗ trợ|Licencias y apoyo|Licenças e apoio|许可与支持
Financial support|Soutien financier|寄付|후원|Ủng hộ tài chính|Apoyo económico|Apoio financeiro|赞助
Support Bui Cong Nguyen on PayPal ↗|Soutenir Bui Cong Nguyen sur PayPal ↗|PayPalでBui Cong Nguyenを支援 ↗|PayPal로 Bui Cong Nguyen 후원 ↗|Ủng hộ Bui Cong Nguyen qua PayPal ↗|Apoya a Bui Cong Nguyen en PayPal ↗|Apoie Bui Cong Nguyen no PayPal ↗|通过 PayPal 支持 Bui Cong Nguyen ↗
Height target · {0} cm|Taille cible · {0} cm|目標身長 · {0} cm|목표 키 · {0} cm|Chiều cao mục tiêu · {0} cm|Altura objetivo · {0} cm|Altura alvo · {0} cm|目标身高 · {0} cm
Height|Taille|身長|키|Chiều cao|Altura|Altura|身高
Weight|Poids|体重|체중|Cân nặng|Peso|Peso|体重
Muscle|Muscles|筋肉|근육|Cơ bắp|Músculo|Músculos|肌肉
Proportions|Proportions|比率|비율|Tỷ lệ|Proporciones|Proporções|比例
Balanced|Équilibré|標準|균형|Cân đối|Equilibrado|Equilibrado|均衡
Athletic|Sportif|スポーツ|운동형|Thể thao|Atlético|Atlético|运动型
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
5 portraits · PNG|5 portraits · PNG|顔5方向・PNG|얼굴 5컷 · PNG|5 ảnh mặt · PNG|5 retratos · PNG|5 retratos · PNG|5 张肖像 · PNG`;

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
 [/^Height target · (\d+) cm$/,'Height target · {0} cm']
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
