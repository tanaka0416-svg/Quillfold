翎頁 PDF（QuillFold PDF）v1.1.0　手機／平板／電腦可安裝網頁版（PWA）

【架設（免費，一次即可）】
1. 在 GitHub 建立公開儲存庫（例如 quillfold），把本資料夾內所有檔案上傳到根目錄。
2. 儲存庫 Settings → Pages → Branch 選 main、資料夾選 /(root)，儲存。
3. 約一分鐘後會得到網址，例如 https://你的帳號.github.io/quillfold/

【安裝到裝置（會出現翎頁 PDF 圖示）】
・iPhone／iPad（Safari）：開啟網址 → 分享按鈕 → 加入主畫面
・Android（Chrome）：開啟網址 → 右上選單 → 安裝應用程式／加到主畫面
・Windows／Mac（Edge 或 Chrome）：網址列右側的「安裝」圖示，或選單 → 應用程式 → 安裝此網站
安裝後可離線使用；電腦版還可以把 PDF 設定為用翎頁 PDF 開啟。

【更新】
用新版檔案覆蓋儲存庫中的 index.html（與 version.json），裝置下次開啟時會自動更新。

【隱私】
網頁只負責下載程式，所有 PDF 都在你的裝置上處理，不會上傳。


2026/12/20 pm19:04

照下面四步做：

步驟 1：先在電腦整理好要上傳的檔案

把 QuillFold-PWA網站套件-v1.1.0.zip 按右鍵 →「解壓縮全部」。
打開解壓縮後的資料夾，刪掉裡面那個小的 version.json。
再放進兩個檔案：
QuillFold-src-v1.1.0.html
我剛傳給你、已填好帳號的 version.json

整理好後，資料夾內應該是這些：

icons（資料夾）
index.html
qf-ocr.js
sw.js
manifest.webmanifest
favicon.png
README.txt
QuillFold-src-v1.1.0.html
version.json

步驟 2：在你截圖的這一頁上傳

找「Quick setup」藍色框下方這行字：「Get started by creating a new file or uploading an existing file」。
點藍色連結 uploading an existing file。
在電腦資料夾裡全選（Ctrl+A）上面這 9 項，連 icons 資料夾一起拖曳進網頁的上傳區。請用 Chrome 或 Edge，才能拖整個資料夾。
等每個檔案都上傳完。qf-ocr.js 約 10 MB，要稍等一下。
拉到頁面最下方，按綠色的 Commit changes。

上方那些 git 指令不用理會，那是給用命令列上傳的人看的。

步驟 3：開啟網站（GitHub Pages）

點頁面上方右邊的 Settings（齒輪圖示）。
左側選單找 Pages。
Source 選 Deploy from a branch；Branch 選 main、資料夾選 / (root) → Save。
等 1～2 分鐘，重新整理頁面，上方會顯示你的網址：
https://tanaka0416-svg.github.io/Quillfold/

步驟 4：確認

用瀏覽器打開上面的網址，看得到翎頁 PDF 歡迎畫面就成功了。
再打開 https://tanaka0416-svg.github.io/Quillfold/version.json ，看得到版本內容，就代表自動更新能用了。
最後在翎頁 PDF 的「更新中心 → 檢查更新」，把版本資訊網址填上面那個 version.json 網址。

⚠️ 注意大小寫：你的儲存庫名稱是 Quillfold（Q 大寫），所以網址裡也要寫 Quillfold，打成小寫會開不了。說明書裡用的範例是全小寫的 quillfold，照你自己的名稱填就對了；我給你的 version.json 已經用 Quillfold 改好了。