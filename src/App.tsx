import React, { useState, useEffect } from 'react';
import { 
  FolderOpen, FileText, Download, Upload, Settings, Globe, 
  CheckCircle2, AlertTriangle, Shield, Sparkles, User, Coins, 
  Package, Code, RefreshCw, Copy, Check, Search, HelpCircle, ArrowRight
} from 'lucide-react';

interface LoadedFile {
  name: string;
  path: string;
  content: any;
}

export default function App() {
  const [language, setLanguage] = useState<'en' | 'zh'>('en');
  const [files, setFiles] = useState<LoadedFile[]>([]);
  const [activeFileIndex, setActiveFileIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'stats' | 'inventory' | 'json' | 'help'>('stats');
  const [itemConfig, setItemConfig] = useState<any>({ options: [
    "", "Leather Cap", "Newfold Halo", "Focus Circlet", "Journeyman Spectacles",
    "Magistrate Circlet", "Rage Circlet", "Geistlord Crown", "Nethercrypt Halo",
    "Mithril Halo", "Iron Halo", "Acolyte Hood", "Dire Helm", "Wizard Hat",
    "Leather Top", "Noble Shirt", "Silken Top", "Vampiric Coat", "Warrior Chest",
    "Lord Breastplate", "Mithril Chestpiece", "Slimecrust Chest", "Iron Chestpiece",
    "Leather Britches", "Noble Pants", "Vampiric Leggings", "Lord Greaves",
    "Health Potion", "Mana Potion", "Greater Healing Elixir", "Stamina Tonic",
    "Iron Ore", "Mithril Ingot", "Geist Remnant", "Nether Shard"
  ]});
  const [itemSearchQuery, setItemSearchQuery] = useState('');
  const [jsonText, setJsonText] = useState('');
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  // Translations
  const t = {
    en: {
      title: "ATLYSS Advanced Save Editor",
      subtitle: "The ultimate save editor for ATLYSS (Steam furry dungeon crawler). Modify character stats, attributes, and inventory.",
      selectLanguage: "Language:",
      configLabel: "Config JSON:",
      loadFolder: "Load Save Folder",
      loadFile: "Upload File(s)",
      loadDemo: "Load ATLYSS Demo Save",
      fileList: "Loaded Files",
      selectFilePrompt: "Select a profile file from the sidebar to start editing.",
      downloadFile: "Download Modified File",
      copyJson: "Copy JSON",
      statsTab: "Character Stats",
      inventoryTab: "Inventory & Items",
      jsonTab: "Raw JSON Editor",
      helpTab: "Guide & Help",
      backupWarning: "Remember to back up your save files before replacing them!",
      steamPathNote: "Default Steam path: ...\\ATLYSS\\ATLYSS_Data\\profileCollections",
      successLoad: "ATLYSS save file loaded successfully!",
      successExport: "Modified save file generated successfully!",
      errorJson: "Invalid JSON format in editor.",
    },
    zh: {
      title: "ATLYSS 進階存檔修改器",
      subtitle: "專為 Steam 獸人地牢冒險遊戲《ATLYSS》打造的存檔修改器。輕鬆修改角色能力、屬性與背包。",
      selectLanguage: "語言：",
      configLabel: "設定檔 JSON：",
      loadFolder: "載入存檔資料夾",
      loadFile: "上傳檔案",
      loadDemo: "載入 ATLYSS 範例存檔",
      fileList: "已載入檔案",
      selectFilePrompt: "請從側邊欄選擇一個存檔開始編輯。",
      downloadFile: "下載修改後的檔案",
      copyJson: "複製 JSON",
      statsTab: "角色能力值",
      inventoryTab: "背包與物品",
      jsonTab: "原始 JSON 編輯器",
      helpTab: "使用說明",
      backupWarning: "替換存檔前請務必備份您的原始存檔！",
      steamPathNote: "預設 Steam 路徑：...\\ATLYSS\\ATLYSS_Data\\profileCollections",
      successLoad: "ATLYSS 存檔載入成功！",
      successExport: "修改後存檔已成功產生！",
      errorJson: "編輯器中的 JSON 格式無效。",
    }
  }[language];

  // Load demo save
  const loadDemoSave = () => {
    const demoData = {
      characterName: "Valen_Hero",
      level: 45,
      gold: 15420,
      experience: 284500,
      attributes: {
        strength: 32,
        dexterity: 28,
        intelligence: 15,
        vitality: 40,
        spirit: 20
      },
      health: 1250,
      maxHealth: 1250,
      mana: 450,
      maxMana: 450,
      inventory: [
        { slot: 1, itemName: "Mithril Halo", count: 1, durability: 100 },
        { slot: 2, itemName: "Slimecrust Chest", count: 1, durability: 95 },
        { slot: 3, itemName: "Health Potion", count: 15, durability: 100 },
        { slot: 4, itemName: "Greater Healing Elixir", count: 5, durability: 100 }
      ]
    };
    const newFile: LoadedFile = {
      name: "demo_profile_slot1.json",
      path: "demo_profile_slot1.json",
      content: demoData
    };
    setFiles([newFile]);
    setActiveFileIndex(0);
    setJsonText(JSON.stringify(demoData, null, 2));
    showToast(t.successLoad);
  };

  // Handle file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = e.target.files;
    if (!uploadedFiles || uploadedFiles.length === 0) return;

    const newFiles: LoadedFile[] = [];
    let processed = 0;

    Array.from(uploadedFiles).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const content = JSON.parse(event.target?.result as string);
          newFiles.push({
            name: file.name,
            path: (file as any).webkitRelativePath || file.name,
            content
          });
        } catch (err) {
          console.error("Failed to parse JSON", err);
        }
        processed++;
        if (processed === uploadedFiles.length) {
          setFiles(prev => [...prev, ...newFiles]);
          if (activeFileIndex === null && newFiles.length > 0) {
            setActiveFileIndex(0);
            setJsonText(JSON.stringify(newFiles[0].content, null, 2));
          }
          showToast(t.successLoad);
        }
      };
      reader.readAsText(file);
    });
  };

  // Handle config upload
  const handleConfigUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data._itemName) {
          setItemConfig(data._itemName);
        } else if (data.options) {
          setItemConfig(data);
        } else {
          setItemConfig({ options: Object.values(data).flat() });
        }
        showToast("Item configuration loaded successfully!");
      } catch (err) {
        showToast("Failed to load config JSON format.");
      }
    };
    reader.readAsText(file);
  };

  // Sync active file changes to json text
  useEffect(() => {
    if (activeFileIndex !== null && files[activeFileIndex]) {
      setJsonText(JSON.stringify(files[activeFileIndex].content, null, 2));
      setJsonError(null);
    }
  }, [activeFileIndex, files]);

  // Handle JSON Text change
  const handleJsonChange = (val: string) => {
    setJsonText(val);
    try {
      const parsed = JSON.parse(val);
      setJsonError(null);
      if (activeFileIndex !== null && files[activeFileIndex]) {
        const updated = [...files];
        updated[activeFileIndex].content = parsed;
        setFiles(updated);
      }
    } catch (err: any) {
      setJsonError(err.message);
    }
  };

  // Update specific field in structured view
  const updateField = (path: string[], value: any) => {
    if (activeFileIndex === null || !files[activeFileIndex]) return;
    const updatedFiles = [...files];
    const content = JSON.parse(JSON.stringify(updatedFiles[activeFileIndex].content));

    let curr = content;
    for (let i = 0; i < path.length - 1; i++) {
      if (!curr[path[i]]) curr[path[i]] = {};
      curr = curr[path[i]];
    }
    curr[path[path.length - 1]] = value;

    updatedFiles[activeFileIndex].content = content;
    setFiles(updatedFiles);
    setJsonText(JSON.stringify(content, null, 2));
  };

  // Download active file
  const downloadActiveFile = () => {
    if (activeFileIndex === null || !files[activeFileIndex]) return;
    const activeFile = files[activeFileIndex];
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(activeFile.content, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", activeFile.name);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast(t.successExport);
  };

  const activeContent = activeFileIndex !== null && files[activeFileIndex] ? files[activeFileIndex].content : null;
  const itemOptions = itemConfig.options || itemConfig._itemName?.options || [];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-purple-600 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-2 animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span className="font-medium text-sm">{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-white via-slate-200 to-purple-300 bg-clip-text text-transparent">
              {t.title}
            </h1>
            <p className="text-xs text-slate-400">{t.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Language Selector */}
          <div className="flex items-center space-x-2 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
            <Globe className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-slate-300 font-medium">{t.selectLanguage}</span>
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value as 'en' | 'zh')}
              className="bg-slate-900 text-xs text-slate-200 rounded px-2 py-1 border border-slate-700 focus:outline-none focus:border-purple-500"
            >
              <option value="en">English</option>
              <option value="zh">繁體中文</option>
            </select>
          </div>

          {/* Config Loader */}
          <label className="flex items-center space-x-2 bg-slate-800/80 hover:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 cursor-pointer transition text-xs font-medium text-slate-300">
            <Settings className="w-4 h-4 text-indigo-400" />
            <span>{t.configLabel}</span>
            <input type="file" accept=".json" onChange={handleConfigUpload} className="hidden" />
          </label>
        </div>
      </header>

      {/* Backup Warning Banner */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 px-6 py-2.5 flex items-center justify-between text-xs text-amber-300">
        <div className="flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4 flex-shrink-0 text-amber-400" />
          <span className="font-medium">{t.backupWarning}</span>
        </div>
        <span className="text-slate-400 hidden md:inline">{t.steamPathNote}</span>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-80 bg-slate-900/60 border-r border-slate-800 p-4 flex flex-col space-y-4">
          <div className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>{t.fileList}</span>
              <span className="bg-slate-800 px-2 py-0.5 rounded-full text-[10px] text-purple-400">{files.length}</span>
            </h2>

            {/* Load Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <label className="flex flex-col items-center justify-center p-3 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 rounded-xl cursor-pointer transition text-center group">
                <Upload className="w-5 h-5 text-purple-400 mb-1 group-hover:scale-110 transition" />
                <span className="text-xs font-medium text-purple-200">{t.loadFile}</span>
                <input type="file" multiple accept=".json" onChange={handleFileUpload} className="hidden" />
              </label>

              <button 
                onClick={loadDemoSave}
                className="flex flex-col items-center justify-center p-3 bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 rounded-xl cursor-pointer transition text-center group"
              >
                <Sparkles className="w-5 h-5 text-indigo-400 mb-1 group-hover:scale-110 transition" />
                <span className="text-xs font-medium text-indigo-200">{t.loadDemo}</span>
              </button>
            </div>
          </div>

          {/* File list items */}
          <div className="flex-1 overflow-y-auto space-y-1 max-h-[400px] md:max-h-none">
            {files.length === 0 ? (
              <div className="text-center py-10 text-slate-500 text-xs">
                <FolderOpen className="w-8 h-8 mx-auto mb-2 opacity-40" />
                No save files loaded yet.<br/>Upload or load demo to begin.
              </div>
            ) : (
              files.map((file, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveFileIndex(idx)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition ${
                    activeFileIndex === idx 
                      ? 'bg-purple-600 text-white font-semibold shadow-lg shadow-purple-600/20' 
                      : 'bg-slate-800/40 hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  <FileText className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate flex-1">{file.name}</span>
                </button>
              ))
            )}
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-6 flex flex-col bg-slate-950">
          {activeFileIndex === null || !activeContent ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
              <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-600 mb-4">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-medium text-slate-300 mb-1">No Save Selected</h3>
              <p className="text-sm text-slate-500 max-w-sm mb-6">{t.selectFilePrompt}</p>
              <button 
                onClick={loadDemoSave}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-sm font-medium transition shadow-lg shadow-purple-600/30 flex items-center space-x-2"
              >
                <span>Load Demo Save to Test</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex-1 flex flex-col space-y-6">
              {/* File Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-200">{files[activeFileIndex].name}</h2>
                    <p className="text-xs text-slate-400">{files[activeFileIndex].path}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(jsonText);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                      showToast("JSON copied to clipboard!");
                    }}
                    className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-medium text-slate-200 flex items-center space-x-1.5 transition"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
                    <span>{t.copyJson}</span>
                  </button>

                  <button
                    onClick={downloadActiveFile}
                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-purple-600/20 flex items-center space-x-2 transition"
                  >
                    <Download className="w-4 h-4" />
                    <span>{t.downloadFile}</span>
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-slate-800 space-x-6 text-sm">
                <button
                  onClick={() => setActiveTab('stats')}
                  className={`pb-3 font-medium border-b-2 transition flex items-center space-x-2 ${
                    activeTab === 'stats' 
                      ? 'border-purple-500 text-purple-400' 
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span>{t.statsTab}</span>
                </button>

                <button
                  onClick={() => setActiveTab('inventory')}
                  className={`pb-3 font-medium border-b-2 transition flex items-center space-x-2 ${
                    activeTab === 'inventory' 
                      ? 'border-purple-500 text-purple-400' 
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Package className="w-4 h-4" />
                  <span>{t.inventoryTab}</span>
                </button>

                <button
                  onClick={() => setActiveTab('json')}
                  className={`pb-3 font-medium border-b-2 transition flex items-center space-x-2 ${
                    activeTab === 'json' 
                      ? 'border-purple-500 text-purple-400' 
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Code className="w-4 h-4" />
                  <span>{t.jsonTab}</span>
                </button>

                <button
                  onClick={() => setActiveTab('help')}
                  className={`pb-3 font-medium border-b-2 transition flex items-center space-x-2 ${
                    activeTab === 'help' 
                      ? 'border-purple-500 text-purple-400' 
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>{t.helpTab}</span>
                </button>
              </div>

              {/* Tab Content: Stats */}
              {activeTab === 'stats' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Basic Stats Card */}
                  <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-purple-400 flex items-center space-x-2">
                      <User className="w-4 h-4" />
                      <span>Character Profile</span>
                    </h3>
                    
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs text-slate-400 block mb-1">Character Name</label>
                        <input 
                          type="text" 
                          value={activeContent.characterName || activeContent.name || "Hero"}
                          onChange={(e) => updateField(['characterName'], e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-slate-400 block mb-1">Level</label>
                          <input 
                            type="number" 
                            value={activeContent.level ?? 1}
                            onChange={(e) => updateField(['level'], Number(e.target.value))}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-slate-400 block mb-1">Gold</label>
                          <input 
                            type="number" 
                            value={activeContent.gold ?? 0}
                            onChange={(e) => updateField(['gold'], Number(e.target.value))}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs text-slate-400 block mb-1">Experience (EXP)</label>
                        <input 
                          type="number" 
                          value={activeContent.experience ?? 0}
                          onChange={(e) => updateField(['experience'], Number(e.target.value))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Vitals Card */}
                  <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center space-x-2">
                      <Sparkles className="w-4 h-4" />
                      <span>Vitals & Status</span>
                    </h3>

                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-slate-400 block mb-1">Health</label>
                          <input 
                            type="number" 
                            value={activeContent.health ?? 100}
                            onChange={(e) => updateField(['health'], Number(e.target.value))}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-slate-400 block mb-1">Max Health</label>
                          <input 
                            type="number" 
                            value={activeContent.maxHealth ?? 100}
                            onChange={(e) => updateField(['maxHealth'], Number(e.target.value))}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-slate-400 block mb-1">Mana</label>
                          <input 
                            type="number" 
                            value={activeContent.mana ?? 100}
                            onChange={(e) => updateField(['mana'], Number(e.target.value))}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-slate-400 block mb-1">Max Mana</label>
                          <input 
                            type="number" 
                            value={activeContent.maxMana ?? 100}
                            onChange={(e) => updateField(['maxMana'], Number(e.target.value))}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Attributes Card */}
                  <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center space-x-2">
                      <Shield className="w-4 h-4" />
                      <span>Attributes</span>
                    </h3>

                    <div className="space-y-2">
                      {['strength', 'dexterity', 'intelligence', 'vitality', 'spirit'].map((attr) => (
                        <div key={attr} className="flex items-center justify-between">
                          <span className="text-xs text-slate-300 capitalize">{attr}</span>
                          <input 
                            type="number" 
                            value={activeContent.attributes?.[attr] ?? 10}
                            onChange={(e) => {
                              const attrs = activeContent.attributes || {};
                              attrs[attr] = Number(e.target.value);
                              updateField(['attributes'], attrs);
                            }}
                            className="w-20 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 text-center focus:outline-none focus:border-purple-500"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab Content: Inventory */}
              {activeTab === 'inventory' && (
                <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center space-x-2">
                      <Package className="w-5 h-5 text-purple-400" />
                      <h3 className="text-sm font-bold text-slate-200">Inventory Items</h3>
                    </div>

                    <div className="relative">
                      <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                      <input 
                        type="text" 
                        placeholder="Search items..."
                        value={itemSearchQuery}
                        onChange={(e) => setItemSearchQuery(e.target.value)}
                        className="bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500 w-64"
                      />
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-2 max-h-[500px]">
                    {(!activeContent.inventory || activeContent.inventory.length === 0) ? (
                      <div className="text-center py-12 text-slate-500 text-xs">
                        No inventory items found in this save file.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {activeContent.inventory.map((item: any, idx: number) => {
                          if (itemSearchQuery && !item.itemName?.toLowerCase().includes(itemSearchQuery.toLowerCase())) {
                            return null;
                          }
                          return (
                            <div key={idx} className="bg-slate-950 border border-slate-800/80 p-3 rounded-xl flex items-center justify-between gap-3">
                              <div className="space-y-1 flex-1">
                                <span className="text-[10px] text-slate-500 block">Slot #{item.slot || idx + 1}</span>
                                <select
                                  value={item.itemName || ""}
                                  onChange={(e) => {
                                    const inv = [...activeContent.inventory];
                                    inv[idx].itemName = e.target.value;
                                    updateField(['inventory'], inv);
                                  }}
                                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                                >
                                  {itemOptions.map((opt: string, i: number) => (
                                    <option key={i} value={opt}>{opt || "(Empty)"}</option>
                                  ))}
                                </select>
                              </div>

                              <div className="w-20">
                                <label className="text-[10px] text-slate-500 block mb-1">Count</label>
                                <input 
                                  type="number" 
                                  value={item.count ?? 1}
                                  onChange={(e) => {
                                    const inv = [...activeContent.inventory];
                                    inv[idx].count = Number(e.target.value);
                                    updateField(['inventory'], inv);
                                  }}
                                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-200 text-center focus:outline-none focus:border-purple-500"
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tab Content: JSON Editor */}
              {activeTab === 'json' && (
                <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex-1 flex flex-col space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
                      <Code className="w-4 h-4 text-purple-400" />
                      <span>Raw JSON Editor</span>
                    </h3>
                    {jsonError && (
                      <span className="text-xs text-rose-400 font-medium">Error: {jsonError}</span>
                    )}
                  </div>

                  <textarea 
                    value={jsonText}
                    onChange={(e) => handleJsonChange(e.target.value)}
                    className="w-full flex-1 bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-200 focus:outline-none focus:border-purple-500 min-h-[450px] resize-none"
                    spellCheck={false}
                  />
                </div>
              )}

              {/* Tab Content: Help */}
              {activeTab === 'help' && (
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-6 text-sm text-slate-300">
                  <h3 className="text-base font-bold text-white flex items-center space-x-2">
                    <HelpCircle className="w-5 h-5 text-purple-400" />
                    <span>How to Use ATLYSS Advanced Save Editor</span>
                  </h3>

                  <ol className="list-decimal list-inside space-y-3 text-xs text-slate-300 leading-relaxed">
                    <li><strong className="text-white">Back up your save files!</strong> Always create a backup copy of your original save folder before making any changes.</li>
                    <li>Locate your ATLYSS save folder in Steam: <code className="bg-slate-950 px-2 py-1 rounded text-purple-300 font-mono">...\\ATLYSS\\ATLYSS_Data\\profileCollections</code></li>
                    <li>Click <strong className="text-white">Load Save Folder</strong> or upload individual JSON save files.</li>
                    <li>Select the file you wish to modify from the left sidebar.</li>
                    <li>Edit stats, attributes, or inventory items visually, or switch to the <strong className="text-white">Raw JSON Editor</strong> tab for advanced edits.</li>
                    <li>Click <strong className="text-white">Download Modified File</strong>, remove the <code className="bg-slate-950 px-2 py-1 rounded text-purple-300 font-mono">.json</code> extension if required by the game, and replace your original save file.</li>
                    <li>Launch ATLYSS and enjoy your modified adventure!</li>
                  </ol>

                  <div className="border-t border-slate-800 pt-4 space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-purple-400">Configuration Guide & Reference</h4>
                    <p className="text-xs text-slate-400">You can load custom item configuration files (such as <code className="text-purple-300 font-mono">item_config.json</code>) to expand or update item search options:</p>
                    <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl overflow-hidden">
                      <img 
                        src="/image/item_config.png" 
                        alt="ATLYSS Item Config Guide" 
                        className="w-full max-h-80 object-contain rounded-lg border border-slate-800 bg-slate-900"
                      />
                      <p className="text-[10px] text-slate-500 text-center mt-2">Reference image from ATLYSS save editor repository showing item configuration layout.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
