# ☁️ My Little Studio: พอร์ตโฟลิโอแบบห้องทำงานในฝัน

เว็บพอร์ตโฟลิโอที่หน้าแรกเป็น **ห้องทำงานน่ารักๆ โทนมิ้นต์ ฟ้า ช็อกโกแลต** คนเข้าชมกดของในห้องเพื่อดูผลงานแต่ละหมวด
มีโหมดกลางวัน/กลางคืน, ประกายตามเมาส์, แมวที่กดแล้วร้องเมี้ยว และรองรับภาพห้องที่ gen จาก AI กับวัตถุ 3D จาก Spline
เว็บนี้ไม่มีฐานข้อมูลหรือ backend เลย เนื้อหาเป็นไฟล์ Markdown ทั้งหมด และ deploy ฟรีบน GitHub Pages

| ของในห้อง | หมวด | `zone:` |
| --- | --- | --- |
| 📚 ชั้นหนังสือ | About me + skill | (มาจาก `content/about.md`) |
| 💻 คอมพิวเตอร์ | Web projects | `web` |
| ✏️ สมุดสเก็ตช์ | UX/UI design | `uxui` |
| 📱 มือถือ | Mobile apps | `mobile` |
| 🌱 โหลต้นไม้ | Experiments | `lab` |
| 💌 บอร์ดไม้ก๊อก | ช่องทางติดต่อ | (มาจาก `src/config/site.ts`) |

> 🎨 **อยากให้ห้องสวยสมจริงขึ้น:** ดูวิธี gen ภาพด้วย AI (Higgsfield/Midjourney) และเพิ่ม 3D จาก Spline ได้ใน [docs/AI-ART-GUIDE.md](docs/AI-ART-GUIDE.md)

## 🧰 Tech stack

| ส่วน | เครื่องมือ |
| --- | --- |
| Language | TypeScript, HTML, CSS |
| Framework | React 19 + Vite |
| Styling | Tailwind CSS v4, ฟอนต์ Quicksand + Mali |
| Animation | Motion (`motion/react`) |
| ฉากห้อง | ภาพ AI ของคุณเอง หรือภาพ SVG ที่วาดไว้ชั่วคราว |
| 3D (ไม่ใส่ก็ได้) | Spline (`@splinetool/react-spline`) |
| เนื้อหา | Markdown (`react-markdown` + `remark-gfm`) |
| Hosting | GitHub Pages ผ่าน GitHub Actions |

## 🚀 ติดตั้งในเครื่องใหม่

