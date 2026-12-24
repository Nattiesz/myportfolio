# 🎨 คู่มือทำภาพห้องด้วย AI และฉาก 3D ด้วย Spline

ตอนนี้เว็บใช้ภาพห้องที่ผมวาดด้วยโค้ดไว้ชั่วคราว ถ้าอยากให้สวยและสมจริงกว่านี้ ให้ gen ภาพห้องด้วย AI แล้วนำมาใส่แทน
ลูกเล่นทั้งหมดยังใช้ได้เหมือนเดิม ได้แก่ จุดที่กดได้ โหมดกลางคืน ประกายตามเมาส์ และแมว

## ขั้นที่ 1: Gen ภาพห้อง

- **ขนาด:** 16:9 (แนะนำ 2560×1440 หรือ 1920×1080)
- **เครื่องมือ:** Higgsfield, Midjourney หรือตัวไหนก็ได้ที่ชอบ
- **สิ่งที่ต้องมีในภาพ:** ของ 6 ชิ้นต่อไปนี้ เพราะแต่ละชิ้นคือหมวดหนึ่งของเว็บ

| ของในห้อง | หมวด |
| --- | --- |
| ชั้นหนังสือ + กรอบรูป | About me |
| คอมพิวเตอร์บนโต๊ะ | Web projects |
| สมุดสเก็ตช์ + แก้วดินสอ | UX/UI design |
| มือถือบนขาตั้ง | Mobile apps |
| โหลแก้วต้นไม้ (terrarium) | Experiments |
| บอร์ดไม้ก๊อกมีซองจดหมาย | Say hi (ติดต่อ) |

### Prompt ภาษาอังกฤษ (คัดลอกไปใช้ได้เลย)

```
A cozy, dreamy illustrated home studio of a young female UX/UI designer, front view,
soft mint green walls with white wainscoting, warm chocolate-brown wooden floor,
pastel sky-blue and mint accents, a big window on the left with sheer cream curtains
and soft morning sunlight streaming in, fairy string lights along the top of the wall,
a wooden desk in the center with a white computer monitor showing a pastel website,
an open sketchbook and a cup of colored pencils on the left of the desk,
a smartphone on a small stand and a mint desk lamp on the right of the desk,
a pink mug with steam, a light-blue rounded desk chair,
a tall wooden bookshelf on the right wall with books and a framed photo,
a corkboard on the wall with polaroids, sticky notes and a love-letter envelope,
a glass terrarium with tiny plants on a wooden stool next to a big monstera plant at the bottom left,
a round striped sky-blue rug and a white cat sleeping on it,
Studio Ghibli inspired, soft painterly lighting, highly detailed, warm and calm, 16:9
--ar 16:9
```

**ภาพกลางคืน (ไม่ทำก็ได้):** ใช้ prompt เดิม แต่เปลี่ยนส่วนแสงเป็น
`at night, warm glow from the desk lamp and string lights, moonlight and stars through the window, monitor softly glowing`
ถ้าใช้ภาพเดิมเป็นภาพตั้งต้น (image reference) ของจะอยู่ตำแหน่งเดิมทั้งหมด

**ทริค**
- ถ้าอยากให้คล้ายภาพเดิม ให้แคปหน้าจอเว็บตอนนี้ แล้วใส่เป็น image reference ตอน gen
- ถ้าอยากเปลี่ยนสไตล์ ลองเปลี่ยนท้าย prompt เป็น `isometric 3D render, Blender, soft clay style`
  หรือ `cozy anime background art`

## ขั้นที่ 2: ใส่ภาพเข้าเว็บ

1. บันทึกภาพเป็น `.webp` หรือ `.jpg` เพราะไฟล์เล็กกว่า `.png` ช่วยให้เว็บโหลดเร็ว
2. วางไฟล์ไว้ที่ `public/room/room-day.webp` (ถ้ามีภาพกลางคืน วางไว้ที่ `public/room/room-night.webp`)
3. แก้ `src/config/site.ts`:
   ```ts
   roomImage: 'room/room-day.webp',
   roomImageNight: 'room/room-night.webp', // ไม่มีก็เว้นเป็น ''
   ```

## ขั้นที่ 3: ขยับจุดที่กดได้ให้ตรงกับของในภาพ

ตำแหน่งของในภาพ AI จะไม่ตรงกับภาพเดิม ต้องแก้ `hotspot` ใน `src/data/zones.ts` ทีละชิ้น
ค่าทั้งหมดเป็น **เปอร์เซ็นต์ของภาพ**:

```ts
hotspot: { x: 47, y: 36, w: 16, h: 26 }
//          ↑ ซ้าย  ↑ บน   ↑ กว้าง ↑ สูง   (หน่วยเป็น % ของความกว้าง/สูงของภาพ)
```

**วิธีหาค่า:** เปิดภาพใน Figma ที่ขนาด 100×100 แล้ววาดสี่เหลี่ยมครอบของแต่ละชิ้น
ค่า X, Y, W, H ที่ Figma แสดงคือค่าที่ใช้ได้เลย หรือจะส่งภาพมาให้ Claude ช่วยวัดให้ก็ได้

ถ้าตำแหน่งตะเกียงหรือจอในภาพเปลี่ยน ให้แก้ `nightLights` ในไฟล์เดียวกันด้วย แสงในโหมดกลางคืนจะได้ออกมาจากจุดที่ถูกต้อง

ส่วนแมวอยู่ใน `SleepyCat` (`src/components/Room.tsx`) ขยับตำแหน่งด้วยค่า `left`, `top` แบบเดียวกัน

## ขั้นที่ 4 (ไม่ทำก็ได้): เพิ่มวัตถุ 3D จาก Spline

1. ไปที่ https://spline.design แล้วสร้างวัตถุ 3D น่ารักๆ
   - ไอเดีย: ตุ๊กตาตัวเอง, แมวที่หมุนได้, ดอกไม้ลอยได้ หรือโลโก้ชื่อแบบ 3D
   - ตั้งพื้นหลังให้โปร่งใส: Background → ปิดไว้
2. กด **Export → Code → React** แล้วคัดลอก URL ที่ลงท้ายด้วย `.splinecode`
3. แก้ `src/config/site.ts`:
   ```ts
   splineScene: 'https://prod.spline.design/xxxx/scene.splinecode',
   splineBox: { x: 40, y: 30, w: 30, h: 40 }, // ตำแหน่งในห้อง (หน่วย %)
   ```
4. วัตถุ 3D จะลอยอยู่ในห้องและหมุนตามเมาส์ได้ตามที่ตั้งไว้ใน Spline

## ทำภาพ cover ของผลงาน
ใช้ AI ทำ mockup ให้สวยได้ เช่น
`a pastel mint and sky-blue mockup of a mobile app on an iPhone, soft shadows, clean background, product shot`
แล้ววางไฟล์ไว้ที่ `public/projects/` และใส่ `cover: projects/ชื่อไฟล์.webp` ในไฟล์ `.md` ของผลงานนั้น
