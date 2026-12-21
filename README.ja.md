# Copy GIF

[English](README.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md)

Chromium 系ブラウザーからアニメーション GIF をクリップボードにコピーし、
Discord や LINE などのアプリに貼り付けられます。

Windows、macOS 14 以降、Debian 12 以降、Ubuntu 22.04 以降の Chrome、Edge、
Brave、Chromium、Vivaldi、Opera に対応しています。Safari と Firefox には対応していません。

## インストール

### Windows

PowerShell で実行します。

~~~powershell
Invoke-WebRequest https://raw.githubusercontent.com/hollen9/copy-gif/main/install.ps1 -OutFile install.ps1
.\install.ps1
~~~

### macOS / Debian / Ubuntu

~~~bash
curl -fsSL https://raw.githubusercontent.com/hollen9/copy-gif/main/install.sh -o install.sh
bash install.sh
~~~

インストーラーは Arm64 または x64 を選択し、ネイティブホストをダウンロードして
対応ブラウザーに登録します。Linux では apt を使ってクリップボードツールと
システムライブラリもインストールします。

`chrome://extensions` を開き、**デベロッパー モード**を有効にして
**パッケージ化されていない拡張機能を読み込む**を選び、表示されたフォルダーを指定します。
開いているページを再読み込みしてください。Edge では `edge://extensions` を使えます。

各 OS の手順（英語） [Windows](WINDOWS.md) · [macOS](MACOS.md) · [Linux](LINUX.md)

### 拡張機能のみ更新

ネイティブホストがインストール済みの場合、拡張機能だけを更新できます。

~~~powershell
Invoke-WebRequest https://raw.githubusercontent.com/hollen9/copy-gif/main/install-extension.ps1 -OutFile install-extension.ps1
.\install-extension.ps1
~~~

~~~bash
curl -fsSL https://raw.githubusercontent.com/hollen9/copy-gif/main/install-extension.sh -o install-extension.sh
bash install-extension.sh
~~~

スクリプトは最新リリースを使用します。別のフォルダーを指定する場合は、Windows では
`-ExtensionDirectory PATH`、macOS/Linux では `--extension-dir PATH` を渡してください。
その後、拡張機能の管理画面で Copy GIF を再読み込みし、開いているページも更新してください。
初回は上記のフルインストーラーを使用してください。

## 実行環境

フルパッケージには .NET 10 が含まれています。
macOS/Linux の小さな `-framework` パッケージには **.NET Runtime 10.0** が必要です。
`bash install.sh --framework-dependent --install-runtime` で両方をインストールできます。
手動インストールについては各 OS の手順を参照してください。

## 使い方

GIF を右クリックして **Copy GIF (preserve animation)** を選び、
**Ctrl+V** で貼り付けます。macOS では **Cmd+V** を使います。

X / Twitter では GIF プレーヤーの **Copy GIF** をクリックするか、
右クリックメニューを使います。X の MP4 形式の GIF はローカルで変換されます。
上限は 30 秒、長辺 480 ピクセル、20 fps です。

25 MiB までの GIF に対応しています。その他の動画や WebP プレビューは変換しません。

## 開発

[.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0) でビルドします。

~~~powershell
# Windows
dotnet publish native-host/windows/CopyGif.Host.csproj -c Release -o native-host/windows/publish
.\install-windows.ps1
~~~

~~~bash
# macOS / Debian / Ubuntu
bash install.sh --build
~~~

テスト

~~~bash
node tests/extension.test.cjs
python -m pip install Pillow
python tests/test_native_host.py                       # Windows
python tests/test_unix_host.py /path/to/copy-gif-host  # macOS/Linux デスクトップ
~~~

クリップボードのテストは現在の内容をテスト用 GIF で上書きします。

## クレジット

[picasocro1/copy-gif](https://github.com/picasocro1/copy-gif) のフォークです。
GIF エンコードには [gifenc](https://github.com/mattdesl/gifenc)（MIT）を使用しています。

## ライセンス

MIT