**1. ลงโปรแกรมที่ต้องใช้ (ครั้งแรกครั้งเดียว)**
- [Node.js](https://nodejs.org) เวอร์ชัน 20 ขึ้นไป เลือกแบบ LTS (โปรเจกต์นี้ใช้ v24 ระบุไว้ใน `.nvmrc` ถ้าใช้ nvm พิมพ์ `nvm use` ได้เลย)
- [Git](https://git-scm.com)
- เช็กว่าลงแล้วด้วย `node -v` และ `git --version`

**2. ดาวน์โหลดโปรเจกต์และติดตั้ง**

```bash
git clone https://github.com/Nattiesz/myportfolio.git
cd myportfolio
npm ci             # ติดตั้ง library ตามเวอร์ชันใน package-lock.json
npm run dev        # เปิด http://localhost:5173
```

ถ้า repo เป็น private ต้อง login GitHub ในเครื่องนั้นก่อน (ตอน clone จะถามชื่อผู้ใช้และ token หรือใช้ GitHub Desktop ก็ได้)

**3. แก้แล้วส่งขึ้น GitHub**

```bash
git pull           # ดึงงานล่าสุดก่อนเริ่มแก้ ทุกครั้ง
git add -A
git commit -m "อธิบายสั้น ๆ ว่าแก้อะไร"
git push
```

ถ้าเปิด GitHub Pages ไว้ ทุกครั้งที่ push เข้า `main` เว็บจะ build และขึ้นออนไลน์ให้เอง (ดูหัวข้อ Deploy ด้านล่าง)

| คำสั่ง | ใช้ทำอะไร |
| --- | --- |
| `npm run dev` | เปิดเว็บในเครื่อง แก้โค้ดแล้วหน้าเว็บอัปเดตทันที |
| `npm run build` | ตรวจ type แล้ว build ไฟล์จริงลงโฟลเดอร์ `dist/` |
| `npm run preview` | เปิดดูผลจาก build |
| `npm run lint` | ตรวจโค้ดด้วย oxlint |

## ✏️ แก้ข้อมูลของตัวเอง

1. **ชื่อ, ตำแหน่ง, skill, ช่องทางติดต่อ, ภาพห้อง และ Spline:** อยู่ใน `src/config/site.ts`
2. **ประวัติ (About me):** อยู่ใน `content/about.md`
3. **ผลงาน:** อยู่ในโฟลเดอร์ `content/projects/` ทุกไฟล์ที่ชื่อขึ้นต้นด้วย `example-` เป็นตัวอย่าง ให้ลบหรือแก้ทับได้เลย

### เพิ่มผลงานใหม่
1. คัดลอก `content/projects/_template.md` ไปเป็นไฟล์ใหม่ เช่น `content/projects/my-app.md` ชื่อไฟล์จะกลายเป็น URL
2. แก้ส่วนหัวของไฟล์ (front-matter):
   ```yaml
   ---
   title: My App
   zone: mobile          # uxui | web | mobile | lab
   year: 2026
   role: Full-stack Developer
   summary: ประโยคเดียวที่ทำให้คนอยากคลิก
   tags: [Figma, React Native]
   cover: projects/my-app.png   # วางรูปไว้ที่ public/projects/my-app.png (ไม่ใส่ก็ได้)
   demo: https://...
   figma: https://...
   repo: https://github.com/...
   order: 1              # เลขน้อยแสดงก่อน
   ---
   ```
3. ใต้เส้น `---` เขียนเนื้อหาด้วย Markdown ได้เต็มที่ ใส่หัวข้อ, list, ตาราง หรือรูปได้ (`![alt](projects/shot.png)`)
4. ถ้ายังไม่อยากให้แสดง ใส่ `draft: true` ไว้ในส่วนหัว

## 🌐 Deploy ขึ้น GitHub Pages

1. สร้าง repo บน GitHub
   - ถ้าตั้งชื่อ repo ว่า `<username>.github.io` เว็บจะอยู่ที่ `https://<username>.github.io/`
   - ถ้าตั้งชื่ออื่น เช่น `portfolio` เว็บจะอยู่ที่ `https://<username>.github.io/portfolio/`
2. push โค้ดขึ้นไป:
   ```bash
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. บน GitHub ไปที่ **Settings → Pages → Source** แล้วเลือก **GitHub Actions**
4. หลังจากนั้น push ขึ้น `main` เมื่อไหร่ เว็บก็อัปเดตเองภายในประมาณ 1 นาที (ดูสถานะได้ที่แท็บ **Actions**)

ไฟล์ `.github/workflows/deploy.yml` ตั้ง base path ให้อัตโนมัติตามชื่อ repo ไม่ต้องแก้อะไรเพิ่ม

## 🗂️ โครงสร้างโปรเจกต์

```
content/                 ← เนื้อหา (แก้ตรงนี้บ่อยที่สุด)
  about.md
  projects/*.md
public/
  room/                  ← ภาพห้องจาก AI (room-day.webp, room-night.webp)
  projects/              ← รูป cover ของผลงาน
src/
  config/site.ts         ← ข้อมูลส่วนตัว + ตั้งค่าภาพห้องและ Spline
  data/zones.ts          ← ของในห้องที่กดได้ (hotspot เป็น %) + จุดแสงกลางคืน
  lib/content.ts         ← โหลดและแปลงไฟล์ Markdown
  lib/useHashRoute.ts    ← URL แบบ #/zone/web/project/slug
  components/
    Room.tsx             ← ฉากห้อง, จุดกดได้, โหมดกลางคืน, Spline, แมว
    room/RoomIllustration.tsx ← ภาพห้อง SVG ชั่วคราว (ใช้จนกว่าจะมีภาพ AI)
    TopBar.tsx           ← ชื่อ, ปุ่มกลางวัน/กลางคืน, เมนู Explore
    SparkleTrail.tsx     ← ประกายตามเมาส์
    ZonePanel.tsx        ← หน้าต่างข้อมูลของแต่ละหมวด
    ProjectModal.tsx     ← หน้ารายละเอียดผลงาน
docs/
  AI-ART-GUIDE.md        ← วิธี gen ภาพห้องด้วย AI + ใส่ Spline 3D
  LEARNING.md            ← บันทึกการเรียนรู้: ทุกอย่างทำงานยังไง
```

## 🛣️ ไอเดียพัฒนาต่อ
- [ ] Gen ภาพห้องด้วย AI แล้วใส่แทนภาพชั่วคราว ([คู่มือ](docs/AI-ART-GUIDE.md))
- [ ] ใส่ผลงานจริงพร้อมรูป cover
- [ ] เพิ่มวัตถุ 3D จาก Spline
- [ ] เพิ่มเพลง lofi เบาๆ พร้อมปุ่มเปิด/ปิด
- [ ] เพิ่มปุ่มสลับภาษาไทย/อังกฤษ
- [ ] ผูก custom domain
