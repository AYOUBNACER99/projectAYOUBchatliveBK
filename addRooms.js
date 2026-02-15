// استدعاء قواعد البيانات
const AppDataBase = require("./database/database");
const GetRooms = require("./router/rooms_list");

// إنشاء اتصال
const db = new AppDataBase();
const RoomsRepo = new GetRooms(db);

// قائمة الغرف
const rooms = [
  { topic: "Rŏŏɱ 🇸🇾 ســوريــا 🍒" },
  { topic: "Rŏŏɱ 🇪🇬 مــصــر 🍒" },
  { topic: "Rŏŏɱ 📝 حــائــط 🍒" },
  { topic: "Rŏŏɱ 🇴🇲 عــمــان 🍒" },
  { topic: "Rŏŏɱ 🇩🇿 الــجــزائــر 🍒" },
  { topic: "Rŏŏɱ 🇰🇼 الــكــويـت 🍒" },
  { topic: "Rŏŏɱ 🇱🇧 لــبــنــان 🍒" },
  { topic: "Rŏŏɱ 🌚 هدؤؤء 🍒" },
  { topic: "Rŏŏɱ 🎉 مـسـابـقـات 🍒" },
  { topic: "Rŏŏɱ 🇯🇴 الـاردن 🍒" },
  { topic: "Rŏŏɱ 🇸🇦 الـسـعوديـه 🍒" },
  { topic: "Rŏŏɱ 🇮🇶 الــعــراق 🍒" },
  { topic: "Rŏŏɱ 🏪 الـاداره 🍒" },
  { topic: "Rŏŏɱ 🇦🇪 الامــارات 🍒" },
  { topic: "خــدمــات الــزوار 🍒" },
  { topic: "دنيا دو" },
  { topic: "Rŏŏɱ 🇾🇪 الــيــمــن 🍒" },
  { topic: "Rŏŏɱ 🇱🇾 لـيـبـيـا 🍒" },
  { topic: "Rŏŏɱ 🇶🇦 قــطــر 🍒" },
  { topic: "كــرسـى 💺 الاعــتــراف 🍒" },
  { topic: "Rŏŏɱ 👥 شـخـصـيـن 🍒" },
  { topic: "العامه gochat" },
  { topic: "Rŏŏɱ 🇵🇸 فـلـسـطـيـن 🍒" },
];

// مولد ID عشوائي
function stringGen(len) {
  let chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < len; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// إدخال الغرف في القاعدة
async function addRooms() {
  for (let room of rooms) {
    await RoomsRepo.create({
      id: stringGen(10),
      about: "غرفة دردشة",
      user: "gochat",
      pass: "",
      color: "#000000",
      baccolor: "#fff",
      colorpicroom: "#000000",
      colormsgroom: "#fff000",
      needpass: false,
      camera: false,
      broadcast: false,
      nohide: false,
      deleted: false,
      owner: "#1",
      rmli: 0,
      topic: room.topic,
      pic: "/site/room.png",
      welcome: "مرحبا بكم في " + room.topic,
      max: 40,
      has: 1
    });
    console.log(`تمت إضافة الغرفة: ${room.topic}`);
  }
  console.log("✅ تمت إضافة كل الغرف بنجاح");
  process.exit(0);
}

addRooms();
