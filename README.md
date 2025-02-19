# PROJECT1-SEC-2-Study

<h1 align='center'>รายชื่อสมาชิก</h1>

| รหัสนักศึกษา  | ชื่อ-นามสกุล               | GitHub Username | สัดส่วนการทำงาน |
|----------------|----------------------------|-----------------|------------------|
| 66130500074    | Ratchapon Klinprathum      | rk-v7           | 20%              |
| 66130500078    | Witchapon Kangwanpanitch    | KarnZige        | 20%              |
| 66130500090    | Kandil Reemtohsun           | ONESHOEz        | 20%              |
| 66130500098    | Thanawat Cauynukul          | Kan             | 20%              |
| 66130500103    | Thanapat Khumpiboon         | firstthanapat   | 20%              |

<h1 align='center'>การแบ่งงาน</h1>

- 074 - Business login (check win, draw word table), game manager
- 078 - Hint function, Level, Coin, 
- 090 - Music, sound effect, setting,Select Level Page ,Unlocked Level
- 098 - UX/UI, responsive, shuffles, characterList tutorial, Theme
- 103 - Tutorial page, summary function, summary page, time expires result page, alert message

<h1 align='center'>รายละเอียด Project</h1>

## Study Words
Project นี้ เป็นเกมแนวจัดเรียงคำ (Word Puzzle) โดยผู้เล่นต้องใช้ทักษะการจัดเรียงตัวอักษรเพื่อสร้างคำที่ถูกต้องจากตัวอักษรที่ถูกสุ่มมา มีฟีเจอร์เสริมอย่างการสับเปลี่ยนตัวอักษร (Shuffle) และการใช้คำใบ้ (Hint) ที่ช่วยให้ผู้เล่นสามารถแก้ปริศนาได้ง่ายขึ้น โดยมีการสะสมคะแนนและเงินในเกมเพื่อใช้ในการซื้อคำใบ้ในระดับที่ยากขึ้น เกมนี้เหมาะสำหรับผู้ที่ชอบท้าทายตัวเองในการแก้ปริศนาคำศัพท์และพัฒนาทักษะทางภาษา.

<h1 align='center'>How to Play</h1>
* ผู้เล่นจะกดเลือกและเรียงตัวอักษรจากด้านล่างเพื่อสร้างคำศัพท์
* เมื่อคิดว่าคำที่สร้างถูกต้อง ให้กดปุ่ม "CHECK" เพื่อตรวจสอบ
* หากคำที่เรียงถูกต้อง คำศัพท์จะถูกเติมลงในตารางด้านบนในตำแหน่งที่เหมาะ

<h1 align='center'>Features</h1>

## BackgroundMusic
<table>
  <tr align='center'>
    <td><img src="/readmesrc/Backgroundmusic.png" width="1000px" /></td>
    <td>ในหน้าเล่นเกมจะมีเสียงเพลงดังขึ้นมา สามารถที่จะปรับระดับเสียงได้ตั้งแต่ 0-100%</td>
  </tr>
</table>

## SoundEffect
<table>
  <tr align='center'>
    <td><img src="/readmesrc/Backgroundmusic.png" width="1000px" /></td>
    <td>เมื่อมีการกดclickปุ่มจะมี soundeffect ได้แก่ปุ่ม play,tutorial,shuffle,hint,check,clear,next ซึ่งสามารถจะเลือกเปิดหรือปิดได้ตามใจชอบ</td>
  </tr>
</table>

## SelectLevel
<table>
  <tr align='center'>
    <td><img src="/readmesrc/SelectLevel.png" width="1000px" /></td>
    <td>เมื่อกดplay จะปรากฏหน้านี้โดยหากเป็นการเล่นครั้งแรกจะปลดล็อคแค่ level 1 และเมื่อเล่นผ่านด่าน level ต่อไปก็จะปลดลล็อคซึ่งสามารถที่จะย้อนกลับมาเล่นในlevelที่เราผ่านมาแล้วได้<td>
  </tr>
</table>

## Word Grid
<table>
  <tr align='center'>
    <td><img src="/readmesrc/wordgrid.png" width="1000px" /></td>
    <td>ตารางแนวตั้งและแนวนอนให้เติมคำศัพท์ตามโจทย์<td>
  </tr>
</table>

## Random Letter 
<table>
  <tr align='center'>
    <td><img src="/readmesrc/randomletter.png" width="1000px" /></td>
    <td>ตัวอักษรสุ่มด้านล่างให้เลือกและเรียงคำ<td>
  </tr>
</table>

## Answer Check
<table>
  <tr align='center'>
    <td><img src="/readmesrc/check.png" width="1000px" /></td>
    <td>ปุ่ม "CHECK" เพื่อตรวจสอบว่าคำที่เรียงถูกต้องหรือไม่<td>
  </tr>
</table>

## Timer
<table>
  <tr align='center'>
    <td><img src="/readmesrc/Timer.png" width="1000px" /></td>
    <td>จำกัดเวลาในการเล่นแต่ละด่าน<td>
  </tr>
</table>


## Shuffle Letters
<table>
  <tr align='center'>
    <td><img src="/readmesrc/shuffle.png" width="1000px" /></td>
    <td>ฟีเจอร์สลับตำแหน่งตัวอักษรเพื่อช่วยให้มองคำง่ายขึ้น<td>
  </tr>
</table>

- **ตารางคำศัพท์ (Word Grid)**: ตารางแนวตั้งและแนวนอนให้เติมคำศัพท์ตามโจทย์
- **ตัวอักษรสุ่ม (Random Letter Bank)**: ตัวอักษรสุ่มด้านล่างให้เลือกและเรียงคำ
- **ตรวจสอบคำตอบ (Answer Check)**: ปุ่ม "CHECK" เพื่อตรวจสอบว่าคำที่เรียงถูกต้องหรือไม่
- **จับเวลา (Timer)**: จำกัดเวลาในการเล่นแต่ละด่าน
- **สลับตัวอักษร (Shuffle Letters)**: ฟีเจอร์สลับตำแหน่งตัวอักษรเพื่อช่วยให้มองคำง่ายขึ้น
- **สรุปคะแนน (Summary)**: มีการคำนวนคะแนนหลังจากเล่นครบทั้ง 10 ด่าน

<h1 align='center'>Demo Video</h1>
**Demo Video : [Click here to see the demo video](https://www.youtube.com/watch?v=x2mTInpUGx4)**

<h1 align='center'>Inspiration</h1>

[Words of Wonders: Crossword](https://apps.apple.com/us/app/words-of-wonders-crossword/id1369521645)
- **ตารางคำศัพท์, ปุ่ม shuffle, hint, การใช้ hint จาก coin**

<h1 align='center'>References</h1>

- **Sound Effects and Background Music**
  - Background  Music -- [Quirky Comedy Documentary](https://pixabay.com/music/comedy-quirky-comedy-documentary-155583/)
  - Shuffle Sound -- [Select sound by u_2fbuaev0zn](https://pixabay.com/sound-effects/select-sound-121244/)
  - Hint Sound -- [UI_Correct_button2](https://pixabay.com/sound-effects/ui-correct-button2-103167/)
  - Next Sound -- [success 1](https://pixabay.com/sound-effects/success-1-6297/)
  - Click Sound -- [Modern click box check](https://mixkit.co/free-sound-effects/click/)

- **Icon**
  - [lucide](https://lucide.dev/icons/)