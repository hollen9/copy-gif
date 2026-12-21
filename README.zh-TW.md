# Copy GIF

[English](README.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md)

從 Chromium 瀏覽器將動態 GIF 複製到剪貼簿，再貼到 Discord、LINE 等應用程式。

支援 Windows、macOS 14+、Debian 12+ 和 Ubuntu 22.04+ 上的 Chrome、Edge、
Brave、Chromium、Vivaldi 和 Opera。尚未支援 Safari 和 Firefox。

## 安裝

### Windows

在 PowerShell 中執行

~~~powershell
Invoke-WebRequest https://raw.githubusercontent.com/hollen9/copy-gif/main/install.ps1 -OutFile install.ps1
.\install.ps1
~~~

### macOS / Debian / Ubuntu

~~~bash
curl -fsSL https://raw.githubusercontent.com/hollen9/copy-gif/main/install.sh -o install.sh
bash install.sh
~~~

安裝程式會選擇 Arm64 或 x64 版本，下載原生主機並註冊至支援的瀏覽器。
在 Linux 上也會透過 apt 安裝剪貼簿工具和系統函式庫。

接著開啟 `chrome://extensions`，啟用**開發人員模式**，選擇**載入未封裝項目**，
並指定安裝程式顯示的資料夾。重新整理已開啟的網頁。Edge 可使用 `edge://extensions`。

平台安裝指南（英文） [Windows](WINDOWS.md) · [macOS](MACOS.md) · [Linux](LINUX.md)

### 僅更新擴充功能

已安裝原生主機時，可以只更新擴充功能。

~~~powershell
Invoke-WebRequest https://raw.githubusercontent.com/hollen9/copy-gif/main/install-extension.ps1 -OutFile install-extension.ps1
.\install-extension.ps1
~~~

~~~bash
curl -fsSL https://raw.githubusercontent.com/hollen9/copy-gif/main/install-extension.sh -o install-extension.sh
bash install-extension.sh
~~~

這些腳本會使用最新版本。若要指定其他資料夾，Windows 可傳入
`-ExtensionDirectory PATH`，macOS/Linux 可傳入 `--extension-dir PATH`。
完成後請在擴充功能管理頁重新載入 Copy GIF，並重新整理網頁。
首次安裝原生主機請使用上方的完整安裝程式。

## 執行環境

完整 Release 套件已包含 .NET 10，無需另外安裝。
較小的 `-framework` 套件在 macOS/Linux 上需要 **.NET Runtime 10.0**。
執行 `bash install.sh --framework-dependent --install-runtime` 可一起安裝套件與執行環境。
手動安裝方式請參閱各平台指南。

## 使用方式

在 GIF 上按右鍵，選擇 **Copy GIF (preserve animation)**，再按 **Ctrl+V**
貼上。macOS 使用 **Cmd+V**。

在 X / Twitter 上，可點擊 GIF 播放器中的 **Copy GIF**，或使用右鍵選單。
X 的 MP4 格式 GIF 會在本機轉換，支援最長 30 秒、最大邊長 480 像素和每秒 20 幀。

支援最大 25 MiB 的 GIF 檔案。其他影片和 WebP 預覽不會轉換。

## 開發

使用 [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0) 建置。

~~~powershell
# Windows
dotnet publish native-host/windows/CopyGif.Host.csproj -c Release -o native-host/windows/publish
.\install-windows.ps1
~~~

~~~bash
# macOS / Debian / Ubuntu
bash install.sh --build
~~~

執行測試

~~~bash
node tests/extension.test.cjs
python -m pip install Pillow
python tests/test_native_host.py                       # Windows
python tests/test_unix_host.py /path/to/copy-gif-host  # macOS/Linux 桌面工作階段
~~~

剪貼簿測試會以測試用 GIF 覆寫目前的剪貼簿。

## 致謝

本專案衍生自 [picasocro1/copy-gif](https://github.com/picasocro1/copy-gif)。
GIF 編碼使用 [gifenc](https://github.com/mattdesl/gifenc)（MIT）。

## 授權

MIT
