window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mixos Studio — Trộn Âm Thanh Đa Kênh</title>
  <style>
    :root {
      --chinh: #12121f;
      --panen: #1a1a2e;
      --the: #202035;
      --vien: #38385a;
      --chu: #ffffff;
      --chu-mem: #a0a0c0;
      --tim: #8b5cf6;
      --xanh-duong: #3b82f6;
      --hong: #ec4899;
      --xanh-la: #22c55e;
      --vang: #f59e0b;
      --do: #ef4444;
      --trong: #facc15;
      --guitar: #3b82f6;
      --dan-dien: #ec4899;
      --giong-noi: #22d3ee;
    }

    * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', system-ui, sans-serif; }

    body {
      background: linear-gradient(135deg, #2a1b4e 0%, #1a1a2e 50%, #12121f 100%);
      color: var(--chu);
      min-height: 100vh;
      padding: 16px;
    }

    .ung-dung {
      max-width: 1400px;
      margin: 0 auto;
      background: var(--panen);
      border: 1px solid var(--vien);
      border-radius: 16px;
      box-shadow: 0 25px 80px rgba(0,0,0,0.5);
      overflow: hidden;
    }

    /* === THANH ĐỈNH === */
    .thanh-dinh {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px 24px;
      background: rgba(0,0,0,0.25);
      border-bottom: 1px solid var(--vien);
      flex-wrap: wrap;
      gap: 10px;
    }

    .logo {
      font-size: 22px;
      font-weight: 700;
      background: linear-gradient(90deg, var(--tim), var(--hong));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .menu-tren {
      display: flex;
      gap: 6px;
    }

    .nut-menu {
      background: transparent;
      border: none;
      color: var(--chu-mem);
      padding: 6px 12px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 13px;
      transition: 0.2s;
    }

    .nut-menu:hover, .nut-menu.dang-chon {
      background: var(--the);
      color: var(--chu);
    }

    .hanh-dong-tren {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .hien-thoi-gian {
      font-family: 'Consolas', monospace;
      font-size: 20px;
      font-weight: 600;
      color: var(--xanh-la);
      background: rgba(0,0,0,0.3);
      padding: 6px 14px;
      border-radius: 8px;
      letter-spacing: 1px;
    }

    .nut-icon {
      background: transparent;
      border: none;
      color: var(--chu-mem);
      font-size: 18px;
      cursor: pointer;
      padding: 6px;
      border-radius: 6px;
      transition: 0.2s;
    }

    .nut-icon:hover {
      background: var(--the);
      color: var(--chu);
    }

    /* === BỐ CỤC CHÍNH === */
    .luoi-chinh {
      display: grid;
      grid-template-columns: 260px 1fr 240px;
      gap: 0;
      min-height: 600px;
    }

    @media (max-width: 1200px) {
      .luoi-chinh { grid-template-columns: 240px 1fr; }
      .phai { display: none; }
    }

    @media (max-width: 768px) {
      .luoi-chinh { grid-template-columns: 1fr; }
    }

    /* === BÊN TRÁI — DANH SÁCH KÊNH === */
    .trai {
      background: rgba(0,0,0,0.15);
      border-right: 1px solid var(--vien);
      padding: 20px 12px;
    }

    .tieu-de-muc {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--chu-mem);
      margin-bottom: 12px;
      padding: 0 8px;
    }

    .the-kenh {
      background: var(--the);
      border: 1px solid var(--vien);
      border-radius: 10px;
      padding: 12px;
      margin-bottom: 10px;
      transition: 0.2s;
    }

    .the-kenh:hover {
      border-color: var(--tim);
    }

    .dau-kenh {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
    }

    .ten-kenh {
      font-weight: 600;
      font-size: 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .dau-mau {
      width: 12px;
      height: 12px;
      border-radius: 4px;
    }

    .dieu-khien-nho {
      display: flex;
      gap: 6px;
      margin-bottom: 10px;
    }

    .nut-nho {
      width: 28px;
      height: 28px;
      border-radius: 6px;
      border: none;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      transition: 0.15s;
    }

    .nut-tat { background: var(--the); color: var(--chu); }
    .nut-tat.dang-bat { background: var(--do); color: white; }
    .nut-nghe-rieng { background: var(--the); color: var(--chu); }
    .nut-nghe-rieng.dang-bat { background: var(--vang); color: #111; }
    
    .nut-them-kenh {
      width: 100%;
      padding: 10px;
      background: transparent;
      border: 1px dashed var(--vien);
      color: var(--chu-mem);
      border-radius: 8px;
      cursor: pointer;
      font-size: 13px;
      margin-top: 8px;
      transition: 0.2s;
    }

    .nut-them-kenh:hover {
      border-color: var(--tim);
      color: var(--tim);
    }

    .nut-mau {
      width: 100%;
      padding: 10px;
      background: transparent;
      border: 1px solid var(--xanh-la);
      color: var(--xanh-la);
      border-radius: 8px;
      cursor: pointer;
      font-size: 13px;
      margin-top: 8px;
      transition: 0.2s;
    }

    .nut-mau:hover {
      background: var(--xanh-la);
      color: #000;
    }

    /* === GIỮA — SÓNG ÂM THANH & BÀN TRỘN === */
    .giua {
      padding: 20px;
    }

    .khuon-song-am {
      background: rgba(0,0,0,0.2);
      border: 1px solid var(--vien);
      border-radius: 12px;
      padding: 16px;
      margin-bottom: 20px;
      min-height: 260px;
    }

    .ten-khuon {
      font-size: 13px;
      color: var(--chu-mem);
      margin-bottom: 12px;
    }

    .danh-sach-song {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .song-kenh {
      height: 60px;
      background: rgba(0,0,0,0.2);
      border-radius: 6px;
      position: relative;
      overflow: hidden;
    }

    .song-truc-quan {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      opacity: 0.85;
    }

    /* Bàn trộn kênh */
    .khuon-ban-tron {
      display: flex;
      gap: 12px;
      overflow-x: auto;
      padding-bottom: 8px;
    }

    .cot-kenh {
      min-width: 90px;
      background: var(--the);
      border: 1px solid var(--vien);
      border-radius: 10px;
      padding: 12px 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
    }

    .ten-cot {
      font-size: 11px;
      font-weight: 600;
      color: var(--chu-mem);
      text-align: center;
    }

    .mau-cot {
      width: 100%;
      height: 4px;
      border-radius: 2px;
    }

    .thanh-truot-doc {
      writing-mode: vertical-lr;
      direction: rtl;
      height: 100px;
      width: 20px;
      -webkit-appearance: none;
      background: rgba(255,255,255,0.05);
      border-radius: 4px;
      outline: none;
    }

    .thanh-truot-doc::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 16px;
      height: 10px;
      background: var(--tim);
      border-radius: 3px;
      cursor: pointer;
      box-shadow: 0 0 6px rgba(139, 92, 246, 0.5);
    }

    .dieu-chinh-tan-so {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 4px;
      width: 100%;
      margin-top: 4px;
    }

    .nut-tan-so {
      text-align: center;
    }

    .nut-tan-so label {
      font-size: 9px;
      color: var(--chu-mem);
    }

    .nut-tan-so input[type="range"] {
      width: 30px;
      height: 3px;
      -webkit-appearance: none;
      background: var(--vien);
      border-radius: 2px;
    }

    .nut-tan-so input[type="range"]::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 8px;
      height: 8px;
      background: var(--tim);
      border-radius: 50%;
      cursor: pointer;
    }

    .thanh-do-doc {
      width: 16px;
      height: 80px;
      background: rgba(0,0,0,0.3);
      border-radius: 4px;
      position: relative;
      overflow: hidden;
      margin-top: 4px;
    }

    .do-day {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: linear-gradient(to top, var(--xanh-la), var(--vang) 65%, var(--do));
      height: 0%;
      transition: height 0.1s ease;
    }

    /* === BÊN PHẢI — ÂM THANH TỔNG === */
    .phai {
      background: rgba(0,0,0,0.15);
      border-left: 1px solid var(--vien);
      padding: 20px 16px;
    }

    .phan-tong {
      text-align: center;
    }

    .thanh-do-tong {
      width: 100%;
      height: 120px;
      background: rgba(0,0,0,0.3);
      border-radius: 8px;
      margin-bottom: 16px;
      position: relative;
      overflow: hidden;
    }

    .do-day-tong {
      position: absolute;
      bottom: 0;
      left: 0; right: 0;
      background: linear-gradient(to top, var(--xanh-la), var(--vang) 70%, var(--do));
      height: 45%;
      transition: height 0.15s ease;
    }

    .vong-quay {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, #555, #222);
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: inset 0 -4px 10px rgba(0,0,0,0.5), 0 4px 12px rgba(0,0,0,0.4);
      cursor: pointer;
    }

    .vong-trong {
      width: 70px;
      height: 70px;
      border-radius: 50%;
      background: linear-gradient(145deg, #444, #111);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 11px;
      font-weight: 600;
    }

    .chu-tong {
      margin-top: 10px;
      font-size: 13px;
      color: var(--chu-mem);
    }

    .nut-xuat {
      width: 100%;
      padding: 12px;
      background: linear-gradient(90deg, var(--tim), var(--xanh-duong));
      border: none;
      border-radius: 8px;
      color: white;
      font-weight: 600;
      cursor: pointer;
      font-size: 14px;
      margin-top: 20px;
      transition: 0.2s;
    }

    .nut-xuat:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
    }

    /* === THANH ĐIỀU KHIỂN === */
    .thanh-dieu-khien {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 12px;
      padding: 20px;
      border-top: 1px solid var(--vien);
      background: rgba(0,0,0,0.2);
    }

    .nut-dieu-khien {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: none;
      background: var(--the);
      color: white;
      font-size: 18px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: 0.2s;
    }

    .nut-dieu-khien:hover {
      background: var(--tim);
      transform: scale(1.05);
    }

    .nut-chinh {
      background: linear-gradient(135deg, var(--tim), var(--hong));
      width: 56px;
      height: 56px;
      font-size: 22px;
    }

    .nut-dung { background: var(--do); }
    .nut-ghi-am { background: var(--vang); }

    .an { display: none; }
    .tai-file { display: none; }
    .nhan-tai {
      display: inline-block;
      background: rgba(0,0,0,0.2);
      border: 1px dashed var(--vien);
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 11px;
      color: var(--chu-mem);
      cursor: pointer;
      margin-top: 4px;
    }
    .nhan-tai:hover { border-color: var(--tim); color: var(--tim); }
    
    .huong-dan {
      padding: 12px 24px;
      border-top: 1px solid var(--vien);
      font-size: 12px;
      color: var(--chu-mem);
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <div class="ung-dung">
    <!-- === THANH ĐỈNH === -->
    <div class="thanh-dinh">
      <h1 class="logo">🎵 Mixos Studio</h1>
      <div class="menu-tren">
        <button class="nut-menu dang-chon">Chỉnh sửa</button>
        <button class="nut-menu">Trộn âm</button>
        <button class="nut-menu">Hiệu ứng</button>
      </div>
      <div class="hanh-dong-tren">
        <span class="hien-thoi-gian" id="hienThoiGian">00:00.0 / 00:00.0</span>
        <button class="nut-icon" title="Lưu">💾</button>
        <button class="nut-icon" title="Cài đặt">⚙️</button>
      </div>
    </div>

    <!-- === BỐ CỤC CHÍNH === -->
    <div class="luoi-chinh">
      <!-- BÊN TRÁI: Danh sách kênh -->
      <div class="trai">
        <h3 class="tieu-de-muc">📂 Danh sách kênh âm thanh</h3>
        <div id="danhSachKenh"></div>
        <button class="nut-them-kenh" id="nutThemKenh">+ Thêm kênh mới</button>
        <button class="nut-mau" id="nutMauNhac">🥁 Tạo nhịp nhạc mẫu</button>
      </div>

      <!-- GIỮA: Sóng âm thanh & Bàn trộn -->
      <div class="giua">
        <div class="khuon-song-am">
          <div class="ten-khuon">📊 Sóng âm thanh — Phát trực quan</div>
          <div class="danh-sach-song" id="khuonSongAm">
            <div style="color:var(--chu-mem);font-size:13px;text-align:center;padding:40px;">
              Nhấn <strong>🥁 Tạo nhịp nhạc mẫu</strong> hoặc <strong>+ Thêm kênh</strong> rồi tải file nhạc để bắt đầu
            </div>
          </div>
        </div>

        <div class="tieu-de-muc">🎚️ Bàn trộn đa kênh</div>
        <div class="khuon-ban-tron" id="khuonBanTron"></div>
      </div>

      <!-- BÊN PHẢI: Âm thanh tổng -->
      <div class="phai">
        <div class="phan-tong">
          <h3 class="tieu-de-muc">🔊 Âm thanh tổng</h3>
          
          <div class="thanh-do-tong">
            <div class="do-day-tong" id="doDoTong"></div>
          </div>

          <div class="vong-quay" id="vongAmLuong">
            <div class="vong-trong" id="giaTriAmLuong">100%</div>
          </div>
          <div class="chu-tong">Độ to tổng thể</div>

          <div style="text-align:left;margin-top:20px">
            <div style="margin-bottom:12px">
              <label style="font-size:11px;color:var(--chu-mem)">Trái / Phải</label>
              <input type="range" min="-100" max="100" value="0" style="width:100%" id="thanhTraiPhai">
            </div>
          </div>

          <button class="nut-xuat" id="nutXuat">💾 Xuất file âm thanh</button>
        </div>
      </div>
    </div>

    <!-- THANH ĐIỀU KHIỂN PHÁT -->
    <div class="thanh-dieu-khien">
      <button class="nut-dieu-khien" title="Đầu bài">⏮</button>
      <button class="nut-dieu-khien" title="Lùi">⏪</button>
      <button class="nut-dieu-khien nut-dung" id="nutDung" title="Dừng">⏹</button>
      <button class="nut-dieu-khien nut-chinh" id="nutPhatTamDung" title="Phát / Tạm dừng">▶</button>
      <button class="nut-dieu-khien" title="Tiến">⏩</button>
      <button class="nut-dieu-khien nut-ghi-am" title