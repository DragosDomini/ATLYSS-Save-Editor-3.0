import type { LanguageCode } from './translations';

export interface GuideCopy {
  title: string;
  subtitle: string;
  steps: { title: string; body: string }[];
  tipsTitle: string;
  tips: string[];
  controlsTitle: string;
  controls: { name: string; desc: string }[];
}

export const GUIDE_TRANSLATIONS: Record<LanguageCode, GuideCopy> = {
  en: {
    title: 'How to Use ATLYSS Save Editor',
    subtitle: 'Everything runs locally in your browser — your save files are never uploaded anywhere.',
    steps: [
      {
        title: 'Close ATLYSS and back up your saves',
        body: 'Close the game so it does not overwrite your edits. Copy your entire profileCollections folder (see the Steam path below) to a safe location before changing anything.',
      },
      {
        title: 'Pick your language and item list version',
        body: 'Select any of the 32 languages at the top. The editor supports ATLYSS 12026.a3 saves directly — any newer fields or item names already in your save are preserved automatically. Choose a bundled item list (All Obtainable Items, 72025.a3, or Beta 1.5.8a), or click Choose JSON to load a newer custom config. Only items obtainable through normal gameplay are included.',
      },
      {
        title: 'Open your save files',
        body: 'Click Load Folder to open your whole profileCollections folder, click Load File to pick a single character save (such as atl_characterProfile_0), or drag and drop files directly onto the page. Want to test first? Click Load Sample Save. Your loaded files appear under Selected Files with a * next to any file that has unsaved edits.',
      },
      {
        title: 'Edit values safely in Fields view',
        body: 'Use the filter box to search by field name or value. Leading underscores are hidden visually (for example, _Health displays as Health) — hover any label to see its raw JSON key. Click arrows to expand or collapse nested groups and lists, click Add or the trash icon for list entries, and click true/false buttons to toggle options. Numbers stay numbers so the game reads them cleanly.',
      },
      {
        title: 'Use smart dropdowns, Raw JSON, and the Item Catalog',
        body: 'Item name fields (itemName) include a searchable dropdown of obtainable items. Race (raceTag), class (classTag / classID), and enchantments (modifierID / modifierTag) use direct dropdown menus with valid ATLYSS choices. Switch to the Raw JSON tab if you prefer editing text directly — live validation warns you about syntax errors. Expand Item Catalog below to browse and filter items by update (Beta 1.5.8a or 72025.a3), category, and level, and copy exact names.',
      },
      {
        title: 'Download and replace the original file',
        body: 'Use Revert anytime to restore the file as it was loaded, or Copy JSON to copy your edited data. Leave "Keep original filename (without .json for ATLYSS)" checked and click Download Modified File. Move the downloaded file into profileCollections, replace the matching character file, and launch ATLYSS to confirm your edits.',
      },
    ],
    controlsTitle: 'Helpful controls at a glance',
    controls: [
      { name: 'Selected Files (*)', desc: 'Click any file to switch between characters, or click the trash icon to remove it from the editor list (this never deletes files on your computer).' },
      { name: 'Revert', desc: 'Appears after you edit a file and undoes all unsaved changes back to the version you loaded.' },
      { name: 'Keep original filename', desc: 'Removes the .json extension on download because ATLYSS saves do not end in .json.' },
    ],
    tipsTitle: 'Troubleshooting & tips',
    tips: [
      'If edits do not appear in-game, double-check that the replaced file has the exact original name (for example, atl_characterProfile_0) with no .json extension and no (1) suffix added by your browser.',
      'If a save fails to load or looks wrong, close the game and copy back the backup folder you made in Step 1.',
      'Your save files stay on your device at all times — only the language preference is saved in your browser.',
    ],
  },
  zh: {
    title: 'ATLYSS 存檔編輯器使用說明',
    subtitle: '所有操作均在瀏覽器本機執行，存檔不會上傳至任何伺服器。',
    steps: [
      {
        title: '關閉 ATLYSS 並先備份存檔',
        body: '請先關閉遊戲以免覆蓋修改內容。動手前將整個 profileCollections 資料夾（見下方 Steam 路徑）複製到安全位置備份。',
      },
      {
        title: '選擇語言與遊戲版本物品清單',
        body: '在上方選擇 32 種語言之一。挑選對應遊戲版本的物品清單（全部可獲得物品、72025.a3 或 Beta 1.5.8a），或按「選擇 JSON」載入自訂設定。清單僅包含正常遊玩可取得的物品。',
      },
      {
        title: '開啟存檔檔案',
        body: '按「載入資料夾」開啟整個 profileCollections 資料夾，按「載入檔案」挑選單一角色存檔（例如 atl_characterProfile_0），或直接拖放檔案至此頁面。想先試用可按「載入範例存檔」。已載入的檔案會顯示於「已選擇的檔案」清單，有未下載修改的檔案旁會顯示 *。',
      },
      {
        title: '在「欄位」檢視中安全編輯數值',
        body: '可使用篩選框依欄位名稱或數值搜尋。介面會隱藏開頭底線（例如 _Health 顯示為 Health），將游標停在標籤上即可查看原始 JSON 鍵名。點擊箭頭可展開或收合群組與清單，使用「新增」與垃圾桶圖示管理清單項目，點擊 true/false 切換開關。數字欄位會保留數字型別，確保遊戲正確讀取。',
      },
      {
        title: '善用智慧下拉選單、原始 JSON 與物品目錄',
        body: '物品名稱欄位（itemName）提供可搜尋的下拉選單。種族（raceTag）、職業（classTag / classID）與附魔（modifierID / modifierTag）則直接使用僅含 ATLYSS 有效選項的下拉選單。需要直接編輯文字時可切換至「原始 JSON」分頁（具即時錯誤檢查）。下方展開「物品目錄」可依分類與等級瀏覽並複製正確物品名稱。',
      },
      {
        title: '下載並覆蓋原存檔',
        body: '隨時可按「還原」回復剛載入時的內容，或按「複製 JSON」。請保持勾選「保留原始檔名（移除 .json 以供 ATLYSS 讀取）」，再按「下載修改後的檔案」。將檔案放回 profileCollections 覆蓋原檔後啟動遊戲即可。',
      },
    ],
    controlsTitle: '常用功能說明',
    controls: [
      { name: '已選擇的檔案 (*)', desc: '點擊檔名可切換角色存檔；按垃圾桶圖示只會從編輯清單移除，不會刪除電腦裡的檔案。' },
      { name: '還原', desc: '修改過檔案後才會出現，可將內容回復至最初載入的狀態。' },
      { name: '保留原始檔名', desc: '下載時自動移除 .json 副檔名，避免 ATLYSS 無法辨識存檔。' },
    ],
    tipsTitle: '排解問題與提示',
    tips: [
      '若遊戲內沒看到變更，請確認檔名完全一致（例如 atl_characterProfile_0），結尾沒有 .json 也沒有瀏覽器自動加上的 (1)。',
      '若存檔異常或無法載入，請關閉遊戲並還原步驟 1 建立的備份資料夾。',
      '存檔全程僅在本機處理，瀏覽器只會記住您的語言偏好。',
    ],
  },
  'zh-CN': {
    title: 'ATLYSS 存档编辑器使用说明',
    subtitle: '所有操作均在浏览器本地执行，存档不会上传到任何服务器。',
    steps: [
      {
        title: '关闭 ATLYSS 并先备份存档',
        body: '请先关闭游戏以免覆盖修改内容。修改前将整个 profileCollections 文件夹（见下方 Steam 路径）复制到安全位置备份。',
      },
      {
        title: '选择语言与游戏版本物品列表',
        body: '在顶部选择 32 种语言之一。选择对应版本的物品列表（全部可获得物品、72025.a3 或 Beta 1.5.8a），或点击“选择 JSON”加载自定义配置。列表仅包含正常游玩可获得的物品。',
      },
      {
        title: '打开存档文件',
        body: '点击“加载文件夹”打开整个 profileCollections 文件夹，点击“加载文件”选择单个角色存档（如 atl_characterProfile_0），或直接拖拽文件到此页面。想先体验可点击“加载示例存档”。已加载文件会列在“已选择的文件”中，未下载修改的文件旁会有 * 标记。',
      },
      {
        title: '在“字段”视图中安全编辑',
        body: '用筛选框按字段名或值搜索。界面会隐藏开头下划线（如 _Health 显示为 Health），悬停标签可查看原始 JSON 键名。点击箭头展开或收起分组和列表，使用“添加”和删除图标管理列表项，点击 true/false 切换开关。数字字段会自动保留数字类型。',
      },
      {
        title: '使用智能下拉菜单、原始 JSON 和物品目录',
        body: '物品名字段（itemName）提供可搜索的下拉菜单。种族（raceTag）、职业（classTag / classID）与附魔（modifierID / modifierTag）使用仅包含 ATLYSS 有效选项的下拉菜单。如需直接编辑文本可切换到“原始 JSON”标签（带实时语法检查）。展开下方“物品目录”可按分类和等级浏览并复制准确物品名。',
      },
      {
        title: '下载并替换原存档',
        body: '随时可点击“还原”恢复初始内容，或点击“复制 JSON”。保持勾选“保留原始文件名（去掉 .json 供 ATLYSS 读取）”，然后点击“下载修改后的文件”。放入 profileCollections 替换原文件后启动游戏即可。',
      },
    ],
    controlsTitle: '常用功能说明',
    controls: [
      { name: '已选择的文件 (*)', desc: '点击文件名切换角色；点击垃圾桶图标仅从编辑列表移除，不会删除电脑上的文件。' },
      { name: '还原', desc: '修改文件后出现，可将内容恢复到刚加载时的状态。' },
      { name: '保留原始文件名', desc: '下载时自动去掉 .json 后缀，确保 ATLYSS 能识别存档。' },
    ],
    tipsTitle: '常见问题与提示',
    tips: [
      '若游戏中未生效，请检查文件名是否与原文件完全一致（如 atl_characterProfile_0），没有 .json 或浏览器自动加的 (1)。',
      '若存档异常，请关闭游戏并还原步骤 1 的备份文件夹。',
      '存档全程仅在本地处理，浏览器只保存语言偏好。',
    ],
  },
  jp: {
    title: 'ATLYSS セーブエディターの使い方',
    subtitle: '処理はすべてブラウザ内で完結し、セーブデータが外部に送信されることはありません。',
    steps: [
      {
        title: 'ATLYSS を終了し、先にバックアップを取る',
        body: '変更が上書きされないようゲームを終了してください。編集前に profileCollections フォルダ全体（下の Steam パス参照）を安全な場所へコピーして保存してください。',
      },
      {
        title: '言語とゲームバージョンのアイテム一覧を選ぶ',
        body: '上部で 32 言語から選択できます。ゲームバージョンに合う一覧（入手可能な全アイテム、72025.a3、Beta 1.5.8a）を選ぶか、「JSONを選択」でカスタム設定を読み込めます。一覧には通常プレイで入手可能なアイテムのみ含まれます。',
      },
      {
        title: 'セーブファイルを読み込む',
        body: '「フォルダ読込」で profileCollections フォルダ全体、「ファイル読込」で個別のセーブ（例: atl_characterProfile_0）を開けます。ページへのドラッグ＆ドロップにも対応。試したい場合は「サンプル読込」を使ってください。読み込んだファイルは「選択中のファイル」に表示され、未保存の変更がある項目には * が付きます。',
      },
      {
        title: '「フィールド」画面で安全に編集する',
        body: 'フィルター欄で項目名や値を検索できます。先頭のアンダースコアは画面上非表示（例: _Health は Health と表示）になり、ラベルにカーソルを合わせると元の JSON キーを確認できます。矢印でグループを開閉し、「追加」やゴミ箱アイコンで配列を編集し、true/false ボタンでオン・オフを切り替えます。数値型はそのまま維持されます。',
      },
      {
        title: 'ドロップダウン・生JSON・アイテム一覧を活用する',
        body: 'itemName は検索付きドロップダウン、種族 (raceTag)・クラス (classTag / classID)・エンチャント (modifierID / modifierTag) は ATLYSS で有効な選択肢のみのドロップダウンで編集できます。直接編集したい場合は「生JSON」タブを使用してください（構文エラーをリアルタイム検出）。下の「アイテム一覧」ではカテゴリやレベル別に検索・コピーできます。',
      },
      {
        title: 'ダウンロードして元のファイルを置き換える',
        body: '「元に戻す」で読み込み直後の状態に復元でき、「JSONコピー」も利用できます。「元のファイル名を維持 (.json なし)」にチェックを入れたまま「変更したファイルをダウンロード」をクリックし、profileCollections 内の同じファイル名と置き換えてゲームを起動してください。',
      },
    ],
    controlsTitle: '主な操作',
    controls: [
      { name: '選択中のファイル (*)', desc: 'クリックでキャラクターを切り替え。ゴミ箱アイコンはリストから外すだけで、PC 上のファイルは削除しません。' },
      { name: '元に戻す', desc: '変更後に表示され、読み込み時の状態へ戻します。' },
      { name: '元のファイル名を維持', desc: 'ATLYSS が認識できるよう、ダウンロード時に .json 拡張子を外します。' },
    ],
    tipsTitle: 'トラブルシューティング',
    tips: [
      '反映されない場合は、ファイル名が元のまま（例: atl_characterProfile_0）で、.json やブラウザが付与した (1) が付いていないか確認してください。',
      '読み込みに失敗する場合は、ゲームを閉じて手順 1 のバックアップフォルダを戻してください。',
      'セーブデータは端末外へ送信されず、ブラウザに保存されるのは言語設定のみです。',
    ],
  },
  ko: {
    title: 'ATLYSS 세이브 에디터 사용법',
    subtitle: '모든 작업은 브라우저 안에서 로컬로 처리되며 파일이 서버로 업로드되지 않습니다.',
    steps: [
      {
        title: '게임을 종료하고 먼저 백업하세요',
        body: '변경 사항이 덮어씌워지지 않도록 ATLYSS를 종료하세요. 수정 전에 profileCollections 폴더 전체(아래 Steam 경로 참고)를 안전한 곳에 복사해 두세요.',
      },
      {
        title: '언어와 게임 버전 아이템 목록 선택',
        body: '상단에서 32개 언어 중 하나를 선택하세요. 게임 버전에 맞는 목록(획득 가능한 전체 아이템, 72025.a3, Beta 1.5.8a)을 고르거나 JSON 선택으로 사용자 지정 설정을 불러올 수 있습니다. 정상 플레이로 획득 가능한 아이템만 표시됩니다.',
      },
      {
        title: '세이브 파일 열기',
        body: '폴더 불러오기로 profileCollections 전체를 열거나, 파일 불러오기로 캐릭터 파일 하나(예: atl_characterProfile_0)를 선택하거나, 페이지에 직접 끌어다 놓으세요. 먼저 테스트하려면 예시 세이브 불러오기를 클릭하세요. 목록의 * 표시는 저장되지 않은 변경 사항이 있음을 뜻합니다.',
      },
      {
        title: '필드 보기에서 안전하게 수정하기',
        body: '필터 입력란에서 항목 이름이나 값을 검색할 수 있습니다. 앞의 밑줄은 화면에서만 숨겨지며(예: _Health → Health), 라벨에 마우스를 올리면 원래 JSON 키를 볼 수 있습니다. 화살표로 묶음을 펼치거나 접고, 추가/삭제 버튼으로 목록 항목을 관리하며, true/false 버튼으로 토글하세요. 숫자는 숫자 형식으로 유지됩니다.',
      },
      {
        title: '드롭다운, 원본 JSON, 아이템 목록 활용',
        body: 'itemName은 검색 가능한 아이템 드롭다운으로 제공되며, 종족(raceTag), 직업(classTag / classID), 인챈트(modifierID / modifierTag)는 유효한 ATLYSS 옵션만 담긴 드롭다운을 사용합니다. 텍스트를 직접 편집하려면 원본 JSON 탭을 이용하세요(실시간 오류 검사 지원). 아래 아이템 목록에서 카테고리와 레벨별로 찾아 복사할 수 있습니다.',
      },
      {
        title: '다운로드 후 원본 파일 교체',
        body: '되돌리기로 불러온 당시 상태로 복원하거나 JSON 복사를 할 수 있습니다. "원본 이름 유지 (ATLYSS용 .json 제외)"를 체크한 채 수정된 파일 다운로드를 클릭하고, profileCollections 폴더의 기존 파일과 교체한 뒤 게임을 실행하세요.',
      },
    ],
    controlsTitle: '주요 기능 안내',
    controls: [
      { name: '선택된 파일 (*)', desc: '파일을 클릭해 캐릭터를 전환합니다. 휴지통 아이콘은 목록에서만 제거하며 실제 파일을 삭제하지 않습니다.' },
      { name: '되돌리기', desc: '수정 후 나타나며 처음 불러온 상태로 되돌립니다.' },
      { name: '원본 이름 유지', desc: 'ATLYSS가 인식할 수 있도록 .json 확장자를 제거해 다운로드합니다.' },
    ],
    tipsTitle: '문제 해결 및 팁',
    tips: [
      '게임에 반영되지 않으면 파일 이름이 원래대로인지(예: atl_characterProfile_0), 뒤에 .json이나 (1)이 붙지 않았는지 확인하세요.',
      '파일이 이상하면 게임을 닫고 1단계의 백업 폴더로 복원하세요.',
      '세이브 파일은 항상 내 기기에만 머무르며 언어 설정만 브라우저에 저장됩니다.',
    ],
  },
  es: {
    title: 'Cómo usar el Editor de Guardados de ATLYSS',
    subtitle: 'Todo se procesa localmente en tu navegador; tus archivos nunca se suben a ningún servidor.',
    steps: [
      {
        title: 'Cierra ATLYSS y haz una copia de seguridad',
        body: 'Cierra el juego para que no sobrescriba los cambios. Copia toda la carpeta profileCollections (ver la ruta de Steam más abajo) en un lugar seguro antes de editar.',
      },
      {
        title: 'Elige tu idioma y la versión de la lista de objetos',
        body: 'Selecciona cualquiera de los 32 idiomas arriba. Elige la lista que coincida con tu versión (Todos los objetos obtenibles, 72025.a3 o Beta 1.5.8a), o pulsa Elegir JSON para cargar una configuración personalizada. Solo se incluyen objetos obtenibles jugando.',
      },
      {
        title: 'Abre tus archivos de guardado',
        body: 'Pulsa Cargar carpeta para abrir toda profileCollections, Cargar archivo para un personaje concreto (p. ej. atl_characterProfile_0) o arrastra los archivos a la página. Para probar primero, usa Cargar ejemplo. Los archivos cargados aparecen en Archivos seleccionados con un * si tienen cambios sin descargar.',
      },
      {
        title: 'Edita valores de forma segura en Campos',
        body: 'Usa el filtro para buscar por nombre o valor. Los guiones bajos iniciales se ocultan visualmente (p. ej. _Health se muestra como Health); pasa el cursor sobre la etiqueta para ver la clave JSON exacta. Usa las flechas para desplegar grupos, Añadir o la papelera para listas, y los botones true/false para interruptores. Los números siguen siendo números.',
      },
      {
        title: 'Usa menús desplegables, JSON sin formato y el Catálogo',
        body: 'Los campos itemName usan un desplegable con búsqueda. Raza (raceTag), clase (classTag / classID) y encantamientos (modifierID / modifierTag) usan desplegables directos con opciones válidas de ATLYSS. En JSON sin formato puedes editar el texto con comprobación de errores en tiempo real. Despliega el Catálogo de objetos para filtrar por categoría y nivel y copiar nombres exactos.',
      },
      {
        title: 'Descarga y reemplaza el archivo original',
        body: 'Pulsa Revertir cuando quieras volver al estado original o Copiar JSON. Mantén marcada "Mantener nombre original (sin .json para ATLYSS)" y pulsa Descargar archivo modificado. Colócalo en profileCollections reemplazando el archivo correspondiente y abre ATLYSS.',
      },
    ],
    controlsTitle: 'Controles útiles de un vistazo',
    controls: [
      { name: 'Archivos seleccionados (*)', desc: 'Haz clic para cambiar de personaje. La papelera solo lo quita de la lista del editor; no borra el archivo de tu PC.' },
      { name: 'Revertir', desc: 'Aparece tras editar un archivo y deshace los cambios hasta el estado cargado.' },
      { name: 'Mantener nombre original', desc: 'Quita la extensión .json al descargar para que ATLYSS reconozca el archivo.' },
    ],
    tipsTitle: 'Solución de problemas y consejos',
    tips: [
      'Si no ves los cambios en el juego, comprueba que el nombre coincida exactamente (p. ej. atl_characterProfile_0), sin .json ni (1).',
      'Si algo falla, cierra el juego y restaura la copia de seguridad del paso 1.',
      'Tus archivos nunca salen de tu equipo; el navegador solo guarda tu idioma.',
    ],
  },
  'es-419': {
    title: 'Cómo usar el Editor de Guardados de ATLYSS',
    subtitle: 'Todo se procesa localmente en tu navegador; tus archivos nunca se suben a ningún servidor.',
    steps: [
      {
        title: 'Cierra ATLYSS y haz un respaldo',
        body: 'Cierra el juego para que no sobrescriba tus cambios. Copia la carpeta profileCollections completa (consulta la ruta de Steam abajo) a un lugar seguro antes de editar.',
      },
      {
        title: 'Elige idioma y versión de la lista de objetos',
        body: 'Selecciona cualquiera de los 32 idiomas arriba. Elige la lista que coincida con tu versión (Todos los objetos obtenibles, 72025.a3 o Beta 1.5.8a), o usa Elegir JSON para cargar una configuración personalizada. Solo aparecen objetos conseguibles jugando.',
      },
      {
        title: 'Abre tus archivos de guardado',
        body: 'Haz clic en Cargar carpeta para abrir profileCollections completa, en Cargar archivo para un solo personaje (como atl_characterProfile_0) o arrastra los archivos a la página. Para probar primero, usa Cargar partida de prueba. Los archivos con cambios sin descargar muestran un *.',
      },
      {
        title: 'Edita con seguridad en Campos',
        body: 'Filtra por nombre de campo o valor. Los guiones bajos iniciales se ocultan visualmente (por ejemplo, _Health se ve como Health); pasa el cursor sobre la etiqueta para ver la clave JSON original. Usa las flechas para abrir o cerrar grupos, Agregar o la papelera en listas y true/false en interruptores. Los números conservan su formato numérico.',
      },
      {
        title: 'Usa menús desplegables, JSON sin formato y Catálogo',
        body: 'itemName tiene un menú desplegable con búsqueda. Raza (raceTag), clase (classTag / classID) y encantamientos (modifierID / modifierTag) usan menús desplegables con opciones válidas de ATLYSS. JSON sin formato permite editar texto directo con validación en vivo. Abre el Catálogo de objetos para filtrar por categoría y nivel y copiar nombres exactos.',
      },
      {
        title: 'Descarga y reemplaza el archivo original',
        body: 'Usa Revertir para restaurar el archivo o Copiar JSON. Deja marcada "Mantener nombre original (sin .json para ATLYSS)" y haz clic en Descargar archivo modificado. Reemplaza el archivo correspondiente en profileCollections y abre ATLYSS.',
      },
    ],
    controlsTitle: 'Controles útiles',
    controls: [
      { name: 'Archivos seleccionados (*)', desc: 'Haz clic para cambiar de personaje. Quitar solo lo saca de la lista del editor y no borra archivos de tu computadora.' },
      { name: 'Revertir', desc: 'Aparece cuando haces cambios y restaura el archivo original cargado.' },
      { name: 'Mantener nombre original', desc: 'Quita .json al descargar para que ATLYSS reconozca tu partida.' },
    ],
    tipsTitle: 'Consejos y solución de problemas',
    tips: [
      'Si no aparecen tus cambios en el juego, revisa que el nombre sea idéntico (como atl_characterProfile_0), sin .json ni (1).',
      'Si algo sale mal, cierra el juego y restaura el respaldo del paso 1.',
      'Tus archivos nunca salen de tu equipo; solo se guarda tu idioma en el navegador.',
    ],
  },
  pt: {
    title: 'Como usar o Editor de Saves de ATLYSS',
    subtitle: 'Tudo roda localmente no seu navegador — seus arquivos nunca são enviados para nenhum servidor.',
    steps: [
      {
        title: 'Feche o ATLYSS e faça backup',
        body: 'Feche o jogo para não sobrescrever suas alterações. Copie a pasta profileCollections inteira (veja o caminho do Steam abaixo) para um local seguro antes de editar.',
      },
      {
        title: 'Escolha idioma e versão da lista de itens',
        body: 'Selecione um dos 32 idiomas no topo. Escolha a lista da sua versão (Todos os itens obteníveis, 72025.a3 ou Beta 1.5.8a), ou clique em Escolher JSON para um arquivo personalizado. Apenas itens obteníveis jogando são exibidos.',
      },
      {
        title: 'Abra seus arquivos de save',
        body: 'Clique em Carregar Pasta para abrir profileCollections inteira, Carregar Arquivo para um personagem (ex.: atl_characterProfile_0) ou arraste os arquivos para a página. Use Carregar Save de Exemplo para testar primeiro. Arquivos com alterações pendentes exibem um *.',
      },
      {
        title: 'Edite com segurança na aba Campos',
        body: 'Use o filtro para buscar por nome ou valor. Sublinhados iniciais ficam ocultos (ex.: _Health aparece como Health); passe o mouse sobre o rótulo para ver a chave JSON real. Use as setas para abrir/fechar grupos, Adicionar ou lixeira em listas e botões true/false em opções. Números continuam como números.',
      },
      {
        title: 'Use menus suspensos, JSON Bruto e Catálogo',
        body: 'itemName usa menu suspenso pesquisável. Raça (raceTag), classe (classTag / classID) e encantamentos (modifierID / modifierTag) usam menus diretos com opções válidas do ATLYSS. Em JSON Bruto há validação de erros em tempo real. Abra o Catálogo de Itens para filtrar por categoria e nível e copiar nomes exatos.',
      },
      {
        title: 'Baixe e substitua o arquivo original',
        body: 'Clique em Reverter para desfazer alterações ou Copiar JSON. Mantenha marcada "Manter nome original (sem .json para ATLYSS)" e clique em Baixar Arquivo Modificado. Substitua o arquivo correspondente em profileCollections e abra o jogo.',
      },
    ],
    controlsTitle: 'Controles úteis',
    controls: [
      { name: 'Arquivos Selecionados (*)', desc: 'Clique para alternar entre personagens. A lixeira só remove da lista do editor, não apaga do computador.' },
      { name: 'Reverter', desc: 'Aparece após editar e restaura o arquivo carregado.' },
      { name: 'Manter nome original', desc: 'Remove a extensão .json no download para que o ATLYSS reconheça o save.' },
    ],
    tipsTitle: 'Dicas e solução de problemas',
    tips: [
      'Se as mudanças não aparecerem no jogo, verifique se o nome está idêntico (ex.: atl_characterProfile_0), sem .json ou (1).',
      'Se algo der errado, feche o jogo e restaure o backup feito no passo 1.',
      'Seus saves nunca saem do dispositivo; apenas o idioma fica salvo no navegador.',
    ],
  },
  'pt-PT': {
    title: 'Como usar o Editor de Ficheiros Guardados do ATLYSS',
    subtitle: 'Tudo decorre localmente no navegador — os seus ficheiros nunca são enviados para servidores.',
    steps: [
      {
        title: 'Feche o ATLYSS e faça uma cópia de segurança',
        body: 'Feche o jogo para evitar que substitua as alterações. Copie toda a pasta profileCollections (veja o caminho do Steam abaixo) para um local seguro antes de editar.',
      },
      {
        title: 'Escolha o idioma e a versão da lista de itens',
        body: 'Selecione um dos 32 idiomas no topo. Escolha a lista da sua versão (Todos os itens obteníveis, 72025.a3 ou Beta 1.5.8a), ou clique em Escolher JSON para um ficheiro personalizado. Apenas itens obteníveis a jogar são listados.',
      },
      {
        title: 'Abra os seus ficheiros guardados',
        body: 'Clique em Carregar pasta para abrir toda a profileCollections, Carregar ficheiro para um único personagem (ex.: atl_characterProfile_0) ou arraste os ficheiros para a página. Use Carregar jogo de exemplo para experimentar. Ficheiros alterados mostram um *.',
      },
      {
        title: 'Edite com segurança em Campos',
        body: 'Use o filtro para procurar por nome ou valor. Os sublinhados iniciais são ocultados visualmente (ex.: _Health aparece como Health); passe o cursor para ver a chave JSON exata. Use as setas para expandir/recolher grupos, Adicionar ou o lixo para listas e true/false para opções. Os números mantêm o tipo numérico.',
      },
      {
        title: 'Use menus pendentes, JSON em bruto e Catálogo',
        body: 'itemName tem uma lista pesquisável. Raça (raceTag), classe (classTag / classID) e encantamentos (modifierID / modifierTag) usam menus pendentes com opções válidas do ATLYSS. Em JSON em bruto existe validação em tempo real. Expanda o Catálogo de itens para filtrar por categoria e nível e copiar nomes exatos.',
      },
      {
        title: 'Transfira e substitua o ficheiro original',
        body: 'Use Reverter para restaurar o ficheiro carregado ou Copiar JSON. Mantenha ativa a opção "Manter nome original (sem .json para o ATLYSS)" e clique em Transferir ficheiro modificado. Substitua o ficheiro em profileCollections e inicie o jogo.',
      },
    ],
    controlsTitle: 'Controlos úteis',
    controls: [
      { name: 'Ficheiros selecionados (*)', desc: 'Clique para alternar entre personagens. O ícone do lixo apenas remove da lista do editor.' },
      { name: 'Reverter', desc: 'Surge após editar e repõe o ficheiro originalmente carregado.' },
      { name: 'Manter nome original', desc: 'Remove a extensão .json na transferência para que o ATLYSS reconheça o ficheiro.' },
    ],
    tipsTitle: 'Dicas e resolução de problemas',
    tips: [
      'Se as alterações não aparecerem no jogo, confirme que o nome é exato (ex.: atl_characterProfile_0), sem .json nem (1).',
      'Se algo falhar, feche o jogo e reponha a cópia de segurança do passo 1.',
      'Os seus ficheiros permanecem sempre no seu dispositivo; apenas o idioma fica guardado no navegador.',
    ],
  },
  fr: {
    title: 'Comment utiliser l’éditeur de sauvegardes ATLYSS',
    subtitle: 'Tout s’exécute localement dans votre navigateur — vos fichiers ne sont jamais envoyés ailleurs.',
    steps: [
      {
        title: 'Fermez ATLYSS et sauvegardez vos fichiers',
        body: 'Fermez le jeu pour éviter qu’il n’écrase vos modifications. Copiez tout le dossier profileCollections (chemin Steam ci-dessous) dans un endroit sûr avant toute édition.',
      },
      {
        title: 'Choisissez votre langue et la version de la liste',
        body: 'Sélectionnez l’une des 32 langues en haut. Choisissez la liste correspondant à votre version (Tous les objets obtenables, 72025.a3 ou Beta 1.5.8a), ou cliquez sur Choisir JSON pour un fichier personnalisé. Seuls les objets obtenables en jeu sont affichés.',
      },
      {
        title: 'Ouvrez vos fichiers de sauvegarde',
        body: 'Cliquez sur Charger le dossier pour ouvrir profileCollections, Charger un fichier pour un personnage (ex. atl_characterProfile_0) ou glissez-déposez vos fichiers sur la page. Testez librement avec Charger un exemple. Un * marque les fichiers modifiés non téléchargés.',
      },
      {
        title: 'Modifiez vos valeurs dans l’onglet Champs',
        body: 'Filtrez par nom ou valeur. Les tirets bas initiaux sont masqués visuellement (ex. _Health devient Health) ; survolez un libellé pour voir la clé JSON exacte. Utilisez les flèches pour ouvrir/fermer les groupes, Ajouter ou la corbeille pour les listes et true/false pour les interrupteurs. Les nombres conservent leur type numérique.',
      },
      {
        title: 'Listes déroulantes, JSON brut et Catalogue',
        body: 'itemName utilise une liste déroulante avec recherche. Race (raceTag), classe (classTag / classID) et enchantements (modifierID / modifierTag) utilisent des menus directs valides pour ATLYSS. JSON brut vérifie la syntaxe en direct. Ouvrez le Catalogue d’objets pour filtrer par catégorie/niveau et copier les noms exacts.',
      },
      {
        title: 'Téléchargez et remplacez le fichier d’origine',
        body: 'Cliquez sur Rétablir pour annuler vos modifications ou Copier JSON. Laissez « Conserver le nom d’origine (sans .json pour ATLYSS) » coché puis cliquez sur Télécharger le fichier modifié. Remplacez le fichier dans profileCollections et lancez ATLYSS.',
      },
    ],
    controlsTitle: 'Commandes utiles',
    controls: [
      { name: 'Fichiers sélectionnés (*)', desc: 'Cliquez pour changer de personnage. La corbeille retire seulement le fichier de l’éditeur, pas de votre disque.' },
      { name: 'Rétablir', desc: 'Apparaît après modification pour revenir à l’état d’origine chargé.' },
      { name: 'Conserver le nom d’origine', desc: 'Retire l’extension .json au téléchargement pour qu’ATLYSS reconnaisse la sauvegarde.' },
    ],
    tipsTitle: 'Dépannage et conseils',
    tips: [
      'Si rien ne change en jeu, vérifiez que le fichier garde son nom exact (ex. atl_characterProfile_0), sans .json ni (1).',
      'En cas de souci, fermez le jeu et restaurez la copie du dossier faite à l’étape 1.',
      'Vos fichiers restent sur votre appareil ; seule la langue choisie est mémorisée.',
    ],
  },
  de: {
    title: 'Anleitung für den ATLYSS-Savegame-Editor',
    subtitle: 'Alles läuft lokal im Browser — deine Dateien werden niemals hochgeladen.',
    steps: [
      {
        title: 'ATLYSS schließen und Backup anlegen',
        body: 'Schließe das Spiel, damit Änderungen nicht überschrieben werden. Kopiere den gesamten Ordner profileCollections (Steam-Pfad unten) vor dem Bearbeiten an einen sicheren Ort.',
      },
      {
        title: 'Sprache und Item-Liste wählen',
        body: 'Wähle oben eine von 32 Sprachen. Entscheide dich für die passende Version (Alle erhältlichen Items, 72025.a3 oder Beta 1.5.8a) oder lade per JSON wählen eine eigene Konfiguration. Nur regulär erspielbare Items werden gelistet.',
      },
      {
        title: 'Speicherdateien öffnen',
        body: 'Nutze Ordner laden für profileCollections, Datei laden für einzelne Charaktere (z. B. atl_characterProfile_0) oder ziehe Dateien per Drag-and-Drop auf die Seite. Zum Testen gibt es Beispiel laden. Geänderte Dateien tragen ein *.',
      },
      {
        title: 'Werte sicher unter Felder bearbeiten',
        body: 'Suche per Filter nach Feldnamen oder Werten. Führende Unterstriche werden optisch ausgeblendet (z. B. _Health als Health) — beim Überfahren zeigt der Tooltip den exakten JSON-Schlüssel. Klappe Gruppen per Pfeil auf/zu, verwalte Listen mit Hinzufügen/Papierkorb und schalte Booleans per true/false. Zahlen bleiben Zahlen.',
      },
      {
        title: 'Dropdowns, Roh-JSON und Item-Katalog nutzen',
        body: 'itemName bietet ein durchsuchbares Dropdown. Volk (raceTag), Klasse (classTag / classID) und Verzauberungen (modifierID / modifierTag) nutzen kompakte Dropdowns mit gültigen ATLYSS-Werten. Im Tab Roh-JSON hilft eine Live-Fehlerprüfung. Der Item-Katalog filtert nach Kategorie und Level und kopiert exakte Namen.',
      },
      {
        title: 'Herunterladen und Originaldatei ersetzen',
        body: 'Mit Zurücksetzen stellst du die geladene Datei wieder her, oder kopierst das JSON. Lass „Originalnamen behalten (ohne .json für ATLYSS)“ aktiv und klicke Geänderte Datei herunterladen. Ersetze die Datei in profileCollections und starte ATLYSS.',
      },
    ],
    controlsTitle: 'Wichtige Bedienelemente',
    controls: [
      { name: 'Ausgewählte Dateien (*)', desc: 'Per Klick wechseln. Das Papierkorb-Symbol entfernt nur aus der Editor-Liste, nicht vom PC.' },
      { name: 'Zurücksetzen', desc: 'Erscheint nach Änderungen und verwirft ungespeicherte Anpassungen.' },
      { name: 'Originalnamen behalten', desc: 'Entfernt .json beim Download, damit ATLYSS die Datei erkennt.' },
    ],
    tipsTitle: 'Fehlerbehebung & Tipps',
    tips: [
      'Wenn Änderungen im Spiel fehlen, prüfe den Dateinamen (z. B. atl_characterProfile_0) — kein .json und kein (1) am Ende.',
      'Falls ein Spielstand Probleme macht, schließe das Spiel und stelle das Backup aus Schritt 1 wieder her.',
      'Alle Dateien bleiben auf deinem Gerät; im Browser wird nur die Sprache gespeichert.',
    ],
  },
  it: {
    title: 'Come usare l’editor di salvataggi ATLYSS',
    subtitle: 'Tutto viene eseguito in locale nel browser — i tuoi file non vengono mai caricati online.',
    steps: [
      {
        title: 'Chiudi ATLYSS e fai un backup',
        body: 'Chiudi il gioco per evitare che sovrascriva le modifiche. Copia l’intera cartella profileCollections (percorso Steam in basso) in un luogo sicuro prima di modificare.',
      },
      {
        title: 'Scegli lingua e versione dell’elenco oggetti',
        body: 'Seleziona una delle 32 lingue in alto. Scegli la lista della tua versione (Tutti gli oggetti ottenibili, 72025.a3 o Beta 1.5.8a) oppure carica un file JSON personalizzato. Sono inclusi solo oggetti ottenibili giocando.',
      },
      {
        title: 'Apri i file di salvataggio',
        body: 'Usa Carica cartella per profileCollections, Carica file per un singolo personaggio (es. atl_characterProfile_0) o trascina i file nella pagina. Per provare subito clicca Carica salvataggio di esempio. Un * indica modifiche non ancora scaricate.',
      },
      {
        title: 'Modifica in sicurezza nella vista Campi',
        body: 'Usa il filtro per cercare nomi o valori. I trattini bassi iniziali sono nascosti visivamente (es. _Health appare come Health); passa il mouse sull’etichetta per la chiave JSON originale. Apri/chiudi gruppi con le frecce, usa Aggiungi/cestino per le liste e true/false per i toggle. I numeri restano numeri.',
      },
      {
        title: 'Menu a tendina, JSON grezzo e Catalogo',
        body: 'itemName usa un menu con ricerca. Razza (raceTag), classe (classTag / classID) e incantesimi (modifierID / modifierTag) usano menu diretti con valori validi di ATLYSS. In JSON grezzo c’è il controllo errori live. Apri il Catalogo oggetti per filtrare per categoria/livello e copiare i nomi esatti.',
      },
      {
        title: 'Scarica e sostituisci il file originale',
        body: 'Premi Ripristina per tornare allo stato iniziale o Copia JSON. Lascia spuntata "Mantieni nome originale (senza .json per ATLYSS)" e clicca Scarica file modificato. Sostituisci il file in profileCollections e avvia ATLYSS.',
      },
    ],
    controlsTitle: 'Comandi utili',
    controls: [
      { name: 'File selezionati (*)', desc: 'Clicca per cambiare personaggio. Il cestino rimuove solo dall’elenco, non dal PC.' },
      { name: 'Ripristina', desc: 'Compare dopo una modifica e annulla tutti i cambiamenti.' },
      { name: 'Mantieni nome originale', desc: 'Rimuove l’estensione .json così ATLYSS riconosce il salvataggio.' },
    ],
    tipsTitle: 'Risoluzione problemi e consigli',
    tips: [
      'Se non vedi le modifiche nel gioco, verifica che il nome file sia esatto (es. atl_characterProfile_0), senza .json né (1).',
      'In caso di errori, chiudi il gioco e ripristina il backup del passaggio 1.',
      'I salvataggi restano sempre sul tuo computer; il browser memorizza solo la lingua.',
    ],
  },
  nl: {
    title: 'Handleiding voor de ATLYSS Save-editor',
    subtitle: 'Alles draait lokaal in je browser — je opgeslagen spellen worden nergens naartoe geüpload.',
    steps: [
      {
        title: 'Sluit ATLYSS en maak een back-up',
        body: 'Sluit het spel zodat wijzigingen niet worden overschreven. Kopieer de hele map profileCollections (Steam-pad hieronder) eerst naar een veilige plek.',
      },
      {
        title: 'Kies je taal en itemlijstversie',
        body: 'Kies bovenaan een van de 32 talen. Selecteer de passende lijst (Alle verkrijgbare items, 72025.a3 of Beta 1.5.8a) of laad een eigen JSON-configuratie. Alleen normaal verkrijgbare items worden getoond.',
      },
      {
        title: 'Open je opslagbestanden',
        body: 'Klik op Map laden voor profileCollections, Bestand laden voor één personage (bijv. atl_characterProfile_0) of sleep bestanden naar de pagina. Met Voorbeeld laden kun je veilig testen. Een * toont onopgeslagen wijzigingen.',
      },
      {
        title: 'Bewerk veilig in Velden',
        body: 'Gebruik het filter om op naam of waarde te zoeken. Voorloop-underscores worden verborgen (bijv. _Health wordt Health); hover voor de exacte JSON-sleutel. Klap groepen open met de pijltjes, beheer lijsten met Toevoegen/prullenbak en schakel true/false-knoppen. Getallen blijven getallen.',
      },
      {
        title: 'Gebruik dropdowns, Ruwe JSON en de Itemcatalogus',
        body: 'itemName heeft een doorzoekbare dropdown. Ras (raceTag), klasse (classTag / classID) en betoveringen (modifierID / modifierTag) gebruiken directe dropdowns met geldige ATLYSS-opties. Ruwe JSON controleert live op fouten. In de Itemcatalogus filter je op categorie en niveau.',
      },
      {
        title: 'Download en vervang het origineel',
        body: 'Met Herstel keer je terug naar de geladen versie. Laat "Originele naam behouden (zonder .json voor ATLYSS)" aanstaan en klik Aangepast bestand downloaden. Vervang het bestand in profileCollections en start ATLYSS.',
      },
    ],
    controlsTitle: 'Handige functies',
    controls: [
      { name: 'Geselecteerde bestanden (*)', desc: 'Klik om te wisselen. De prullenbak verwijdert alleen uit de editorlijst, niet van je pc.' },
      { name: 'Herstel', desc: 'Verschijnt na bewerken en draait wijzigingen terug.' },
      { name: 'Originele naam behouden', desc: 'Laat .json weg bij het downloaden zodat ATLYSS het bestand leest.' },
    ],
    tipsTitle: 'Tips & probleemoplossing',
    tips: [
      'Geen verandering zichtbaar? Controleer of de bestandsnaam exact klopt (bijv. atl_characterProfile_0), zonder .json of (1).',
      'Gaat er iets mis, sluit dan het spel en zet je back-up uit stap 1 terug.',
      'Je bestanden blijven op je apparaat; alleen de taalkeuze wordt opgeslagen.',
    ],
  },
  pl: {
    title: 'Jak korzystać z Edytora Zapisów ATLYSS',
    subtitle: 'Wszystko działa lokalnie w przeglądarce — Twoje pliki nigdzie nie są wysyłane.',
    steps: [
      {
        title: 'Zamknij ATLYSS i zrób kopię zapasową',
        body: 'Zamknij grę, aby nie nadpisała zmian. Skopiuj cały folder profileCollections (ścieżka Steam poniżej) w bezpieczne miejsce przed edycją.',
      },
      {
        title: 'Wybierz język i wersję listy przedmiotów',
        body: 'U góry wybierz jeden z 32 języków. Dopasuj listę do wersji gry (Wszystkie dostępne przedmioty, 72025.a3 lub Beta 1.5.8a) albo wczytaj własny JSON. Lista zawiera tylko przedmioty zdobywane w grze.',
      },
      {
        title: 'Otwórz pliki zapisu',
        body: 'Kliknij Wczytaj folder dla profileCollections, Wczytaj plik dla pojedynczej postaci (np. atl_characterProfile_0) lub przeciągnij pliki na stronę. Możesz przetestować przez Wczytaj przykład. Gwiazdka * oznacza niezapisane zmiany.',
      },
      {
        title: 'Edytuj bezpiecznie w widoku Pola',
        body: 'Filtruj po nazwie lub wartości. Początkowe podkreślenia są ukryte wizualnie (np. _Health pokazuje się jako Health) — najedź na etykietę, aby zobaczyć oryginalny klucz JSON. Rozwijaj grupy strzałkami, używaj Dodaj/kosz w listach oraz przełączników true/false. Liczby pozostają liczbami.',
      },
      {
        title: 'Używaj list rozwijanych, Surowego JSON i Katalogu',
        body: 'itemName ma listę rozwijaną z wyszukiwaniem. Rasa (raceTag), klasa (classTag / classID) i zaklęcia (modifierID / modifierTag) mają gotowe listy z poprawnymi opcjami ATLYSS. Surowy JSON sprawdza błędy na żywo. Katalog pozwala filtrować wg kategorii i poziomu.',
      },
      {
        title: 'Pobierz i podmień oryginalny plik',
        body: 'Użyj Przywróć, by cofnąć zmiany, lub Kopiuj JSON. Zostaw zaznaczoną opcję "Zachowaj oryginalną nazwę (bez .json dla ATLYSS)" i kliknij Pobierz zmodyfikowany plik. Podmień plik w profileCollections i uruchom grę.',
      },
    ],
    controlsTitle: 'Przydatne funkcje',
    controls: [
      { name: 'Wybrane pliki (*)', desc: 'Kliknij, aby przełączyć postać. Kosz usuwa tylko z listy edytora, nie z dysku.' },
      { name: 'Przywróć', desc: 'Pojawia się po edycji i cofa zmiany do wczytanej wersji.' },
      { name: 'Zachowaj oryginalną nazwę', desc: 'Usuwa rozszerzenie .json przy pobieraniu, aby ATLYSS odczytał zapis.' },
    ],
    tipsTitle: 'Rozwiązywanie problemów',
    tips: [
      'Jeśli zmian nie widać w grze, sprawdź dokładną nazwę (np. atl_characterProfile_0) — bez .json i bez (1).',
      'W razie błędu zamknij grę i przywróć kopię zapasową z kroku 1.',
      'Pliki nie opuszczają komputera; przeglądarka zapisuje tylko wybrany język.',
    ],
  },
  cs: {
    title: 'Jak používat editor uložených her ATLYSS',
    subtitle: 'Vše probíhá lokálně v prohlížeči — vaše soubory se nikam nenahrávají.',
    steps: [
      {
        title: 'Zavřete ATLYSS a zazálohujte soubory',
        body: 'Zavřete hru, aby nepřepsala změny. Před úpravou zkopírujte celou složku profileCollections (cesta Steam níže) na bezpečné místo.',
      },
      {
        title: 'Vyberte jazyk a verzi seznamu předmětů',
        body: 'Nahoře vyberte jeden ze 32 jazyků. Zvolte seznam odpovídající verzi hry (Všechny dostupné předměty, 72025.a3 nebo Beta 1.5.8a), nebo nahrajte vlastní JSON. Zobrazují se jen předměty získatelné hraním.',
      },
      {
        title: 'Otevřete uložené soubory',
        body: 'Klikněte na Načíst složku pro profileCollections, Načíst soubor pro jednu postavu (např. atl_characterProfile_0), nebo soubory přetáhněte na stránku. Na vyzkoušení slouží Načíst ukázku. Hvězdička * označuje neuložené úpravy.',
      },
      {
        title: 'Upravujte v zobrazení Pole',
        body: 'Filtrujte podle názvu nebo hodnoty. Úvodní podtržítka jsou vizuálně skryta (např. _Health se zobrazí jako Health); najetím myší uvidíte původní JSON klíč. Šipkami rozbalíte skupiny, tlačítky Přidat/koš spravujete seznamy a true/false přepínáte volby. Čísla zůstávají čísly.',
      },
      {
        title: 'Rozbalovací nabídky, Surový JSON a Katalog',
        body: 'itemName nabízí vyhledávací seznam. Rasa (raceTag), třída (classTag / classID) a očarování (modifierID / modifierTag) používají přímé rozbalovací nabídky platných hodnot ATLYSS. Surový JSON hlídá chyby v reálném čase. V katalogu lze filtrovat podle kategorie a úrovně.',
      },
      {
        title: 'Stáhněte a nahraďte původní soubor',
        body: 'Tlačítkem Vrátit obnovíte původní stav nebo zkopírujete JSON. Nechte zapnutou volbu "Zachovat původní název (bez .json pro ATLYSS)" a stáhněte upravený soubor. Nahraďte jej v profileCollections a spusťte hru.',
      },
    ],
    controlsTitle: 'Užitečné ovládací prvky',
    controls: [
      { name: 'Vybrané soubory (*)', desc: 'Kliknutím přepnete postavu. Koš odebere soubor jen ze seznamu editoru, ne z disku.' },
      { name: 'Vrátit', desc: 'Zobrazí se po úpravě a vrátí soubor do původního stavu.' },
      { name: 'Zachovat původní název', desc: 'Odstraní příponu .json při stažení, aby ATLYSS soubor načetl.' },
    ],
    tipsTitle: 'Řešení potíží',
    tips: [
      'Pokud se změny ve hře neobjeví, zkontrolujte název (např. atl_characterProfile_0) — bez .json i bez (1).',
      'Při potížích zavřete hru a obnovte zálohu z kroku 1.',
      'Soubory zůstávají na vašem zařízení; prohlížeč si pamatuje jen jazyk.',
    ],
  },
  da: {
    title: 'Sådan bruger du ATLYSS Gemmefil-editor',
    subtitle: 'Alt kører lokalt i din browser — dine filer uploades aldrig til nogen server.',
    steps: [
      {
        title: 'Luk ATLYSS og tag en sikkerhedskopi',
        body: 'Luk spillet, så det ikke overskriver ændringerne. Kopiér hele mappen profileCollections (Steam-stien nedenfor) til et sikkert sted før redigering.',
      },
      {
        title: 'Vælg sprog og version af genstandslisten',
        body: 'Vælg et af de 32 sprog øverst. Vælg listen til din version (Alle opnåelige genstande, 72025.a3 eller Beta 1.5.8a), eller indlæs din egen JSON. Kun genstande fra normalt spil vises.',
      },
      {
        title: 'Åbn dine gemmefiler',
        body: 'Klik Indlæs mappe for profileCollections, Indlæs fil for en enkelt karakter (f.eks. atl_characterProfile_0) eller træk filer ind på siden. Prøv evt. med Indlæs eksempelgem. En * viser ugemte ændringer.',
      },
      {
        title: 'Rediger sikkert i Felter',
        body: 'Filtrer på navn eller værdi. Indledende understregning skjules visuelt (f.eks. vises _Health som Health) — hold musen over for den rigtige JSON-nøgle. Brug pilene til grupper, Tilføj/skraldespand til lister og true/false-knapper. Tal forbliver tal.',
      },
      {
        title: 'Dropdowns, Rå JSON og Genstandskatalog',
        body: 'itemName har en søgbar dropdown. Race (raceTag), klasse (classTag / classID) og fortryllelser (modifierID / modifierTag) har direkte dropdowns med gyldige ATLYSS-valg. Rå JSON tjekker fejl live. I kataloget kan du filtrere på kategori og niveau.',
      },
      {
        title: 'Download og erstat den originale fil',
        body: 'Brug Fortryd ændringer eller Kopiér JSON når som helst. Behold "Behold oprindeligt filnavn (uden .json til ATLYSS)" markeret, download filen, erstat den i profileCollections og start ATLYSS.',
      },
    ],
    controlsTitle: 'Nyttige funktioner',
    controls: [
      { name: 'Valgte filer (*)', desc: 'Klik for at skifte karakter. Skraldespanden fjerner kun fra listen i editoren.' },
      { name: 'Fortryd ændringer', desc: 'Vises efter redigering og gendanner den oprindeligt indlæste fil.' },
      { name: 'Behold oprindeligt filnavn', desc: 'Fjerner .json ved download, så ATLYSS genkender gemmefilen.' },
    ],
    tipsTitle: 'Fejlfinding og tips',
    tips: [
      'Viser ændringer sig ikke i spillet, så tjek filnavnet (f.eks. atl_characterProfile_0) — uden .json og uden (1).',
      'Opstår der fejl, luk spillet og gendan sikkerhedskopien fra trin 1.',
      'Dine filer forlader aldrig computeren; kun sprogvalget gemmes i browseren.',
    ],
  },
  no: {
    title: 'Slik bruker du ATLYSS Lagringsfil-editor',
    subtitle: 'Alt skjer lokalt i nettleseren — filene dine lastes aldri opp.',
    steps: [
      {
        title: 'Lukk ATLYSS og ta sikkerhetskopi',
        body: 'Lukk spillet så det ikke overskriver endringene. Kopier hele mappen profileCollections (Steam-stien under) til et trygt sted først.',
      },
      {
        title: 'Velg språk og versjon på gjenstandslisten',
        body: 'Velg ett av de 32 språkene øverst. Velg listen for din versjon (Alle oppnåelige gjenstander, 72025.a3 eller Beta 1.5.8a), eller last inn egen JSON. Bare gjenstander som kan skaffes i spillet vises.',
      },
      {
        title: 'Åpne lagringsfilene dine',
        body: 'Klikk Last inn mappe for profileCollections, Last inn fil for én karakter (f.eks. atl_characterProfile_0), eller dra filer inn på siden. Test gjerne med Last inn eksempelfil. En * markerer ulagrede endringer.',
      },
      {
        title: 'Rediger trygt i Felt',
        body: 'Filtrer på navn eller verdi. Innledende understrek skjules visuelt (f.eks. vises _Health som Health); hold pekeren over for ekte JSON-nøkkel. Bruk pilene til grupper, Legg til/søppelbøtte på lister og true/false-knapper. Tall forblir tall.',
      },
      {
        title: 'Rullegardiner, Rå JSON og Gjenstandskatalog',
        body: 'itemName har søkbar rullegardin. Rase (raceTag), klasse (classTag / classID) og fortryllelser (modifierID / modifierTag) har egne rullegardiner med gyldige ATLYSS-valg. Rå JSON sjekker feil direkte. I katalogen kan du filtrere på kategori og nivå.',
      },
      {
        title: 'Last ned og erstatt originalfilen',
        body: 'Bruk Tilbakestill eller Kopier JSON ved behov. La "Behold opprinnelig navn (uten .json for ATLYSS)" stå på, last ned filen, erstatt filen i profileCollections og start ATLYSS.',
      },
    ],
    controlsTitle: 'Nyttige kontroller',
    controls: [
      { name: 'Valgte filer (*)', desc: 'Klikk for å bytte karakter. Søppelbøtten fjerner bare fra listen i editoren.' },
      { name: 'Tilbakestill', desc: 'Vises etter endringer og gjenoppretter filen slik den ble lastet inn.' },
      { name: 'Behold opprinnelig navn', desc: 'Fjerner .json ved nedlasting slik at ATLYSS kjenner igjen filen.' },
    ],
    tipsTitle: 'Feilsøking og tips',
    tips: [
      'Ser du ikke endringene i spillet, sjekk at filnavnet er eksakt (f.eks. atl_characterProfile_0) uten .json eller (1).',
      'Hvis noe går galt, lukk spillet og gjenopprett sikkerhetskopien fra trinn 1.',
      'Filene dine forlater aldri enheten; bare språkvalget lagres i nettleseren.',
    ],
  },
  sv: {
    title: 'Så använder du ATLYSS Save Editor',
    subtitle: 'Allt körs lokalt i webbläsaren — dina filer laddas aldrig upp.',
    steps: [
      {
        title: 'Stäng ATLYSS och säkerhetskopiera',
        body: 'Stäng spelet så ändringarna inte skrivs över. Kopiera hela mappen profileCollections (Steam-sökväg nedan) till en säker plats först.',
      },
      {
        title: 'Välj språk och version av föremålslistan',
        body: 'Välj ett av 32 språk högst upp. Välj listan för din version (Alla åtkomliga föremål, 72025.a3 eller Beta 1.5.8a), eller ladda en egen JSON. Endast föremål som går att få i spelet visas.',
      },
      {
        title: 'Öppna dina sparfiler',
        body: 'Klicka Ladda mapp för profileCollections, Ladda fil för en enskild karaktär (t.ex. atl_characterProfile_0) eller dra och släpp filer på sidan. Testa gärna med Ladda exempel. En * visar osparade ändringar.',
      },
      {
        title: 'Redigera säkert under Fält',
        body: 'Filtrera på namn eller värde. Inledande understreck döljs visuellt (t.ex. visas _Health som Health); hovra för exakt JSON-nyckel. Expandera grupper med pilar, använd Lägg till/papperskorg för listor och true/false-knappar. Siffror förblir siffror.',
      },
      {
        title: 'Rullgardiner, Rå JSON och Föremålskatalog',
        body: 'itemName har en sökbar rullgardin. Ras (raceTag), klass (classTag / classID) och förtrollningar (modifierID / modifierTag) använder rullgardiner med giltiga ATLYSS-val. Rå JSON kontrollerar fel i realtid. Katalogen låter dig filtrera på kategori och nivå.',
      },
      {
        title: 'Ladda ner och ersätt originalfilen',
        body: 'Använd Återställ eller Kopiera JSON när som helst. Behåll "Behåll ursprungligt namn (utan .json för ATLYSS)" ikryssat, ladda ner filen, ersätt den i profileCollections och starta spelet.',
      },
    ],
    controlsTitle: 'Användbara funktioner',
    controls: [
      { name: 'Valda filer (*)', desc: 'Klicka för att byta karaktär. Papperskorgen tar bara bort filen från editorlistan.' },
      { name: 'Återställ', desc: 'Visas efter ändring och återställer filen till inläst skick.' },
      { name: 'Behåll ursprungligt namn', desc: 'Tar bort .json vid nedladdning så ATLYSS känner igen sparfilen.' },
    ],
    tipsTitle: 'Felsökning och tips',
    tips: [
      'Syns ändringarna inte i spelet, kontrollera filnamnet (t.ex. atl_characterProfile_0) — inget .json eller (1).',
      'Om något blir fel, stäng spelet och återställ säkerhetskopian från steg 1.',
      'Dina filer lämnar aldrig datorn; bara språkvalet sparas lokalt.',
    ],
  },
  fi: {
    title: 'ATLYSS-tallennuseditorin käyttöohje',
    subtitle: 'Kaikki toimii paikallisesti selaimessa — tiedostoja ei ladata minnekään.',
    steps: [
      {
        title: 'Sulje ATLYSS ja ota varmuuskopio',
        body: 'Sulje peli, ettei se ylikirjoita muutoksia. Kopioi koko profileCollections-kansio (Steam-polku alla) turvalliseen paikkaan ennen muokkaamista.',
      },
      {
        title: 'Valitse kieli ja esineluettelon versio',
        body: 'Valitse ylhäältä yksi 32 kielestä. Valitse versiosi luettelo (Kaikki saatavilla olevat esineet, 72025.a3 tai Beta 1.5.8a) tai lataa oma JSON. Vain pelissä saatavat esineet näkyvät.',
      },
      {
        title: 'Avaa tallennustiedostot',
        body: 'Valitse Lataa kansio profileCollections-kansiolle, Lataa tiedosto yhdelle hahmolle (esim. atl_characterProfile_0) tai vedä tiedostot sivulle. Testaa halutessasi Esimerkkitallennuksella. * merkitsee tallentamattomia muutoksia.',
      },
      {
        title: 'Muokkaa turvallisesti Kentät-näkymässä',
        body: 'Suodata nimen tai arvon mukaan. Alkuviivat piilotetaan näkyvistä (esim. _Health näkyy muodossa Health); vie hiiri päälle nähdäksesi JSON-avaimen. Käytä nuolia ryhmille, Lisää/roskakoria listoille ja true/false-painikkeita. Numerot säilyvät numeroina.',
      },
      {
        title: 'Pudotusvalikot, Raaka JSON ja Esineluettelo',
        body: 'itemName käyttää haettavaa pudotusvalikkoa. Rotu (raceTag), luokka (classTag / classID) ja lumoukset (modifierID / modifierTag) käyttävät suoria ATLYSS-pudotusvalikoita. Raaka JSON tarkistaa virheet reaaliajassa. Luettelosta voi suodattaa kategorian ja tason mukaan.',
      },
      {
        title: 'Lataa ja korvaa alkuperäinen tiedosto',
        body: 'Palauta tai kopioi JSON milloin vain. Pidä "Säilytä alkuperäinen nimi (ilman .json ATLYSS:lle)" valittuna, lataa tiedosto, korvaa se profileCollections-kansiossa ja käynnistä peli.',
      },
    ],
    controlsTitle: 'Hyödylliset toiminnot',
    controls: [
      { name: 'Valitut tiedostot (*)', desc: 'Klikkaa vaihtaaksesi hahmoa. Roskakori poistaa vain editorin listalta.' },
      { name: 'Palauta', desc: 'Näkyy muokkauksen jälkeen ja palauttaa alkuperäisen ladatun tiedoston.' },
      { name: 'Säilytä alkuperäinen nimi', desc: 'Poistaa .json-päätteen latauksessa, jotta ATLYSS tunnistaa tiedoston.' },
    ],
    tipsTitle: 'Vianmääritys ja vinkit',
    tips: [
      'Jos muutokset eivät näy pelissä, tarkista tarkka tiedostonimi (esim. atl_characterProfile_0) ilman .json- tai (1)-päätettä.',
      'Ongelmien sattuessa sulje peli ja palauta vaiheen 1 varmuuskopio.',
      'Tiedostot pysyvät koneellasi; vain kielivalinta tallennetaan selaimeen.',
    ],
  },
  hu: {
    title: 'Az ATLYSS mentésszerkesztő használata',
    subtitle: 'Minden helyben, a böngészőben fut — a fájlok sehova nem töltődnek fel.',
    steps: [
      {
        title: 'Zárd be az ATLYSS-t és készíts biztonsági mentést',
        body: 'Zárd be a játékot, nehogy felülírja a módosításokat. Szerkesztés előtt másold a teljes profileCollections mappát (Steam elérési út lent) biztonságos helyre.',
      },
      {
        title: 'Válassz nyelvet és tárgyverziót',
        body: 'Fent válassz a 32 nyelv közül. Válaszd ki a verziódhoz illő listát (Minden megszerezhető tárgy, 72025.a3 vagy Beta 1.5.8a), vagy tölts be saját JSON-t. Csak játékban megszerezhető tárgyak szerepelnek.',
      },
      {
        title: 'Nyisd meg a mentésfájlokat',
        body: 'Használd a Mappa betöltése gombot a profileCollections mappához, a Fájl betöltése gombot egy karakterhez (pl. atl_characterProfile_0), vagy húzd a fájlokat az oldalra. Kipróbáláshoz használd a Példamentés betöltését. A * a még nem mentett változtatásokat jelzi.',
      },
      {
        title: 'Szerkessz biztonságosan a Mezők nézetben',
        body: 'Szűrj név vagy érték szerint. A kezdő aláhúzások rejtve maradnak (pl. _Health → Health); fölé víve az egeret látható a valódi JSON kulcs. Nyilakkal nyisd a csoportokat, Hozzáadás/kuka ikonnal kezeld a listákat és true/false gombokkal kapcsolj. A számok számok maradnak.',
      },
      {
        title: 'Legördülő menük, Nyers JSON és Tárgykatalógus',
        body: 'Az itemName kereshető legördülő menü. A faj (raceTag), kaszt (classTag / classID) és bűbájok (modifierID / modifierTag) érvényes ATLYSS opciókat tartalmazó menük. A Nyers JSON valós időben ellenőrzi a hibákat. A katalógusban kategória és szint szerint szűrhetsz.',
      },
      {
        title: 'Töltsd le és írd felül az eredetit',
        body: 'Bármikor visszaállíthatod vagy másolhatod a JSON-t. Hagyd bepipálva az "Eredeti fájlnév megtartása (.json nélkül az ATLYSS-hez)" opciót, töltsd le a fájlt, cseréld ki a profileCollections mappában, majd indítsd el a játékot.',
      },
    ],
    controlsTitle: 'Hasznos vezérlők',
    controls: [
      { name: 'Kiválasztott fájlok (*)', desc: 'Kattintással válthatsz karaktert. A kuka csak a szerkesztő listájából töröl.' },
      { name: 'Visszaállítás', desc: 'Módosítás után jelenik meg és visszaállítja a betöltött állapotot.' },
      { name: 'Eredeti név megtartása', desc: 'Eltávolítja a .json kiterjesztést, hogy az ATLYSS felismerje a mentést.' },
    ],
    tipsTitle: 'Hibaelhárítás és tippek',
    tips: [
      'Ha nem látszik a változás, ellenőrizd a pontos fájlnevet (pl. atl_characterProfile_0), .json és (1) nélkül.',
      'Gond esetén zárd be a játékot és állítsd vissza az 1. lépés biztonsági mentését.',
      'A fájlok az eszközödön maradnak; csak a nyelvi beállítás mentődik a böngészőbe.',
    ],
  },
  ro: {
    title: 'Cum să folosești Editorul de Salvări ATLYSS',
    subtitle: 'Totul rulează local în browser — fișierele tale nu sunt încărcate nicăieri.',
    steps: [
      {
        title: 'Închide ATLYSS și fă o copie de siguranță',
        body: 'Închide jocul ca să nu suprascrie modificările. Copiază întregul folder profileCollections (calea Steam mai jos) într-un loc sigur înainte de editare.',
      },
      {
        title: 'Alege limba și versiunea listei de obiecte',
        body: 'Selectează una dintre cele 32 de limbi sus. Alege lista potrivită (Toate obiectele obținibile, 72025.a3 sau Beta 1.5.8a) sau încarcă un JSON personalizat. Apar doar obiecte obținibile în joc.',
      },
      {
        title: 'Deschide fișierele de salvare',
        body: 'Folosește Încarcă folderul pentru profileCollections, Încarcă fișierul pentru un personaj (ex. atl_characterProfile_0) sau trage fișierele pe pagină. Poți testa cu Încarcă exemplu. Simbolul * indică modificări nedescărcate.',
      },
      {
        title: 'Editează în siguranță în Câmpuri',
        body: 'Filtrează după nume sau valoare. Liniuțele de subliniere de la început sunt ascunse vizual (ex. _Health apare ca Health); plasează cursorul pentru cheia JSON exactă. Folosește săgețile pentru grupuri, Adaugă/coș pentru liste și true/false pentru opțiuni. Numerele rămân numere.',
      },
      {
        title: 'Liste derulante, JSON brut și Catalog',
        body: 'itemName folosește listă derulantă cu căutare. Rasa (raceTag), clasa (classTag / classID) și vrăjile (modifierID / modifierTag) folosesc meniuri valide ATLYSS. JSON brut verifică erorile live. În catalog filtrezi după categorie și nivel.',
      },
      {
        title: 'Descarcă și înlocuiește fișierul original',
        body: 'Folosește Revino sau Copiază JSON oricând. Lasă bifat "Păstrează numele original (fără .json pentru ATLYSS)", descarcă fișierul, înlocuiește-l în profileCollections și pornește jocul.',
      },
    ],
    controlsTitle: 'Comenzi utile',
    controls: [
      { name: 'Fișiere selectate (*)', desc: 'Click pentru a schimba personajul. Coșul elimină doar din lista editorului.' },
      { name: 'Revino', desc: 'Apare după editare și readuce fișierul la starea încărcată.' },
      { name: 'Păstrează numele original', desc: 'Elimină extensia .json la descărcare ca ATLYSS să recunoască salvarea.' },
    ],
    tipsTitle: 'Depanare și sfaturi',
    tips: [
      'Dacă modificările nu apar în joc, verifică numele exact (ex. atl_characterProfile_0), fără .json și fără (1).',
      'Dacă apare o problemă, închide jocul și restaurează copia de la pasul 1.',
      'Fișierele rămân pe calculator; browserul salvează doar limba.',
    ],
  },
  bg: {
    title: 'Как да използвате Редактора на записи за ATLYSS',
    subtitle: 'Всичко работи локално в браузъра ви — файловете никъде не се качват.',
    steps: [
      {
        title: 'Затворете ATLYSS и направете резервно копие',
        body: 'Затворете играта, за да не презапише промените. Копирайте цялата папка profileCollections (пътят в Steam е долу) на сигурно място преди редакция.',
      },
      {
        title: 'Изберете език и версия на списъка с предмети',
        body: 'Изберете един от 32 езика отгоре. Изберете списък за вашата версия (Всички достъпни предмети, 72025.a3 или Beta 1.5.8a) или качете свой JSON. Показани са само предмети, които се печелят в играта.',
      },
      {
        title: 'Отворете файловете със записи',
        body: 'Натиснете Зареди папка за profileCollections, Зареди файл за един герой (напр. atl_characterProfile_0) или пуснете файловете на страницата. Може да пробвате със Зареди примерен запис. * означава неизтеглени промени.',
      },
      {
        title: 'Редактирайте безопасно в Полета',
        body: 'Филтрирайте по име или стойност. Началните долни черти са скрити визуално (напр. _Health се показва като Health); задръжте курсора за точния JSON ключ. Ползвайте стрелките за групи, Добави/кошче за списъци и true/false бутони. Числата остават числа.',
      },
      {
        title: 'Падащи менюта, Необработен JSON и Каталог',
        body: 'itemName използва падащо меню с търсене. Раса (raceTag), клас (classTag / classID) и магии (modifierID / modifierTag) имат валидни менюта за ATLYSS. Необработеният JSON проверява грешки в реално време. В каталога филтрирате по категория и ниво.',
      },
      {
        title: 'Изтеглете и заменете оригиналния файл',
        body: 'Ползвайте Върни оригинала или Копирай JSON по всяко време. Оставете "Запази оригиналното име (без .json за ATLYSS)" включено, изтеглете файла, заменете го в profileCollections и пуснете ATLYSS.',
      },
    ],
    controlsTitle: 'Полезни бутони',
    controls: [
      { name: 'Избрани файлове (*)', desc: 'Кликнете за смяна на герой. Кошчето премахва само от списъка на редактора.' },
      { name: 'Върни оригинала', desc: 'Появява се след промяна и връща файла в заредения му вид.' },
      { name: 'Запази оригиналното име', desc: 'Премахва .json при изтегляне, за да го разпознае ATLYSS.' },
    ],
    tipsTitle: 'Съвети и отстраняване на проблеми',
    tips: [
      'Ако промените не се появяват, проверете точното име (напр. atl_characterProfile_0), без .json и без (1).',
      'При проблем затворете играта и възстановете копието от стъпка 1.',
      'Файловете остават на устройството ви; браузърът помни само езика.',
    ],
  },
  el: {
    title: 'Πώς να χρησιμοποιήσετε τον Επεξεργαστή Αποθηκεύσεων ATLYSS',
    subtitle: 'Όλα εκτελούνται τοπικά στον browser — τα αρχεία σας δεν ανεβαίνουν πουθενά.',
    steps: [
      {
        title: 'Κλείστε το ATLYSS και κρατήστε αντίγραφο ασφαλείας',
        body: 'Κλείστε το παιχνίδι για να μην αντικατασταθούν οι αλλαγές. Αντιγράψτε όλο τον φάκελο profileCollections (διαδρομή Steam παρακάτω) σε ασφαλές μέρος πριν επεξεργαστείτε.',
      },
      {
        title: 'Επιλέξτε γλώσσα και έκδοση λίστας αντικειμένων',
        body: 'Διαλέξτε μία από τις 32 γλώσσες επάνω. Επιλέξτε τη λίστα της έκδοσής σας (Όλα τα διαθέσιμα αντικείμενα, 72025.a3 ή Beta 1.5.8a) ή φορτώστε προσαρμοσμένο JSON. Εμφανίζονται μόνο αντικείμενα που αποκτώνται στο παιχνίδι.',
      },
      {
        title: 'Ανοίξτε τα αρχεία αποθήκευσης',
        body: 'Πατήστε Φόρτωση φακέλου για το profileCollections, Φόρτωση αρχείου για έναν χαρακτήρα (π.χ. atl_characterProfile_0) ή σύρετε αρχεία στη σελίδα. Δοκιμάστε με Φόρτωση δείγματος. Το * δείχνει μη αποθηκευμένες αλλαγές.',
      },
      {
        title: 'Επεξεργαστείτε με ασφάλεια στα Πεδία',
        body: 'Φιλτράρετε κατά όνομα ή τιμή. Οι αρχικές κάτω παύλες κρύβονται οπτικά (π.χ. _Health → Health) — περάστε τον δείκτη για το ακριβές κλειδί JSON. Ανοίξτε ομάδες με βέλη, Προσθήκη/κάδο για λίστες και κουμπιά true/false. Οι αριθμοί παραμένουν αριθμοί.',
      },
      {
        title: 'Αναπτυσσόμενα μενού, Ακατέργαστο JSON & Κατάλογος',
        body: 'Το itemName έχει αναπτυσσόμενο μενού με αναζήτηση. Φυλή (raceTag), κλάση (classTag / classID) και μαγείες (modifierID / modifierTag) έχουν έγκυρα μενού ATLYSS. Το Ακατέργαστο JSON ελέγχει σφάλματα ζωντανά. Στον κατάλογο φιλτράρετε κατά κατηγορία και επίπεδο.',
      },
      {
        title: 'Κατεβάστε και αντικαταστήστε το αρχικό αρχείο',
        body: 'Χρησιμοποιήστε Επαναφορά ή Αντιγραφή JSON όποτε θέλετε. Αφήστε ενεργό το "Διατήρηση αρχικού ονόματος (χωρίς .json για ATLYSS)", κατεβάστε το αρχείο, αντικαταστήστε το στο profileCollections και ανοίξτε το παιχνίδι.',
      },
    ],
    controlsTitle: 'Χρήσιμες επιλογές',
    controls: [
      { name: 'Επιλεγμένα αρχεία (*)', desc: 'Κάντε κλικ για αλλαγή χαρακτήρα. Ο κάδος αφαιρεί μόνο από τη λίστα του editor.' },
      { name: 'Επαναφορά', desc: 'Εμφανίζεται μετά από επεξεργασία και επαναφέρει την αρχική φόρτωση.' },
      { name: 'Διατήρηση αρχικού ονόματος', desc: 'Αφαιρεί το .json ώστε το ATLYSS να αναγνωρίζει το αρχείο.' },
    ],
    tipsTitle: 'Επίλυση προβλημάτων & συμβουλές',
    tips: [
      'Αν δεν φαίνονται αλλαγές στο παιχνίδι, ελέγξτε το ακριβές όνομα (π.χ. atl_characterProfile_0), χωρίς .json ή (1).',
      'Αν υπάρξει πρόβλημα, κλείστε το παιχνίδι και επαναφέρετε το αντίγραφο από το βήμα 1.',
      'Τα αρχεία μένουν στον υπολογιστή σας — μόνο η γλώσσα αποθηκεύεται στον browser.',
    ],
  },
  ru: {
    title: 'Как пользоваться редактором сохранений ATLYSS',
    subtitle: 'Всё работает локально в браузере — ваши файлы никуда не загружаются.',
    steps: [
      {
        title: 'Закройте ATLYSS и сделайте резервную копию',
        body: 'Закройте игру, чтобы она не перезаписала изменения. Скопируйте всю папку profileCollections (путь Steam ниже) в безопасное место перед редактированием.',
      },
      {
        title: 'Выберите язык и версию списка предметов',
        body: 'Сверху выберите один из 32 языков. Укажите нужную версию (Все доступные предметы, 72025.a3 или Beta 1.5.8a) или загрузите свой JSON. В списке только предметы, доступные в обычной игре.',
      },
      {
        title: 'Откройте файлы сохранения',
        body: 'Нажмите Загрузить папку для profileCollections, Загрузить файл для одного персонажа (например, atl_characterProfile_0) или перетащите файлы на страницу. Для теста есть Загрузить пример. Символ * отмечает нескачанные правки.',
      },
      {
        title: 'Безопасно редактируйте в разделе Поля',
        body: 'Ищите по названию поля или значению. Начальные подчёркивания скрыты визуально (например, _Health отображается как Health) — наведите курсор, чтобы увидеть точный JSON-ключ. Стрелки раскрывают группы, кнопки Добавить/корзина управляют списками, а true/false — переключателями. Числа остаются числами.',
      },
      {
        title: 'Используйте выпадающие списки, Сырой JSON и Каталог',
        body: 'В itemName встроен выпадающий список с поиском. Раса (raceTag), класс (classTag / classID) и чары (modifierID / modifierTag) используют готовые списки допустимых значений ATLYSS. Сырой JSON проверяет синтаксис на лету. В каталоге можно фильтровать по категории и уровню.',
      },
      {
        title: 'Скачайте и замените исходный файл',
        body: 'Кнопка Сбросить вернёт исходный вид файла. Оставьте включённым "Сохранять исходное имя (без .json для ATLYSS)", скачайте файл, замените его в profileCollections и запустите ATLYSS.',
      },
    ],
    controlsTitle: 'Полезные элементы управления',
    controls: [
      { name: 'Выбранные файлы (*)', desc: 'Нажмите для переключения персонажа. Корзина убирает файл только из списка редактора, не с диска.' },
      { name: 'Сбросить', desc: 'Появляется после правок и откатывает файл к загруженному состоянию.' },
      { name: 'Сохранять исходное имя', desc: 'Убирает расширение .json при скачивании, чтобы игра распознала сохранение.' },
    ],
    tipsTitle: 'Решение проблем и советы',
    tips: [
      'Если правки не появились в игре, проверьте точное имя файла (например, atl_characterProfile_0), без .json и без (1).',
      'Если что-то пошло не так, закройте игру и восстановите копию из шага 1.',
      'Файлы не покидают ваш компьютер; в браузере сохраняется только язык.',
    ],
  },
  uk: {
    title: 'Як користуватися редактором збережень ATLYSS',
    subtitle: 'Усе працює локально у браузері — ваші файли нікуди не завантажуються.',
    steps: [
      {
        title: 'Закрийте ATLYSS і зробіть резервну копію',
        body: 'Закрийте гру, щоб вона не перезаписала зміни. Скопіюйте всю теку profileCollections (шлях Steam нижче) у безпечне місце перед редагуванням.',
      },
      {
        title: 'Оберіть мову та версію списку предметів',
        body: 'Зверху оберіть одну з 32 мов. Виберіть список для своєї версії (Усі доступні предмети, 72025.a3 або Beta 1.5.8a) або завантажте власний JSON. У списку лише предмети, які можна отримати в грі.',
      },
      {
        title: 'Відкрийте файли збереження',
        body: 'Натисніть Завантажити теку для profileCollections, Завантажити файл для одного персонажа (напр. atl_characterProfile_0) або перетягніть файли на сторінку. Для тесту є приклад. Знак * позначає незбережені зміни.',
      },
      {
        title: 'Редагуйте безпечно у вкладці Поля',
        body: 'Шукайте за назвою чи значенням. Початкові підкреслення приховано візуально (напр. _Health показується як Health); наведіть курсор, щоб побачити справжній JSON-ключ. Стрілки відкривають групи, Додати/кошик керують списками, а true/false — перемикачами. Числа залишаються числами.',
      },
      {
        title: 'Списки, Сирий JSON та Каталог',
        body: 'itemName має список із пошуком. Раса (raceTag), клас (classTag / classID) та зачарування (modifierID / modifierTag) використовують списки дійсних значень ATLYSS. Сирий JSON перевіряє помилки наживо. У каталозі зручно фільтрувати за категорією та рівнем.',
      },
      {
        title: 'Завантажте та замініть оригінальний файл',
        body: 'Кнопка Скинути повертає початковий файл. Залиште позначку "Зберігати оригінальну назву (без .json для ATLYSS)", завантажте файл, замініть його в profileCollections і запустіть гру.',
      },
    ],
    controlsTitle: 'Корисні кнопки',
    controls: [
      { name: 'Вибрані файли (*)', desc: 'Натисніть, щоб перемкнути персонажа. Кошик прибирає лише зі списку редактора.' },
      { name: 'Скинути', desc: 'З’являється після змін і повертає файл до завантаженого стану.' },
      { name: 'Зберігати оригінальну назву', desc: 'Прибирає .json під час завантаження, щоб ATLYSS розпізнав збереження.' },
    ],
    tipsTitle: 'Поради та усунення проблем',
    tips: [
      'Якщо змін не видно в грі, перевірте точну назву файлу (напр. atl_characterProfile_0), без .json та без (1).',
      'У разі помилки закрийте гру й відновіть копію з кроку 1.',
      'Файли залишаються на комп’ютері; у браузері зберігається лише мова.',
    ],
  },
  tr: {
    title: 'ATLYSS Kayıt Düzenleyici Nasıl Kullanılır',
    subtitle: 'Her şey tarayıcınızda yerel olarak çalışır — dosyalarınız hiçbir yere yüklenmez.',
    steps: [
      {
        title: 'ATLYSS’i kapatın ve yedek alın',
        body: 'Değişikliklerin üzerine yazılmaması için oyunu kapatın. Düzenlemeden önce profileCollections klasörünün tamamını (Steam yolu aşağıda) güvenli bir yere kopyalayın.',
      },
      {
        title: 'Dil ve eşya listesi sürümünü seçin',
        body: 'Üstten 32 dilden birini seçin. Oyun sürümünüze uygun listeyi (Elde edilebilir tüm eşyalar, 72025.a3 veya Beta 1.5.8a) seçin ya da özel JSON yükleyin. Yalnızca normal oyunda elde edilebilen eşyalar listelenir.',
      },
      {
        title: 'Kayıt dosyalarını açın',
        body: 'profileCollections için Klasör Yükle, tek karakter için Dosya Yükle (örn. atl_characterProfile_0) tıklayın veya dosyaları sayfaya sürükleyin. Denemek için Örnek Yükle seçeneğini kullanın. * işareti kaydedilmemiş değişiklikleri gösterir.',
      },
      {
        title: 'Alanlar görünümünde güvenle düzenleyin',
        body: 'Alan adına veya değere göre filtreleyin. Baştaki alt çizgiler görsel olarak gizlenir (örn. _Health → Health); gerçek JSON anahtarını görmek için üzerine gelin. Grupları oklarla açın, listeler için Ekle/çöp kutusu ve seçenekler için true/false düğmelerini kullanın. Sayılar sayı olarak kalır.',
      },
      {
        title: 'Açılır menüler, Ham JSON ve Eşya Kataloğu',
        body: 'itemName aranabilir açılır menü kullanır. Irk (raceTag), sınıf (classTag / classID) ve büyüler (modifierID / modifierTag) geçerli ATLYSS seçenekli menülerdir. Ham JSON canlı hata denetimi yapar. Katalogdan kategori ve seviyeye göre filtreleyip isim kopyalayabilirsiniz.',
      },
      {
        title: 'İndirin ve orijinal dosyayı değiştirin',
        body: 'İstediğinizde Geri Al veya JSON Kopyala kullanın. "Orijinal adı koru (ATLYSS için .json olmadan)" seçeneğini açık bırakıp indirilen dosyayı profileCollections içindeki dosyayla değiştirin ve oyunu açın.',
      },
    ],
    controlsTitle: 'Yararlı kontroller',
    controls: [
      { name: 'Seçili dosyalar (*)', desc: 'Karakter değiştirmek için tıklayın. Çöp kutusu yalnızca düzenleyici listesinden kaldırır.' },
      { name: 'Geri Al', desc: 'Düzenleme sonrası görünür ve ilk yüklenen hâle döner.' },
      { name: 'Orijinal adı koru', desc: 'ATLYSS’in tanıması için indirirken .json uzantısını kaldırır.' },
    ],
    tipsTitle: 'Sorun giderme ve ipuçları',
    tips: [
      'Değişiklikler oyunda görünmüyorsa dosya adının birebir aynı olduğundan (örn. atl_characterProfile_0), .json veya (1) içermediğinden emin olun.',
      'Sorun yaşarsanız oyunu kapatıp 1. adımdaki yedeği geri yükleyin.',
      'Dosyalarınız cihazınızda kalır; tarayıcı yalnızca dil tercihinizi saklar.',
    ],
  },
  vi: {
    title: 'Hướng dẫn sử dụng Trình chỉnh sửa lưu ATLYSS',
    subtitle: 'Mọi thao tác chạy cục bộ trên trình duyệt — tệp của bạn không bao giờ được tải lên máy chủ.',
    steps: [
      {
        title: 'Đóng ATLYSS và sao lưu trước',
        body: 'Hãy đóng trò chơi để tránh bị ghi đè. Sao chép toàn bộ thư mục profileCollections (xem đường dẫn Steam bên dưới) sang nơi an toàn trước khi sửa.',
      },
      {
        title: 'Chọn ngôn ngữ và phiên bản danh sách vật phẩm',
        body: 'Chọn một trong 32 ngôn ngữ ở phía trên. Chọn danh sách đúng phiên bản (Tất cả vật phẩm kiếm được, 72025.a3 hoặc Beta 1.5.8a), hoặc chọn JSON tùy chỉnh. Chỉ hiển thị vật phẩm có thể kiếm được khi chơi.',
      },
      {
        title: 'Mở tệp lưu game',
        body: 'Nhấn Tải thư mục cho profileCollections, Tải tệp cho một nhân vật (vd. atl_characterProfile_0) hoặc kéo thả tệp vào trang. Nhấn Tải bản mẫu để thử nghiệm trước. Dấu * báo tệp có thay đổi chưa tải về.',
      },
      {
        title: 'Chỉnh sửa an toàn ở tab Trường dữ liệu',
        body: 'Dùng ô lọc để tìm theo tên hoặc giá trị. Dấu gạch dưới ở đầu được ẩn đi (vd. _Health hiển thị là Health); rê chuột lên nhãn để xem khóa JSON gốc. Nhấn mũi tên để mở/đóng nhóm, Thêm/thùng rác cho danh sách và nút true/false cho tùy chọn. Số luôn giữ đúng kiểu số.',
      },
      {
        title: 'Dùng menu thả xuống, JSON thô và Danh mục vật phẩm',
        body: 'itemName có menu thả xuống kèm tìm kiếm. Chủng tộc (raceTag), lớp (classTag / classID) và phù phép (modifierID / modifierTag) dùng menu tùy chọn hợp lệ của ATLYSS. Tab JSON thô kiểm tra lỗi trực tiếp. Danh mục cho phép lọc theo loại và cấp độ.',
      },
      {
        title: 'Tải xuống và thay thế tệp gốc',
        body: 'Dùng Hoàn tác hoặc Sao chép JSON bất cứ lúc nào. Giữ chọn "Giữ nguyên tên gốc (không .json cho ATLYSS)", tải tệp về, thay thế tệp tương ứng trong profileCollections rồi mở ATLYSS.',
      },
    ],
    controlsTitle: 'Nút điều khiển hữu ích',
    controls: [
      { name: 'Tệp đã chọn (*)', desc: 'Nhấn để đổi nhân vật. Biểu tượng thùng rác chỉ gỡ khỏi danh sách trình sửa, không xóa trên máy.' },
      { name: 'Hoàn tác', desc: 'Xuất hiện sau khi sửa để khôi phục về lúc mới tải.' },
      { name: 'Giữ nguyên tên gốc', desc: 'Bỏ đuôi .json khi tải xuống để ATLYSS nhận diện tệp lưu.' },
    ],
    tipsTitle: 'Khắc phục sự cố & mẹo',
    tips: [
      'Nếu không thấy thay đổi trong game, kiểm tra tên tệp khớp hoàn toàn (vd. atl_characterProfile_0), không có .json hay (1).',
      'Nếu gặp lỗi, đóng game và khôi phục bản sao lưu ở bước 1.',
      'Tệp lưu luôn ở trên thiết bị của bạn; trình duyệt chỉ lưu tùy chọn ngôn ngữ.',
    ],
  },
  id: {
    title: 'Cara Menggunakan Editor Save ATLYSS',
    subtitle: 'Semuanya berjalan lokal di browser — file Anda tidak pernah diunggah ke server mana pun.',
    steps: [
      {
        title: 'Tutup ATLYSS dan buat cadangan',
        body: 'Tutup game agar perubahan tidak tertimpa. Salin seluruh folder profileCollections (lokasi Steam di bawah) ke tempat aman sebelum mengedit.',
      },
      {
        title: 'Pilih bahasa dan versi daftar item',
        body: 'Pilih salah satu dari 32 bahasa di atas. Pilih daftar sesuai versi game (Semua item yang bisa didapat, 72025.a3, atau Beta 1.5.8a), atau muat JSON kustom. Hanya item yang bisa didapat saat bermain yang ditampilkan.',
      },
      {
        title: 'Buka file save Anda',
        body: 'Klik Muat Folder untuk profileCollections, Muat File untuk satu karakter (mis. atl_characterProfile_0), atau seret dan lepas file ke halaman. Klik Muat Save Contoh untuk mencoba dulu. Tanda * berarti ada perubahan yang belum diunduh.',
      },
      {
        title: 'Edit dengan aman di tampilan Bidang',
        body: 'Gunakan kotak filter untuk mencari nama atau nilai. Garis bawah di awal disembunyikan secara visual (mis. _Health tampil sebagai Health); arahkan kursor untuk melihat kunci JSON asli. Klik panah untuk membuka grup, Tambah/sampah untuk daftar, dan tombol true/false. Angka tetap bertipe angka.',
      },
      {
        title: 'Gunakan dropdown, JSON Mentah, dan Katalog Item',
        body: 'itemName memakai dropdown dengan pencarian. Ras (raceTag), kelas (classTag / classID), dan enchant (modifierID / modifierTag) memakai dropdown opsi valid ATLYSS. JSON Mentah memeriksa error secara langsung. Katalog Item memudahkan filter kategori dan level.',
      },
      {
        title: 'Unduh dan ganti file asli',
        body: 'Gunakan Urungkan atau Salin JSON kapan saja. Biarkan "Pertahankan nama asli (tanpa .json untuk ATLYSS)" tercentang, unduh file, ganti file di profileCollections, lalu jalankan ATLYSS.',
      },
    ],
    controlsTitle: 'Kontrol yang berguna',
    controls: [
      { name: 'File Dipilih (*)', desc: 'Klik untuk berpindah karakter. Ikon sampah hanya menghapus dari daftar editor.' },
      { name: 'Urungkan', desc: 'Muncul setelah mengedit untuk mengembalikan kondisi awal file.' },
      { name: 'Pertahankan nama asli', desc: 'Menghapus ekstensi .json saat mengunduh agar terbaca oleh ATLYSS.' },
    ],
    tipsTitle: 'Tips & pemecahan masalah',
    tips: [
      'Jika perubahan tidak muncul di game, pastikan nama file sama persis (mis. atl_characterProfile_0), tanpa .json atau (1).',
      'Jika terjadi masalah, tutup game dan pulihkan cadangan dari langkah 1.',
      'File save tetap di perangkat Anda; browser hanya menyimpan pilihan bahasa.',
    ],
  },
  ms: {
    title: 'Cara Menggunakan Penyunting Fail Simpanan ATLYSS',
    subtitle: 'Semuanya berjalan secara setempat dalam pelayar — fail anda tidak pernah dimuat naik.',
    steps: [
      {
        title: 'Tutup ATLYSS dan buat sandaran',
        body: 'Tutup permainan supaya perubahan tidak ditindih. Salin keseluruhan folder profileCollections (laluan Steam di bawah) ke tempat selamat sebelum menyunting.',
      },
      {
        title: 'Pilih bahasa dan versi senarai item',
        body: 'Pilih salah satu daripada 32 bahasa di atas. Pilih senarai mengikut versi permainan (Semua Item Boleh Diperoleh, 72025.a3 atau Beta 1.5.8a), atau muat JSON tersuai. Hanya item yang boleh diperoleh semasa bermain dipaparkan.',
      },
      {
        title: 'Buka fail simpanan anda',
        body: 'Klik Muat Folder untuk profileCollections, Muat Fail untuk satu watak (cth. atl_characterProfile_0) atau seret dan lepaskan fail ke halaman. Cuba dahulu dengan Muat Simpanan Contoh. Tanda * menunjukkan perubahan belum dimuat turun.',
      },
      {
        title: 'Sunting dengan selamat dalam paparan Medan',
        body: 'Gunakan penapis untuk mencari nama atau nilai. Garis bawah di awal disembunyikan secara visual (cth. _Health dipaparkan sebagai Health); tuding tetikus untuk melihat kunci JSON asal. Gunakan anak panah untuk kumpulan, Tambah/tong sampah untuk senarai dan butang true/false. Nombor kekal sebagai nombor.',
      },
      {
        title: 'Gunakan menu lungsur, JSON Mentah & Katalog Item',
        body: 'itemName menyediakan senarai lungsur dengan carian. Kaum (raceTag), kelas (classTag / classID) dan sihir (modifierID / modifierTag) menggunakan pilihan sah ATLYSS. JSON Mentah menyemak ralat secara langsung. Katalog membolehkan tapisan kategori dan tahap.',
      },
      {
        title: 'Muat turun dan gantikan fail asal',
        body: 'Gunakan Undur atau Salin JSON bila-bila masa. Pastikan "Kekalkan nama asal (tanpa .json untuk ATLYSS)" ditanda, muat turun fail, gantikan dalam profileCollections dan lancarkan ATLYSS.',
      },
    ],
    controlsTitle: 'Kawalan berguna',
    controls: [
      { name: 'Fail Dipilih (*)', desc: 'Klik untuk tukar watak. Ikon sampah hanya membuang daripada senarai penyunting.' },
      { name: 'Undur', desc: 'Muncul selepas menyunting untuk kembali ke keadaan asal.' },
      { name: 'Kekalkan nama asal', desc: 'Membuang sambungan .json supaya ATLYSS mengenali fail simpanan.' },
    ],
    tipsTitle: 'Tip & penyelesaian masalah',
    tips: [
      'Jika perubahan tiada dalam permainan, pastikan nama fail tepat (cth. atl_characterProfile_0), tanpa .json atau (1).',
      'Jika berlaku ralat, tutup permainan dan pulihkan sandaran langkah 1.',
      'Fail anda kekal pada peranti; pelayar hanya menyimpan pilihan bahasa.',
    ],
  },
  th: {
    title: 'วิธีใช้งานโปรแกรมแก้ไขเซฟ ATLYSS',
    subtitle: 'ทุกอย่างทำงานในเบราว์เซอร์ของคุณเท่านั้น ไฟล์เซฟจะไม่ถูกอัปโหลดไปที่ใด',
    steps: [
      {
        title: 'ปิดเกม ATLYSS และสำรองไฟล์ก่อน',
        body: 'ปิดเกมเพื่อป้องกันการเขียนทับข้อมูล คัดลอกโฟลเดอร์ profileCollections ทั้งหมด (ดูพาธ Steam ด้านล่าง) ไปเก็บไว้ในที่ปลอดภัยก่อนแก้ไข',
      },
      {
        title: 'เลือกภาษาและเวอร์ชันรายการไอเทม',
        body: 'เลือกภาษาได้ 32 ภาษาที่ด้านบน เลือกรายการที่ตรงกับเวอร์ชันเกม (ไอเทมทั้งหมดที่หาได้, 72025.a3 หรือ Beta 1.5.8a) หรือโหลด JSON กำหนดเอง แสดงเฉพาะไอเทมที่หาได้จากการเล่นปกติเท่านั้น',
      },
      {
        title: 'เปิดไฟล์เซฟของคุณ',
        body: 'คลิก โหลดโฟลเดอร์ สำหรับ profileCollections ทั้งหมด คลิก โหลดไฟล์ สำหรับตัวละครเดียว (เช่น atl_characterProfile_0) หรือลากไฟล์มาวางบนหน้าเว็บ ลองทดสอบก่อนได้ด้วย โหลดเซฟตัวอย่าง เครื่องหมาย * แสดงว่ามีการแก้ไขที่ยังไม่ได้ดาวน์โหลด',
      },
      {
        title: 'แก้ไขอย่างปลอดภัยในหน้า ฟิลด์',
        body: 'ใช้ช่องกรองเพื่อค้นหาชื่อหรือค่า เครื่องหมายขีดล่างด้านหน้าจะถูกซ่อนไว้ (เช่น _Health แสดงเป็น Health) เลื่อนเมาส์วางบนป้ายชื่อเพื่อดูคีย์ JSON จริง ใช้ลูกศรเปิด/ปิดกลุ่ม ปุ่มเพิ่ม/ถังขยะสำหรับรายการ และปุ่ม true/false ตัวเลขจะคงความเป็นตัวเลขเสมอ',
      },
      {
        title: 'ใช้ดรอปดาวน์, JSON ดิบ และรายการไอเทม',
        body: 'itemName เป็นดรอปดาวน์ที่ค้นหาได้ เผ่า (raceTag) อาชีพ (classTag / classID) และเอนแชนต์ (modifierID / modifierTag) ใช้ดรอปดาวน์ตัวเลือกที่ถูกต้องของ ATLYSS หน้า JSON ดิบตรวจข้อผิดพลาดแบบเรียลไทม์ รายการไอเทมช่วยกรองตามหมวดและเลเวลได้',
      },
      {
        title: 'ดาวน์โหลดและแทนที่ไฟล์เดิม',
        body: 'กด ย้อนกลับ หรือ คัดลอก JSON ได้ตลอดเวลา เปิดตัวเลือก "คงชื่อไฟล์เดิม (ไม่ใส่ .json)" ดาวน์โหลดไฟล์ นำไปแทนที่ใน profileCollections แล้วเปิดเกม ATLYSS',
      },
    ],
    controlsTitle: 'ปุ่มใช้งานที่ควรรู้',
    controls: [
      { name: 'ไฟล์ที่เลือก (*)', desc: 'คลิกเพื่อสลับตัวละคร ไอคอนถังขยะจะลบออกจากรายการในโปรแกรมเท่านั้น ไม่ลบไฟล์ในเครื่อง' },
      { name: 'ย้อนกลับ', desc: 'จะปรากฏหลังแก้ไข เพื่อคืนค่ากลับเป็นไฟล์ที่โหลดมาตอนแรก' },
      { name: 'คงชื่อไฟล์เดิม', desc: 'ตัดนามสกุล .json ออกตอนดาวน์โหลดเพื่อให้ ATLYSS อ่านไฟล์ได้' },
    ],
    tipsTitle: 'คำแนะนำและแก้ปัญหา',
    tips: [
      'หากไม่เห็นการเปลี่ยนแปลงในเกม ให้ตรวจชื่อไฟล์ให้ตรงเดิม (เช่น atl_characterProfile_0) โดยไม่มี .json หรือ (1)',
      'หากมีปัญหา ให้ปิดเกมแล้วนำโฟลเดอร์สำรองจากขั้นตอนที่ 1 กลับมาวางแทน',
      'ไฟล์ของคุณอยู่บนเครื่องตลอดเวลา เบราว์เซอร์จะจำแค่ภาษาที่เลือกเท่านั้น',
    ],
  },
  hi: {
    title: 'ATLYSS सेव एडिटर का उपयोग कैसे करें',
    subtitle: 'सब कुछ आपके ब्राउज़र में स्थानीय रूप से चलता है — आपकी फ़ाइलें कहीं अपलोड नहीं होतीं।',
    steps: [
      {
        title: 'ATLYSS बंद करें और बैकअप लें',
        body: 'गेम बंद करें ताकि बदलाव ओवरराइट न हों। कुछ भी बदलने से पहले पूरा profileCollections फ़ोल्डर (नीचे Steam पथ देखें) किसी सुरक्षित जगह कॉपी करें।',
      },
      {
        title: 'भाषा और वस्तु सूची संस्करण चुनें',
        body: 'ऊपर 32 भाषाओं में से चुनें। अपने गेम संस्करण की सूची चुनें (सभी प्राप्त करने योग्य वस्तुएँ, 72025.a3, या Beta 1.5.8a), या कस्टम JSON लोड करें। केवल गेम खेलकर मिलने वाली वस्तुएँ दिखती हैं।',
      },
      {
        title: 'अपनी सेव फ़ाइलें खोलें',
        body: 'profileCollections खोलने के लिए फ़ोल्डर लोड करें, एक किरदार के लिए फ़ाइल लोड करें (जैसे atl_characterProfile_0), या फ़ाइलों को पेज पर ड्रैग-एंड-ड्रॉप करें। पहले जाँचने के लिए नमूना सेव लोड करें। * चिह्न बिना डाउनलोड किए गए बदलाव दिखाता है।',
      },
      {
        title: 'फ़ील्ड्स दृश्य में सुरक्षित संपादन करें',
        body: 'नाम या मान से खोजने के लिए फ़िल्टर बॉक्स का उपयोग करें। शुरुआती अंडरस्कोर छिपा दिए जाते हैं (जैसे _Health केवल Health दिखता है); असली JSON कुंजी देखने के लिए लेबल पर माउस ले जाएँ। समूह खोलने के लिए तीर, सूचियों के लिए जोड़ें/हटाएँ और विकल्पों के लिए true/false बटन उपयोग करें। संख्याएँ संख्या ही रहती हैं।',
      },
      {
        title: 'ड्रॉपडाउन, रॉ JSON और वस्तु सूची उपयोग करें',
        body: 'itemName में खोजने योग्य ड्रॉपडाउन है। जाति (raceTag), वर्ग (classTag / classID) और एनचैंटमेंट (modifierID / modifierTag) के लिए ATLYSS के मान्य ड्रॉपडाउन दिए गए हैं। रॉ JSON लाइव त्रुटियाँ जाँचता है। वस्तु सूची में श्रेणी और स्तर से फ़िल्टर करें।',
      },
      {
        title: 'डाउनलोड करें और मूल फ़ाइल बदलें',
        body: 'कभी भी पूर्ववत करें या JSON कॉपी करें। "मूल नाम रखें (ATLYSS के लिए बिना .json)" चालू रखकर फ़ाइल डाउनलोड करें, profileCollections में पुरानी फ़ाइल बदलें और ATLYSS चलाएँ।',
      },
    ],
    controlsTitle: 'उपयोगी नियंत्रण',
    controls: [
      { name: 'चयनित फ़ाइलें (*)', desc: 'किरदार बदलने के लिए क्लिक करें। ट्रैश आइकन केवल एडिटर सूची से हटाता है।' },
      { name: 'पूर्ववत करें', desc: 'संपादन के बाद दिखता है और मूल लोड स्थिति वापस लाता है।' },
      { name: 'मूल नाम रखें', desc: 'डाउनलोड में .json हटा देता है ताकि ATLYSS सेव फ़ाइल पहचान सके।' },
    ],
    tipsTitle: 'समस्या निवारण और सुझाव',
    tips: [
      'यदि बदलाव गेम में न दिखें, तो जांचें कि फ़ाइल नाम बिल्कुल वैसा ही हो (जैसे atl_characterProfile_0), बिना .json या (1) के।',
      'कोई समस्या होने पर गेम बंद करें और चरण 1 वाला बैकअप वापस रखें।',
      'आपकी फ़ाइलें हमेशा आपके डिवाइस पर रहती हैं; केवल भाषा पसंद सहेजी जाती है।',
    ],
  },
  ar: {
    title: 'كيفية استخدام محرر حفظ ATLYSS',
    subtitle: 'يعمل كل شيء محلياً في متصفحك — لا يتم رفع ملفاتك إلى أي خادم أبداً.',
    steps: [
      {
        title: 'أغلق ATLYSS واعمل نسخة احتياطية',
        body: 'أغلق اللعبة حتى لا تستبدل تعديلاتك. انسخ مجلد profileCollections بالكامل (مسار Steam أدناه) إلى مكان آمن قبل أي تعديل.',
      },
      {
        title: 'اختر اللغة وإصدار قائمة العناصر',
        body: 'اختر إحدى اللغات الـ 32 بالأعلى. اختر القائمة المطابقة لإصدار لعبتك (جميع العناصر القابلة للتحصيل، أو 72025.a3، أو Beta 1.5.8a)، أو حمّل ملف JSON مخصصاً. تظهر فقط العناصر التي يمكن الحصول عليها داخل اللعب.',
      },
      {
        title: 'افتح ملفات الحفظ',
        body: 'انقر على تحميل مجلد لفتح profileCollections، أو تحميل ملف لفتح شخصية واحدة (مثل atl_characterProfile_0)، أو اسحب الملفات وأفلتها في الصفحة. للتجربة اضغط تحميل حفظ تجريبي. علامة * تشير إلى تعديلات غير منزّلة.',
      },
      {
        title: 'عدّل بأمان من تبويب الحقول',
        body: 'استخدم مربع التصفية للبحث بالاسم أو القيمة. الشرطات السفلية في البداية تُخفى بصرياً (مثلاً _Health يظهر كـ Health)؛ مرر المؤشر لعرض مفتاح JSON الأصلي. استخدم الأسهم لفتح المجموعات، وزر الإضافة/الحذف للقوائم، وأزرار true/false للخيارات. تبقى الأرقام أرقاماً.',
      },
      {
        title: 'استخدم القوائم المنسدلة وJSON خام وقائمة العناصر',
        body: 'حقل itemName يوفر قائمة منسدلة قابلة للبحث. العرق (raceTag) والفئة (classTag / classID) والتعويذات (modifierID / modifierTag) تستخدم قوائم منسدلة بخيارات ATLYSS الصالحة. تبويب JSON خام يتحقق من الأخطاء فوراً، وقائمة العناصر تتيح التصفية حسب الفئة والمستوى.',
      },
      {
        title: 'نزّل الملف واستبدل الأصلي',
        body: 'استخدم تراجع أو نسخ JSON في أي وقت. أبقِ خيار "الاحتفاظ بالاسم الأصلي (بدون .json لـ ATLYSS)" مفعلاً، نزّل الملف، استبدله في profileCollections ثم شغّل ATLYSS.',
      },
    ],
    controlsTitle: 'عناصر تحكم مفيدة',
    controls: [
      { name: 'الملفات المحددة (*)', desc: 'انقر للتبديل بين الشخصيات. زر الإزالة يزيل الملف من القائمة فقط ولا يحذفه من جهازك.' },
      { name: 'تراجع', desc: 'يظهر بعد التعديل ويعيد الملف كما تم تحميله.' },
      { name: 'الاحتفاظ بالاسم الأصلي', desc: 'يزيل امتداد .json عند التنزيل حتى تتعرف ATLYSS على الحفظ.' },
    ],
    tipsTitle: 'نصائح وحل المشكلات',
    tips: [
      'إن لم تظهر التعديلات في اللعبة، تأكد من تطابق الاسم تماماً (مثل atl_characterProfile_0) بدون .json وبدون (1).',
      'إذا حدث خطأ، أغلق اللعبة واستعد النسخة الاحتياطية من الخطوة 1.',
      'تبقى ملفاتك على جهازك دائماً؛ يحفظ المتصفح اختيار اللغة فقط.',
    ],
  },
};
