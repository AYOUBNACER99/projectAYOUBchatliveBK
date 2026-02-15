const express = require("express");

const path = require("path");
const request = require("request");
const multer = require("multer");
const fs = require("fs");
const rimraf = require("rimraf");
const Jimp = require("jimp");
const passwordHash = require("password-hash");
const formidable = require("formidable");
const mysqlDump = require("mysqldump");
const cors = require("cors");
const fetch = require("node-fetch");
const cp = require("child_process");
const {
  getVideoDurationInSeconds
} = require("get-video-duration");
const bodyParser = require("body-parser");
const {
  RateLimiterMemory
} = require("rate-limiter-flexible");
const rateLimiter = new RateLimiterMemory({
  points: 50,
  pointsduration: 60
});
const app = express();

//const options = {
  //key: fs.readFileSync("pem/key.pem"),
  //cert: fs.readFileSync("pem/cert.pem")
//};
const Config = require("./config");
const isPowers = require("./powers");
const AppDataBase = require("./database/database");
const GetBand = require("./router/ban_list");
const GetBars = require("./router/bars_list");
const GetBots = require("./router/bots_list");
const GetBsb = require("./router/bsb_list");
const GetCuts = require("./router/cut_list");
const GetIntroMsg = require("./router/intromsg_list");
const GetNames = require("./router/names_list");
const GetNoName = require("./router/noname_list");
const GetNoText = require("./router/notext_list");
const GetPowers = require("./router/powers_list");
const GetLogs = require("./router/logs_list");
const GetRooms = require("./router/rooms_list");
const GetSetting = require("./router/settings");
const GetMesg = require("./router/mesgs");
const GetStats = require("./router/state_list");
const GetSub = require("./router/subscribe_list");
const GetUsers = require("./router/users_list");
const GetHistLetter = require("./router/wordcf_list");
const GetEmo = require("./router/emo_list");
const GetSico = require("./router/sico_list");
const GetAtar = require("./router/atar_list");
const GetBack = require("./router/back_list");
const GetDro3 = require("./router/dro3_list");
const GetStory = require("./router/story_list");
const db = new AppDataBase();
const StoryRepo = new GetStory(db);
const BandRepo = new GetBand(db);
const BarsRepo = new GetBars(db);
const BotsRepo = new GetBots(db);
const MesgRepo = new GetMesg(db);
const BsbRepo = new GetBsb(db);
const CutsRepo = new GetCuts(db);
const IntroRepo = new GetIntroMsg(db);
const NamesRepo = new GetNames(db);
const NoNamesRepo = new GetNoName(db);
const NotextRepo = new GetNoText(db);
const PowersRepo = new GetPowers(db);
const LogsRepo = new GetLogs(db);
const RoomsRepo = new GetRooms(db);
const SettingRepo = new GetSetting(db);
const StateRepo = new GetStats(db);
const SubRepo = new GetSub(db);
const UsersRepo = new GetUsers(db);
const HistLetterRepo = new GetHistLetter(db);
const EmoRepo = new GetEmo(db);
const SicoRepo = new GetSico(db);
const AtarRepo = new GetAtar(db);
const BackRepo = new GetBack(db);
const Dro3Repo = new GetDro3(db);
EmoRepo.createTable();
SicoRepo.createTable();
Dro3Repo.createTable();
AtarRepo.createTable();
BackRepo.createTable();
BsbRepo.createTable();
UsersRepo.createTable();
SettingRepo.createTable();
PowersRepo.createTable();
RoomsRepo.createTable();
NamesRepo.createTable();
SubRepo.createTable();
MesgRepo.createTable();
StoryRepo.createTable();
BandRepo.createTable();
LogsRepo.createTable();
StateRepo.createTable();
BotsRepo.createTable();
CutsRepo.createTable();
NotextRepo.createTable();
BarsRepo.createTable();
HistLetterRepo.createTable();
IntroRepo.createTable();
NoNamesRepo.createTable();
var LinkUpload = "";
var reconnct = "";
var UserChecked = [];
var OnlineUser = [];
var UserInfo = {};
var SiteSetting = [];
var PeerRoom = {};
var ShowPowers = [];
var NoNames = ["نايك", "شات", "دردشه", "دردشة", "http", "com", "انيك", "كسمك", "كصمك", "كسختك", "كصختك", "كحبه", "كحبة", "قحبة", "متناك", "منايك", "جلخ", "نياج", "منيوج", "فاشخ", "داعس", "سكس", "كس امك", "كس اختك", "شرموط", "انيك", "خواتك", "امهات", "كسم", "كسخ", "زب", "طيز", "كلب", "زوب", "عير", "نيك"];
var RoomsList = [];
var RoomsListWith = [];
var SystemOpen = {};
var BrowserOpen = {};
var ListEnter = [];
var botsauto = [];
var ListWait = [];
var NoMsgFilter = [];
var ListBand = [];
var ekti1 = [];
var ekti2 = [];
const System = {
  system1: false,
  system2: false,
  system3: false,
  system4: false,
  system5: false,
  system6: false,
  system7: true
};
const Browser = {
  browser1: false,
  browser2: false,
  browser3: false,
  browser4: false,
  browser5: false,
  browser6: false,
  browser7: false,
  browser8: false,
  browser9: true
};
var BotBC = {
  nb: 0,
  isbot: false,
  start: false,
  timestop: 3,
  timestart: 0,
  player: []
};
var bottime;
const url = require("url");
const base64id = require("base64id");
const http = require("http").createServer(app);
const io = require("socket.io")(http, {
  cors: {
    origin: ["http://localhost:3000", "https://localhost:3000"], // ✅ الاثنين
    methods: ["GET", "POST"],
    credentials: true
  },
  pingTimeout: 18000000,
  pingInterval: 18000000,
  upgradeTimeout: 100,
  maxHttpBufferSize: 800000000,
  connectionStateRecovery: {
    maxDisconnectionDuration: 120000,
    skipMiddlewares: true
  }
});
io.engine.generateId = emmalyne => {
  return stringGen(32);
};


const searchYoutube = async function (query, limit = 10) {
  const url = "https://www.youtube.com/results?search_query=" + encodeURIComponent(query);
  const html = await fetch(url).then(r => r.text());

  let start = html.search("itemSectionRenderer");
  let end = html.search("},{\"continuationItemRenderer");
  let dataStr = html.slice(start, end);
  dataStr = "{\"" + dataStr + "}";
  
  let json;
  try {
    json = JSON.parse(dataStr);
  } catch (e) {
    return []; // لو حدث خطأ في البارس
  }

  const results = [];
  let i = 0;
  while (results.length < limit && i < json.itemSectionRenderer.contents.length) {
    const item = json.itemSectionRenderer.contents[i];
    if (item && item.videoRenderer) {
      const v = item.videoRenderer;
      results.push({
        id: v.videoId,
        title: v.title.runs[0].text,
        time: v.lengthText ? v.lengthText.simpleText : "",
        link: "https://www.youtube.com/watch?v=" + v.videoId,
        thumbnail: "https://i.ytimg.com/vi/" + v.videoId + "/hqdefault.jpg"
      });
    }
    i++;
  }

  return results;
};
app.use(cors({
  origin: '*',
  credentials: true
}));
// server.js
app.get("/api/search", async (req, res) => {
  const q = req.query.q || "";
  const results = await searchYoutube(q, 10); // جلب 10 فيديوهات
  res.json(results);
});

// endpoint لجلب قائمة الابتسامات من مجلد mmma
app.get("/mmma-list", function (req, res) {
  try {
    const fs = require("fs");
    const path = require("path");
    const mmaDir = path.join(__dirname, "uploads", "mmma");
    
    // التأكد من وجود المجلد
    if (!fs.existsSync(mmaDir)) {
      return res.json([]);
    }
    
    // قراءة محتويات المجلد
    const files = fs.readdirSync(mmaDir);
    
    // تصفية الملفات للحصول على الصور فقط
    const imageFiles = files.filter(file => {
      const ext = path.extname(file).toLowerCase();
      return ['.gif', '.jpg', '.jpeg', '.png'].includes(ext);
    });
    
    res.json(imageFiles);
  } catch (error) {
    console.error('خطأ في جلب الابتسامات:', error);
    res.status(500).json({ error: 'خطأ في السيرفر' });
  }
});









app.get("/admin.html", function (gonzella, monaya) {
  monaya.send("Error 313 !");
});
let storage = multer.diskStorage({
  destination: (naythen, jamani, aleli) => {
    aleli(null, __dirname + "/uploads/" + LinkUpload);
  },
  filename: (cruzito, latericka, maryterese) => {
    if (typeof latericka != "object") {
      return;
    } else if (typeof latericka.mimetype != "string" || typeof latericka.fieldname != "string") {
      return;
    }
    var myrikle = Config.TypeFile[latericka.mimetype];
    if (!myrikle) {
      return;
    }
    if (myrikle.includes("png")) {
      myrikle = "jpg";
    }
    maryterese(null, Date.now() + "." + myrikle);
  }
});
let upload = multer({
  storage: storage,
  preservePath: true,
  limits: {
    fileSize: Config.MaxUpload
  }
}).single("photo");
function getFiles(vivan, reme) {
  reme = reme || [];
  var adalyne = fs.readdirSync(vivan);
  for (var meyah in adalyne) {
    var charlonda = vivan + "/" + adalyne[meyah];
    if (fs.statSync(charlonda).isDirectory()) {
      getFiles(charlonda, reme);
    } else {
      reme.push(charlonda);
    }
  }
  return reme;
}

app.use(express.static("uploads"));
app.use('/mmma', express.static(__dirname + "/uploads/mmma"));
app.use(bodyParser.urlencoded({
  extended: true
}));
app.post("/uploadURM", async (gurbaaj, coleta) => {
  UsersRepo.getBy({
    state: "getByToken",
    token: gurbaaj.query.token
  }).then(async raynold => {
    if (raynold) {
      if (GetPower(raynold.power).owner) {
        if (gurbaaj.query.state == "banner" || gurbaaj.query.state == "logo" || gurbaaj.query.state == "msgpic" || gurbaaj.query.state == "bacmic" || gurbaaj.query.state == "mic" || gurbaaj.query.state == "room" || gurbaaj.query.state == "user") {
          LinkUpload = "/site";
        } else {
          LinkUpload = "/" + gurbaaj.query.state;
        }
        try {
          await upload(gurbaaj, coleta, function (dredon) {
            if (typeof gurbaaj.file != "object") {
              return coleta.status(400).send({
                message: "فشل رفع الملف"
              });
            }
            if (gurbaaj.query.state == "msgpic") {
              fs.rename(gurbaaj.file.path, "uploads/" + LinkUpload + "/msgpic.png", function (heyward) {
                if (heyward) {
                  coleta.end(JSON.stringify({
                    err: true,
                    msg: ""
                  }));
                  return;
                }
              });
            }
            if (gurbaaj.query.state == "banner" || gurbaaj.query.state == "logo" || gurbaaj.query.state == "msgpic" || gurbaaj.query.state == "bacmic" || gurbaaj.query.state == "mic" || gurbaaj.query.state == "room" || gurbaaj.query.state == "user") {
              Jimp.read("uploads/" + LinkUpload + "/" + gurbaaj.file.filename, (kemondre, waleska) => {
                if (kemondre) {
                  coleta.end(JSON.stringify({
                    err: true,
                    msg: ""
                  }));
                  return;
                } else {
                  fs.unlink("uploads/" + LinkUpload + "/" + gurbaaj.file.filename, ginamarie => {
                    if (ginamarie) {
                      coleta.end(JSON.stringify({
                        err: true,
                        msg: ""
                      }));
                      return;
                    }
                  });
                  waleska.write("uploads/" + LinkUpload + "/" + gurbaaj.file.filename.replace(gurbaaj.file.filename, gurbaaj.query.state == "user" ? gurbaaj.hostname + "pic.png" : gurbaaj.hostname + gurbaaj.query.state + ".png"));
                }
              });
              SaveStats({
                state: gurbaaj.query.state == "logo" ? "تعديل ايقونة الموقع" : gurbaaj.query.state == "user" ? "تعديل ايقونة الأعظاء" : gurbaaj.query.state == "bacmic" ? "تعديل خلفيه المايكات" : gurbaaj.query.state == "mic" ? "تعديل صوره المايكات" : gurbaaj.query.state == "room" ? "تعديل ايقونة الرومات" : gurbaaj.query.state == "banner" ? "تعديل بنر الموقع" : "",
                topic: raynold.topic,
                ip: raynold.ip,
                username: raynold.username,
                room: "",
                time: new Date().getTime()
              });
            }
            if (gurbaaj.query.state == "sico" || gurbaaj.query.state == "dro3" || gurbaaj.query.state == "atar" || gurbaaj.query.state == "back" || gurbaaj.query.state == "emo") {
              SaveStats({
                state: gurbaaj.query.state == "sico" ? "إظافة بنر | ايقونه" : gurbaaj.query.state == "dro3" ? "إظافة هدية | ايقونه" : gurbaaj.query.atar ? "إضافة اطار الصور" : gurbaaj.query.back ? "إضافة خلفية الاعضاء" : "إظافة فيس | ايقونه",
                topic: raynold.topic,
                ip: raynold.ip,
                username: raynold.username,
                room: "",
                time: new Date().getTime()
              });
            }
            if (gurbaaj.query.state == "sico") {
              SicoRepo.create({
                path: gurbaaj.file.filename
              });
              RefreshSico();
            }
            if (gurbaaj.query.state == "atar") {
              AtarRepo.create({
                path: gurbaaj.file.filename
              });
              RefreshAtar();
            }
            if (gurbaaj.query.state == "back") {
              BackRepo.create({
                path: gurbaaj.file.filename
              });
              RefreshBack();
            } else if (gurbaaj.query.state == "dro3") {
              Dro3Repo.create({
                path: gurbaaj.file.filename
              });
              RefreshDro3();
            }
            if (gurbaaj.query.state == "emo") {
              EmoRepo.getByL().then(kimetha => {
                if (kimetha) {
                  EmoRepo.create({
                    type: Number(kimetha[0].type) + 1,
                    path: gurbaaj.file.filename
                  });
                  RefreshEmo();
                  coleta.end(JSON.stringify({
                    err: false,
                    msg: gurbaaj.query.state + "/" + gurbaaj.file.filename + "@" + Number(kimetha[0].type)
                  }));
                }
              });
            } else {
              coleta.end(JSON.stringify({
                err: false,
                msg: gurbaaj.file.filename.replace(gurbaaj.file.filename, gurbaaj.query.state == "user" ? "pic.png?z" + randomNumber(1, 100) : gurbaaj.query.state == "sico" || gurbaaj.query.state == "back" || gurbaaj.query.state == "atar" || gurbaaj.query.state == "dro3" ? gurbaaj.query.state + "/" + gurbaaj.file.filename : gurbaaj.query.state + ".png?z" + randomNumber(1, 100))
              }));
            }
          });
        } catch (shaphan) {
          if (shaphan.code == "LIMIT_FILE_SIZE") {
            return coleta.status(500).send({
              message: "فشل إرسال الملف تأكد ان حجم الملف مناسب 20 ميجا"
            });
          }
          coleta.status(500).send({
            message: "Could not upload the file: " + gurbaaj.file.originalname + ". " + shaphan
          });
        }
      } else {
        coleta.end(JSON.stringify({
          error: true,
          msg: "ليس لديك الصلاحية"
        }));
      }
    }
  });
});
app.post("/uploadstory", async (itaty, sheley) => {
  LinkUpload = "/story";
  try {
    await upload(itaty, sheley, function (kailen) {
      if (typeof itaty.file != "object") {
        return sheley.status(400).send({
          message: "فشل رفع الملف"
        });
      }
      if (itaty.file.filename.includes(".jpg") || itaty.file.filename.includes(".jpeg") || itaty.file.filename.includes(".mov") || itaty.file.filename.includes(".mp4") || itaty.file.filename.includes(".mpa") || itaty.file.filename.includes(".webm") || itaty.file.filename.includes(".3gp") || itaty.file.filename.includes(".3gp2") || itaty.file.filename.includes(".png") || itaty.file.filename.includes(".gif")) {
        Jimp.read("uploads/story/" + itaty.file.filename, (darriana, marylena) => {
          if (darriana) {}
        });
      } else {
        return sheley.status(500).send({
          message: "الرجاء التحقق من صيغة الملف (mp4 , jpg , png, mov)"
        });
      }
      if (itaty.file.mimetype.includes("video")) {
        getVideoDurationInSeconds("uploads/story/" + itaty.file.filename).then(romelo => {
          var cion = 20;
          if (parseInt(romelo / 60, 10) > 0) {
            cion = parseInt(romelo / 60, 10) * 600;
          } else if (parseInt(romelo / 60, 10) == 0) {
            cion = romelo % 60 * 10;
          } else {
            cion = 20;
          }
          sheley.json(LinkUpload + "/" + itaty.file.filename + "@" + itaty.file.mimetype + "@" + cion);
        });
      } else {
        sheley.json(LinkUpload + "/" + itaty.file.filename + "@" + itaty.file.mimetype + "@" + 20);
      }
    });
  } catch (kayla) {
    if (kayla.code == "LIMIT_FILE_SIZE") {
      return sheley.status(500).send({
        message: "فشل إرسال الملف تأكد ان حجم الملف مناسب 20 ميجا"
      });
    }
    sheley.status(500).send({
      message: "Could not upload the file: " + itaty.file.originalname + ". " + kayla
    });
  }
});
const ffmpeg = require("fluent-ffmpeg");
const sharp = require("sharp");
app.post("/upload", async (coila, shaquilla) => {
  LinkUpload = "/sendfile";
  try {
    await upload(coila, shaquilla, async function (keragan) {
      if (typeof coila.file !== "object") {
        return shaquilla.status(400).send({
          message: "فشل رفع الملف"
        });
      }
      if (coila.file.filename.includes(".mp4") || coila.file.filename.includes(".avi") || coila.file.filename.includes(".mkv") || coila.file.filename.includes(".mov") || coila.file.filename.includes(".wmv")) {
        const luceile = "uploads/sendfile/" + coila.file.filename;
        const lettye = "uploads/sendfile/" + coila.file.filename.replace(/\.[^/.]+$/, ".jpg");
        ffmpeg(luceile).screenshots({
          count: 1,
          folder: "uploads/sendfile",
          filename: coila.file.filename.replace(/\.[^/.]+$/, ".jpg")
        }).on("end", () => {
          console.log("تم إنشاء لقطة (صورة) بنجاح");
          sharp(lettye).resize(150, 110, {
            fit: "contain",
            background: {
              r: 0,
              g: 0,
              b: 0,
              alpha: 1
            }
          }).toFile(lettye.replace(".jpg", ".png"), (tamarsha, dyanne) => {
            if (tamarsha) {
              console.error("حدث خطأ أثناء معالجة اللقطة بواسطة sharp:", tamarsha);
            } else {
              console.log("تم معالجة اللقطة بنجاح باستخدام sharp");
              fs.unlinkSync(lettye);
              console.log("تم حفظ اللقطة النهائية بنجاح بصيغة PNG");
            }
          });
        }).on("error", dantez => {
          console.error("حدث خطأ أثناء إنشاء اللقطة (صورة):", dantez);
        });
      }
      if (coila.file.filename.includes(".png") || coila.file.filename.includes(".jpg") || coila.file.filename.includes(".gif") || coila.file.filename.includes(".bmp") || coila.file.filename.includes(".tiff")) {
        await sharp("uploads/" + LinkUpload + "/" + coila.file.filename).resize(150, 110, {
          fit: "contain",
          background: {
            r: 0,
            g: 0,
            b: 0,
            alpha: 1
          }
        }).toFile("uploads/" + LinkUpload + "/" + coila.file.filename + ".jpg");
      }
      shaquilla.end("/sendfile/" + coila.file.filename);
    });
  } catch (jayzier) {
    if (jayzier.code == "LIMIT_FILE_SIZE") {
      return shaquilla.status(500).send({
        message: "فشل إرسال الملف تأكد ان حجم الملف مناسب 20 ميجا"
      });
    }
    shaquilla.status(500).send({
      message: "Could not upload the file: " + coila.file.originalname + ". " + jayzier
    });
  }
});
app.post("/uppic", async (mikko, natoria) => {
  if (typeof mikko.query.nf != "string") {
    return;
  } else if (mikko.query.nf == "user" || mikko.query.nf == "room"  || mikko.query.nf == "roomback"  || mikko.query.nf == "roombord" || mikko.query.nf == "bot") {} else {
    return;
  }
  ;
  if (mikko.query.nf == "user" || mikko.query.nf == "bot") {
    LinkUpload = "pic";
  } else {
    LinkUpload = "picroom";
  }
  ;
  try {
    await upload(mikko, natoria, async function (rilynn) {
      if (typeof mikko.file != "object") {
        return natoria.status(400).send({
          message: "فشل رفع الصوره"
        });
      } else if (typeof Config.TypeFileImage[mikko.file.mimetype] != "string") {
        return natoria.status(400).send({
          message: "فشل رفع الصوره"
        });
      }
      ;
      await sharp("uploads/" + LinkUpload + "/" + mikko.file.filename).resize(150, 150, {
        fit: "contain",
        background: "transparent"
      }).toFile("uploads/" + LinkUpload + "/" + mikko.file.filename + ".jpg");
      natoria.json("/" + LinkUpload + "/" + mikko.file.filename + "@" + mikko.query.nf);
    });
  } catch (coleen) {
    if (coleen.code == "LIMIT_FILE_SIZE") {
      return natoria.status(500).send({
        message: "فشل إرسال الصوره تأكد ان حجم الصوره مناسب 20 ميجا"
      });
    }
    natoria.status(500).send({
      message: "Could not upload the file: " + mikko.file.originalname + ". " + coleen
    });
  }
});
app.get("/gaio", function (jarome, yaretzi, sirjames) {
  yaretzi.end(JSON.stringify({
    powers: ShowPowers,
    online: filteredArray(OnlineUser, "s", false)
  }));
});
app.get("/uh", function (pater, maizlee) {
  UsersRepo.getBy({
    state: "getByToken",
    token: pater.query.token
  }).then(walton => {
    if (walton) {
      if (GetPower(walton.power).history) {
        if (UserInfo[pater.query.u2]) {
          NamesRepo.getBy({
            state: "getByIp",
            ip: UserInfo[pater.query.u2].ip
          }).then(bautista => {
            if (bautista.length > 0) {
              maizlee.send(bautista);
            }
          });
        }
      }
    }
  });
});

function DatabaseDump(ariahnna) {
  mysqlDump({
    connection: {
      host: Config.HostDB,
      user: Config.UserDB,
      password: Config.PassDB,
      database: Config.DBDB
    },
    dumpToFile: ariahnna
  });
}
function BackUpDataBase() {
  if (!fs.existsSync("database/database" + new Date().toLocaleDateString().replaceAll("/", "-") + ".sql")) {
    DatabaseDump("database/database" + new Date().toLocaleDateString().replaceAll("/", "-") + ".sql");
  }
}
function stringGen(adrienna) {
  var saveon = "";
  var hallel = "abcdefghijklmnopqrstuvwxyz0123456789";
  for (var aero = 0; aero < adrienna; aero++) {
    saveon += hallel.charAt(Math.floor(Math.random() * hallel.length));
  }
  return saveon;
}
function getRandomInt(clareese, rondallyn) {
  clareese = Math.ceil(clareese);
  rondallyn = Math.floor(rondallyn);
  return Math.floor(Math.random() * (rondallyn - clareese)) + clareese;
}
function filteredArray(savanaha, jizell, tavan) {
  const kelah = [];
  i = 0;
  l = savanaha.length;
  for (; i < l; i++) {
    if (!savanaha[i][jizell]) {
      kelah.push(savanaha[i]);
    }
  }
  return kelah;
}
function ValidateIPaddress(wynter) {
  if (/^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(wynter)) {
    return true;
  }
  return false;
}
function randomNumber(mikias, seychelle) {
  return Math.round(Math.random() * (seychelle - mikias) + mikias);
}
function addDays(chevas) {
  return new Date(Date.now() + chevas * 24 * 60 * 60 * 1000).getTime().toFixed();
}
setInterval(function () {
  if (OnlineUser.length > 0) {
    const elaena = OnlineUser.filter(function (manh) {
      return manh.stat == 3;
    });
    if (elaena.length > 0) {
      for (var kynnleigh = 0; kynnleigh < elaena.length; kynnleigh++) {
        io.emit("SEND_EVENT_EMIT_SERVER", {
          cmd: "ur",
          data: [elaena[kynnleigh].id, null]
        });
        io.emit("SEND_EVENT_EMIT_SERVER", {
          cmd: "u-",
          data: elaena[kynnleigh].id
        });
        OnlineUser.splice(OnlineUser.findIndex(ihla => ihla.id == elaena[kynnleigh].id), 1);
        delete UserInfo[elaena[kynnleigh].id];
      }
    }
  }
}, Config.TimeOffline * 60 * 60 * 1000);
function IsBand(marky) {
  if (marky) {
    const vershonda = ListBand.findIndex(ithalia => ithalia.device && marky.includes(ithalia.device));
    if (vershonda != -1) {
      return ListBand[vershonda].device;
    } else {
      return false;
    }
  }
}
function RefreshBand() {
  BandRepo.getBy({
    state: "getAll",
    limit: 1000
  }).then(jannely => {
    if (jannely) {
      ListBand = jannely;
    }
  });
}
function MessagesList(rachell) {
  if (typeof rachell == "object") {
    if (rachell.state == "LogsMsg") {
      if (GetPower(UserInfo[rachell.id].power).stealth && UserInfo[rachell.id].stealth) {} else if (rachell.idroom) {
        io.to(rachell.idroom).emit("SEND_EVENT_EMIT_SERVER", {
          cmd: "msg",
          data: {
            bg: rachell.bg,
            class: rachell.class,
            id: rachell.id,
            topic: rachell.topic,
            msg: rachell.msg,
            roomid: rachell.idroom,
            pic: rachell.pic,
            uid: rachell.id
          }
        });
      }
    }
  }
}
function NoTa5(leshly) {
  if (leshly.includes("load") || leshly.includes("socket") || leshly.includes("èmit") || leshly.includes("console") || leshly.includes("localStorage") || leshly.includes(">") || leshly.includes("<")) {
    return true;
  } else {
    return false;
  }
}
function RefreshEmo() {
  EmoRepo.getAll().then(richardjames => {
    io.emit("SEND_EVENT_EMIT_SERVER", {
      cmd: "emos",
      data: richardjames
    });
  });
}
function RefreshDro3() {
  Dro3Repo.getAll().then(jakameron => {
    io.emit("SEND_EVENT_EMIT_SERVER", {
      cmd: "dro3",
      data: jakameron
    });
    io.emit("seoo", {
      cmd: "dro3",
      data: jakameron
    });
  });
}
function RefreshSico() {
  SicoRepo.getAll().then(zydia => {
    io.emit("SEND_EVENT_EMIT_SERVER", {
      cmd: "sicos",
      data: zydia
    });
    io.emit("seoo", {
      cmd: "sico",
      data: zydia
    });
  });
}
function RefreshAtar() {
  AtarRepo.getAll().then(omarri => {
    io.emit("SEND_EVENT_EMIT_SERVER", {
      cmd: "atar",
      data: omarri
    });
    io.emit("seoo", {
      cmd: "atar",
      data: omarri
    });
  });
}
function RefreshBack() {
  BackRepo.getAll().then(matthw => {
    io.emit("seoo", {
      cmd: "back",
      data: matthw
    });
    io.emit("SEND_EVENT_EMIT_SERVER", {
      cmd: "back",
      data: matthw
    });
  });
}
function botauto() {
  BotsRepo.createTable().then(refoel => {
    if (refoel) {
      BotsRepo.getByauto(1).then(lashella => {
        if (lashella.length > 0) {
          botsauto = lashella;
          for (let marcellos = 0; marcellos < lashella.length; marcellos++) {
            loginbot(lashella[marcellos]);
          }
        }
        ;
      });
    }
    ;
  });
}
;
function outbot(idessa) {
  setTimeout(() => {
    const debbra = OnlineUser.findIndex(aziana => aziana.id == idessa.id);
    if (debbra == -1) {} else {
      UserDisconnect({
        id: idessa.id,
        state: 2
      });
      loginbot(idessa);
    }
    ;
  }, idessa.timestop * 60000);
}
function EnterBoot(deshiya) {
  if (deshiya) {
    UserInfo[deshiya.id] = {
      ucol: deshiya.ucol,
      mcol: deshiya.mcol,
      mscol: deshiya.mscol,
      atar: deshiya.atar,
      back: deshiya.back,
      ifedit: deshiya.ifedit,
      offline: false,
      offdate: null,
      ismsg: false,
      kiked: false,
      bar: false,
      iscall: null,
      logout: false,
      islogin: deshiya.islogin,
      bg: deshiya.bg,
      copic: deshiya.copic,
      rep: deshiya.rep,
      ico: deshiya.ico,
      evaluation: deshiya.eva,
      username: deshiya.username,
      islike: deshiya.islike,
      discard: [],
      power: deshiya.power,
      idreg: deshiya.idreg,
      topic: deshiya.topic,
      country: deshiya.country,
      ip: deshiya.ip,
      id: deshiya.id,
      uid: deshiya.uid,
      lid: deshiya.lid,
      busy: false,
      ismuted: deshiya.ismuted,
      ismutedbc: deshiya.ismutedbc,
      stealth: deshiya.stealth,
      device: deshiya.device,
      pic: deshiya.pic,
      idroom: deshiya.idroom
    };
    var deon = ListEnter.findIndex(laytonya => laytonya == deshiya.id);
    if (deon == -1) {
      ListEnter.push(deshiya.id);
    }
    const fabrisio = OnlineUser.findIndex(najla => najla.lid == deshiya.lid);
    if (fabrisio == -1) {
      OnlineUser.push({
        bg: deshiya.bg,
        copic: deshiya.copic,
        co: deshiya.country,
        evaluation: deshiya.eva,
        ico: deshiya.ico,
        id: deshiya.id,
        idreg: deshiya.idreg,
        lid: deshiya.lid,
        meiut: deshiya.ismuted,
        meiutbc: deshiya.ismutedbc,
        mcol: deshiya.mcol,
        mscol: deshiya.mscol,
        atar: deshiya.atar,
        back: deshiya.back,
        ifedit: deshiya.ifedit,
        msg: deshiya.msg.split("<").join("&#x3C;"),
        istolk: false,
        power: deshiya.power,
        rep: deshiya.rep,
        islogin: deshiya.islogin,
        pic: deshiya.pic,
        youtube: deshiya.youtube,
        roomid: deshiya.idroom,
        time: deshiya.islogin == "بوت" ? null : socket.request._query.dtoday ? socket.request._query.dtoday : null,
        stat: deshiya.stat,
        s: GetPower(deshiya.power).stealth && deshiya.stealth ? true : null,
        topic: deshiya.topic.split("<").join("&#x3C;"),
        ucol: deshiya.ucol
      });
      io.emit("SEND_EVENT_EMIT_SERVER", {
        cmd: "u+",
        data: {
          bg: deshiya.bg,
          copic: deshiya.copic,
          co: deshiya.country,
          evaluation: deshiya.eva,
          ico: deshiya.ico || "",
          id: deshiya.id,
          idreg: deshiya.idreg,
          lid: deshiya.lid,
          time: deshiya.islogin == "بوت" ? null : socket.request._query.dtoday ? socket.request._query.dtoday : null,
          istolk: false,
          mcol: deshiya.mcol,
          mscol: deshiya.mscol,
          atar: deshiya.atar,
          back: deshiya.back || "",
          ifedit: deshiya.ifedit,
          msg: deshiya.msg.split("<").join("&#x3C;"),
          meiut: deshiya.ismuted,
          meiutbc: deshiya.ismutedbc,
          power: deshiya.power,
          rep: deshiya.rep,
          pic: deshiya.pic,
          roomid: deshiya.idroom,
          stat: deshiya.stat,
          s: GetPower(deshiya.power).stealth && deshiya.stealth ? true : null,
          topic: deshiya.topic.split("<").join("&#x3C;"),
          ucol: deshiya.ucol
        }
      });
    }
    ;
    const shaiquan = RoomsList.findIndex(aiham => aiham.id == deshiya.idroom);
    if (shaiquan != -1) {
      io.to(deshiya.idroom).emit("SEND_EVENT_EMIT_SERVER", {
        cmd: "msg",
        data: {
          bg: "none",
          class: "hmsg",
          topic: UserInfo[deshiya.id].topic,
          msg: "هذا المستخدم قد دخل<div class=\"fl fa fa-sign-in btn btn-primary dots roomh border corner\" style=\"padding:1px;max-width:180px;min-width:60px;\" onclick=\"Send_Rjoin('" + GetRoomList(deshiya.idroom).id + "')\">" + GetRoomList(deshiya.idroom).topic + "</div>",
          roomid: deshiya.idroom,
          pic: UserInfo[deshiya.id].pic,
          uid: deshiya.id
        }
      });
    }
    ;
    io.emit("SEND_EVENT_EMIT_SERVER", {
      cmd: "ur",
      data: [deshiya.id, deshiya.idroom]
    });
  }
  ;
}
;
function loginbot(tybria) {
  setTimeout(() => {
    const dimitrius = botsauto.findIndex(kelcey => kelcey.id == tybria.id);
    if (dimitrius == -1) {
      return;
    }
    const nishat = OnlineUser.findIndex(amontay => amontay.id == tybria.id);
    if (nishat == -1) {
      outbot(tybria);
      EnterBoot({
        power: tybria.power,
        eva: 0,
        stat: tybria.stat,
        loginG: false,
		loginG2: false,
		loginG3: false,
        islogin: "بوت",
        refr: "*",
        username: tybria.topic.split("<").join("&#x3C;"),
        ucol: tybria.ucol.split("<").join("&#x3C;"),
        mcol: "#000000",
        mscol: tybria.mcol.split("<").join("&#x3C;"),
        bg: tybria.bg.split("<").join("&#x3C;"),
        rep: tybria.likebot,
        ico: "",
        islike: [],
        idreg: "#" + getRandomInt(1, 100),
        topic: tybria.topic.split("<").join("&#x3C;"),
        country: tybria.country || "tn",
        ip: tybria.ip,
        lid: stringGen(31),
        uid: "",
        token: stringGen(177),
        id: tybria.id,
        islog: false,
        ismuted: false,
        ismutedbc: false,
        verification: false,
        device: "BOTS_HOST_BY_MOBAIL_HOST",
        pic: tybria.pic,
        idroom: tybria.room,
        youtube: tybria.youtube,
        msg: tybria.msg.split("<").join("&#x3C;"),
        stealth: false
      });
    }
  }, tybria.timestart * 60000);
}
function MessageDay() {
  setTimeout(function () {
    IntroRepo.getBy({
      state: "getIn",
      category: "d"
    }).then(jossiah => {
      if (jossiah.length > 0) {
        const karren = getRandomInt(0, jossiah.length - 1);
        io.emit("SEND_EVENT_EMIT_SERVER", {
          cmd: "msg",
          data: {
            bg: "",
            class: "pmsgc",
            topic: jossiah[karren].adresse.split("<").join("&#x3C;") || "",
            msg: jossiah[karren].msg.split("<").join("&#x3C;") || "",
            ucol: "red",
            mcol: "#000000",
            pic: "/site/msgpic.png",
            uid: ""
          }
        });
      }
    });
    MessageDay();
  }, SiteSetting.maxdaymsg * 60000 || 1);
}
function RefreshRoom() {
  RoomsRepo.getBy({
    state: "getAllWith"
  }).then(hobby => {
    if (hobby) {
      RoomsListWith = hobby;
    }
  });
}
function RefreshEktisar() {
  CutsRepo.getAll().then(ota => {
    if (ota) {
      ekti1 = [];
      ekti2 = [];
      for (var leaysia = 0; leaysia < ota.length; leaysia++) {
        ekti1.push(ota[leaysia].msg);
        ekti2.push(ota[leaysia].reponse);
      }
    }
  });
}
function ReplaceEktisar(margrett) {
  const tulani = NoMsgFilter.findIndex(vasanti => margrett.includes(vasanti.v) && vasanti.path == "bmsgs");
  const taliea = NoMsgFilter.findIndex(kristin => margrett.includes(kristin.v) && kristin.path == "amsgs");
  if (tulani !== -1 && taliea === -1) {
    return;
  }
  if (margrett) {
    for (i = 0; i < Config.MaxEktisar; i++) {
      margrett = ekti1.reduce((cristhian, myeshia, donnamae) => {
        const jaelene = new RegExp("(^| )" + myeshia + "( |$|\n)");
        return cristhian.replace(jaelene, " " + ekti2[donnamae] + " ");
      }, margrett);
    }
    
    // السماح بـ HTML للابتسامات من مجلد mmma
    const emojiPattern = /<img[^>]*src="\/mmma\/[^"]*"[^>]*>/gi;
    const emojiTags = margrett.match(emojiPattern) || [];
    const placeholders = [];
    
    // استبدال تاجات الابتسامات بنص مؤقت
    emojiTags.forEach((tag, index) => {
      const placeholder = `__EMOJI_PLACEHOLDER_${index}__`;
      placeholders.push({ placeholder, tag });
      margrett = margrett.replace(tag, placeholder);
    });
    
    // تطبيق تحويل HTML العادي
    margrett = margrett.split("<").join("&#x3C;");
    
    // إعادة تاجات الابتسامات
    placeholders.forEach(({ placeholder, tag }) => {
      margrett = margrett.replace(placeholder, tag);
    });
    
    return margrett;
  }
}
function GetPower(tybee) {
  if (typeof tybee == "string") {
    const caisley = ShowPowers.findIndex(smya => smya.name == tybee);
    if (caisley != -1) {
      return ShowPowers[caisley];
    } else {
      return Config.PowerNon;
    }
  }
}
function GetPower2(shakeia) {
  const nayvadius = OnlineUser.findIndex(deuntray => deuntray.id == shakeia.id);
  if (OnlineUser[nayvadius].stat != 3) {
    if (typeof shakeia.power == "string") {
      const rimantas = ShowPowers.findIndex(leyden => leyden.name == shakeia.power);
      if (rimantas != -1) {
        return ShowPowers[rimantas];
      } else {
        return Config.PowerNon;
      }
    }
  } else {
    return Config.PowerNon;
  }
}
function GetRoomList(khayla) {
  if (typeof khayla == "string") {
    const anasol = RoomsList.findIndex(shatorria => shatorria.id == khayla);
    if (anasol != -1) {
      return RoomsList[anasol];
    } else {
      return RoomsList[0];
    }
  }
}
function RefreshNoText() {
  NotextRepo.getAll().then(ceirra => {
    if (ceirra) {
      NoMsgFilter = ceirra;
    }
  });
}
function RefreshRooms(aubreella) {
  RoomsRepo.getBy({
    state: "getAll"
  }).then(whitne => {
    if (whitne) {
      RoomsList = whitne;
      RefreshRoom();
      if (aubreella == 0) {
        for (var zamyah = 0; zamyah < RoomsList.length; zamyah++) {
          if (!PeerRoom[RoomsList[zamyah]]) {
            PeerRoom[RoomsList[zamyah].id] = {
              1: {
                id: "",
                ev: false,
                us: {}
              },
              2: {
                id: "",
                ev: false,
                us: {}
              },
              3: {
                id: "",
                ev: false,
                us: {}
              },
              4: {
                id: "",
                ev: false,
                us: {}
              },
              5: {
                id: "",
                ev: false,
                us: {}
              },
              6: {
                id: "",
                ev: false,
                us: {}
              },
              7: {
                id: "",
                ev: false,
                us: {}
              }
            };
          }
        }
      }
    }
  });
}
function UserDisconnect(charmine) {
  if (typeof charmine == "object") {
    if (ListEnter.length > 0) {
      ListEnter.splice(ListEnter.findIndex(dondria => dondria.id == charmine.id), 1);
    }
    var immanol = UserInfo[charmine.id];
    if (typeof immanol !== "undefined") {
      if (GetPower(immanol.power).stealth && immanol.stealth) {} else if (!immanol.ismsg && !immanol.logout) {
        MessagesList({
          state: "LogsMsg",
          bg: immanol.bg,
          copic: immanol.copic,
          class: "hmsg",
          id: immanol.id,
          topic: immanol.topic,
          msg: "( هذا المستخدم قد غادر الدردشه )",
          idroom: immanol.idroom,
          pic: immanol.pic
        });
      }
      if (immanol.uid && immanol.islogin == "عضو" && charmine.state != 3) {
        UsersRepo.updateBy({
          state: "updateSeen",
          token: stringGen(177),
          lastssen: new Date().getTime(),
          ip: immanol.ip,
          device: immanol.device,
          uid: immanol.uid
        });
      }
      if (immanol.uid && immanol.islogin == "عضو") {
        UsersRepo.updateBy({
          state: "updateLike",
          evaluation: immanol.evaluation,
          uid: immanol.uid
        });
        UsersRepo.updateBy({
          state: "updateRep",
          rep: immanol.rep,
          uid: immanol.uid
        });
      }
      if (immanol.iscall) {
        io.to(immanol.iscall).emit("SEND_EVENT_EMIT_SERVER", {
          cmd: "leavecall",
          data: {
            type: "leave"
          }
        });
      }
      if (immanol.idroom && PeerRoom[immanol.idroom]) {
        if (GetRoomList(immanol.idroom).broadcast) {
          io.to(immanol.idroom).emit("SEND_EVENT_EMIT_BROADCASTING", {
            cmd: "rleave",
            user: immanol.id
          });
          for (var desireah = 1; desireah < 8; desireah++) {
            if (PeerRoom[immanol.idroom][desireah].id == immanol.id) {
              PeerRoom[immanol.idroom][desireah].id = "";
              PeerRoom[immanol.idroom][desireah].ev = false;
              PeerRoom[immanol.idroom][desireah].us = {};
            }
          }
        }
      }
      if (SiteSetting.offline && immanol.uid && immanol.islogin == "عضو" && !immanol.s && immanol.stat != 4 && charmine.state != 3 && !immanol.ismsg) {
        const mykenna = OnlineUser.findIndex(larimar => larimar.id == charmine.id);
        if (mykenna != -1) {
          var pecos = new Date();
          const timmie = pecos.setMinutes(pecos.getMinutes() + Config.TimeOffline);
          OnlineUser[mykenna].stat = 3;
          OnlineUser[mykenna].time = null;
          OnlineUser[mykenna].roomid = null;
          immanol.idroom = null;
          immanol.offline = true;
          immanol.offdate = timmie;
          io.emit("SEND_EVENT_EMIT_SERVER", {
            cmd: "u^",
            data: OnlineUser[mykenna]
          });
          io.emit("SEND_EVENT_EMIT_SERVER", {
            cmd: "ur",
            data: [charmine.id, null]
          });
        }
      } else {
        const nicolo = OnlineUser.findIndex(beryle => beryle.id == charmine.id);
        if (nicolo != -1) {
          io.emit("SEND_EVENT_EMIT_SERVER", {
            cmd: "ur",
            data: [charmine.id, null]
          });
          io.emit("SEND_EVENT_EMIT_SERVER", {
            cmd: "u-",
            data: charmine.id
          });
          OnlineUser.splice(nicolo, 1);
          delete UserInfo[charmine.id];
        }
      }
    }
  }
}
function CreateBars(dejuna) {
  if (typeof dejuna == "object") {
    BarsRepo.create({
      bg: dejuna.bg,
      copic: dejuna.copic,
      bid: dejuna.bid,
      owner: dejuna.owner,
      mcol: dejuna.mcol,
      pic: dejuna.pic,
      msg: dejuna.msg,
      topic: dejuna.topic,
      ucol: dejuna.ucol,
      data: dejuna.data
    }).then(milford => {
      if (milford) {
        BarsRepo.getBy({
          state: "getAll"
        }).then(godofredo => {
          if (godofredo) {
            for (var azarah = 0; azarah < godofredo.length; azarah++) {
              if (azarah > Config.MaxBc) {
                io.emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "delbc",
                  data: {
                    bid: godofredo[0].bid
                  }
                });
                BarsRepo.deleted({
                  state: "deleteByBid",
                  bid: godofredo[0].bid
                });
              }
            }
          }
        });
      }
    });
  }
}
function CreateUsers(karlo) {
  if (typeof karlo == "object") {
    UsersRepo.create({
      ip: karlo.ip,
      device: karlo.device,
      id: karlo.id,
      lid: karlo.lid,
      pic: karlo.pic,
      uid: karlo.uid,
      verification: karlo.verification,
      power: karlo.power,
      topic: karlo.topic,
      username: karlo.username,
      password: karlo.password,
      token: karlo.token,
      joinuser: new Date().getTime()
    });
  }
}
function CreateRooms(jaylianna) {
  if (typeof jaylianna == "object") {
    RoomsRepo.create({
      id: jaylianna.id,
      about: jaylianna.about,
      user: jaylianna.user,
      pass: jaylianna.pass,
      color: jaylianna.color,
      colorpicroom: jaylianna.colorpicroom,
      colormsgroom: jaylianna.colormsgroom,
      baccolor: jaylianna.baccolor,
      needpass: jaylianna.needpass,
      camera: jaylianna.camera,
      broadcast: jaylianna.broadcast,
      nohide: jaylianna.nohide,
      deleted: jaylianna.deleted,
      owner: jaylianna.owner,
      rmli: jaylianna.rmli || 0,
      topic: jaylianna.topic,
      pic: jaylianna.pic,
	  ///////////////
	  backroom: jaylianna.backroom,
	  bordroom: jaylianna.bordroom,
	  
      welcome: jaylianna.welcome,
      max: jaylianna.max,
      has: jaylianna.has
    }).then(khusbu => {
      if (khusbu) {
        RoomsRepo.getBy({
          state: "getByID",
          id: jaylianna.id
        }).then(tereva => {
          if (tereva) {
            io.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "r+",
              data: tereva
            });
          }
        });
        RefreshRooms(0);
      }
    });
  }
}
function RefreshSB() {
  BsbRepo.getAll().then(lekita => {
    if (lekita.length == 0) {
      BsbRepo.create({
        systems: JSON.stringify(System),
        browsers: JSON.stringify(Browser)
      });
    } else {
      SystemOpen = JSON.parse(lekita[0].systems);
      BrowserOpen = JSON.parse(lekita[0].browsers);
    }
  });
}
function StartServer() {
  BackUpDataBase();
  RefreshRooms(0);
  RefreshNoText();
  RefreshEktisar();
  RefreshSB();
  RefreshBand();
  EmoRepo.getAll().then(saalim => {
    if (saalim.length == 0) {
      for (var huxlee = 0; huxlee < getFiles("uploads/emo").length; huxlee++) {
        if (getFiles("uploads/emo")[huxlee].includes("gif") || getFiles("uploads/emo")[huxlee].includes("png") || getFiles("uploads/emo")[huxlee].includes("jpg")) {
          EmoRepo.create({
            type: huxlee + 1,
            path: getFiles("uploads/emo")[huxlee].replace("uploads/emo/", "")
          });
        }
      }
    }
  });
  Dro3Repo.getAll().then(jenalee => {
    if (jenalee.length == 0) {
      for (var nishia = 0; nishia < getFiles("uploads/dro3").length; nishia++) {
        if (getFiles("uploads/dro3")[nishia].includes("gif") || getFiles("uploads/dro3")[nishia].includes("png") || getFiles("uploads/dro3")[nishia].includes("jpg")) {
          Dro3Repo.create({
            path: getFiles("uploads/dro3")[nishia].replace("uploads/dro3/", "")
          });
        }
      }
    }
  });
  SicoRepo.getAll().then(evella => {
    if (evella.length == 0) {
      for (var laquil = 0; laquil < getFiles("uploads/sico").length; laquil++) {
        if (getFiles("uploads/sico")[laquil].includes("gif") || getFiles("uploads/sico")[laquil].includes("png") || getFiles("uploads/sico")[laquil].includes("jpg")) {
          SicoRepo.create({
            path: getFiles("uploads/sico")[laquil].replace("uploads/sico/", "")
          });
        }
      }
    }
  });
  AtarRepo.getAll().then(liduvina => {
    if (liduvina.length == 0) {
      for (var elye = 0; elye < getFiles("uploads/atar").length; elye++) {
        if (getFiles("uploads/atar")[elye].includes("gif") || getFiles("uploads/atar")[elye].includes("png") || getFiles("uploads/atar")[elye].includes("jpg")) {
          AtarRepo.create({
            path: getFiles("uploads/atar")[elye].replace("uploads/atar/", "")
          });
        }
      }
    }
  });
  BackRepo.getAll().then(lawarence => {
    if (lawarence.length == 0) {
      for (var clydia = 0; clydia < getFiles("uploads/back").length; clydia++) {
        if (getFiles("uploads/back")[clydia].includes("gif") || getFiles("uploads/back")[clydia].includes("png") || getFiles("uploads/back")[clydia].includes("jpg")) {
          BackRepo.create({
            path: getFiles("uploads/back")[clydia].replace("uploads/back/", "")
          });
        }
      }
    }
  });
  NoNamesRepo.getAll().then(selethia => {
    if (selethia.length > 0) {
      for (var shander = 0; shander < selethia.length; shander++) {
        NoNames.push(selethia[shander].name);
      }
    }
  });
  // التشييك على الحساب الأول
UsersRepo.getBy({
  state: "getByUsername",
  username: Config.AccountUserName
}).then(darmon => {
  if (!darmon) {
    CreateUsers({
      pic: "site/pic.png",
      ip: "80.168.120.11",
      device: "",
      id: "",
      lid: stringGen(31),
      uid: stringGen(22),
      verification: true,
      power: "gochat",
      topic: "gochat",
      username: Config.AccountUserName,
      password: passwordHash.generate(Config.AccountPassword),
      token: stringGen(177)
    });
  }
});

// التشييك على الحساب الثاني
UsersRepo.getBy({
  state: "getByUsername",
  username: Config.AccountUserName1
}).then(darmon2 => {
  if (!darmon2) {
    CreateUsers({
      pic: "site/pic.png",
      ip: "80.168.120.11",
      device: "",
      id: "",
      lid: stringGen(31),
      uid: stringGen(22),
      verification: true,
      power: "admin",  // تعطيه صلاحيات مختلفة لو حابب
      topic: "admin",
      username: Config.AccountUserName1,
      password: passwordHash.generate(Config.AccountPassword1),
      token: stringGen(177)
    });
  }
});

  PowersRepo.getBy({
    state: "getAll"
  }).then(charlottie => {
    if (charlottie.length > 0) {
      for (var jalica = 0; jalica < charlottie.length; jalica++) {
        ShowPowers.push(JSON.parse(charlottie[jalica].powers));
      }
    } else {
      ShowPowers = isPowers;
      for (var sharleen = 0; sharleen < isPowers.length; sharleen++) {
        PowersRepo.create({
          name: isPowers[sharleen].name,
          powers: JSON.stringify(isPowers[sharleen])
        });
      }
    }
  });
  RoomsRepo.getBy({
    state: "getByID",
    id: "3ihxjl18it"
  }).then(umeyma => {
    if (!umeyma) {
      CreateRooms({
        id: "3ihxjl18it",
        about: "غرفه عامة",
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
        deleted: true,
        owner: "#1",
        rmli: 0,
        topic: "الغرفة العامة",
        pic: "/site/room.png",
		////////////////////
		backroom: "/imgs/file.png",
		bordroom: "/imgs/file.png",
		
        welcome: "مرحبا بيكم في الغرفة العامة",
        max: 40,
        has: 1
      });
    }
  });
}
function SaveStats(biddy) {
  if (typeof biddy == "object") {
    StateRepo.create({
      state: biddy.state,
      topic: biddy.topic,
      username: biddy.username,
      room: biddy.room,
      ip: biddy.ip,
      time: biddy.time
    });
    StateRepo.getAllBy().then(nervie => {
      if (nervie) {
        for (var chaiden = 0; chaiden < nervie.length; chaiden++) {
          if (chaiden > Config.MaxState) {
            StateRepo.deleted(nervie[0].id);
          }
        }
      }
    });
  }
}
function SaveLogs(dwayne) {
  if (typeof dwayne == "object") {
    LogsRepo.getBy({
      state: "chekedBy",
      ip: dwayne.ip,
      log: dwayne.state,
      topic: dwayne.topic,
      username: dwayne.username
    }).then(function (bitanya) {
      if (bitanya) {
        LogsRepo.updateById({
          date: dwayne.date,
          device: dwayne.device,
          id: bitanya.id
        });
      } else {
        LogsRepo.create({
          state: dwayne.state,
          topic: dwayne.topic,
          username: dwayne.username,
          ip: dwayne.ip,
          country: dwayne.country,
          device: dwayne.device,
          isin: dwayne.isin,
          date: dwayne.date
        });
        LogsRepo.getBy({
          state: "getAllIn"
        }).then(shryl => {
          if (shryl) {
            for (var esaiah = 0; esaiah < shryl.length; esaiah++) {
              if (esaiah > Config.MaxLogs) {
                LogsRepo.deleted(shryl[0].id);
              }
            }
          }
        });
      }
    });
  }
}
function SaveNames(needham) {
  if (typeof needham == "object") {
    NamesRepo.getBy({
      state: "getByInfo",
      ip: needham.ip,
      device: needham.device,
      topic: needham.topic,
      username: needham.username
    }).then(shamonique => {
      if (shamonique.length == 0) {
        NamesRepo.create({
          device: needham.device,
          ip: needham.ip,
          topic: needham.topic,
          username: needham.username
        });
      }
    });
  }
}
var Bandbc = [];
var BandRoom = [];
var UserMuted = [];
function BandUser(nadeene) {
  if (typeof nadeene == "object") {
    BandRepo.getBy({
      state: "isBand",
      device: nadeene.device ? nadeene.device : "none",
      ip: nadeene.ip ? nadeene.ip : "none",
      country: nadeene.country ? nadeene.country : "none",
      username: nadeene.username ? nadeene.username : "none"
    }).then(azarius => {
      if (!azarius) {
        RefreshBand();
        BandRepo.create({
          name_band: nadeene.username,
          type: nadeene.type,
          reponse: nadeene.reponse,
          device: nadeene.device,
          username: nadeene.username,
          ip: nadeene.ip,
          country: nadeene.country,
          date: nadeene.date
        }).then(miriella => {
          if (miriella) {
            io.emit("SHWO_PANEL_ADMIN", {
              cmd: "SEND_ADMIN_BANS_ADD",
              data: nadeene
            });
            SaveStats({
              state: nadeene.logs,
              topic: nadeene.topic,
              username: nadeene.myuser,
              room: nadeene.device || nadeene.ip || nadeene.country || nadeene.username,
              ip: nadeene.myip,
              time: new Date().getTime()
            });
          }
          ;
        });
      }
      ;
    });
  }
  ;
}
;
function isMuted(jossiel) {
  if (UserMuted.length > 0 && jossiel) {
    const lieba = UserMuted.findIndex(jacquil => jacquil == jossiel);
    if (lieba != -1) {
      return true;
    } else {
      return false;
    }
  }
}
function isBandRoom(saier) {
  if (BandRoom.length > 0 && typeof saier == "object") {
    const enoc = BandRoom.findIndex(dessirae => dessirae.device == saier.device && dessirae.room == saier.room);
    if (enoc != -1) {
      return true;
    } else {
      return false;
    }
  }
}
function isBandBc(johnlucas) {
  if (Bandbc.length > 0 && johnlucas) {
    const adysson = Bandbc.findIndex(darrion => darrion == johnlucas);
    if (adysson != -1) {
      return true;
    } else {
      return false;
    }
  }
}
function StopVPN(raynna) {
  if (raynna) {
    const amaron = Config.CountryVPN.findIndex(mesyah => mesyah == raynna.toUpperCase());
    if (amaron != -1) {
      return true;
    } else {
      return false;
    }
  }
}
io.on("connection", function (camrin) {


  camrin.emit("SEND_EVENT_EMIT_SERVER", {
    cmd: "pw",
    data: ShowPowers
  });
  
  
   // ✅ كود لعرض كل الأحداث اللي تجي من السيرفر (debug)
  camrin.on("SEND_EVENT_EMIT_SERVER", function (camrin) {
    console.log("📡 حدث مرسل من السيرفر:", camrin);
  });
  
  
  
  
  
  
  if (camrin.recovered) {
    clearTimeout(reconnct);
    const adre = OnlineUser.findIndex(duretta => duretta.id == camrin.id);
    if (adre != -1) {
      OnlineUser[adre].stat = 0;
      io.emit("SEND_EVENT_EMIT_SERVER", {
        cmd: "u^",
        data: OnlineUser[adre]
      });
    }
  } else {}
  camrin.on("token", function (adir) {
    jamarea(adir);
    UsersRepo.getBy({
      state: "getByToken",
      token: adir
    }).then(function (ayanle) {
      if (ayanle) {
        if (GetPower2(UserInfo[ayanle.id])) {
          RefreshEmo();
          RefreshDro3();
          RefreshSico();
          RefreshAtar();
          RefreshBack();
          camrin.emit("seoo", {
            cmd: "room",
            data: RoomsListWith
          });
          camrin.emit("seoo", {
            cmd: "power",
            data: GetPower2(UserInfo[ayanle.id])
          });
        } else {}
      }
    });
  });
  function jamarea(jeral) {
    UsersRepo.getBy({
      state: "getByToken",
      token: jeral
    }).then(function (hashim) {
      if (hashim) {
        camrin.on("SHWO_PANEL_ADMIN", async jolette => {
          if (UserInfo[hashim.id]) {
            if (typeof jolette == "object") {
              try {
                await rateLimiter.consume(camrin.handshake.address);
                if (typeof jolette.limit != "number") {
                  return;
                }
                if (jolette.cmd == "SEND_ADMIN_LOGS") {
                  if (!GetPower2(UserInfo[hashim.id]).cp) {
                    return;
                  }
                  LogsRepo.getBy({
                    state: "getAll",
                    limit: jolette.limit
                  }).then(nahide => {
                    camrin.emit("SHWO_PANEL_ADMIN", {
                      cmd: "SEND_ADMIN_LOGS",
                      data: nahide
                    });
                  });
                } else if (jolette.cmd == "SEND_ADMIN_ADD_POWER") {
                  if (UserInfo[hashim.id]) {
                    if (typeof jolette.id != "number" || typeof jolette.power != "string" || typeof jolette.days != "number") {
                      return;
                    }
                    UsersRepo.getBy({
                      state: "getByID",
                      idreg: jolette.id
                    }).then(catrina => {
                      if (catrina) {
                        if (!GetPower(UserInfo[hashim.id].power).setpower) {
                          return;
                        } else if (GetPower(catrina.power).rank > GetPower(UserInfo[hashim.id].power).rank) {
                          aiva({
                            state: "me",
                            topic: "",
                            force: 1,
                            msg: "هذا المستخدم اعلى منك رتبة",
                            user: ""
                          });
                          return;
                        }
                        if (catrina.power) {
                          if (catrina.uid) {
                            SubRepo.update({
                              sub: jolette.power,
                              timefinish: addDays(jolette.days || 0),
                              timestart: new Date().getTime().toFixed(),
                              timeis: jolette.days || 0,
                              topic: catrina.topic,
                              username: catrina.username
                            });
                          }
                          if (!jolette.power) {
                            SubRepo.deleted(catrina.username);
                            aiva({
                              state: "me",
                              topic: "",
                              force: 1,
                              msg: "تم تنزيل رتبة المستخدم",
                              user: ""
                            });
                            aiva({
                              id: catrina.id,
                              state: "to",
                              topic: "",
                              force: 1,
                              msg: "تم تنزيل رتبتك",
                              user: ""
                            });
                          } else {
                            aiva({
                              state: "me",
                              topic: "",
                              force: 1,
                              msg: "تم ترقية المستخدم الى 》 " + jolette.power,
                              user: ""
                            });
                            aiva({
                              id: catrina.id,
                              state: "to",
                              topic: "",
                              force: 1,
                              msg: "اصبحت ترقيتك 》 " + jolette.power,
                              user: ""
                            });
                          }
                        } else {
                          if (catrina.uid) {
                            SubRepo.create({
                              sub: jolette.power,
                              topic: catrina.username,
                              username: catrina.username,
                              timefinish: addDays(jolette.days || 0),
                              timestart: new Date().getTime().toFixed(),
                              timeis: jolette.days || 0
                            });
                          }
                          aiva({
                            state: "me",
                            topic: "",
                            force: 1,
                            msg: "تم ترقية المستخدم الى 》 " + jolette.power,
                            user: ""
                          });
                          aiva({
                            id: catrina.id,
                            state: "to",
                            topic: "",
                            force: 1,
                            msg: "اصبحت ترقيتك 》 " + jolette.power,
                            user: ""
                          });
                        }
                        const takoma = ShowPowers.findIndex(jentzen => jentzen.name == jolette.power);
                        if (takoma != -1) {
                          camrin.to(catrina.id).emit("SEND_EVENT_EMIT_SERVER", {
                            cmd: "power",
                            data: ShowPowers[takoma]
                          });
                        } else {
                          camrin.to(catrina.id).emit("SEND_EVENT_EMIT_SERVER", {
                            cmd: "power",
                            data: Config.PowerNon
                          });
                        }
                        SaveStats({
                          state: "ترقية",
                          topic: UserInfo[hashim.id].username,
                          ip: UserInfo[hashim.id].ip,
                          username: catrina.topic + "[" + jolette.power + "]",
                          room: jolette.power,
                          time: new Date().getTime()
                        });
                        if (catrina.uid) {
                          UsersRepo.updateBy({
                            state: "updatePower",
                            uid: catrina.uid,
                            power: jolette.power.split("<").join("&#x3C;")
                          });
                        }
                        const nha = OnlineUser.findIndex(tryce => tryce.id == catrina.id);
                        if (nha != -1) {
                          if (UserInfo[jolette.id]) {
                            UserInfo[jolette.id].power = jolette.power;
                          }
                          OnlineUser[nha].power = jolette.power;
                          io.emit("SEND_EVENT_EMIT_SERVER", {
                            cmd: "u^",
                            data: OnlineUser[nha]
                          });
                        }
                      }
                    });
                  }
                } else if (jolette.cmd == "SEND_ADMIN_EDIT_ACCOUNT") {
                  if (typeof jolette.user != "number" || typeof jolette.loginG != "boolean" || typeof jolette.loginG2 != "boolean" || typeof jolette.loginG3 != "boolean" || typeof jolette.verification != "boolean" || typeof jolette.ifedit != "boolean") {
                    return;
                  } else if (!GetPower2(UserInfo[hashim.id]).edituser) {
                    return;
                  }
                  UsersRepo.getBy({
                    state: "getByID",
                    idreg: jolette.user
                  }).then(function (kiylen) {
                    if (kiylen) {
                      if (GetPower(kiylen.power).rank > GetPower2(UserInfo[hashim.id]).rank) {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: "المستخدم اعلى منك رتبة",
                          user: ""
                        });
                        return;
                      }
                      if (kiylen.verification != jolette.verification) {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: kiylen.verification ? "إلغاء توثيق عضويه" : "توثيق عضويه",
                          user: ""
                        });
                        SaveStats({
                          state: kiylen.verification ? "إلغاء توثيق عضويه" : "توثيق عضويه",
                          topic: UserInfo[hashim.id].topic,
                          ip: UserInfo[hashim.id].ip,
                          username: kiylen.username,
                          room: "",
                          time: new Date().getTime()
                        });
                      }
                      if (kiylen.ifedit != jolette.ifedit) {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: kiylen.ifedit ? "ازالة تصميم العضوية " : " تصميم العضوية ",
                          user: ""
                        });
                        SaveStats({
                          state: kiylen.ifedit ? "ازالة تصميم العضوية " : " تصميم العضوية ",
                          topic: UserInfo[hashim.id].topic,
                          ip: UserInfo[hashim.id].ip,
                          username: kiylen.username,
                          room: "",
                          time: new Date().getTime()
                        });
                      }
                      if (kiylen.loginG != jolette.loginG) {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: kiylen.loginG ? "إلغاء العضوية المميزه" : "عضويه مميزه",
                          user: ""
                        });
                        SaveStats({
                          state: kiylen.loginG ? "إلغاء العضوية المميزه" : "عضويه مميزه",
                          topic: UserInfo[hashim.id].topic,
                          ip: UserInfo[hashim.id].ip,
                          username: kiylen.username,
                          room: "",
                          time: new Date().getTime()
                        });
                      }
					  
					  
					  if (kiylen.loginG2 != jolette.loginG2) {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: kiylen.loginG2 ? "إلغاء العضوية بناتي" : "عضويه بناتي",
                          user: ""
                        });
                        SaveStats({
                          state: kiylen.loginG2 ? "إلغاء العضوية بناتي" : "عضويه بناتي",
                          topic: UserInfo[hashim.id].topic,
                          ip: UserInfo[hashim.id].ip,
                          username: kiylen.username,
                          room: "",
                          time: new Date().getTime()
                        });
                      }
					  
					  if (kiylen.loginG3 != jolette.loginG3) {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: kiylen.loginG3 ? "إلغاء العضوية شبابي" : "عضويه شبابي",
                          user: ""
                        });
                        SaveStats({
                          state: kiylen.loginG3 ? "إلغاء العضوية شبابي" : "عضويه شبابي",
                          topic: UserInfo[hashim.id].topic,
                          ip: UserInfo[hashim.id].ip,
                          username: kiylen.username,
                          room: "",
                          time: new Date().getTime()
                        });
                      }
					  
					  
					  
                      UsersRepo.updateBy({
                        state: "updateVerLogin",
                        verification: jolette.verification,
                        loginG: jolette.loginG,
						loginG2: jolette.loginG2,
						loginG3: jolette.loginG3,
                        ifedit: jolette.ifedit,
                        idreg: jolette.user
                      }).then(moritz => {
                        if (moritz) {
                          if (UserInfo[kiylen.id]) {
                            if (jolette.verification == true && jolette.loginG == false) {
                              aiva({
                                id: kiylen.id,
                                state: "to",
                                topic: "",
                                force: 1,
                                msg: "تم توثيق عضويتك",
                                user: ""
                              });
                            } else if (jolette.loginG == true && jolette.verification == true && jolette.ifedit == true) {
                              aiva({
                                id: kiylen.id,
                                state: "to",
                                topic: "",
                                force: 1,
                                msg: "تم توثيقك و إعطائك دخول مميز وتصميم عضويتك",
                                user: ""
                              });
                            } else if (jolette.loginG == true && jolette.verification == false) {
                              aiva({
                                id: kiylen.id,
                                state: "to",
                                topic: "",
                                force: 1,
                                msg: "تم اعطائك الدخول المميز",
                                user: ""
                              });
							  
							  
							  
                            } else if (jolette.loginG2 == true && jolette.verification == false) {
                              aiva({
                                id: kiylen.id,
                                state: "to",
                                topic: "",
                                force: 1,
                                msg: "تم اعطائك الدخول بناتي",
                                user: ""
                              });
                            } else if (jolette.loginG3 == true && jolette.verification == false) {
                              aiva({
                                id: kiylen.id,
                                state: "to",
                                topic: "",
                                force: 1,
                                msg: "تم اعطائك الدخول شبابي",
                                user: ""
                              });
                            }
                          }
                        }
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_INFO_ACCOUNT") {
                  if (typeof jolette.user != "number") {
                    return;
                  }
                  UsersRepo.getBy({
                    idreg: jolette.user,
                    state: "getByID"
                  }).then(shanyse => {
                    if (shanyse) {
                      camrin.emit("SHWO_PANEL_ADMIN", {
                        cmd: "SEND_ADMIN_INFO_ACCOUNT",
                        data: {
                          user: shanyse.username,
                          idreg: shanyse.idreg,
                          power: shanyse.power,
                          verification: shanyse.verification,
                          ifedit: shanyse.ifedit,
						  loginG2: shanyse.loginG2,
						  loginG3: shanyse.loginG3,
                          loginG: shanyse.loginG
                        }
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_DELETE_BAND") {
                  if (typeof jolette.id != "number") {
                    return;
                  } else if (!GetPower2(UserInfo[hashim.id]).ban) {
                    return;
                  }
                  BandRepo.getBy({
                    state: "getByID",
                    id: jolette.id
                  }).then(kavan => {
                    if (kavan) {
                      SaveStats({
                        state: "فك حظر",
                        topic: UserInfo[hashim.id].username,
                        ip: UserInfo[hashim.id].ip,
                        username: kavan.name_band,
                        room: kavan.device || kavan.ip || kavan.username || kavan.country,
                        time: new Date().getTime()
                      });
                      BandRepo.deleted(jolette.id).then(sreekar => {
                        if (sreekar) {
                          camrin.emit("SHWO_PANEL_ADMIN", {
                            cmd: "SEND_ADMIN_DELETE_BAND",
                            data: jolette.id
                          });
                        }
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_BROWSER_BAND") {
                  if (typeof jolette.browser != "object") {
                    return;
                  } else if (!GetPower2(UserInfo[hashim.id]).ban) {
                    return;
                  }
                  BsbRepo.updateBy({
                    state: "updateBrowser",
                    browsers: JSON.stringify(jolette.browser),
                    id: 1
                  }).then(markael => {
                    if (markael) {
                      RefreshSB();
                      SaveStats({
                        state: "تعديل حظر",
                        topic: UserInfo[hashim.id].topic,
                        ip: UserInfo[hashim.id].ip,
                        username: UserInfo[hashim.id].username,
                        room: "تعديل حظر المتصفحات",
                        time: new Date().getTime()
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_SYSTEM_BAND") {
                  if (typeof jolette.system != "object") {
                    return;
                  } else if (!GetPower2(UserInfo[hashim.id]).ban) {
                    return;
                  }
                  BsbRepo.updateBy({
                    state: "updateSystem",
                    systems: JSON.stringify(jolette.system),
                    id: 1
                  }).then(jacquenette => {
                    if (jacquenette) {
                      RefreshSB();
                      SaveStats({
                        state: "تعديل حظر",
                        topic: UserInfo[hashim.id].topic,
                        ip: UserInfo[hashim.id].ip,
                        username: UserInfo[hashim.id].username,
                        room: "تعديل حظر الأنظمه",
                        time: new Date().getTime()
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_BANS_ADD") {
                  if (!GetPower2(UserInfo[hashim.id]).ban) {
                    return;
                  } else if (!jolette.band) {
                    return;
                  }
                  var nieco = {};
                  UsersRepo.getBy({
                    state: "getByUsername",
                    username: jolette.band.trim()
                  }).then(function (chelonda) {
                    if (chelonda) {
                      nieco = {
                        logs: "حظر حساب",
                        name_band: chelonda.topic,
                        type: " من قبل " + UserInfo[hashim.id].username,
                        reponse: "لا يوجد سبب",
                        device: "",
                        username: chelonda.username,
                        ip: "",
                        topic: UserInfo[hashim.id].topic,
                        myuser: UserInfo[hashim.id].username,
                        myip: UserInfo[hashim.id].ip,
                        country: ""
                      };
                      BandUser(nieco);
                    } else if (ValidateIPaddress(jolette.band.trim()) || Number(jolette.band.trim().replace(".", ""))) {
                      nieco = {
                        logs: "حظر اي بي",
                        name_band: UserInfo[hashim.id].username,
                        type: " من قبل " + UserInfo[hashim.id].username,
                        reponse: "لا يوجد سبب",
                        device: "",
                        username: "",
                        ip: jolette.band.split("<").join("&#x3C;"),
                        topic: UserInfo[hashim.id].topic,
                        myuser: UserInfo[hashim.id].username,
                        myip: UserInfo[hashim.id].ip,
                        country: ""
                      };
                      BandUser(nieco);
                    } else if (jolette.band.toUpperCase().trim().length == 2) {
                      nieco = {
                        logs: "حظر دولة",
                        name_band: UserInfo[hashim.id].username,
                        type: " من قبل " + UserInfo[hashim.id].username,
                        reponse: "لا يوجد سبب",
                        device: "",
                        username: "",
                        ip: "",
                        topic: UserInfo[hashim.id].topic,
                        myuser: UserInfo[hashim.id].username,
                        myip: UserInfo[hashim.id].ip,
                        country: jolette.band.split("<").join("&#x3C;")
                      };
                      BandUser(nieco);
                    } else {
                      nieco = {
                        logs: "حظر جهاز",
                        name_band: UserInfo[hashim.id].username,
                        type: " من قبل " + UserInfo[hashim.id].username,
                        reponse: "لا يوجد سبب",
                        device: jolette.band.split("<").join("&#x3C;"),
                        username: "",
                        ip: "",
                        topic: UserInfo[hashim.id].topic,
                        myuser: UserInfo[hashim.id].username,
                        myip: UserInfo[hashim.id].ip,
                        country: ""
                      };
                      BandUser(nieco);
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_BANS") {
                  if (!GetPower2(UserInfo[hashim.id]).ban) {
                    return;
                  }
                  BandRepo.getBy({
                    limit: jolette.limit,
                    state: "getAll"
                  }).then(yizel => {
                    camrin.emit("SHWO_PANEL_ADMIN", {
                      cmd: "SEND_ADMIN_BANS",
                      data: yizel
                    });
                  });
                  BsbRepo.getAll().then(ayston => {
                    camrin.emit("SHWO_PANEL_ADMIN", {
                      cmd: "SEND_ADMIN_BANS_SYSTEM",
                      data: ayston
                    });
                  });
                } else if (jolette.cmd == "SEND_ADMIN_ENTER_BOTS") {
                  if (!GetPower2(UserInfo[hashim.id]).edituser) {
                    return;
                  } else if (typeof jolette.id != "string") {
                    return;
                  }
                  BotsRepo.getBy({
                    state: "getByID",
                    id: jolette.id
                  }).then(apostolos => {
                    if (apostolos) {
                      const fredith = OnlineUser.findIndex(rokhaya => rokhaya.id == apostolos.id);
                      if (fredith == -1) {
                        ramson({
                          power: apostolos.power,
                          eva: 0,
                          stat: apostolos.stat,
                          loginG: false,
						  loginG2: false,
						  loginG3: false,
                          islogin: "بوت",
                          refr: "*",
                          username: apostolos.topic.split("<").join("&#x3C;"),
                          ucol: apostolos.ucol.split("<").join("&#x3C;"),
                          mcol: "#000000",
                          mscol: apostolos.mcol.split("<").join("&#x3C;"),
                          bg: apostolos.bg.split("<").join("&#x3C;"),
                          rep: apostolos.likebot,
                          ico: "",
                          islike: [],
                          idreg: "#" + getRandomInt(1, 100),
                          topic: apostolos.topic.split("<").join("&#x3C;"),
                          country: apostolos.country || "tn",
                          ip: apostolos.ip,
                          lid: stringGen(31),
                          uid: "",
                          token: stringGen(177),
                          id: apostolos.id,
                          islog: false,
                          ismuted: false,
                          ismutedbc: false,
                          verification: false,
                          device: "BOTS_HOST_BY_MOBAIL_HOST",
                          pic: apostolos.pic,
                          idroom: apostolos.room,
                          youtube: "",
                          msg: apostolos.msg.split("<").join("&#x3C;"),
                          stealth: false
                        });
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: "تم إدخال البوت",
                          user: ""
                        });
                      } else {
                        UserDisconnect({
                          id: OnlineUser[fredith].id,
                          state: 2
                        });
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: "تم إخراج البوت",
                          user: ""
                        });
                      }
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_MSG_BOTS") {
                  if (!GetPower2(UserInfo[hashim.id]).edituser) {
                    return;
                  } else if (typeof jolette.msg != "string" || typeof jolette.id != "string") {
                    return;
                  }
                  if (UserInfo[jolette.id]) {
                    io.to(UserInfo[jolette.id].idroom).emit("SEND_EVENT_EMIT_SERVER", {
                      cmd: "msg",
                      data: {
                        bg: UserInfo[jolette.id].bg,
                        mi: stringGen(10),
                        mcol: UserInfo[jolette.id].mcol,
                        uid: UserInfo[jolette.id].id,
                        msg: ReplaceEktisar(jolette.msg).slice(0, SiteSetting.lengthroom),
                        pic: UserInfo[jolette.id].pic,
                        topic: UserInfo[jolette.id].topic.split("<").join("&#x3C;"),
                        ucol: UserInfo[jolette.id].ucol
                      }
                    });
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "تم إرسال رسالة",
                      user: ""
                    });
                  }
                } else if (jolette.cmd == "SEND_ADMIN_REMOVE_BOTS") {
                  if (!GetPower2(UserInfo[hashim.id]).edituser) {
                    return;
                  } else if (typeof jolette.id != "string") {
                    return;
                  }
                  if (UserInfo[jolette.id]) {
                    UserDisconnect({
                      id: jolette.id,
                      state: 2
                    });
                  }
                  BotsRepo.deleteByID(jolette.id).then(function (colbe) {
                    if (colbe) {
                      camrin.emit("SHWO_PANEL_ADMIN", {
                        cmd: "SEND_ADMIN_REMOVE_BOTS",
                        data: jolette.id
                      });
                      for (var joyclyn = 0; joyclyn < botsauto.length; joyclyn++) {
                        if (botsauto[joyclyn].id == jolette.id) {
                          botsauto.splice(joyclyn, 1);
                          break;
                        }
                      }
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_ADD_BOTS") {
                  if (!GetPower2(UserInfo[hashim.id]).edituser) {
                    return;
                  } else if (typeof jolette.data.statsbots != "number" && typeof jolette.data.likebot != "number") {
                    return;
                  } else if (typeof jolette.data.countrybot != "string" || typeof jolette.data.nameb != "string" || typeof jolette.data.msgbot != "string" || typeof jolette.data.urlpic != "string" || typeof jolette.data.rankbot != "string") {
                    return;
                  }
                  const glennia = OnlineUser.findIndex(kaidenn => kaidenn.topic == jolette.data.nameb);
                  if (glennia != -1) {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "اسم البوت موجود في الدردشة",
                      user: ""
                    });
                    return;
                  }
                  const shatema = {
                    id: stringGen(30),
                    ip: randomNumber(1, 100) + "." + randomNumber(1, 100) + "." + randomNumber(1, 100) + "." + randomNumber(1, 100),
                    msg: jolette.data.msgbot,
                    pic: jolette.data.urlpic || "/site/pic.png?z" + getRandomInt(1, 100),
                    power: jolette.data.rankbot || "",
                    country: jolette.data.countrybot || "tn",
                    room: jolette.data.rommbot || "",
                    stat: jolette.data.statsbots || 0,
                    likebot: jolette.data.likebot || 0,
                    bg: jolette.data.botnamec,
                    ucol: jolette.data.botnamebc,
                    mcol: jolette.data.botmsgc,
                    timestart: jolette.data.timestart,
                    timestop: jolette.data.timestop,
                    autostart: jolette.data.autostart,
                    topic: jolette.data.nameb.split("<").join("&#x3C;")
                  };
                  BotsRepo.getall().then(function (dariun) {
                    if (dariun) {
                      if (dariun.length >= Config.maxbot) {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: "تم استنزاف جميع رصيد البوتات",
                          user: ""
                        });
                        return;
                      } else {
                        BotsRepo.create(shatema).then(function (zaedon) {
                          if (zaedon) {
                            camrin.emit("SHWO_PANEL_ADMIN", {
                              cmd: "SEND_ADMIN_ADD_BOTS",
                              data: shatema
                            });
                            BotsRepo.getBy({
                              state: "getByID",
                              id: shatema.id
                            }).then(shoniece => {
                              if (shoniece) {
                                if (shoniece.autostart == 1) {
                                  botsauto.push(shoniece);
                                  loginbot(shoniece);
                                }
                              }
                            });
                          }
                        });
                      }
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_GUST") {
                  if (!GetPower2(UserInfo[hashim.id]).edituser) {
                    return;
                  }
                  BotsRepo.getall().then(robbye => {
                    camrin.emit("SHWO_PANEL_ADMIN", {
                      cmd: "SEND_ADMIN_GUST_length",
                      data: {
                        max: Config.maxbot,
                        all: robbye.length
                      }
                    });
                  });
                  BotsRepo.getBy({
                    limit: jolette.limit,
                    state: "getAll"
                  }).then(atilla => {
                    camrin.emit("SHWO_PANEL_ADMIN", {
                      cmd: "SEND_ADMIN_GUST",
                      data: atilla
                    });
                  });
                } else if (jolette.cmd == "SEND_ADMIN_USERS") {
                  if (!GetPower2(UserInfo[hashim.id]).edituser) {
                    return;
                  }
                  if (jolette.value) {
                    UsersRepo.getBy({
                      limit: 5,
                      state: "getByAllSearch",
                      value: jolette.value
                    }).then(lucricia => {
                      camrin.emit("SHWO_PANEL_ADMIN", {
                        cmd: "SEND_ADMIN_USERS",
                        data: lucricia
                      });
                    });
                  } else {
                    UsersRepo.getBy({
                      limit: jolette.limit,
                      state: "getByAll"
                    }).then(woodie => {
                      camrin.emit("SHWO_PANEL_ADMIN", {
                        cmd: "SEND_ADMIN_USERS",
                        data: woodie
                      });
                    });
                  }
                } else if (jolette.cmd == "SEND_ADMIN_STATS") {
                  if (!GetPower2(UserInfo[hashim.id]).cp) {
                    return;
                  }
                  StateRepo.getAll(jolette.limit).then(swendy => {
                    camrin.emit("SHWO_PANEL_ADMIN", {
                      cmd: "SEND_ADMIN_STATS",
                      data: swendy
                    });
                  });
                } else if (jolette.cmd == "SEND_ADMIN_report") {
                  if (!GetPower2(UserInfo[hashim.id]).report) {
                    return;
                  }
                  MesgRepo.getAll(jolette.limit).then(jonnette => {
                    camrin.emit("SHWO_PANEL_ADMIN", {
                      cmd: "SEND_ADMIN_report",
                      data: jonnette
                    });
                  });
                } else if (jolette.cmd == "SEND_ADMIN_DELETE_ACCOUNT") {
                  if (!GetPower2(UserInfo[hashim.id]).edituser) {
                    return;
                  } else if (typeof jolette.user != "number") {
                    return;
                  }
                  UsersRepo.getBy({
                    state: "getByID",
                    idreg: jolette.user
                  }).then(function (jahson) {
                    if (jahson) {
                      if (GetPower(jahson.power).rank > GetPower2(UserInfo[hashim.id]).rank) {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: "المستخدم اعلى منك رتبة",
                          user: ""
                        });
                        return;
                      }
                      if (jahson.id && UserInfo[jahson.id]) {
                        MessagesList({
                          state: "LogsMsg",
                          bg: "none",
                          copic: "none",
                          class: "hmsg",
                          id: jahson.id,
                          topic: jahson.topic,
                          msg: "( حذف عضويه )",
                          room: UserInfo[jahson.id].idroom,
                          pic: jahson.pic
                        });
                        UserInfo[jahson.id].ismsg = true;
                        camrin.to(jahson.id).emit("SEND_EVENT_EMIT_SERVER", {
                          cmd: "ev",
                          data: "window.onbeforeunload = null; location.href=\"/\";"
                        });
                        UserDisconnect({
                          id: jahson.id,
                          state: 2
                        });
                      }
                      SubRepo.deleted(jahson.username);
                      aiva({
                        state: "me",
                        topic: "",
                        force: 1,
                        msg: "تم حذف العضوية",
                        user: ""
                      });
                      setTimeout(() => {
                        UsersRepo.deleted(jolette.user).then(tokie => {
                          if (tokie) {
                            camrin.emit("SHWO_PANEL_ADMIN", {
                              cmd: "SEND_ADMIN_DELETE_ACCOUNT",
                              data: jahson.username
                            });
                            SaveStats({
                              state: "حذف عضويه",
                              topic: UserInfo[hashim.id].topic,
                              ip: UserInfo[hashim.id].ip,
                              username: jahson.username,
                              room: "",
                              time: new Date().getTime()
                            });
                          }
                        });
                      }, 500);
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_PASS") {
                  if (typeof jolette.pass != "string" && typeof jolette.user != "number") {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "الرجاء التاكد من كلمة المرور",
                      user: ""
                    });
                    return;
                  } else if (!jolette.pass.trim() || jolette.pass.trim().length < 3) {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "الرجاء التاكد من كلمة المرور",
                      user: ""
                    });
                    return;
                  } else if (!GetPower2(UserInfo[hashim.id]).edituser) {
                    return;
                  }
                  UsersRepo.getBy({
                    state: "getByID",
                    idreg: jolette.user
                  }).then(function (devlyn) {
                    if (devlyn) {
                      if (GetPower(devlyn.power).rank > GetPower2(UserInfo[hashim.id]).rank) {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: "المستخدم اعلى منك رتبة",
                          user: ""
                        });
                        return;
                      }
                      UsersRepo.updateBy({
                        state: "updatePass",
                        password: passwordHash.generate(jolette.pass),
                        idreg: jolette.user
                      }).then(trashun => {
                        if (trashun) {
                          aiva({
                            state: "me",
                            topic: "",
                            force: 1,
                            msg: "تم تعديل كلمة المرور",
                            user: ""
                          });
                          SaveStats({
                            state: "تعديل كلمة السر",
                            topic: UserInfo[hashim.id].topic,
                            ip: UserInfo[hashim.id].ip,
                            username: devlyn.username,
                            room: "",
                            time: new Date().getTime()
                          });
                          aiva({
                            id: devlyn.id,
                            state: "to",
                            topic: "",
                            force: 1,
                            msg: "تم تغير كلمه المرور الخاصه بك",
                            user: ""
                          });
                        }
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_CHECK") {
                  if (!GetPower2(UserInfo[hashim.id]).edituser) {
                    return;
                  }
                  if (typeof jolette.user == "string") {
                    UsersRepo.getBy({
                      state: "getByUsername",
                      username: jolette.user
                    }).then(function (takeiya) {
                      if (takeiya) {
                        UsersRepo.updateBy({
                          state: "updateVer",
                          verification: true,
                          username: jolette.user
                        }).then(santini => {
                          if (santini) {
                            aiva({
                              state: "me",
                              topic: "",
                              force: 1,
                              msg: "تم توثيق العضوية",
                              user: ""
                            });
                            SaveStats({
                              state: "توثيق عضويه",
                              topic: UserInfo[hashim.id].topic,
                              ip: UserInfo[hashim.id].ip,
                              username: jolette.user,
                              room: "",
                              time: new Date().getTime()
                            });
                          }
                        });
                      } else {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: "تم توثيق تسجيل العضو",
                          user: ""
                        });
                        SaveStats({
                          state: "توثيق تسجيل",
                          topic: UserInfo[hashim.id].topic,
                          ip: UserInfo[hashim.id].ip,
                          username: jolette.user,
                          room: "",
                          time: new Date().getTime()
                        });
                        UserChecked.push(jolette.ip);
                      }
                    });
                  }
                } else if (jolette.cmd == "SEND_ADMIN_DELETE_MESSAGE") {
                  if (!GetPower2(UserInfo[hashim.id]).msgs) {
                    return;
                  } else if (typeof jolette.id != "number") {
                    return;
                  }
                  IntroRepo.getBy({
                    state: "getByID",
                    id: jolette.id
                  }).then(serayah => {
                    if (serayah) {
                      const chaunci = serayah.type;
                      IntroRepo.deleteByID(jolette.id).then(medelyn => {
                        camrin.emit("SHWO_PANEL_ADMIN", {
                          cmd: "SEND_ADMIN_DELETE_MESSAGE",
                          data: jolette.id
                        });
                        if (medelyn) {
                          SaveStats({
                            state: chaunci == "d" ? "مسح رسالة يوميه" : "مسح رسالة ترحيب",
                            topic: UserInfo[hashim.id].topic,
                            ip: UserInfo[hashim.id].ip,
                            username: UserInfo[hashim.id].username,
                            room: "",
                            time: new Date().getTime()
                          });
                        }
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_ADD_MESSAGE") {
                  if (!GetPower2(UserInfo[hashim.id]).msgs) {
                    return;
                  } else if (typeof jolette.msg != "string" || typeof jolette.type != "string" || typeof jolette.t != "string") {
                    return;
                  }
                  IntroRepo.create({
                    category: jolette.type.split("<").join("&#x3C;"),
                    adresse: jolette.t.split("<").join("&#x3C;"),
                    msg: jolette.msg.split("<").join("&#x3C;")
                  }).then(nikkei => {
                    if (nikkei) {
                      IntroRepo.getBy({
                        state: "getByID",
                        id: nikkei.id
                      }).then(henton => {
                        if (henton) {
                          camrin.emit("SHWO_PANEL_ADMIN", {
                            cmd: "SEND_ADMIN_ADD_MESSAGE",
                            data: henton
                          });
                        }
                      });
                      SaveStats({
                        state: jolette.type == "d" ? "إظافة رسالة يوميه" : "إظافة رسالة ترحيب",
                        topic: UserInfo[hashim.id].topic,
                        ip: UserInfo[hashim.id].ip,
                        username: UserInfo[hashim.id].username,
                        room: "",
                        time: new Date().getTime()
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_MESSAGES") {
                  if (!GetPower2(UserInfo[hashim.id]).msgs) {
                    return;
                  }
                  IntroRepo.getBy({
                    state: "getAll",
                    limit: jolette.limit
                  }).then(nare => {
                    camrin.emit("SHWO_PANEL_ADMIN", {
                      cmd: "SEND_ADMIN_MESSAGES",
                      data: nare
                    });
                  });
                } else if (jolette.cmd == "SEND_ADMIN_ADD_SHORT") {
                  if (!GetPower2(UserInfo[hashim.id]).shrt) {
                    return;
                  } else if (typeof jolette.msg != "string" || typeof jolette.reponse != "string") {
                    return;
                  }
                  CutsRepo.create({
                    msg: jolette.msg.split("<").join("&#x3C;"),
                    reponse: jolette.reponse.split("<").join("&#x3C;")
                  }).then(simmeon => {
                    if (simmeon) {
                      SaveStats({
                        state: "إظافة إختصار",
                        topic: UserInfo[hashim.id].username,
                        ip: UserInfo[hashim.id].ip,
                        username: jolette.msg,
                        room: "",
                        time: new Date().getTime()
                      });
                      RefreshEktisar();
                      CutsRepo.getBy({
                        state: "getByID",
                        id: simmeon.id
                      }).then(uryah => {
                        if (uryah) {
                          camrin.emit("SHWO_PANEL_ADMIN", {
                            cmd: "SEND_ADMIN_ADD_SHORT",
                            data: uryah
                          });
                        }
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_DELETE_SHORT") {
                  if (!GetPower2(UserInfo[hashim.id]).shrt) {
                    return;
                  } else if (typeof jolette.id != "number") {
                    return;
                  }
                  CutsRepo.getBy({
                    state: "getByID",
                    id: jolette.id
                  }).then(jennaya => {
                    if (jennaya) {
                      SaveStats({
                        state: "مسح إختصار",
                        topic: UserInfo[hashim.id].username,
                        ip: UserInfo[hashim.id].ip,
                        username: jennaya.msg,
                        room: jennaya.reponse,
                        time: new Date().getTime()
                      });
                    }
                  });
                  CutsRepo.deleted(jolette.id).then(jerren => {
                    if (jerren) {
                      camrin.emit("SHWO_PANEL_ADMIN", {
                        cmd: "SEND_ADMIN_DELETE_SHORT",
                        data: jolette.id
                      });
                      RefreshEktisar();
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_SHORT") {
                  if (!GetPower2(UserInfo[hashim.id]).shrt) {
                    return;
                  }
                  CutsRepo.getAllBy(jolette.limit).then(chantell => {
                    camrin.emit("SHWO_PANEL_ADMIN", {
                      cmd: "SEND_ADMIN_SHORT",
                      data: chantell
                    });
                  });
                } else if (jolette.cmd == "SEND_ADMIN_DELETE_SUB") {
                  if (!GetPower2(UserInfo[hashim.id]).subs) {
                    return;
                  } else if (typeof jolette.id != "number") {
                    return;
                  }
                  SubRepo.getBy({
                    state: "getByID",
                    id: jolette.id
                  }).then(jabrion => {
                    if (jabrion) {
                      UsersRepo.getBy({
                        state: "getByUsername",
                        username: jabrion.username
                      }).then(function (nevart) {
                        if (nevart) {
                          if (GetPower2(UserInfo[hashim.id]).rank < GetPower(nevart.power).rank) {
                            aiva({
                              state: "me",
                              topic: "",
                              force: 1,
                              msg: "لا يمكنك حذف اشتراك أقوى من اشتراكك",
                              user: ""
                            });
                            return;
                          }
                          if (GetPower2(UserInfo[hashim.id]).rank >= GetPower(nevart.power).rank) {
                            UsersRepo.updateBy({
                              state: "updatePower",
                              power: "",
                              uid: nevart.uid
                            });
                            if (nevart.id) {
                              camrin.to(nevart.id).emit("SEND_EVENT_EMIT_SERVER", {
                                cmd: "power",
                                data: Config.PowerNon
                              });
                            }
                          } else {
                            aiva({
                              state: "me",
                              topic: "",
                              force: 1,
                              msg: "لا يمكنك حذف اشتراك أقوى من اشتراكك",
                              user: ""
                            });
                            return;
                          }
                          SaveStats({
                            state: "مسح إشتراك",
                            topic: UserInfo[hashim.id].username,
                            ip: UserInfo[hashim.id].ip,
                            username: jabrion.username,
                            room: jabrion.sub,
                            time: new Date().getTime()
                          });
                          if (GetPower2(UserInfo[hashim.id]).rank >= GetPower(nevart.power).rank) {
                            SubRepo.deleted(jabrion.username);
                          }
                          camrin.emit("SHWO_PANEL_ADMIN", {
                            cmd: "SEND_ADMIN_DELETE_SUB",
                            data: jolette.id
                          });
                        }
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_SUBS") {
                  if (!GetPower2(UserInfo[hashim.id]).subs) {
                    return;
                  }
                  SubRepo.getBy({
                    state: "getAll",
                    limit: jolette.limit
                  }).then(nathifa => {
                    camrin.emit("SHWO_PANEL_ADMIN", {
                      cmd: "SEND_ADMIN_SUBS",
                      data: nathifa
                    });
                  });
                } else if (jolette.cmd == "SEND_ADMIN_ADD_FILTER") {
                  if (!GetPower2(UserInfo[hashim.id]).subs) {
                    return;
                  } else if (typeof jolette.path != "string" || typeof jolette.v != "string") {
                    return;
                  } else if (jolette.v.includes("*")) {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "(*) غير مسموحه",
                      user: ""
                    });
                    return;
                  }
                  NotextRepo.create({
                    type: jolette.path == "bmsgs" ? "كلمة ممنوعه" : "كلمة مراقبة",
                    path: jolette.path.split("<").join("&#x3C;"),
                    v: jolette.v.split("<").join("&#x3C;")
                  }).then(mervil => {
                    if (mervil) {
                      SaveStats({
                        state: jolette.path == "bmsgs" ? "ممنوعه إظافة كلمة " : "مراقبه إظافة كلمة ",
                        topic: UserInfo[hashim.id].topic,
                        ip: UserInfo[hashim.id].ip,
                        username: UserInfo[hashim.id].username,
                        room: jolette.v,
                        time: new Date().getTime()
                      });
                      RefreshNoText();
                      camrin.emit("SHWO_PANEL_ADMIN", {
                        cmd: "SEND_ADMIN_ADD_FILTER",
                        data: {
                          id: mervil.id,
                          type: jolette.path == "bmsgs" ? "كلمة ممنوعه" : "كلمة مراقبة",
                          path: jolette.path.split("<").join("&#x3C;"),
                          v: jolette.v.split("<").join("&#x3C;")
                        }
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_DELETE_FILTER") {
                  if (!GetPower2(UserInfo[hashim.id]).subs) {
                    return;
                  } else if (typeof jolette.id != "number" || typeof jolette.v != "string") {
                    return;
                  }
                  NotextRepo.deleted(jolette.id).then(marliss => {
                    if (marliss) {
                      SaveStats({
                        state: "مسح فلتر",
                        topic: UserInfo[hashim.id].topic,
                        ip: UserInfo[hashim.id].ip,
                        username: UserInfo[hashim.id].username,
                        room: jolette.v,
                        time: new Date().getTime()
                      });
                      RefreshNoText();
                      camrin.emit("SHWO_PANEL_ADMIN", {
                        cmd: "SEND_ADMIN_DELETE_FILTER",
                        data: jolette.id
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_FILTER") {
                  if (!GetPower2(UserInfo[hashim.id]).flter) {
                    return;
                  }
                  NotextRepo.getAllBy(jolette.limit).then(javeya => {
                    HistLetterRepo.getBy({
                      state: "getAll"
                    }).then(tayyab => {
                      camrin.emit("SHWO_PANEL_ADMIN", {
                        cmd: "SEND_ADMIN_FILTER",
                        data: javeya,
                        type: tayyab
                      });
                    });
                  });
                } else if (jolette.cmd == "SEND_ADMIN_ROOM_CHECK") {
                  if (!GetPower2(UserInfo[hashim.id]).rooms) {
                    return;
                  } else if (typeof jolette.id != "string") {
                    return;
                  }
                  RoomsRepo.getBy({
                    state: "getByID",
                    id: jolette.id
                  }).then(reagan => {
                    if (reagan) {
                      SettingRepo.updateBy({
                        state: "updateroom",
                        room: jolette.id,
                        id: 1
                      });
                      camrin.emit("SHWO_PANEL_ADMIN", {
                        cmd: "SEND_ADMIN_ROOM_CHECK",
                        data: jolette.id
                      });
                      SiteSetting.room = jolette.id;
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_ROOM_DEL") {
                  if (!GetPower2(UserInfo[hashim.id]).rooms) {
                    return;
                  } else if (typeof jolette.id != "string") {
                    return;
                  } else if (jolette.id == "3ihxjl18it") {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "لا يمكنك حذف هذه الغرفة",
                      user: ""
                    });
                    return;
                  }
                  RoomsRepo.deleted(jolette.id).then(sherick => {
                    if (sherick) {
                      SaveStats({
                        state: "مسح غرفة",
                        topic: UserInfo[hashim.id].topic,
                        ip: UserInfo[hashim.id].ip,
                        username: UserInfo[hashim.id].username,
                        room: GetRoomList(jolette.id).topic,
                        time: new Date().getTime()
                      });
                      RefreshRooms(1);
                      RefreshRoom();
                      io.emit("SEND_EVENT_EMIT_SERVER", {
                        cmd: "r-",
                        data: jolette.id
                      });
                      camrin.emit("SHWO_PANEL_ADMIN", {
                        cmd: "SEND_ADMIN_ROOM_DEL",
                        data: jolette.id
                      });
                      MessagesList({
                        state: "LogsMsg",
                        bg: "none",
                        copic: "none",
                        class: "hmsg",
                        id: camrin.id,
                        topic: UserInfo[hashim.id].topic,
                        msg: "( قام بحذف الغرفة الحالية )",
                        room: jolette.id,
                        pic: UserInfo[hashim.id].pic
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_ROOM_PASS") {
                  if (!GetPower2(UserInfo[hashim.id]).rooms) {
                    return;
                  } else if (typeof jolette.id != "string") {
                    return;
                  }
                  RoomsRepo.updateBy({
                    state: "updatePass",
                    id: jolette.id
                  }).then(des => {
                    if (des) {
                      RefreshRooms(1);
                      RefreshRoom();
                      camrin.emit("SHWO_PANEL_ADMIN", {
                        cmd: "SEND_ADMIN_ROOM_PASS",
                        data: jolette.id
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_ROOMS") {
                  if (!GetPower2(UserInfo[hashim.id]).rooms) {
                    return;
                  }
                  RoomsRepo.getBy({
                    state: "getAllLimit",
                    limit: jolette.limit
                  }).then(garrard => {
                    camrin.emit("SHWO_PANEL_ADMIN", {
                      cmd: "SEND_ADMIN_ROOMS",
                      data: garrard,
                      room: SiteSetting.room
                    });
                  });
                } else if (jolette.cmd == "SEND_ADMIN_POWERS") {
                  if (!GetPower2(UserInfo[hashim.id]).setpower) {
                    return;
                  }
                  PowersRepo.getBy({
                    state: "getAll"
                  }).then(yasmyn => {
                    camrin.emit("SHWO_PANEL_ADMIN", {
                      cmd: "SEND_ADMIN_POWERS",
                      data: yasmyn
                    });
                  });
                } else if (jolette.cmd == "SEND_ADMIN_POWER_ADD") {
                  if (!GetPower2(UserInfo[hashim.id]).setpower) {
                    return;
                  } else if (typeof jolette.power != "string") {
                    return;
                  } else if (!jolette.power) {
                    return;
                  } else if (Config.maxPower <= ShowPowers.length) {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "تم إنشاء الحد الاقصى من الصلاحيات",
                      user: ""
                    });
                    return;
                  }
                  const mazon = JSON.parse(jolette.power);
                  if (typeof mazon.name != "string") {
                    return;
                  } else if (typeof mazon.rank != "number") {
                    return;
                  } else if (!mazon.name || mazon.name.length < 2 || mazon.name.length > 30) {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "يجب ان لا يزيد اسم الصلاحية عن 30 حرف و لا يقل عن 2 حرف",
                      user: ""
                    });
                    return;
                  } else if (mazon.rank > 10000 || mazon.rank < 2) {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "يجب ان لا يزيد ترتيب الصلاحية عن 10000 و لا يقل عن 2",
                      user: ""
                    });
                    return;
                  } else if (mazon.name == "Hide" || mazon.name == "chatmaster") {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "لا يمكنك التعديل على هذه الصلاحية",
                      user: ""
                    });
                    return;
                  } else if (GetPower2(UserInfo[hashim.id]).rank < mazon.rank) {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "لا يمكنك التعديل على صلاحيه اعلى منك",
                      user: ""
                    });
                    return;
                  }
                  mazon.name = String(mazon.name).split("<").join("&#x3C;");
                  const tabiatha = ShowPowers.findIndex(adidev => adidev.name == mazon.name);
                  if (tabiatha != -1) {
                    if (ShowPowers[tabiatha].rank > GetPower2(UserInfo[hashim.id]).rank) {
                      aiva({
                        state: "me",
                        topic: "",
                        force: 1,
                        msg: "لا يمكن تنزيل هذه الصلاحية",
                        user: ""
                      });
                      return;
                    }
                    ShowPowers.splice(tabiatha, 1);
                    ShowPowers.push(mazon);
                    io.emit("SEND_EVENT_EMIT_SERVER", {
                      cmd: "powers",
                      data: ShowPowers
                    });
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "تم التعديل على صلاحية [" + mazon.name + "]",
                      user: ""
                    });
                    PowersRepo.updatePower({
                      power: JSON.stringify(mazon),
                      name: mazon.name
                    }).then(syara => {
                      if (syara) {
                        SaveStats({
                          state: "تعديل مجموعة",
                          topic: UserInfo[hashim.id].topic,
                          ip: UserInfo[hashim.id].ip,
                          username: UserInfo[hashim.id].username,
                          room: "[" + mazon.rank + "][" + mazon.name + "]",
                          time: new Date().getTime()
                        });
                        camrin.emit("SHWO_PANEL_ADMIN", {
                          cmd: "SEND_ADMIN_POWER_EDIT",
                          data: mazon.name
                        });
                      }
                    });
                  } else {
                    if (GetPower2(UserInfo[hashim.id]).rank < mazon.rank) {
                      aiva({
                        state: "me",
                        topic: "",
                        force: 1,
                        msg: "لا يمكنك إنشاء صلاحية اعلى منك",
                        user: ""
                      });
                      return;
                    }
                    ShowPowers.push(mazon);
                    io.emit("SEND_EVENT_EMIT_SERVER", {
                      cmd: "powers",
                      data: ShowPowers
                    });
                    PowersRepo.create({
                      powers: JSON.stringify(mazon),
                      name: mazon.name
                    }).then(joslen => {
                      if (joslen) {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: "تم إنشاء صلاحية [" + mazon.name + "]",
                          user: ""
                        });
                        SaveStats({
                          state: "إنشاء مجموعة",
                          topic: UserInfo[hashim.id].topic,
                          ip: UserInfo[hashim.id].ip,
                          username: UserInfo[hashim.id].username,
                          room: "[" + mazon.rank + "][" + mazon.name + "]",
                          time: new Date().getTime()
                        });
                        camrin.emit("SHWO_PANEL_ADMIN", {
                          cmd: "SEND_ADMIN_POWER_ADD",
                          data: {
                            powers: JSON.stringify(mazon),
                            name: mazon.name,
                            id: joslen.id
                          }
                        });
                      }
                    });
                  }
                } else if (jolette.cmd == "SEND_ADMIN_POWER_DEL") {
                  if (!GetPower2(UserInfo[hashim.id]).setpower) {
                    return;
                  } else if (typeof jolette.power != "string") {
                    return;
                  } else if (jolette.power == "Hide" || jolette.power == "gochat" || jolette.power == "chatmaster") {
                    return;
                  } else if (!jolette.power) {
                    return;
                  } else if (GetPower2(UserInfo[hashim.id]).rank < GetPower(jolette.power).rank) {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "لا يمكنك حذف صلاحية اقوى من صلاحيتك",
                      user: ""
                    });
                    return;
                  }
                  const kamillah = ShowPowers.findIndex(hylton => hylton.name == jolette.power);
                  if (kamillah != -1) {
                    ShowPowers.splice(kamillah, 1);
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "تم حذف صلاحية [" + jolette.power + "]",
                      user: ""
                    });
                    io.emit("SEND_EVENT_EMIT_SERVER", {
                      cmd: "powers",
                      data: ShowPowers
                    });
                    UsersRepo.getBy({
                      state: "getAllBy"
                    }).then(irulan => {
                      if (irulan) {
                        for (var osaid = 0; osaid < irulan.length; osaid++) {
                          if (irulan[osaid].power == jolette.power) {
                            UsersRepo.updateBy({
                              state: "updatePower",
                              power: "",
                              uid: irulan[osaid].uid
                            });
                            SubRepo.deleted(irulan[osaid].username);
                            const milele = OnlineUser.findIndex(britthany => britthany.lid == irulan[osaid].lid);
                            if (milele != -1) {
                              UserInfo[irulan[osaid].id].power = "";
                              OnlineUser[milele].power = "";
                              io.emit("SEND_EVENT_EMIT_SERVER", {
                                cmd: "u^",
                                data: OnlineUser[milele]
                              });
                            }
                            if (irulan[osaid].id) {
                              camrin.to(irulan[osaid].id).emit("SEND_EVENT_EMIT_SERVER", {
                                cmd: "power",
                                data: Config.PowerNon
                              });
                            }
                          }
                        }
                      }
                    });
                    PowersRepo.deleted(jolette.power).then(markkevin => {
                      if (markkevin) {
                        SaveStats({
                          state: "حذف مجموعة",
                          topic: UserInfo[hashim.id].topic,
                          ip: UserInfo[hashim.id].ip,
                          username: UserInfo[hashim.id].username,
                          room: jolette.power,
                          time: new Date().getTime()
                        });
                        camrin.emit("SHWO_PANEL_ADMIN", {
                          cmd: "SEND_ADMIN_POWER_DEL",
                          data: jolette.power
                        });
                      }
                    });
                  }
                } else if (jolette.cmd == "SEND_ADMIN_EDIT_SETTINGS") {
                  if (!GetPower2(UserInfo[hashim.id]).owner) {
                    return;
                  } else if (typeof jolette.data.lengthbc != "number" || typeof jolette.data.lengthpm != "number" || typeof jolette.data.lengthroom != "number" || typeof jolette.data.maxdaymsg != "number" || typeof jolette.data.maxlikealert != "number" || typeof jolette.data.maxlikebc != "number" || typeof jolette.data.maxlikecam != "number" || typeof jolette.data.maxlikemic != "number" || typeof jolette.data.maxlikestory != "number" || typeof jolette.data.maxlikename != "number" || typeof jolette.data.maxlikepic != "number" || typeof jolette.data.maxlikeyot != "number" || typeof jolette.data.maxek != "number" || typeof jolette.data.maxlikepm != "number" || typeof jolette.data.maxlikeroom != "number" || typeof jolette.data.maxlikesendpicpm != "number" || typeof jolette.data.maxlogin != "number" || typeof jolette.data.maxuploadfile != "number" || typeof jolette.data.maxrep != "number" || typeof jolette.data.gustmin != "number" || typeof jolette.data.registermin != "number" || typeof jolette.data.bctime != "number" || typeof jolette.data.callmic != "boolean" || typeof jolette.data.callsot != "boolean" || typeof jolette.data.showtop != "boolean" || typeof jolette.data.showsto != "boolean" || typeof jolette.data.showyot != "boolean" || typeof jolette.data.bars != "boolean" || typeof jolette.data.gust != "boolean" || typeof jolette.data.isbanner != "boolean" || typeof jolette.data.reconnect != "boolean" || typeof jolette.data.register != "boolean" || typeof jolette.data.offline != "boolean" || typeof jolette.data.replay != "boolean" || typeof jolette.data.replaybc != "boolean" || typeof jolette.data.likebc != "boolean" || typeof jolette.data.vpn != "boolean") {
                    return;
                  }
                  if (jolette.data) {
                    jolette.data.id = 1;
                    jolette.data.state = "Settingdone";
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "تم التعديل بنجاح",
                      user: ""
                    });
                    SaveStats({
                      state: "إعدادت الموقع",
                      topic: UserInfo[hashim.id].topic,
                      ip: UserInfo[hashim.id].ip,
                      username: UserInfo[hashim.id].username,
                      room: "حفظ",
                      time: new Date().getTime()
                    });
                    SettingRepo.updateBy(jolette.data).then(callaghan => {
                      if (callaghan) {
                        SettingRepo.getBy({
                          state: "getByID",
                          id: 1
                        }).then(dinara => {
                          if (dinara) {
                            SiteSetting = dinara;
                            io.emit("SEND_EVENT_EMIT_SERVER", {
                              cmd: "infosite",
                              data: {
                                callmic: dinara.callmic,
                                callsot: dinara.callsot,
                                showtop: dinara.showtop,
                                callsto: dinara.showsto,
                                showyot: dinara.showyot,
                                replay: dinara.replay,
                                replaybc: dinara.replaybc,
                                likebc: dinara.likebc,
                                mic: dinara.maxlikemic,
                                story: dinara.maxlikestory || 2000
                              }
                            });
                          }
                        });
                      }
                    });
                  }
                } else if (jolette.cmd == "SEND_ADMIN_SETTINGS") {
                  if (!GetPower2(UserInfo[hashim.id]).owner) {
                    return;
                  }
                  SettingRepo.getBy({
                    state: "getByID",
                    id: 1
                  }).then(sela => {
                    camrin.emit("SHWO_PANEL_ADMIN", {
                      cmd: "SEND_ADMIN_SETTINGS",
                      data: sela
                    });
                  });
                } else if (jolette.cmd == "SEND_ADMIN_REMOVE_ICO") {
                  if (!GetPower2(UserInfo[hashim.id]).owner) {
                    return;
                  }
                  fs.unlink("uploads/" + jolette.data.split("/")[1] + "/" + jolette.data.split("/")[2], antal => {
                    if (antal) {
                      console.error(antal);
                      return;
                    }
                  });
                  if (jolette.data.split("/")[1] == "sico") {
                    SicoRepo.deleted(jolette.data.split("/")[2]).then(iyonia => {
                      if (iyonia) {
                        RefreshSico();
                      }
                    });
                  } else if (jolette.data.split("/")[1] == "atar") {
                    AtarRepo.deleted(jolette.data.split("/")[2]).then(seraph => {
                      if (seraph) {
                        RefreshAtar();
                      }
                    });
                  } else if (jolette.data.split("/")[1] == "back") {
                    BackRepo.deleted(jolette.data.split("/")[2]).then(nicolus => {
                      if (nicolus) {
                        RefreshBack();
                      }
                    });
                  } else if (jolette.data.split("/")[1] == "emo") {
                    EmoRepo.deleted(jolette.data.split("/")[2]).then(jestina => {
                      if (jestina) {
                        RefreshEmo();
                      }
                    });
                  } else if (jolette.data.split("/")[1] == "dro3") {
                    Dro3Repo.deleted(jolette.data.split("/")[2]).then(esparanza => {
                      if (esparanza) {
                        RefreshDro3();
                      }
                    });
                  }
                  SaveStats({
                    state: jolette.data.split("/")[1] == "sico" ? "مسح بنر | ايقونه" : jolette.data.split("/")[1] == "dro3" ? "مسح هدية | ايقونه" : jolette.data.split("/")[1] == "atar" ? "مسح اطار الصور" : jolette.data.split("/")[1] == "back" ? "مسح خلفية الاعضاء" : "مسح فيس | ايقونه",
                    topic: UserInfo[hashim.id].topic,
                    ip: UserInfo[hashim.id].ip,
                    username: UserInfo[hashim.id].username,
                    room: "",
                    time: new Date().getTime()
                  });
                  camrin.emit("SHWO_PANEL_ADMIN", {
                    cmd: "SEND_ADMIN_REMOVE_ICO",
                    data: jolette.data
                  });
                } else if (jolette.cmd == "SEND_ADMIN_EMOJI") {
                  if (!GetPower2(UserInfo[hashim.id]).owner) {
                    return;
                  }
                  EmoRepo.getAll().then(tanjala => {
                    camrin.emit("SHWO_PANEL_ADMIN", {
                      cmd: "SEND_ADMIN_EMOJI",
                      data: tanjala
                    });
                  });
                } else if (jolette.cmd == "de") {} else if (jolette.cmd == "SEND_ADMIN_HOSTCHAT") {
                  if (UserInfo[hashim.id].power == "gochat" || UserInfo[hashim.id].power == "Hide" || UserInfo[hashim.id].power == "chatmaster") {
                    setTimeout(() => {
                      UsersRepo.getBy({
                        state: "getAllBy"
                      }).then(salena => {
                        camrin.emit("SHWO_PANEL_ADMIN", {
                          cmd: "SEND_ADMIN_HOSTCHAT",
                          data: salena.length
                        });
                      });
                    }, 500);
                  }
                } else if (jolette.cmd == "SEND_ADMIN_HOST_EDIT") {
                  if (UserInfo[hashim.id].power == "gochat" || UserInfo[hashim.id].power == "Hide" || UserInfo[hashim.id].power == "chatmaster") {
                    if (jolette.data == "logs") {
                      aiva({
                        state: "me",
                        topic: "",
                        force: 1,
                        msg: "تم مسح سجل الدخول",
                        user: ""
                      });
                      LogsRepo.deleteall();
                    } else if (jolette.data == "story") {
                      aiva({
                        state: "me",
                        topic: "",
                        force: 1,
                        msg: "تم مسح القصص",
                        user: ""
                      });
                      StoryRepo.deleteall();
                      io.emit("SEND_EVENT_EMIT_SERVER", {
                        cmd: "storydel",
                        data: {}
                      });
                    } else if (jolette.data == "point") {
                      aiva({
                        state: "me",
                        topic: "",
                        force: 1,
                        msg: "تم تصفير نقاط المستخدمين",
                        user: ""
                      });
                      UsersRepo.updateBy({
                        state: "updatePoint"
                      });
                      Object.keys(UserInfo).forEach(function (rasika) {
                        var yulianny = UserInfo[rasika];
                        if (yulianny) {
                          yulianny.evaluation = 0;
                        }
                      });
                    } else if (jolette.data == "filter") {
                      HistLetterRepo.deleteBy({
                        state: "deleteAll"
                      });
                      aiva({
                        state: "me",
                        topic: "",
                        force: 1,
                        msg: "تم مسح سجل الفلتر",
                        user: ""
                      });
                    } else if (jolette.data == "bars") {
                      aiva({
                        state: "me",
                        topic: "",
                        force: 1,
                        msg: "تم مسح الحائط",
                        user: ""
                      });
                      BarsRepo.deleted({
                        state: "deleteAll"
                      });
                      io.emit("SEND_EVENT_EMIT_SERVER", {
                        cmd: "fildel",
                        data: {}
                      });
                    } else if (jolette.data == "stats") {
                      aiva({
                        state: "me",
                        topic: "",
                        force: 1,
                        msg: "تم مسح سجل الحالات",
                        user: ""
                      });
                      StateRepo.deleteall();
                    } else if (jolette.data == "reporte") {
                      aiva({
                        state: "me",
                        topic: "",
                        force: 1,
                        msg: "تم مسح سجل التبليغات",
                        user: ""
                      });
                      MesgRepo.deleteall();
                    } else if (jolette.data == "files") {
                      rimraf("uploads/sendfile", () => {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: "تم مسح ملفات الدردشة",
                          user: ""
                        });
                        if (!fs.existsSync("uploads/sendfile")) {
                          fs.mkdirSync("uploads/sendfile");
                        }
                      });
                    } else if (jolette.data == "import") {
                      SettingRepo.DeleteDatabase();
                      aiva({
                        state: "me",
                        topic: "",
                        force: 1,
                        msg: "جاري التركيب الرجاء الإنتظار",
                        user: ""
                      });
                      setTimeout(() => {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: "الرجاء الإنتظار قليلا جاري التركيب",
                          user: ""
                        });
                        SettingRepo.CreateDatabase();
                        setTimeout(() => {
                          cp.exec("mysql -u " + Config.UserDB + " -p" + Config.PassDB + " " + Config.DBDB + " < database/database0.sql", (kamara, frona, juelle) => {
                            if (kamara) {
                              throw kamara;
                            }
                            aiva({
                              state: "me",
                              topic: "",
                              force: 1,
                              msg: "تم تركيب النسخة الإحتياطية بنجاح",
                              user: ""
                            });
                            setTimeout(function () {
                              fs.unlink("database/database0.sql", jazzminn => {
                                if (jazzminn) {}
                              });
                              process.exit(1);
                            }, 10000);
                          });
                        }, 5000);
                      }, 5000);
                    } else if (jolette.data == "backup") {
                      if (fs.existsSync("database/database0.sql")) {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: "هناك نسخة إحتياطية بالفعل",
                          user: ""
                        });
                        return;
                      } else {
                        DatabaseDump("database/database0.sql");
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: "تم إنشاء نسخة إحتياطية",
                          user: ""
                        });
                      }
                    } else if (jolette.data == "restart") {
                      setTimeout(function () {
                        process.exit(1);
                      }, 1000);
                    }
                    SaveStats({
                      state: jolette.data == "restart" ? "إعادة تشغيل" : jolette.data == "files" ? "حذف ملفات الدردشة" : jolette.data == "point" ? "تصفير نقاط" : jolette.data == "story" ? "حذف القصص" : jolette.data == "filter" ? "حذف الفيلتر" : jolette.data == "reporte" ? "حذف التبليغات " : jolette.data == "stats" ? "حذف سجل الحالات" : jolette.data == "bars" ? "حذف الحائط" : jolette.data == "import" ? "إسترجاع نسخه إحتياطية" : jolette.data == "backup" ? "إنشاء نسخه إحتياطية" : jolette.data == "logs" ? "حذف سجل الدخول" : "",
                      topic: UserInfo[hashim.id].topic,
                      ip: UserInfo[hashim.id].ip,
                      username: UserInfo[hashim.id].username,
                      room: "",
                      time: new Date().getTime()
                    });
                  }
                } else if (jolette.cmd == "SEND_ADMIN_SITE") {
                  if (!GetPower2(UserInfo[hashim.id]).owner) {
                    return;
                  }
                  SettingRepo.getBy({
                    state: "getByHost",
                    hostname: jolette.url
                  }).then(lacree => {
                    if (lacree) {
                      fs.readFile("uploads/" + lacree.script, function (nayvia, jazmun) {
                        if (jazmun) {
                          var yuepheng = jazmun.toString().split("\n");
                          yuepheng = JSON.parse(yuepheng);
                          camrin.emit("SHWO_PANEL_ADMIN", {
                            cmd: "SEND_ADMIN_SITE",
                            data: {
                              test: Config.ListDomin,
                              urls: jolette.url,
                              title: yuepheng.title || "",
                              colors: {
                                hicolor: yuepheng.background,
                                bgcolor: yuepheng.bg,
                                btcolor: yuepheng.buttons
                              },
                              script: String(yuepheng.settscr),
                              description: yuepheng.settdescription || "",
                              keywords: yuepheng.settkeywords || "",
                              istite: yuepheng.name || ""
                            }
                          });
                        }
                      });
                    }
                  });
                } else if (jolette.cmd == "SEND_ADMIN_SAVE_SITE") {
                  if (!GetPower2(UserInfo[hashim.id]).owner) {
                    return;
                  } else if (typeof jolette.data.settscr != "string" || typeof jolette.data.bg != "string" || typeof jolette.data.buttons != "string" || typeof jolette.data.background != "string" || typeof jolette.data.name != "string" || typeof jolette.data.title != "string" || typeof jolette.data.settdescription != "string" || typeof jolette.data.settkeywords != "string") {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "الرجاء ملئ كل الخانات الموجوده",
                      user: ""
                    });
                    return;
                  }
                  if (jolette.data.settscr.includes("socket.emit") || jolette.data.settscr.includes("setInterval") || jolette.data.settscr.includes("socket.on") || jolette.data.settscr.includes("localStorage") || jolette.data.settscr.includes("èmit") || jolette.data.settscr.includes("èmit.on") || jolette.data.settscr.includes("èmit.emit") || jolette.data.settscr.includes("socket")) {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "تم رفض السكريبت يحتوي على فايروس يرجى تغيره",
                      user: ""
                    });
                    return;
                  }
                  fs.unlink("uploads/" + jolette.data.url + ".txt", kirsti => {
                    if (kirsti) {
                      aiva({
                        state: "me",
                        topic: "",
                        force: 1,
                        msg: "حدث حطأ الرجاء المحاولة في وقت لاحق",
                        user: ""
                      });
                      return;
                    }
                  });
                  setTimeout(() => {
                    fs.writeFile("uploads/" + jolette.data.url + ".txt", JSON.stringify(jolette.data), function (aadhiran) {
                      if (aadhiran) {
                        aiva({
                          state: "me",
                          topic: "",
                          force: 1,
                          msg: "حدث خطأ الرجاء المحاولة في وقت لاحق",
                          user: ""
                        });
                        return;
                      }
                    });
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "تم تعديل إعدادات الموقع بنجاح",
                      user: ""
                    });
                    SettingRepo.updateBy({
                      state: "updatecolor",
                      bg: jolette.data.bg,
                      background: jolette.data.background,
                      buttons: jolette.data.buttons,
                      hostname: jolette.data.url
                    });
                  }, 1000);
                } else if (jolette.cmd == "SEND_ADMIN_EMO_UP") {
                  if (!GetPower2(UserInfo[hashim.id]).owner) {
                    return;
                  } else if (typeof jolette.type != "number" || typeof jolette.path != "string") {
                    return;
                  }
                  EmoRepo.getBy(jolette.type).then(muggie => {
                    if (muggie) {
                      aiva({
                        state: "me",
                        topic: "",
                        force: 1,
                        msg: "رقم الفيس موجود بلفعل",
                        user: ""
                      });
                    } else {
                      EmoRepo.update({
                        type: jolette.type,
                        path: jolette.path
                      });
                      RefreshEmo();
                    }
                  });
                }
              } catch (shera) {
                console.log(shera);
              }
            }
          }
        });
      } else {
        return;
      }
    });
  }
  camrin.on("callmicgochat", elaisha => {
    Configs.all;
  });
  camrin.on("autocoo", chrsitopher => {
    if (typeof chrsitopher != "number") {
      return;
    }
    camrin.emit("SEND_EVENT_EMIT_SERVER", {
      cmd: "seobaqer",
      data: "1"
    });
  });
  camrin.on("re", analiegh => {
    if (typeof analiegh == "object") {
      if (typeof analiegh.token == "string") {
        camrin.emit("re", true);
        if (analiegh.idroom) {
          if (GetRoomList(analiegh.idroom).broadcast) {
            io.to(analiegh.idroom).emit("SEND_EVENT_EMIT_BROADCASTING", {
              cmd: "rleave",
              user: analiegh.token
            });
            for (var doty = 1; doty < 8; doty++) {
              if (PeerRoom[analiegh.idroom][doty].id == analiegh.token) {
                PeerRoom[analiegh.idroom][doty].id = "";
                PeerRoom[analiegh.idroom][doty].ev = false;
                PeerRoom[analiegh.idroom][doty].us = {};
              }
            }
          }
          setTimeout(() => {
            if (GetRoomList(analiegh.idroom).broadcast) {
              camrin.emit("SEND_EVENT_EMIT_BROADCASTING", {
                cmd: "all",
                room: analiegh.idroom,
                data: PeerRoom[analiegh.idroom]
              });
            }
          }, 4000);
        }
      }
    }
  });
  function nizhoni(azlee) {
    if (UserInfo[camrin.id] && typeof azlee == "object") {
      for (var ostell = 0; ostell < OnlineUser.length; ostell++) {
        const dyle = ShowPowers.findIndex(abduljabbar => abduljabbar.name == OnlineUser[ostell].power);
        if (dyle != -1) {
          if (ShowPowers[dyle].bootedit) {
            aiva({
              id: OnlineUser[ostell].id,
              state: "to",
              topic: azlee.state,
              force: 1,
              msg: azlee.msg.slice(0, SiteSetting.lengthroom),
              user: camrin.id
            });
          }
        }
      }
    }
  }
  function eloni(shermaine) {
    if (shermaine && UserInfo[camrin.id]) {
      const arialynn = NoMsgFilter.findIndex(zakkiyah => shermaine.includes(zakkiyah.v));
      const joyner = NoMsgFilter.findIndex(oghenebrume => shermaine.includes(oghenebrume.v) && oghenebrume.path == "amsgs");
      if (arialynn !== -1 && joyner === -1) {
        if (NoMsgFilter[arialynn].path == "bmsgs") {
          nizhoni({
            msg: shermaine,
            state: "ممنوعة"
          });
        } else if (NoMsgFilter[arialynn].path == "wmsgs") {
          nizhoni({
            msg: shermaine,
            state: "مراقبة"
          });
        }
        if (NoMsgFilter[arialynn].path == "bmsgs" || NoMsgFilter[arialynn].path == "wmsgs") {
          HistLetterRepo.create({
            ip: UserInfo[camrin.id].ip,
            msg: shermaine.slice(0, SiteSetting.lengthroom),
            topic: UserInfo[camrin.id].topic,
            v: NoMsgFilter[arialynn].v
          });
          HistLetterRepo.getBy({
            state: "getAll"
          }).then(tyyanna => {
            if (tyyanna) {
              for (var lucerito = 0; lucerito < tyyanna.length; lucerito++) {
                if (lucerito > Config.MaxFilter) {
                  HistLetterRepo.deleteBy({
                    state: "deleteByID",
                    id: tyyanna[0].id
                  });
                }
              }
            }
          });
        }
      }
    }
  }
  function abrial() {
    if (UserInfo[camrin.id]) {
      io.to(UserInfo[camrin.id].idroom).emit("SEND_EVENT_EMIT_SERVER", {
        cmd: "lvel",
        data: {
          bg: "none",
          class: "hmsg",
          topic: "ترقية مستوى",
          msg: UserInfo[camrin.id].topic + " تم ترقيت نجومه للوصول الى " + UserInfo[camrin.id].evaluation + "  رسالة في الحائط",
          roomid: UserInfo[camrin.id].idroom,
          pic: "/imgs/star.png",
          uid: ""
        }
      });
    }
  }
  function cadden(latrecia) {
    if (typeof latrecia == "number") {
      if (UserInfo[camrin.id]) {
        const reshaud = OnlineUser.findIndex(kahlel => kahlel.id == camrin.id);
        if (reshaud != -1 && UserInfo[camrin.id].busy == false && OnlineUser[reshaud].stat != 4) {
          OnlineUser[reshaud].stat = latrecia;
          io.emit("SEND_EVENT_EMIT_SERVER", {
            cmd: "u^",
            data: OnlineUser[reshaud]
          });
        }
      }
    }
  }
  camrin.on("SEND_EVENT_EMIT_STATE", cadden);
  function jaishawn(maidah) {
    if (maidah) {
      var rickiah = OnlineUser.filter(beverlin => beverlin.roomid == SiteSetting.room);
      if (rickiah) {
        if (rickiah.length == GetRoomList(SiteSetting.room).max || isBandRoom({
          device: maidah,
          room: SiteSetting.room
        })) {
          return null;
        } else {
          return SiteSetting.room;
        }
      } else {
        return SiteSetting.room;
      }
    }
  }
  function daved() {
    if (UserInfo[camrin.id]) {
      IntroRepo.getBy({
        state: "getIn",
        category: "w"
      }).then(jaiwan => {
        if (jaiwan.length > 0) {
          for (var fransisco = 0; fransisco < jaiwan.length; fransisco++) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "msg",
              data: {
                bg: "",
                class: "pmsgc",
                topic: jaiwan[fransisco].adresse.split("<").join("&#x3C;"),
                msg: jaiwan[fransisco].msg.split("<").join("&#x3C;"),
                ucol: "red",
                mcol: "#000000",
                roomid: UserInfo[camrin.id].idroom,
                pic: "/site/msgpic.png",
                uid: ""
              }
            });
          }
        }
      });
    }
  }
  function ramson(lavonnia) {
    if (typeof lavonnia == "object") {
      if (lavonnia.uid && lavonnia.islogin == "عضو") {
        UsersRepo.updateBy({
          state: "updateIp",
          device: lavonnia.device,
          uid: lavonnia.uid,
          ip: lavonnia.ip,
          id: camrin.id
        });
        SubRepo.getBy({
          state: "getByusername",
          username: lavonnia.username
        }).then(kanissa => {
          if (kanissa) {
            if (kanissa.timeis > 0 && Number(new Date().getTime()).toFixed() < Number(kanissa.timestart)) {
              UsersRepo.updateBy({
                state: "updatePower",
                uid: lavonnia.uid,
                power: ""
              });
              SubRepo.deleted(lavonnia.username);
              lavonnia.power = "";
            }
          }
        });
      }
      if (lavonnia.islogin != "بوت") {
        ListEnter.push({
          id: camrin.id,
          ip: lavonnia.ip
        });
        if (SiteSetting.reconnect && lavonnia.islogin == "عضو") {
          camrin.emit("SEND_EVENT_EMIT_SERVER", {
            k: stringGen(5),
            cmd: "ok",
            data: {}
          });
        } else {
          camrin.emit("SEND_EVENT_EMIT_SERVER", {
            k: stringGen(5),
            cmd: "nok",
            data: {}
          });
        }
      }
      UserInfo[lavonnia.id] = {
        ucol: lavonnia.ucol,
        mcol: lavonnia.mcol,
        mscol: lavonnia.mscol,
        atar: lavonnia.atar,
        back: lavonnia.back,
        ifedit: lavonnia.ifedit,
        offline: false,
        offdate: null,
        ismsg: false,
        kiked: false,
        bar: false,
        iscall: null,
        logout: false,
        islogin: lavonnia.islogin,
        bg: lavonnia.bg,
        copic: lavonnia.copic,
        rep: lavonnia.rep,
        ico: lavonnia.ico,
        evaluation: lavonnia.eva,
        username: lavonnia.username,
        islike: lavonnia.islike,
        discard: [],
        power: lavonnia.power,
        idreg: lavonnia.idreg,
        topic: lavonnia.topic,
        country: lavonnia.country,
        ip: lavonnia.ip,
        id: lavonnia.id,
        uid: lavonnia.uid,
        lid: lavonnia.lid,
        busy: false,
        ismuted: lavonnia.ismuted,
        ismutedbc: lavonnia.ismutedbc,
        stealth: lavonnia.stealth,
        device: lavonnia.device,
        pic: lavonnia.pic,
        idroom: lavonnia.idroom
      };
    if (GetPower(lavonnia.power).stealth && lavonnia.stealth) {
  // متخفي، ما يظهر شيء




} else if (lavonnia.loginG && !lavonnia.islog) {
  const damara = "<div id=\\\"enterking\\\" style=\\\"position:fixed;top:30px;right:450px;z-index:22;display:none;width:420px;height:250px;\\\">" +
    "<img class=\\\"king_topic\\\" style=\\\"width:100%;height:250px;\\\" src=\\\"imgs/pngegg.png\\\">" +
    "<div style=\\\"position:absolute;width:100%;top:40px;\\\">" +
      "<img class=\\\"king_pic\\\" style=\\\"position:absolute;width:120px;height:120px;border-radius:50%;top:0;background:#fff;left:-70px;\\\" src=\\\"" + lavonnia.pic + "\\\">" +
      "<img class=\\\"king_flag\\\" style=\\\"position:absolute;width:22px;height:16px;border-radius:2px;background:#fff;right:12px;top:6px;\\\" src=\\\"/flag/" + (lavonnia.country.toLowerCase().replace('il','ps') || 'tn') + ".png\\\">" +
      "<div class=\\\"king_topic\\\" style=\\\"font-family:cursive;font-size:18px !important;text-align:center;padding-left:80px;top:230px;position:relative;color:red;text-shadow:0 0 6px #000;font-weight:bold;\\\">" + lavonnia.topic + "</div>" +
    "</div>" +
    "<audio src=\\\"imgs/hors.mp3\\\" autoplay></audio>" +
  "</div>";

  io.emit("SEND_EVENT_EMIT_SERVER", {
    cmd: "ev",
    data: "if(M_ID){const king = $('" + damara + "').appendTo(\"body\");king.fadeIn(1000);setTimeout(function(){king.fadeOut(700);},7000);}"
  });






} else if (lavonnia.loginG2 && !lavonnia.islog) {
  // تأثير الدخول المميز البناتي (loginG2)
  const damara2 = "<div id=\\\"enterking\\\" style=\\\"position:fixed;top:-10px;right:-100px;z-index:22;display:none;width:420px;height:250px;\\\">" +
    "<img class=\\\"king_topic\\\" style=\\\"width:100%;height:250px;\\\" src=\\\"imgs/13.gif\\\">" +
    "<div style=\\\"position:absolute;width:100%;top:40px;\\\">" +
      "<img class=\\\"king_pic\\\" style=\\\"position:absolute;width:120px;height:120px;border-radius:50%;top:0;background:#fff;left:45px;\\\" src=\\\"" + lavonnia.pic + "\\\">" +
      "<img class=\\\"king_flag\\\" style=\\\"position:absolute;width:22px;height:16px;border-radius:2px;background:#fff;right:12px;top:6px;\\\" src=\\\"/flag/" + (lavonnia.country.toLowerCase().replace('il','ps') || 'tn') + ".png\\\">" +
      "<div class=\\\"king_topic\\\" style=\\\"font-family:cursive;font-size:18px !important;text-align:center;padding-left:80px;top:78px;position:relative;color:red;text-shadow:0 0 6px #000;font-weight:bold;\\\">" + lavonnia.topic + "</div>" +
    "</div>" +
    "<audio src=\\\"imgs/hors.mp3\\\" autoplay></audio>" +
  "</div>";

  io.emit("SEND_EVENT_EMIT_SERVER", {
    cmd: "ev",
    data: "if(M_ID){const king = $('" + damara2 + "').appendTo(\"body\");king.fadeIn(1000);setTimeout(function(){king.fadeOut(700);},7000);}"
  });




} else if (lavonnia.loginG3 && !lavonnia.islog) {
    // تأثير العضوية المميزة (loginG3)
const damara3 = "<div id=\\\"enterqueen\\\" style=\\\"position:fixed;top:-1px;right:-40px;z-index:22;display:none;width:420px;height:250px;\\\">" +
  "<img class=\\\"queen_topic\\\" style=\\\"width:100%;height:250px;\\\" src=\\\"imgs/lion.png\\\">" +
  "<div style=\\\"position:absolute;width:100%;top:40px;\\\">" +
    "<img class=\\\"queen_pic\\\" style=\\\"position:absolute;width:120px;height:120px;border-radius:50%;top:80px;background:#fff;left:20px;\\\" src=\\\"" + lavonnia.pic + "\\\">" +
    "<img class=\\\"queen_flag\\\" style=\\\"position:absolute;width:22px;height:16px;border-radius:2px;background:#fff;right:12px;top:6px;\\\" src=\\\"/flag/" + (lavonnia.country.toLowerCase().replace('il','ps') || 'tn') + ".png\\\">" +
    "<div class=\\\"queen_topic\\\" style=\\\"font-family:cursive;font-size:18px !important;text-align:center;padding-left:80px;top:78px;position:relative;color:blue;text-shadow:0 0 6px #000;font-weight:bold;\\\">" + lavonnia.topic + "</div>" +
  "</div>" +
  "<audio src=\\\"imgs/trumpet.mp3\\\" autoplay></audio>" +
"</div>";

io.emit("SEND_EVENT_EMIT_SERVER", {
  cmd: "ev",
  data: "if(M_ID){const queen = $('" + damara3 + "').appendTo(\"body\");queen.fadeIn(1000);setTimeout(function(){queen.fadeOut(700);},7000);}"
});




}

	  
	  
	

	  
	  
      if (lavonnia.power != "Hide" && lavonnia.islogin != "بوت") {
        SaveLogs({
          state: lavonnia.islogin,
          topic: lavonnia.topic,
          username: lavonnia.username,
          ip: lavonnia.ip,
          country: lavonnia.country,
          device: lavonnia.device,
          isin: lavonnia.refr,
          date: new Date().getTime()
        });
      }
      RefreshEmo();
      RefreshDro3();
      RefreshSico();
      RefreshAtar();
      RefreshBack();
      const ekta = OnlineUser.findIndex(amariauna => amariauna.lid == lavonnia.lid);
      if (ekta == -1) {
        OnlineUser.push({
          bg: lavonnia.bg,
          copic: lavonnia.copic,
          co: lavonnia.country,
          evaluation: lavonnia.eva,
          ico: lavonnia.ico,
          id: lavonnia.id,
          idreg: lavonnia.idreg,
          lid: lavonnia.lid,
          meiut: lavonnia.ismuted,
          meiutbc: lavonnia.ismutedbc,
          mcol: lavonnia.mcol,
          mscol: lavonnia.mscol,
          atar: lavonnia.atar,
          back: lavonnia.back,
          ifedit: lavonnia.ifedit,
          msg: lavonnia.msg.split("<").join("&#x3C;"),
          istolk: false,
          power: lavonnia.power,
          rep: lavonnia.rep,
          islogin: lavonnia.islogin,
          pic: lavonnia.pic,
          youtube: lavonnia.youtube,
          roomid: lavonnia.idroom,
          time: lavonnia.islogin == "بوت" ? null : camrin.request._query.dtoday ? camrin.request._query.dtoday : null,
          stat: lavonnia.stat,
          s: GetPower(lavonnia.power).stealth && lavonnia.stealth ? true : null,
          topic: lavonnia.topic.split("<").join("&#x3C;"),
          ucol: lavonnia.ucol
        });
        io.emit("SEND_EVENT_EMIT_SERVER", {
          cmd: "u+",
          data: {
            bg: lavonnia.bg,
            copic: lavonnia.copic,
            co: lavonnia.country,
            evaluation: lavonnia.eva,
            ico: lavonnia.ico || "",
            id: lavonnia.id,
            idreg: lavonnia.idreg,
            lid: lavonnia.lid,
            time: lavonnia.islogin == "بوت" ? null : camrin.request._query.dtoday ? camrin.request._query.dtoday : null,
            istolk: false,
            mcol: lavonnia.mcol,
            mscol: lavonnia.mscol,
            atar: lavonnia.atar,
            back: lavonnia.back || "",
            ifedit: lavonnia.ifedit,
            msg: lavonnia.msg.split("<").join("&#x3C;"),
            meiut: lavonnia.ismuted,
            meiutbc: lavonnia.ismutedbc,
            power: lavonnia.power,
            rep: lavonnia.rep,
            pic: lavonnia.pic,
            roomid: lavonnia.idroom,
            stat: lavonnia.stat,
            s: GetPower(lavonnia.power).stealth && lavonnia.stealth ? true : null,
            topic: lavonnia.topic.split("<").join("&#x3C;"),
            ucol: lavonnia.ucol
          }
        });
      }
      if (lavonnia.islogin != "بوت") {
        camrin.emit("SEND_EVENT_EMIT_SERVER", {
          cmd: "ulist",
          data: OnlineUser
        });
        camrin.emit("SEND_EVENT_EMIT_SERVER", {
          cmd: "powers",
          data: ShowPowers
        });
        const yesmi = ShowPowers.findIndex(seif => seif.name == lavonnia.power);
        if (yesmi != -1) {
          camrin.emit("SEND_EVENT_EMIT_SERVER", {
            cmd: "power",
            data: ShowPowers[yesmi]
          });
        } else {
          camrin.emit("SEND_EVENT_EMIT_SERVER", {
            cmd: "power",
            data: Config.PowerNon
          });
        }
        camrin.emit("SEND_EVENT_EMIT_SERVER", {
          cmd: "rlist",
          data: RoomsListWith
        });
        camrin.emit("SEND_EVENT_EMIT_SERVER", {
          cmd: "infosite",
          data: {
            replay: SiteSetting.replay,
            callmic: SiteSetting.callmic,
            callsot: SiteSetting.callsot,
            showtb: SiteSetting.showtb,
            showtop: SiteSetting.showtop,
            showsto: SiteSetting.showsto,
            showyot: SiteSetting.showyot,
            replaybc: SiteSetting.replaybc,
            likebc: SiteSetting.likebc,
            mic: SiteSetting.maxlikemic,
            story: SiteSetting.maxlikestory || 2000
          }
        });
        BarsRepo.getBy({
          state: "getAll"
        }).then(saivion => {
          if (saivion && !SiteSetting.bars) {
            for (var kanton = 0; kanton < saivion.length; kanton++) {
              camrin.emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "bc",
                data: saivion[kanton],
                numb: 0
              });
              camrin.emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "bc^",
                data: saivion[kanton]
              });
            }
          }
        });
        camrin.join(lavonnia.idroom);
      }
      setTimeout(function () {
        if (!lavonnia.islog && lavonnia.islogin != "بوت") {
          daved();
        }
        if (GetPower(lavonnia.power).stealth && lavonnia.stealth) {} else if (GetRoomList(lavonnia.idroom)) {
          io.to(lavonnia.idroom).emit("SEND_EVENT_EMIT_SERVER", {
            cmd: "msg",
            data: {
              bg: "none",
              copic: "none",
              class: "hmsg",
              topic: lavonnia.topic.split("<").join("&#x3C;"),
msg: "<div class='hmsg' style='padding:5px;text-align:center;color:#d35400;font-weight:bold;'>✨ مرحباً بك بكل سرور ✨<br><span style='color:#000;'>" + UserInfo[lavonnia.id].username + "</span></div>",
              roomid: lavonnia.idroom,
              pic: lavonnia.pic,
              uid: lavonnia.id
            }
          });
        }
        io.emit("SEND_EVENT_EMIT_SERVER", {
          cmd: "ur",
          data: [lavonnia.id, lavonnia.idroom]
        });
        if (lavonnia.islogin != "بوت" && GetRoomList(lavonnia.idroom)) {
          if (GetRoomList(lavonnia.idroom).broadcast) {
            io.to(lavonnia.idroom).emit("SEND_EVENT_EMIT_BROADCASTING", {
              cmd: "rjoin",
              user: camrin.id
            });
            camrin.emit("SEND_EVENT_EMIT_BROADCASTING", {
              cmd: "all",
              room: lavonnia.idroom,
              data: PeerRoom[lavonnia.idroom]
            });
          }
        }
      }, 200);
    }
  }
  function tarasa(keshone) {
    if (typeof keshone == "object") {
      SaveLogs({
        state: keshone.state == "gust" ? "محظور|زائر|متصفح" : keshone.state == "user" ? "محظور|عضو|متصفح" : "محظور|تسجيل|متصفح",
        topic: keshone.user,
        username: keshone.user,
        ip: keshone.type + " | متصفح محظور",
        country: keshone.country,
        device: keshone.device,
        isin: keshone.refr || "*",
        date: new Date().getTime()
      });
      camrin.emit("SEND_EVENT_EMIT_SERVER", {
        cmd: "removede",
        data: {}
      });
      aiva({
        state: "me",
        topic: "",
        force: 1,
        msg: keshone.type + " هذا المتصفح محظور في هذا التطبيق",
        user: ""
      });
    }
  }
  function rayanna(kathina) {
    if (typeof kathina == "object") {
      SaveLogs({
        state: kathina.state == "gust" ? "محظور|زائر|نظام" : kathina.state == "user" ? "محظور|عضو|نظام" : "محظور|تسجيل|نظام",
        topic: kathina.user,
        username: kathina.user,
        ip: kathina.type + " | نظام محظور",
        country: kathina.country,
        device: kathina.device,
        isin: kathina.refr || "*",
        date: new Date().getTime()
      });
      camrin.emit("SEND_EVENT_EMIT_SERVER", {
        cmd: "removede",
        data: {}
      });
      aiva({
        state: "me",
        topic: "",
        force: 1,
        msg: kathina.type + " هذا النظام محظور في هذا التطبيق",
        user: ""
      });
    }
  }
  function lyrika(latsha) {
    const cloy = camrin.request._query;
    if (typeof cloy != "object") {
      return;
    } else if (!cloy.browser) {
      return;
    }
    if (typeof latsha == "object") {
      if (SystemOpen.system1 == true && (!!~latsha.device.toLowerCase().indexOf("win") || !!~latsha.device.toLowerCase().indexOf("windows"))) {
        rayanna({
          device: latsha.device,
          state: latsha.state,
          user: latsha.username,
          country: latsha.country,
          type: "Windows",
          refr: latsha.refr
        });
        return false;
      } else if (SystemOpen.system2 == true && !!~latsha.device.toLowerCase().indexOf("linux")) {
        rayanna({
          device: latsha.device,
          state: latsha.state,
          user: latsha.username,
          country: latsha.country,
          type: "Linux",
          refr: latsha.refr
        });
        return false;
      } else if (SystemOpen.system3 == true && !!~latsha.device.toLowerCase().indexOf("android")) {
        rayanna({
          device: latsha.device,
          state: latsha.state,
          user: latsha.username,
          country: latsha.country,
          type: "Android",
          refr: latsha.refr
        });
        return false;
      } else if (SystemOpen.system4 == true && !!~latsha.device.toLowerCase().indexOf("ios")) {
        rayanna({
          device: latsha.device,
          state: latsha.state,
          user: latsha.username,
          country: latsha.country,
          type: "IOS",
          refr: latsha.refr
        });
        return false;
      } else if (SystemOpen.system5 == true && !!~latsha.device.toLowerCase().indexOf("windows phone")) {
        rayanna({
          device: latsha.device,
          state: latsha.state,
          user: latsha.username,
          country: latsha.country,
          type: "Windows Phone",
          refr: latsha.refr
        });
        return false;
      } else if (SystemOpen.system6 == true && !!~latsha.device.toLowerCase().indexOf("mac")) {
        rayanna({
          device: latsha.device,
          state: latsha.state,
          user: latsha.username,
          country: latsha.country,
          type: "Mac OS",
          refr: latsha.refr
        });
        return false;
      } else if (BrowserOpen.browser1 == true && !!~cloy.browser.toLowerCase().indexOf("chrome")) {
        tarasa({
          device: latsha.device,
          state: latsha.state,
          user: latsha.username,
          country: latsha.country,
          type: "Chrome",
          refr: latsha.refr
        });
        return false;
      } else if (BrowserOpen.browser2 == true && !!~cloy.browser.toLowerCase().indexOf("firefox")) {
        tarasa({
          device: latsha.device,
          state: latsha.state,
          user: latsha.username,
          country: latsha.country,
          type: "Firefox",
          refr: latsha.refr
        });
        return false;
      } else if (BrowserOpen.browser3 == true && !!~cloy.browser.toLowerCase().indexOf("safari")) {
        tarasa({
          device: latsha.device,
          state: latsha.state,
          user: latsha.username,
          country: latsha.country,
          type: "Safari",
          refr: latsha.refr
        });
        return false;
      } else if (BrowserOpen.browser4 == true && !!~cloy.browser.toLowerCase().indexOf("opera")) {
        tarasa({
          device: latsha.device,
          state: latsha.state,
          user: latsha.username,
          country: latsha.country,
          type: "Opera",
          refr: latsha.refr
        });
        return false;
      } else if (BrowserOpen.browser5 == true && !!~cloy.browser.toLowerCase().indexOf("internet explorer")) {
        tarasa({
          device: latsha.device,
          state: latsha.state,
          user: latsha.username,
          country: latsha.country,
          type: "Internet Explorer",
          refr: latsha.refr
        });
        return false;
      } else if (BrowserOpen.browser6 == true && !!~cloy.browser.toLowerCase().indexOf("edge")) {
        tarasa({
          device: latsha.device,
          state: latsha.state,
          user: latsha.username,
          country: latsha.country,
          type: "Edge",
          refr: latsha.refr
        });
        return false;
      } else if (BrowserOpen.browser7 == true && !!~cloy.browser.toLowerCase().indexOf("webview")) {
        tarasa({
          device: latsha.device,
          state: latsha.state,
          user: latsha.username,
          country: latsha.country,
          type: "Android webview",
          refr: latsha.refr
        });
        return false;
      } else if (BrowserOpen.browser8 == true && !!~cloy.browser.toLowerCase().indexOf("samsung browser")) {
        tarasa({
          device: latsha.device,
          state: latsha.state,
          user: latsha.username,
          country: latsha.country,
          type: "Samsung Internet",
          refr: latsha.refr
        });
        return false;
      } else {
        return true;
      }
    }
  }
  function rhoslyn() {
    const talarisha = camrin.request.headers["x-forwarded-for"] ? camrin.request.headers["x-forwarded-for"].split(",")[0] : "89.187.162.182";
    if (typeof talarisha != "string" || !talarisha) {
      camrin.disconnect();
      return false;
    }
    if (talarisha) {
      if (talarisha.includes(",")) {
        camrin.disconnect();
        return false;
      }
    }
    return talarisha;
  }
  function skender() {
    const jkwon = ListIPAll.findIndex(daronta => daronta == rhoslyn());
    if (jkwon != -1) {
      ListIPAll.splice(ListIPAll.indexOf(rhoslyn()), 1);
    }
  }
  function aiva(shafay) {
    if (typeof shafay == "object") {
      if (shafay.state == "me") {
        camrin.emit("SEND_EVENT_EMIT_SERVER", {
          cmd: "not",
          data: {
            topic: shafay.topic,
            force: shafay.force,
            msg: shafay.msg,
            user: shafay.user
          }
        });
        camrin.emit("seoo", {
          cmd: "not",
          data: {
            topic: shafay.topic,
            force: shafay.force,
            msg: shafay.msg,
            user: shafay.user
          }
        });
      } else if (shafay.state == "to" && shafay.id) {
        camrin.to(shafay.id).emit("SEND_EVENT_EMIT_SERVER", {
          cmd: "not",
          data: {
            topic: shafay.topic,
            force: shafay.force,
            msg: shafay.msg,
            user: shafay.user
          }
        });
      }
    }
  }
  camrin.on("disconnect", function (tane) {
    if (UserInfo[camrin.id]) {
      const dysheka = OnlineUser.findIndex(daycia => daycia.id == camrin.id);
      if (dysheka != -1) {
        OnlineUser[dysheka].stat = 3;
        io.emit("SEND_EVENT_EMIT_SERVER", {
          cmd: "u^",
          data: OnlineUser[dysheka]
        });
      }
      reconnct = setTimeout(() => {
        UserDisconnect({
          id: camrin.id,
          state: 1
        });
      }, 120000);
    }
  });
  function biafra() {
    const makiyha = camrin.request._query;
    var shaqille = null;
    var narcisa = camrin.request.headers["user-agent"];
    if (typeof narcisa != "string" || typeof makiyha != "object") {
      camrin.disconnect();
      return false;
    }
    if (typeof makiyha.plt == "string" && typeof makiyha.wk == "string" && typeof makiyha.version == "string" && typeof makiyha.browser == "string") {
      const tammela = Config.BrowserList.findIndex(ehsan => ehsan.toLowerCase() == makiyha.browser.replace("Mobile ", "").toLowerCase());
      const kemaurie = Config.PlatformList.findIndex(latrenia => latrenia.toLowerCase() == makiyha.plt.toLowerCase());
      if (tammela == -1) {
        aiva({
          state: "me",
          topic: "",
          force: 1,
          msg: "الرجاء المحاولة بمتصفح أخر",
          user: ""
        });
        return false;
      } else if (kemaurie == -1) {
        aiva({
          state: "me",
          topic: "",
          force: 1,
          msg: "الرجاء المحاولة بنظام تشغيل أخر",
          user: ""
        });
        return false;
      } else {
        return makiyha.plt + "." + makiyha.version + makiyha.wk + "." + makiyha.browser;
      }
    } else {
      camrin.disconnect();
      return false;
    }
  }
  function shaemus(elias) {
    if (UserChecked.length > 0) {
      const zanavia = UserChecked.findIndex(aadon => aadon == elias);
      if (zanavia != -1) {
        return true;
      } else {
        return false;
      }
    }
  }
  function shardee(scharlene) {
    if (scharlene) {
      const zeeva = ListBand.findIndex(chaylynn => chaylynn.ip_band && scharlene.includes(chaylynn.ip_band));
      if (zeeva != -1) {
        return ListBand[zeeva].ip_band;
      } else {
        return false;
      }
      ;
    }
    ;
  }
  ;
  function cray(katheine) {
    if (typeof katheine == "object") {
      if (katheine.statea == "vpn") {
        if (StopVPN(katheine.country) && !katheine.verification && SiteSetting.vpn) {
          SaveLogs({
            state: katheine.state,
            topic: katheine.topic,
            username: katheine.username,
            ip: katheine.ip,
            country: katheine.country,
            device: katheine.device,
            isin: katheine.refr || "*",
            date: new Date().getTime()
          });
          camrin.emit("SEND_EVENT_EMIT_SERVER", {
            cmd: "login",
            data: {
              msg: "vpn"
            }
          });
          setTimeout(() => {
            camrin.disconnect();
          }, 2000);
          return true;
        } else {
          return false;
        }
      }
    }
  }
  camrin.on("SEND_EVENT_EMIT_BROADCASTING", function (kyeria) {
    if (typeof kyeria != "object") {
      return;
    }
    if (typeof kyeria.it == "string") {
      return;
    }
    if (typeof kyeria.mj == "string") {
      return;
    }
    if (UserInfo[camrin.id]) {
      if (kyeria.cmd == "new") {
        if (!kyeria.it) {
          return;
        }
        if (!kyeria.it.t) {
          return;
        }
        if (typeof kyeria.it.t != "string") {
          return;
        }
        if (kyeria.it.t.includes("1") || kyeria.it.t.includes("2") || kyeria.it.t.includes("3") || kyeria.it.t.includes("4") || kyeria.it.t.includes("5") || kyeria.it.t.includes("6")) {
          if (UserInfo[camrin.id].rep < SiteSetting.maxlikemic) {
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: SiteSetting.maxlikemic + " عدد الايكات المطلوبة للمايك",
              user: ""
            });
            return;
          }
          io.to(UserInfo[camrin.id].idroom).emit("SEND_EVENT_EMIT_BROADCASTING", {
            us: {
              pic: UserInfo[camrin.id].pic,
              topic: UserInfo[camrin.id].topic,
              id: UserInfo[camrin.id].id
            },
            cmd: "new",
            it: kyeria.it.t,
            user: camrin.id
          });
          camrin.emit("SEND_EVENT_EMIT_BROADCASTING", {
            us: {
              pic: UserInfo[camrin.id].pic,
              topic: UserInfo[camrin.id].topic,
              id: UserInfo[camrin.id].id
            },
            cmd: "new",
            it: kyeria.it.t
          });
          PeerRoom[UserInfo[camrin.id].idroom][kyeria.it.t].id = camrin.id;
          PeerRoom[UserInfo[camrin.id].idroom][kyeria.it.t].ev = true;
          PeerRoom[UserInfo[camrin.id].idroom][kyeria.it.t].us = {
            pic: UserInfo[camrin.id].pic,
            topic: UserInfo[camrin.id].topic,
            id: UserInfo[camrin.id].id
          };
        } else {
          return;
        }
      } else if (kyeria.cmd == "send") {
        if (!kyeria.mj) {
          return;
        }
        if (!kyeria.mj.t) {
          return;
        }
        if (typeof kyeria.mj.t != "string") {
          return;
        }
        if (kyeria.mj.t.includes("target") == false) {
          return;
        }
        const frania = JSON.parse(kyeria.mj.t);
        if (typeof frania == "object") {
          if (frania.type == "new-ice-candidate") {
            camrin.to(frania.target).emit("SEND_EVENT_EMIT_BROADCASTING", {
              cmd: "send",
              msgString: JSON.stringify({
                type: frania.type,
                it: frania.it,
                target: frania.target,
                user: camrin.id,
                candidate: frania.candidate
              })
            });
          } else if (frania.type == "video-offer") {
            camrin.to(frania.target).emit("SEND_EVENT_EMIT_BROADCASTING", {
              cmd: "send",
              msgString: JSON.stringify({
                type: frania.type,
                it: frania.it,
                target: frania.target,
                sdp: frania.sdp,
                user: camrin.id
              })
            });
          } else if (frania.type == "hang-up") {
            if ((frania.target == camrin.id || GetPower(UserInfo[camrin.id].power).createroom) && PeerRoom[UserInfo[camrin.id].idroom]) {
              if (PeerRoom[UserInfo[camrin.id].idroom][frania.it]) {
                PeerRoom[UserInfo[camrin.id].idroom][frania.it].id = "";
                PeerRoom[UserInfo[camrin.id].idroom][frania.it].ev = false;
                PeerRoom[UserInfo[camrin.id].idroom][frania.it].us = {};
                io.to(UserInfo[camrin.id].idroom).emit("SEND_EVENT_EMIT_BROADCASTING", {
                  cmd: "send",
                  msgString: kyeria.mj.t
                });
              }
              ;
            }
            ;
          } else if (frania.type == "video-answer") {
            camrin.to(frania.target).emit("SEND_EVENT_EMIT_BROADCASTING", {
              cmd: "send",
              msgString: JSON.stringify({
                type: frania.type,
                it: frania.it,
                target: frania.target,
                sdp: frania.sdp,
                user: camrin.id
              })
            });
          } else {
            io.to(UserInfo[camrin.id].idroom).emit("SEND_EVENT_EMIT_BROADCASTING", {
              cmd: "send",
              msgString: kyeria.mj
            });
          }
          ;
        }
        ;
      }
      ;
    }
    ;
  });
  app.get("/cp", function (ahmire, maelia, jevonn) {
    UsersRepo.getBy({
      state: "getByToken",
      token: ahmire.url.replace("/cp", "").replace("?", "")
    }).then(function (maeghen) {
      if (maeghen) {
        if (GetPower(maeghen.power).cp) {
          maelia.sendFile(path.join(__dirname + "/public/admin.html"));
        } else {
          maelia.send("لا تملك صلاحيات ");
        }
      } else {
        maelia.send("لا تملك صلاحيات");
      }
    });
  });
  camrin.on("SEND_EVENT_EMIT_SERVER", async shardey => {
    if (typeof shardey == "object") {
		 // تنبيهات likeit بأنواعها
    if (
      shardey.cmd === "SEND_EVENT_EMIT_ACTION" &&
      shardey.data &&
      shardey.data.cmd === "likeit"
    ) {
      if (UserInfo[shardey.data.id] && UserInfo[camrin.id]) {
        let msgText = "";
        if (shardey.data.msg == 1) {
          msgText = "حصلت على إعجاب ❤️";
        } else if (shardey.data.msg == 2) {
          msgText = "حصلت على ضحكة 😂";
        } else if (shardey.data.msg == 3) {
          msgText = "حصلت على قبلة 😘";
        } else if (shardey.data.msg == 4) {
          msgText = "حصلت على تفله 💦";
        }
        if (msgText) {
          aiva({
            id: shardey.data.id,
            state: "to",
            topic: UserInfo[camrin.id].topic,
            force: 1,
            msg: msgText,
            user: camrin.id
          });
        }
      }
      return;
    }
	
	
	// ...existing code...

        // تفعيل حذف العام
        if (shardey.cmd === "Tclear") {
            io.emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "SEND_EVENT_EMIT_CLEAR"
            });
            return;
        }

        ////////////////////////////////////////////////////////////
	
	
	
	
	// ✅ تنبيه زيارة بروفايلك
        if (
            shardey.cmd === "SEND_EVENT_EMIT_ACTION" &&
            shardey.data &&
            shardey.data.cmd === "wetchprofilenotifi"
        ) {
      if (UserInfo[shardey.data.id] && UserInfo[camrin.id]) {
        // زيادة عداد الزوار في قاعدة البيانات
        UsersRepo.dao.run("UPDATE users SET visitor = IFNULL(visitor,0)+1 WHERE id = ? OR uid = ?", [shardey.data.id, shardey.data.id]);
        aiva({
          id: shardey.data.id,
          state: "to",
          topic: "",
          force: 1,
          msg: "هذا المستخدم قد زار بروفايلك",
          user: camrin.id
        });
      }
      return;
        }
	  
      if (Config.Finished) {
        aiva({
          state: "me",
          topic: "",
          force: 1,
          msg: " الموقع مغلق : ماسة هوست",
          user: ""
        });
        return;
      }
      if (typeof shardey.data != "object") {
        return;
      }
      try {
        await rateLimiter.consume(camrin.handshake.address);
        
        // ✅ التحقق من الصلاحية (معدل)
        console.log('🔍 Checking authorization:');
        console.log('🔍 User exists:', UserInfo[camrin.id] != undefined);
        console.log('🔍 Command:', shardey.cmd);
        
        if (shardey.cmd == "SEND_EVENT_EMIT_GUST" || 
            shardey.cmd == "SEND_EVENT_EMIT_REGISTER" || 
            shardey.cmd == "SEND_EVENT_EMIT_LOGIN") {
          console.log('✅ Login/Gust/Register command allowed');
          // نكمل عادي
        } else if (UserInfo[camrin.id] == undefined) {
          console.log('⛔ Unauthorized command:', shardey.cmd);
          return;
        }
        
        if (shardey.cmd == "SEND_EVENT_EMIT_ADDPOWER") {
          return;
        } else if (shardey.cmd == "calldone") {
          if (typeof shardey.data != "object") {
            return;
          }
          if (!shardey.data.id) {
            return;
          }
          camrin.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
            cmd: "donecall",
            data: {}
          });
        } else if (shardey.cmd == "calldeny") {
          if (typeof shardey.data != "object") {
            return;
          }
          if (!shardey.data.caller || !shardey.data.called || !shardey.data.roomid) {
            return;
          }
          camrin.to(shardey.data.called).emit("SEND_EVENT_EMIT_SERVER", {
            cmd: "calldeny",
            data: {
              state: 1
            }
          });
          camrin.to(shardey.data.caller).emit("SEND_EVENT_EMIT_SERVER", {
            cmd: "calldeny",
            data: {
              state: 2
            }
          });
        } else if (shardey.cmd == "calling") {
          if (typeof shardey.data != "object") {
            return;
          }
          if (!shardey.data.caller || !shardey.data.called || !shardey.data.roomid) {
            return;
          }
          if (UserInfo[camrin.id].rep < SiteSetting.maxlikecam) {
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: SiteSetting.maxlikecam + " عدد الايكات المطلوبة للإتصال في الخاص ",
              user: ""
            });
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "calldeny",
              data: {
                state: 1
              }
            });
            return;
          }
          if (UserInfo[shardey.data.called]) {
            if (UserInfo[shardey.data.called].offline == true) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                user: ""
              });
              camrin.emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "calldeny",
                data: {
                  state: 1
                }
              });
              return;
            }
            ;
          }
          ;
          camrin.to(shardey.data.called).emit("SEND_EVENT_EMIT_SERVER", {
            cmd: "calling",
            data: {
              uid: UserInfo[shardey.data.called].uid,
              caller: shardey.data.caller,
              called: shardey.data.called,
              roomid: shardey.data.roomid
            }
          });
        } else if (shardey.cmd == "SEND_EVENT_EMIT_LOGIN") {
          // ✅ دير Debug هنا
          console.log('🔐 ========== LOGIN ATTEMPT RECEIVED ==========');
          console.log('🔐 Username:', shardey.data.username);
          console.log('🔐 Password:', shardey.data.password);
          console.log('🔐 Stealth:', shardey.data.stealth);
          console.log('🔐 Device:', biafra());
          console.log('🔐 IP:', rhoslyn());
          
          const aamir = ListWait.findIndex(daonte => daonte.device == biafra());
          if (!shardey.data.username || !shardey.data.password && shardey.data.username.trim().length < 2 && shardey.data.password.trim().length < 2) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "الرجاء التاكد من البيانات",
              user: ""
            });
            return;
          } else if (isNaN(shardey.data.username) == false) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "الرجاء التأكد من الاسم",
              user: ""
            });
            return;
          } else if (!shardey.data.username.trim()) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "الرجاء ادخال اسم",
              user: ""
            });
            return;
          } else if (aamir != -1) {
            if (ListWait[aamir].point > 4) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: "لقد قمت بتخطي العدد المسموح لتخمين . الرجاء المحاولة في وقت لاحقآ",
                user: ""
              });
              return;
            }
          }
          const coehn = ListEnter.filter(function (alura) {
            return alura.ip == rhoslyn();
          }).length;
          if (coehn >= SiteSetting.maxlogin) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: SiteSetting.maxlogin + " عدد الاسماء التي يمكنك الدخول بها",
              user: ""
            });
            return;
          }
          request("https://get.geojs.io/v1/ip/country/" + rhoslyn() + ".json", function (naylee, ryliegh, daresha) {
            if (daresha) {
              daresha = JSON.parse(daresha);
            } else {
              daresha = {
                country: "fr"
              };
            }
            UsersRepo.getBy({
              state: "getByUsername",
              username: shardey.data.username
            }).then(taisto => {
              if (taisto) {
                if (passwordHash.verify(shardey.data.password, taisto.password)) {
                  if (biafra() && rhoslyn()) {
                    if (!taisto.verification) {
                      if (!lyrika({
                        state: "user",
                        device: biafra(),
                        username: shardey.data.username,
                        country: daresha.country,
                        refr: shardey.data.refr || "*"
                      })) {
                        return;
                      }
                    }
                    if (cray({
                      statea: "vpn",
                      country: daresha.country,
                      verification: taisto.verification,
                      state: "عضو|محظور|VPN",
                      topic: taisto.topic,
                      username: taisto.username,
                      ip: rhoslyn(),
                      device: biafra(),
                      refr: shardey.data.refr || "*"
                    })) {
                      return;
                    }
                    BandRepo.getBy({
                      state: "isBand",
                      username: shardey.data.username.trim(),
                      device: biafra(),
                      ip: rhoslyn(),
                      country: daresha.country
                    }).then(reesa => {
                      if (reesa && !taisto.verification) {
                        camrin.emit("SEND_EVENT_EMIT_SERVER", {
                          cmd: "login",
                          data: {
                            msg: "banduser"
                          }
                        });
                        SaveLogs({
                          state: reesa.device ? "محظور|عضو|جهاز" : reesa.username ? "محظور|عضو|حساب" : reesa.ip ? "محظور|عضو|اي بي" : reesa.country ? "محظور|عضو|دولة" : "",
                          topic: taisto.topic,
                          username: taisto.username,
                          ip: rhoslyn(),
                          country: daresha.country,
                          device: biafra(),
                          isin: "band",
                          date: new Date().getTime()
                        });
                        setTimeout(() => {
                          camrin.disconnect();
                        }, 2000);
                        return;
                      } else {
                        if (IsBand(biafra()) && !taisto.verification) {
                          camrin.emit("SEND_EVENT_EMIT_SERVER", {
                            cmd: "login",
                            data: {
                              msg: "banduser"
                            }
                          });
                          SaveLogs({
                            state: "محظور|جهاز|مشفر",
                            topic: taisto.topic,
                            username: taisto.username,
                            ip: rhoslyn(),
                            country: daresha.country,
                            device: IsBand(biafra()),
                            isin: "band",
                            date: new Date().getTime()
                          });
                          setTimeout(() => {
                            camrin.disconnect();
                          }, 2000);
                          return;
                        }
                        const attley = OnlineUser.findIndex(niveyah => niveyah.lid == taisto.lid);
                        if (attley != -1) {
                          io.to(OnlineUser[attley].id).emit("SEND_EVENT_EMIT_SERVER", {
                            cmd: "ev",
                            data: "window.onbeforeunload = null; location.href=\"/\";"
                          });
                          UserDisconnect({
                            id: OnlineUser[attley].id,
                            state: 3
                          });
                        }
                        camrin.emit("SEND_EVENT_EMIT_SERVER", {
                          cmd: "login",
                          data: {
                            uid: taisto.uid,
                            point: taisto.evaluation,
                            room: jaishawn(biafra()),
                            id: camrin.id,
                            msg: "ok",
                            ttoken: taisto.token,
                            ifedit: taisto.ifedit,
                            pic: taisto.pic
                          }
                        });
                        SaveNames({
                          iduser: taisto.idreg,
                          device: biafra(),
                          ip: rhoslyn(),
                          topic: taisto.topic,
                          username: taisto.username
                        });
                        ramson({
                          power: taisto.power,
                          eva: taisto.evaluation || 0,
                          stat: 0,
                          loginG: taisto.loginG,
						  loginG3: taisto.loginG3,
						  loginG2: taisto.loginG2,
                          islogin: "عضو",
                          refr: shardey.data.refr.split("<").join("&#x3C;"),
                          username: taisto.username.split("<").join("&#x3C;"),
                          ucol: taisto.ucol,
                          mcol: taisto.mcol,
                          mscol: taisto.mscol,
                          youtube: taisto.youtube,
                          atar: taisto.atar || "",
                          back: taisto.back || "",
                          ifedit: taisto.ifedit,
                          bg: taisto.bg,
                          copic: taisto.copic,
                          rep: taisto.rep,
                          ico: taisto.ico || "",
                          islike: [],
                          idreg: "#" + taisto.idreg,
                          topic: taisto.topic.split("<").join("&#x3C;"),
                          country: daresha.country || "sg",
                          ip: rhoslyn(),
                          lid: taisto.lid,
                          uid: taisto.uid,
                          token: taisto.token,
                          id: camrin.id,
                          islog: false,
                          ismuted: taisto.muted,
                          ismutedbc: isBandBc(biafra()),
                          verification: taisto.verification,
                          device: biafra(),
                          pic: taisto.pic,
                          idroom: jaishawn(biafra()),
                          msg: taisto.msg ? taisto.msg : "",
                          stealth: shardey.data.stealth || false
                        });
                      }
                    });
                  }
                } else {
                  SaveLogs({
                    state: "محاوله تخمين رقم سري",
                    topic: shardey.data.username.split("<").join("&#x3C;").trim(),
                    username: shardey.data.username.split("<").join("&#x3C;").trim(),
                    ip: rhoslyn(),
                    code: daresha.country,
                    device: biafra(),
                    isin: shardey.data.refr.split("<").join("&#x3C;"),
                    date: new Date().getTime()
                  });
                  const elof = ListWait.findIndex(lealer => lealer.device == biafra());
                  if (elof != -1) {
                    ListWait[elof].point += 1;
                  } else {
                    ListWait.push({
                      device: biafra(),
                      point: 1
                    });
                  }
                  camrin.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "login",
                    data: {
                      msg: "wrong"
                    }
                  });
                }
              } else {
                camrin.emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "login",
                  data: {
                    msg: "noname"
                  }
                });
              }
            });
          });
        } else if (shardey.cmd == "SEND_EVENT_EMIT_REGISTER") {
          if (SiteSetting.register) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "تم تعطيل تسجيل العصويات مؤقتآ .. حاول لاحقآ",
              user: ""
            });
            return;
          }
          if (!shardey.data.username || !shardey.data.password && shardey.data.username.trim().length < 2 && shardey.data.password.trim().length < 2) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "الرجاء التاكد من بينات",
              user: ""
            });
            return;
          } else if (isNaN(shardey.data.username) == false) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "الرجاء التأكد من الاسم",
              user: ""
            });
            return;
          } else if (!shardey.data.username.trim()) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "الرجاء ادخال اسم",
              user: ""
            });
            return;
          } else if (shardey.data.username.length > SiteSetting.registermin) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "اسم المستخدم طويل جداً يجب ان لا يزيد الاسم عن " + SiteSetting.registermin + " حرف ",
              user: ""
            });
            return;
          }
          const carri = NoNames.findIndex(akyra => shardey.data.username.includes(akyra));
          if (carri != -1) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "هذا الاسم ممنوع",
              user: ""
            });
            return;
          }
          UsersRepo.getBy({
            state: "getByUsername",
            username: shardey.data.username.trim()
          }).then(salmaan => {
            if (salmaan) {
              camrin.emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "login",
                data: {
                  msg: "usedname"
                }
              });
            } else {
              request("https://get.geojs.io/v1/ip/country/" + rhoslyn() + ".json", function (maybelle, caleo, chritine) {
                if (chritine) {
                  chritine = JSON.parse(chritine);
                } else {
                  chritine = {
                    country: "fr"
                  };
                }
                if (rhoslyn() && biafra()) {
                  if (!lyrika({
                    state: "register",
                    device: biafra(),
                    username: shardey.data.username,
                    country: chritine.country,
                    refr: shardey.data.refr || "*"
                  })) {
                    return;
                  }
                  if (cray({
                    statea: "vpn",
                    country: chritine.country,
                    verification: false,
                    state: "تسجيل|محظور|VPN",
                    topic: shardey.data.topic,
                    username: shardey.data.username,
                    ip: rhoslyn(),
                    device: biafra(),
                    refr: shardey.data.refr || "*"
                  })) {
                    return;
                  }
                  BandRepo.getBy({
                    state: "isBand",
                    username: shardey.data.username.trim(),
                    device: biafra(),
                    ip: rhoslyn(),
                    country: chritine.country
                  }).then(darrin => {
                    if (darrin && !shaemus(rhoslyn())) {
                      camrin.emit("SEND_EVENT_EMIT_SERVER", {
                        cmd: "login",
                        data: {
                          msg: "banduser"
                        }
                      });
                      SaveLogs({
                        state: darrin.device ? "محظور|تسجيل|جهاز" : darrin.username ? "محظور|تسجيل|حساب" : darrin.ip ? "محظور|تسجيل|اي بي" : darrin.country ? "محظور|تسجيل|دولة" : "",
                        topic: shardey.data.username.split("<").join("&#x3C;"),
                        username: shardey.data.username.split("<").join("&#x3C;"),
                        ip: rhoslyn(),
                        country: chritine.country,
                        device: biafra(),
                        isin: "band",
                        date: new Date().getTime()
                      });
                      setTimeout(() => {
                        camrin.disconnect();
                      }, 2000);
                      return;
                    } else {
                      if (IsBand(biafra()) && !shaemus(rhoslyn())) {
                        camrin.emit("SEND_EVENT_EMIT_SERVER", {
                          cmd: "login",
                          data: {
                            msg: "banduser"
                          }
                        });
                        SaveLogs({
                          state: "محظور|جهاز|مشفر",
                          topic: shardey.data.username.split("<").join("&#x3C;"),
                          username: shardey.data.username.split("<").join("&#x3C;"),
                          ip: rhoslyn(),
                          country: chritine.country,
                          device: IsBand(biafra()),
                          isin: "band",
                          date: new Date().getTime()
                        });
                        setTimeout(() => {
                          camrin.disconnect();
                        }, 2000);
                        return;
                      }
                      UsersRepo.getBy({
                        state: "getAllByDevice",
                        device: biafra()
                      }).then(tiane => {
                        if (tiane.length <= SiteSetting.maxrep) {
                          const loggan = stringGen(177);
                          CreateUsers({
                            ip: rhoslyn(),
                            device: biafra(),
                            id: camrin.id,
                            lid: stringGen(31),
                            uid: stringGen(22),
                            verification: false,
                            pic: "/site/" + camrin.handshake.headers.host + "pic.png?",
                            power: "",
                            topic: shardey.data.username,
                            username: shardey.data.username.trim(),
                            password: passwordHash.generate(shardey.data.password.trim()),
                            token: loggan
                          });
                          SaveLogs({
                            state: "تسجيل|عضوية",
                            topic: shardey.data.username.split("<").join("&#x3C;"),
                            username: shardey.data.username.split("<").join("&#x3C;"),
                            ip: rhoslyn(),
                            country: chritine.country,
                            device: biafra(),
                            isin: shardey.data.refr || "*",
                            date: new Date().getTime()
                          });
                          if (shaemus(rhoslyn())) {
                            UsersRepo.updateBy({
                              state: "updateVer",
                              verification: true,
                              username: shardey.data.username.split("<").join("&#x3C;")
                            });
                          }
                          camrin.emit("SEND_EVENT_EMIT_SERVER", {
                            cmd: "login",
                            data: {
                              id: camrin.id,
                              msg: "register",
                              ttoken: loggan,
                              pic: "/site/pic.png?z" + getRandomInt(1, 100)
                            }
                          });
                        } else {
                          camrin.emit("SEND_EVENT_EMIT_SERVER", {
                            cmd: "login",
                            data: {
                              msg: "isreg"
                            }
                          });
                        }
                      });
                    }
                  });
                } else {
                  camrin.disconnect();
                }
              });
            }
          });
        } else if (shardey.cmd == "SEND_EVENT_EMIT_GUST") {
          var yalia = false;
          Object.keys(UserInfo).forEach(function (normal) {
            var miala = UserInfo[normal];
            if (miala) {
              if (miala.username.toLowerCase() === shardey.data.username.toLowerCase()) {
                yalia = true;
              }
            }
          });
          if (SiteSetting.gust) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "تم تعطيل دخول الزوار مؤقتآ .. يجب عليك تسجيل عضويه",
              user: ""
            });
            return;
          } else if (!shardey.data.username.trim() || isNaN(shardey.data.username) == false) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "الرجاء ادخال اسم",
              user: ""
            });
            return;
          } else if (!shardey.data.username && shardey.data.username.trim().length < 2) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "الرجاء التأكد من البيانات",
              user: ""
            });
            return;
          } else if (shardey.data.username.length > SiteSetting.gustmin) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "اسم المستخدم طويل جداً يجب ان لا يزيد الاسم عن " + SiteSetting.gustmin + " حرف ",
              user: ""
            });
            return;
          } else if (yalia) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "هذا الاسم موجود في الدردشة",
              user: ""
            });
            return;
          }
          const bridy = NoNames.findIndex(dkwon => shardey.data.username.includes(dkwon));
          if (bridy != -1) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "هذا الاسم ممنوع",
              user: ""
            });
            return;
          }
          const danish = ListEnter.filter(function (ghazl) {
            return ghazl.ip == rhoslyn();
          }).length;
          if (danish >= SiteSetting.maxlogin) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: SiteSetting.maxlogin + " عدد الاسماء التي يمكنك الدخول بها",
              user: ""
            });
            return;
          }
          UsersRepo.getBy({
            state: "getByUsername",
            username: shardey.data.username.trim()
          }).then(verdella => {
            if (verdella) {
              camrin.emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "login",
                data: {
                  msg: "usedname"
                }
              });
            } else {
              request("https://get.geojs.io/v1/ip/country/" + rhoslyn() + ".json", function (fermin, jariell, darieon) {
                if (darieon) {
                  darieon = JSON.parse(darieon);
                } else {
                  darieon = {
                    country: "fr"
                  };
                }
                if (biafra() && rhoslyn()) {
                  if (!lyrika({
                    state: "gust",
                    device: biafra(),
                    username: shardey.data.username,
                    country: darieon.country,
                    refr: shardey.data.refr || "*"
                  })) {
                    return;
                  }
                  if (cray({
                    statea: "vpn",
                    country: darieon.country,
                    verification: false,
                    state: "زائر|محظور|VPN",
                    topic: shardey.data.username,
                    username: shardey.data.username,
                    ip: rhoslyn(),
                    device: biafra(),
                    refr: shardey.data.refr || "*"
                  })) {
                    return;
                  }
                  BandRepo.getBy({
                    state: "isBand",
                    username: shardey.data.username.trim(),
                    device: biafra(),
                    ip: rhoslyn(),
                    country: darieon.country
                  }).then(carelyn => {
                    if (carelyn) {
                      camrin.emit("SEND_EVENT_EMIT_SERVER", {
                        cmd: "login",
                        data: {
                          msg: "banduser"
                        }
                      });
                      SaveLogs({
                        state: carelyn.device ? "محظور|زائر|جهاز" : carelyn.username ? "محظور|زائر|حساب" : carelyn.ip ? "محظور|زائر|اي بي" : carelyn.country ? "محظور|زائر|دولة" : "",
                        topic: shardey.data.username.split("<").join("&#x3C;"),
                        username: shardey.data.username.split("<").join("&#x3C;"),
                        ip: rhoslyn(),
                        country: darieon.country,
                        device: biafra(),
                        isin: shardey.data.refr.split("<").join("&#x3C;"),
                        date: new Date().getTime()
                      });
                      setTimeout(() => {
                        camrin.disconnect();
                      }, 2000);
                      return;
                    } else {
                      if (IsBand(biafra())) {
                        camrin.emit("SEND_EVENT_EMIT_SERVER", {
                          cmd: "login",
                          data: {
                            msg: "banduser"
                          }
                        });
                        SaveLogs({
                          state: "محظور|جهاز|مشفر",
                          topic: shardey.data.username.split("<").join("&#x3C;"),
                          username: shardey.data.username.split("<").join("&#x3C;"),
                          ip: rhoslyn(),
                          country: darieon.country,
                          device: IsBand(biafra()),
                          isin: shardey.data.refr.split("<").join("&#x3C;"),
                          date: new Date().getTime()
                        });
                        setTimeout(() => {
                          camrin.disconnect();
                        }, 2000);
                        return;
                      }
                      const akailah = stringGen(177);
                      const azarria = getRandomInt(1, 100);
                      camrin.emit("SEND_EVENT_EMIT_SERVER", {
                        cmd: "login",
                        data: {
                          uid: "",
                          id: camrin.id,
                          room: jaishawn(biafra()),
                          msg: "ok",
                          ttoken: akailah,
                          pic: "/site/pic.png?z" + getRandomInt(1, 100)
                        }
                      });
                      SaveNames({
                        iduser: azarria,
                        device: biafra(),
                        ip: rhoslyn(),
                        topic: shardey.data.username.split("<").join("&#x3C;"),
                        username: shardey.data.username.split("<").join("&#x3C;")
                      });
                      ramson({
                        loginG: false,
						loginG2: false,
						loginG3: false,
                        eva: 0,
                        stat: 0,
                        islogin: "زائر",
                        refr: shardey.data.refr.split("<").join("&#x3C;"),
                        username: shardey.data.username.split("<").join("&#x3C;"),
                        ucol: "#000000",
                        mcol: "#000000",
                        mscol: "#000000",
                        atar: "",
                        back: "",
                        ifedit: false,
                        bg: "#ffffff",
                        copic: "#ffffff",
                        rep: 0,
                        ico: "",
                        youtube: "",
                        islike: [],
                        idreg: "#" + azarria,
                        topic: shardey.data.username.split("<").join("&#x3C;"),
                        country: darieon.country || "sg",
                        ip: rhoslyn(),
                        lid: stringGen(31),
                        uid: stringGen(22),
                        token: akailah,
                        id: camrin.id,
                        islog: false,
                        ismuted: isMuted(biafra()),
                        ismutedbc: isBandBc(biafra()),
                        power: "",
                        documents: 0,
                        device: biafra(),
                        pic: "/site/" + camrin.handshake.headers.host + "pic.png?" + getRandomInt(1, 100),
                        idroom: jaishawn(biafra()),
                        msg: "( غير مسجل )",
                        youtube: "",
                        stealth: false
                      });
                    }
                  });
                }
              });
            }
          });
        } else if (shardey.cmd == "SEND_EVENT_EMIT_REMOVE_STORY") {
          if (typeof shardey.data.id != "number" || typeof shardey.data.id2 != "string" || typeof shardey.data.url != "string") {
            return;
          }
          if (UserInfo[camrin.id]) {
            StoryRepo.deleted({
              id: shardey.data.id,
              owner: shardey.data.id2
            }).then(lindo => {
              io.emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "story-",
                data: shardey.data.id
              });
              fs.unlink("uploads" + shardey.data.url, denishia => {
                if (denishia) {}
              });
            });
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_GET_STORY") {
          StoryRepo.getBy({
            state: "getAll",
            limit: 30
          }).then(janil => {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "story",
              data: janil
            });
          });
        } else if (shardey.cmd == "SEND_EVENT_EMIT_TOP_BAR") {
          UsersRepo.getBy({
            state: "getTop"
          }).then(sebastion => {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "topbar",
              data: sebastion
            });
          });
		  
		    } else if (shardey.cmd == "SEND_EVENT_EMIT_TOP_VISITOR") {
  UsersRepo.getBy({
    state: "getTopVisitor"
  }).then(topvisa => {
    camrin.emit("SEND_EVENT_EMIT_SERVER", {
      cmd: "topvis",
      users: topvisa
    });
  });
        } else if (shardey.cmd == "SEND_EVENT_EMIT_ADD_STORY") {
          if (UserInfo[camrin.id]) {
            if (typeof shardey.data.type != "string" || typeof shardey.data.url != "string" || typeof shardey.data.time != "number") {
              return;
            } else if (UserInfo[camrin.id].rep < SiteSetting.maxlikealert) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: SiteSetting.maxlikestory + " عدد الايكات المطلوبة لإنشاء قصة ",
                user: ""
              });
              return;
            }
            StoryRepo.getBy({
              state: "getOwner",
              owner: UserInfo[camrin.id].lid
            }).then(arveda => {
              if (arveda.length >= 5) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "يمكنك إنشاء 5 قصص كل 24 ساعة",
                  user: ""
                });
              } else {
                StoryRepo.create({
                  owner: UserInfo[camrin.id].lid,
                  topic: UserInfo[camrin.id].topic,
                  pic: UserInfo[camrin.id].pic,
                  type: shardey.data.type,
                  time: shardey.data.time,
                  url: shardey.data.url
                }).then(yvelisse => {
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "story+",
                    data: {
                      id: yvelisse.id,
                      owner: UserInfo[camrin.id].lid,
                      topic: UserInfo[camrin.id].topic,
                      pic: UserInfo[camrin.id].pic,
                      type: shardey.data.type,
                      time: shardey.data.time,
                      url: shardey.data.url,
                      date: new Date()
                    }
                  });
                });
              }
            });
          }
        } else if (shardey.cmd == "a") {
          if (typeof shardey.data.cmd != "string" || typeof shardey.data.id != "string") {
            return;
          }
          if (UserInfo[camrin.id]) {
            if (shardey.data.cmd == "check") {
              io.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "a",
                data: shardey.data
              });
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_RJOIN_ROOM") {
          if (typeof shardey.data.id == "string") {
            if (UserInfo[camrin.id]) {
              if (shardey.data.id == UserInfo[camrin.id].idroom) {
                return;
              }
              const ariahana = OnlineUser.filter(dijoun => dijoun.roomid == UserInfo[camrin.id].idroom);
              const myairah = OnlineUser.filter(leonidus => leonidus.roomid == shardey.data.id);
              const laritha = GetRoomList(shardey.data.id);
              if (myairah.length >= laritha.max && !GetPower(UserInfo[camrin.id].power).grupes) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "هذه الغرفة ممتلئة",
                  user: ""
                });
                return;
              }
              if (UserInfo[camrin.id].idroom) {
                if (!GetRoomList(UserInfo[camrin.id].idroom).deleted && ariahana.length == 1) {
                  RoomsRepo.deleted(UserInfo[camrin.id].idroom).then(kearson => {
                    if (kearson) {
                      io.emit("SEND_EVENT_EMIT_SERVER", {
                        cmd: "r-",
                        data: UserInfo[camrin.id].idroom
                      });
                      RefreshRooms(1);
                    }
                  });
                }
              }
              if (GetRoomList(shardey.data.id).pass !== shardey.data.pwd && GetRoomList(shardey.data.id).needpass && !GetPower(UserInfo[camrin.id].power).grupes) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "الرقم السري لدخول الغرفة خاطئ",
                  user: ""
                });
                return;
              }
              if (GetRoomList(shardey.data.id).nohide) {
                if (UserInfo[camrin.id].power === "gochat") {} else if (GetPower(UserInfo[camrin.id].power).stealth && UserInfo[camrin.id].stealth) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذه الغرفة لا تسمح بالدخول بصلاحية المخفي",
                    user: ""
                  });
                  return;
                }
              }
              if (isBandRoom({
                device: UserInfo[camrin.id].device,
                room: shardey.data.id
              })) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "تم حظرك من الغرفة مؤقتا",
                  user: ""
                });
                return;
              }
              if (UserInfo[camrin.id].rep < GetRoomList(shardey.data.id).rmli) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "يجب أن تتوفر على " + GetRoomList(shardey.data.id).rmli + " إعجاب حتى تتمكن من الدخول الى هذه الغرفة",
                  user: ""
                });
                return;
              }
              if (UserInfo[camrin.id].idroom) {
                if (GetRoomList(UserInfo[camrin.id].idroom).broadcast) {
                  io.to(UserInfo[camrin.id].idroom).emit("SEND_EVENT_EMIT_BROADCASTING", {
                    cmd: "rleave",
                    user: camrin.id
                  });
                  for (var kaiylee = 1; kaiylee < 8; kaiylee++) {
                    if (PeerRoom[UserInfo[camrin.id].idroom][kaiylee].id == camrin.id) {
                      PeerRoom[UserInfo[camrin.id].idroom][kaiylee].id = "";
                      PeerRoom[UserInfo[camrin.id].idroom][kaiylee].ev = false;
                      PeerRoom[UserInfo[camrin.id].idroom][kaiylee].us = {};
                    }
                  }
                }
              }
              if (GetPower(UserInfo[camrin.id].power).stealth && UserInfo[camrin.id].stealth) {} else {
                camrin.to(UserInfo[camrin.id].idroom).emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "msg",
                  data: {
                    bg: "none",
                    copic: "none",
                    class: "hmsg",
                    id: UserInfo[camrin.id].id,
                    topic: UserInfo[camrin.id].topic,
                    msg: "هذا المستخدم انتقل الى<div class=\"fl fa fa-sign-in btn btn-primary dots roomh border corner\" style=\"padding:1px;max-width:180px;min-width:60px;\" onclick=\"Send_Rjoin('" + GetRoomList(shardey.data.id).id + "')\">" + GetRoomList(shardey.data.id).topic + "</div>",
                    roomid: UserInfo[camrin.id].idroom,
                    pic: UserInfo[camrin.id].pic,
                    uid: camrin.id
                  }
                });
                camrin.emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "msg",
                  data: {
                    bg: "none",
                    copic: "none",
                    class: "hmsg",
                    id: UserInfo[camrin.id].id,
                    topic: UserInfo[camrin.id].topic,
                    msg: "هذا المستخدم انتقل الى<div class=\"fl fa fa-sign-in btn btn-primary dots roomh border corner\" style=\"padding:1px;max-width:180px;min-width:60px;\" onclick=\"Send_Rjoin('" + GetRoomList(shardey.data.id).id + "')\">" + GetRoomList(shardey.data.id).topic + "</div>",
                    roomid: UserInfo[camrin.id].idroom,
                    pic: UserInfo[camrin.id].pic,
                    uid: camrin.id
                  }
                });
                io.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "msg",
                  data: {
                    bg: "none",
                    copic: "none",
                    class: "hmsg",
                    id: UserInfo[camrin.id].id,
                    topic: UserInfo[camrin.id].topic,
                    msg: " هذا المستخدم قد دخل الغرفة<div class=\"fl fa fa-sign-in btn btn-primary dots roomh border corner\" style=\"padding:1px;max-width:180px;min-width:60px;\" onclick=\"Send_Rjoin('" + GetRoomList(shardey.data.id).id + "')\">" + GetRoomList(shardey.data.id).topic + "</div>",
                    roomid: shardey.data.id,
                    pic: UserInfo[camrin.id].pic,
                    uid: camrin.id
                  }
                });
              }
              if (GetRoomList(shardey.data.id).welcome) {
                camrin.emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "msg",
                  data: {
                    bg: "none",
                    copic: "none",
                    mcol: "#000",
                    ucol: "#ff0000",
                    id: GetRoomList(shardey.data.id).id,
                    topic: GetRoomList(shardey.data.id).topic,
                    msg: ReplaceEktisar(GetRoomList(shardey.data.id).welcome),
                    pic: GetRoomList(shardey.data.id).pic
                  }
                });
              }
              if (UserInfo[camrin.id].idroom) {
                camrin.leave(UserInfo[camrin.id].idroom);
              }
              setTimeout(() => {
                if (UserInfo[camrin.id]) {
                  UserInfo[camrin.id].idroom = shardey.data.id;
                }
              }, 500);
              const nadaly = OnlineUser.findIndex(beauden => beauden.id == camrin.id);
              if (nadaly != -1) {
                OnlineUser[nadaly].roomid = shardey.data.id;
              }
              camrin.join(shardey.data.id);
              io.emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "ur",
                data: [camrin.id, shardey.data.id]
              });
              if (GetRoomList(shardey.data.id).broadcast) {
                io.to(shardey.data.id).emit("SEND_EVENT_EMIT_BROADCASTING", {
                  cmd: "rjoin",
                  user: camrin.id
                });
                camrin.emit("SEND_EVENT_EMIT_BROADCASTING", {
                  cmd: "all",
                  room: shardey.data.id,
                  data: PeerRoom[shardey.data.id]
                });
              }
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_ACTION") {
          if (typeof shardey.data.id == "string") {
            if (UserInfo[camrin.id] && UserInfo[shardey.data.id]) {
              if (shardey.data.cmd == "like") {
                const xeno = UserInfo[camrin.id].islike.findIndex(masonjames => masonjames == shardey.data.id);
                if (xeno != -1) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "يمكنك ارسال إعجاب مره واحده في الدقيقه",
                    user: ""
                  });
                  return;
                }
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "إعجاب",
                  force: 1,
                  msg: "حصلت على إعجاب <i class=\"fa fa-heart\" style=\"color:red;\"></i>",
                  user: camrin.id
                });
                const zakhi = OnlineUser.findIndex(coit => coit.id == shardey.data.id);
                if (zakhi != -1) {
                  OnlineUser[zakhi].rep += 1;
                  UserInfo[shardey.data.id].rep += 1;
                  UserInfo[camrin.id].islike.push(shardey.data.id);
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "u^",
                    data: OnlineUser[zakhi]
                  });
                }
                setTimeout(function () {
                  if (UserInfo[camrin.id]) {
                    UserInfo[camrin.id].islike.splice(UserInfo[camrin.id].islike.findIndex(jann => jann == shardey.data.id), 1);
                  }
                }, Config.timeLike * 60000);
              } else if (shardey.data.cmd == "kick") {
                if (!GetPower(UserInfo[camrin.id].power).kick) {
                  return;
                } else if (GetPower(UserInfo[shardey.data.id].power).rank > GetPower(UserInfo[camrin.id].power).rank) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذا المستخدم اعلى منك رتبة",
                    user: ""
                  });
                  return;
                }
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "",
                  force: 1,
                  msg: "تم طردك من الدردشة",
                  user: ""
                });
                MessagesList({
                  state: "LogsMsg",
                  bg: "none",
                  copic: "none",
                  class: "hmsg",
                  id: shardey.data.id,
                  topic: UserInfo[shardey.data.id].topic,
                  msg: "( تم طرد هذا المستخدم )",
                  idroom: UserInfo[shardey.data.id].idroom,
                  pic: UserInfo[shardey.data.id].pic
                });
                UserInfo[shardey.data.id].ismsg = true;
                SaveStats({
                  state: "طرد",
                  topic: UserInfo[camrin.id].topic,
                  ip: UserInfo[camrin.id].ip,
                  username: UserInfo[shardey.data.id].topic,
                  room: UserInfo[shardey.data.id].idroom ? GetRoomList(UserInfo[shardey.data.id].idroom).topic : "out room",
                  time: new Date().getTime()
                });
                UserDisconnect({
                  id: shardey.data.id,
                  state: 2
                });
                io.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "ev",
                  data: "window.onbeforeunload = null; location.href=\"/\";"
                });
              } else if (shardey.data.cmd == "sendVoice") {
                if (typeof shardey.data.voice != "object") {
                  return;
                } else if (UserInfo[shardey.data.id].offline) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "المستخدم غير متصل بالانترنت في الوقت الحالي",
                    user: ""
                  });
                  return;
                }
                let fedrick = stringGen(20) + ".wav";
                fs.writeFileSync("uploads/recorder/" + fedrick, shardey.data.voice, "utf8");
                setTimeout(function () {
                  camrin.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "pmf",
                    data: {
                      file: "/recorder/" + fedrick,
                      id: shardey.data.id
                    }
                  });
                }, 1000);
              } else if (shardey.data.cmd == "ban") {
                if (typeof shardey.data.reponse != "string") {
                  return;
                } else if (!GetPower(UserInfo[camrin.id].power).ban) {
                  return;
                } else if (GetPower(UserInfo[shardey.data.id].power).rank > GetPower(UserInfo[camrin.id].power).rank) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذا المستخدم اعلى منك رتبة",
                    user: ""
                  });
                  return;
                }
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "",
                  force: 1,
                  msg: "تم حظرك من الدردشة",
                  user: ""
                });
                MessagesList({
                  state: "LogsMsg",
                  bg: "none",
                  copic: "none",
                  class: "hmsg",
                  id: shardey.data.id,
                  topic: UserInfo[shardey.data.id].topic,
                  msg: "( تم حظر هذا المستخدم )",
                  idroom: UserInfo[shardey.data.id].idroom,
                  pic: UserInfo[shardey.data.id].pic
                });
                UserInfo[shardey.data.id].ismsg = true;
                BandUser({
                  name_band: UserInfo[shardey.data.id].username,
                  logs: "باند",
                  type: " من قبل " + UserInfo[camrin.id].username,
                  reponse: shardey.data.reponse || "لا يوجد سبب",
                  device: UserInfo[shardey.data.id].device,
                  username: UserInfo[shardey.data.id].username,
                  ip: UserInfo[shardey.data.id].ip,
                  country: "",
                  topic: UserInfo[camrin.id].topic,
                  myuser: UserInfo[camrin.id].username,
                  myip: UserInfo[camrin.id].ip
                });
                UserDisconnect({
                  id: shardey.data.id,
                  state: 2
                });
                io.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "ev",
                  data: "window.onbeforeunload = null; location.href=\"/\";"
                });
              } else if (shardey.data.cmd == "meiut") {
                if (!GetPower(UserInfo[camrin.id].power).meiut) {
                  return;
                } else if (GetPower(UserInfo[shardey.data.id].power).rank > GetPower(UserInfo[camrin.id].power).rank) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذا المستخدم اعلى منك رتبة",
                    user: ""
                  });
                  return;
                }
                if (UserInfo[shardey.data.id].ismuted) {
                  UserInfo[shardey.data.id].ismuted = false;
                } else {
                  UserInfo[shardey.data.id].ismuted = true;
                }
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "",
                  force: 1,
                  msg: UserInfo[shardey.data.id].ismuted ? "تم منعك من الحديث في الدردشة" : "تم السماح لك بالحديث في الدردشة",
                  user: ""
                });
                const cianah = OnlineUser.findIndex(katalyna => katalyna.id == shardey.data.id);
                if (cianah != -1) {
                  OnlineUser[cianah].meiut = UserInfo[shardey.data.id].ismuted;
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "u^",
                    data: OnlineUser[cianah]
                  });
                  UserMuted.push(UserInfo[shardey.data.id].device);
                  if (UserInfo[shardey.data.id].uid) {
                    UsersRepo.updateBy({
                      state: "updateMute",
                      muted: UserInfo[shardey.data.id].ismuted,
                      uid: UserInfo[shardey.data.id].uid
                    });
                  }
                }
                if (UserInfo[shardey.data.id].ismuted == false) {
                  UserMuted.splice(UserMuted.findIndex(ronnasia => ronnasia == UserInfo[shardey.data.id].device), 1);
                }
                SaveStats({
                  state: UserInfo[shardey.data.id].ismuted ? "إلغاء الإسكات" : "إسكات",
                  topic: UserInfo[camrin.id].topic,
                  ip: UserInfo[camrin.id].ip,
                  username: UserInfo[shardey.data.id].topic,
                  room: UserInfo[shardey.data.id].idroom ? GetRoomList(UserInfo[shardey.data.id].idroom).topic : "out room",
                  time: new Date().getTime()
                });
                camrin.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "muted",
                  data: {
                    id: shardey.data.id,
                    lid: UserInfo[shardey.data.id].lid,
                    uid: shardey.data.id,
                    ism: UserInfo[shardey.data.id].ismuted,
                    topic: UserInfo[shardey.data.id].topic
                  }
                });
              } else if (shardey.data.cmd == "meiutbc") {
                if (!GetPower(UserInfo[camrin.id].power).meiut) {
                  return;
                } else if (GetPower(UserInfo[shardey.data.id].power).rank > GetPower(UserInfo[camrin.id].power).rank) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذا المستخدم اعلى منك رتبة",
                    user: ""
                  });
                  return;
                }
                if (UserInfo[shardey.data.id].ismutedbc) {
                  UserInfo[shardey.data.id].ismutedbc = false;
                } else {
                  UserInfo[shardey.data.id].ismutedbc = true;
                }
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "",
                  force: 1,
                  msg: UserInfo[shardey.data.id].ismutedbc ? "تم منعك من الحديث في الحائط" : "تم السماح لك بالحديث في الحائط",
                  user: ""
                });
                const kaylle = OnlineUser.findIndex(uraina => uraina.id == shardey.data.id);
                if (kaylle != -1) {
                  OnlineUser[kaylle].meiutbc = UserInfo[shardey.data.id].ismutedbc;
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "u^",
                    data: OnlineUser[kaylle]
                  });
                }
                if (UserInfo[shardey.data.id].ismutedbc == false) {
                  const searcy = Bandbc.findIndex(cadi => cadi == UserInfo[shardey.data.id].device);
                  if (searcy != -1) {
                    Bandbc.splice(searcy, 1);
                  }
                } else {
                  Bandbc.push(UserInfo[shardey.data.id].device);
                }
                SaveStats({
                  state: UserInfo[shardey.data.id].ismutedbc ? "إلغاء إسكات الحائط" : "إسكات حائط",
                  topic: UserInfo[camrin.id].topic,
                  ip: UserInfo[camrin.id].ip,
                  username: UserInfo[shardey.data.id].topic,
                  room: UserInfo[shardey.data.id].idroom ? GetRoomList(UserInfo[shardey.data.id].idroom).topic : "out room",
                  time: new Date().getTime()
                });
                camrin.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "mutedbc",
                  data: {
                    ism: UserInfo[shardey.data.id].ismutedbc
                  }
                });
              } else if (shardey.data.cmd == "delpic") {
                if (!GetPower(UserInfo[camrin.id].power).delpic) {
                  return;
                } else if (GetPower(UserInfo[shardey.data.id].power).rank > GetPower(UserInfo[camrin.id].power).rank) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذا المستخدم اعلى منك رتبة",
                    user: ""
                  });
                  return;
                }
                const arzoyi = getRandomInt(1, 100);
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "",
                  force: 1,
                  msg: "تم حذف صورتك",
                  user: ""
                });
                SaveStats({
                  state: "حذف صورة",
                  topic: UserInfo[camrin.id].topic,
                  ip: UserInfo[camrin.id].ip,
                  username: UserInfo[shardey.data.id].topic,
                  room: UserInfo[shardey.data.id].idroom ? GetRoomList(UserInfo[shardey.data.id].idroom).topic : "out room",
                  time: new Date().getTime()
                });
                const yusrah = OnlineUser.findIndex(persaus => persaus.id == shardey.data.id);
                if (yusrah != -1) {
                  UserInfo[shardey.data.id].pic = "/site/pic.png?z" + arzoyi;
                  OnlineUser[yusrah].pic = "/site/pic.png?z" + arzoyi;
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "u^",
                    data: OnlineUser[yusrah]
                  });
                  if (UserInfo[shardey.data.id].uid) {
                    UsersRepo.updateBy({
                      state: "updatePic",
                      uid: UserInfo[shardey.data.id].uid,
                      pic: "/site/pic.png?z" + arzoyi
                    });
                  }
                }
              } else if (shardey.data.cmd == "setLikes") {
                if (typeof shardey.data.likes != "number") {
                  return;
                } else if (!GetPower(UserInfo[camrin.id].power).ulike) {
                  return;
                } else if (GetPower(UserInfo[shardey.data.id].power).rank > GetPower(UserInfo[camrin.id].power).rank) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذا المستخدم اعلى منك رتبة",
                    user: ""
                  });
                  return;
                } else if (shardey.data.likes > 9223372036854776000) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "الحد الاقصى للايكات 9223372036854775806",
                    user: ""
                  });
                  return;
                }
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "",
                  force: 1,
                  msg: " تم تغير إعجاباتك الى ↵ " + shardey.data.likes,
                  user: camrin.id
                });
                SaveStats({
                  state: "تعديل اعجابات",
                  topic: UserInfo[camrin.id].topic,
                  ip: UserInfo[camrin.id].ip,
                  username: UserInfo[shardey.data.id].topic,
                  room: UserInfo[shardey.data.id].idroom ? GetRoomList(UserInfo[shardey.data.id].idroom).topic : "out room",
                  time: new Date().getTime()
                });
                const makaley = OnlineUser.findIndex(alquan => alquan.id == shardey.data.id);
                if (makaley != -1) {
                  UserInfo[shardey.data.id].rep = shardey.data.likes;
                  OnlineUser[makaley].rep = shardey.data.likes;
                  UsersRepo.updateBy({
                    state: "updateRep",
                    rep: shardey.data.likes,
                    uid: UserInfo[shardey.data.id].uid
                  });
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "u^",
                    data: OnlineUser[makaley]
                  });
                }
              } else if (shardey.data.cmd == "setEvaluation") {
                if (typeof shardey.data.eva != "number") {
                  return;
                } else if (GetPower(UserInfo[shardey.data.id].power).rank > GetPower(UserInfo[camrin.id].power).rank) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذا المستخدم اعلى منك رتبة",
                    user: ""
                  });
                  return;
                } else if (shardey.data.eva > 50000) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "الحد الاقصى للنقاط 50000",
                    user: ""
                  });
                  return;
                }
                if (UserInfo[camrin.id].power == "gochat" || UserInfo[camrin.id].power == "Hide" || UserInfo[camrin.id].power == "chatmaster") {
                  aiva({
                    id: shardey.data.id,
                    state: "to",
                    topic: "",
                    force: 1,
                    msg: " تم تغير نقاط الى ↵ " + shardey.data.eva,
                    user: camrin.id
                  });
                  SaveStats({
                    state: "تعديل نقاط",
                    topic: UserInfo[camrin.id].topic,
                    ip: UserInfo[camrin.id].ip,
                    username: UserInfo[shardey.data.id].topic,
                    room: UserInfo[shardey.data.id].idroom ? GetRoomList(UserInfo[shardey.data.id].idroom).topic : "out room",
                    time: new Date().getTime()
                  });
                  const maesynn = OnlineUser.findIndex(wahnetta => wahnetta.id == shardey.data.id);
                  if (maesynn != -1) {
                    UserInfo[shardey.data.id].evaluation = shardey.data.eva;
                    OnlineUser[maesynn].evaluation = shardey.data.eva;
                    io.emit("SEND_EVENT_EMIT_SERVER", {
                      cmd: "u^",
                      data: OnlineUser[maesynn]
                    });
                    if (UserInfo[shardey.data.id].uid) {
                      UsersRepo.updateBy({
                        state: "updateLike",
                        evaluation: shardey.data.eva,
                        uid: UserInfo[shardey.data.id].uid
                      });
                    }
                  }
                }
              } else if (shardey.data.cmd == "setpower") {
                if (!GetPower(UserInfo[camrin.id].power).setpower) {
                  return;
                } else if (GetPower(UserInfo[shardey.data.id].power).rank > GetPower(UserInfo[camrin.id].power).rank) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذا المستخدم أعلى منك رتبة",
                    user: ""
                  });
                  return;
                } else if (shardey.data.id == camrin.id) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "لا يمكنك ترقية نفسك",
                    user: ""
                  });
                  return;
                }
                if (UserInfo[shardey.data.id].power) {
                  if (UserInfo[shardey.data.id].uid && shardey.data.power < UserInfo[shardey.data.id].power) {
                    SubRepo.update({
                      sub: shardey.data.power,
                      timefinish: addDays(shardey.data.days || 0),
                      timestart: new Date().getTime().toFixed(),
                      timeis: shardey.data.days || 0,
                      topic: UserInfo[shardey.data.id].topic,
                      username: UserInfo[shardey.data.id].username
                    });
                  }
                  if (!shardey.data.power) {
                    SubRepo.deleted(UserInfo[shardey.data.id].username);
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "تم تنزيل رتبة المستخدم",
                      user: ""
                    });
                    aiva({
                      id: shardey.data.id,
                      state: "to",
                      topic: "",
                      force: 1,
                      msg: "تم تنزيل رتبتك",
                      user: ""
                    });
                  } else {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "تم ترقية المستخدم الى 》 " + shardey.data.power,
                      user: ""
                    });
                    aiva({
                      id: shardey.data.id,
                      state: "to",
                      topic: "",
                      force: 1,
                      msg: "اصبحت ترقيتك 》 " + shardey.data.power,
                      user: ""
                    });
                  }
                } else {
                  if (UserInfo[shardey.data.id].uid) {
                    SubRepo.create({
                      sub: shardey.data.power,
                      topic: UserInfo[shardey.data.id].username,
                      username: UserInfo[shardey.data.id].username,
                      timefinish: addDays(shardey.data.days || 0),
                      timestart: new Date().getTime().toFixed(),
                      timeis: shardey.data.days || 0
                    });
                  }
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "تم ترقية المستخدم الى 》 " + shardey.data.power,
                    user: ""
                  });
                  aiva({
                    id: shardey.data.id,
                    state: "to",
                    topic: "",
                    force: 1,
                    msg: "اصبحت ترقيتك 》 " + shardey.data.power,
                    user: ""
                  });
                }
                const lelie = ShowPowers.findIndex(aribelle => aribelle.name == shardey.data.power);
                if (lelie != -1) {
                  camrin.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "power",
                    data: ShowPowers[lelie]
                  });
                } else {
                  camrin.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "power",
                    data: Config.PowerNon
                  });
                }
                SaveStats({
                  state: "ترقية",
                  topic: UserInfo[camrin.id].username,
                  ip: UserInfo[camrin.id].ip,
                  username: UserInfo[shardey.data.id].topic + "[" + shardey.data.power + "]",
                  room: shardey.data.power,
                  time: new Date().getTime()
                });
                const treshia = OnlineUser.findIndex(vibiana => vibiana.id == shardey.data.id);
                if (treshia != -1) {
                  UserInfo[shardey.data.id].power = shardey.data.power;
                  OnlineUser[treshia].power = shardey.data.power;
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "u^",
                    data: OnlineUser[treshia]
                  });
                  if (UserInfo[shardey.data.id].uid) {
                    UsersRepo.updateBy({
                      state: "updatePower",
                      uid: UserInfo[shardey.data.id].uid,
                      power: shardey.data.power.split("<").join("&#x3C;")
                    });
                  }
                }
              } else if (shardey.data.cmd == "setmsg") {
                if (typeof shardey.data.msg != "string") {
                  return;
                } else if (!GetPower(UserInfo[camrin.id].power).edituser) {
                  return;
                } else if (GetPower(UserInfo[shardey.data.id].power).rank > GetPower(UserInfo[camrin.id].power).rank) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذا المستخدم اعلى منك رتبة",
                    user: ""
                  });
                  return;
                } else if (shardey.data.msg.length > 240) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "لا يجب ان تتجاوز الحاله 240 حرفا",
                    user: ""
                  });
                  return;
                }
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "",
                  force: 1,
                  msg: "تم تغيير حالتك",
                  user: ""
                });
                SaveStats({
                  state: "تعديل حاله",
                  topic: UserInfo[camrin.id].topic,
                  ip: UserInfo[camrin.id].ip,
                  username: UserInfo[shardey.data.id].topic,
                  room: UserInfo[shardey.data.id].idroom ? GetRoomList(UserInfo[shardey.data.id].idroom).topic : "out room",
                  time: new Date().getTime()
                });
                const annalou = OnlineUser.findIndex(caridee => caridee.id == shardey.data.id);
                if (annalou != -1) {
                  UserInfo[shardey.data.id].msg = ReplaceEktisar(shardey.data.msg);
                  OnlineUser[annalou].msg = ReplaceEktisar(shardey.data.msg);
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "u^",
                    data: OnlineUser[annalou]
                  });
                  if (UserInfo[shardey.data.id].uid) {
                    UsersRepo.updateBy({
                      state: "updateMsg",
                      uid: UserInfo[shardey.data.id].uid,
                      msg: ReplaceEktisar(shardey.data.msg)
                    });
                  }
                }
              } else if (shardey.data.cmd == "setyou") {
                if (typeof shardey.data.youtube != "string") {
                  return;
                } else if (!GetPower(UserInfo[camrin.id].power).edituser) {
                  return;
                } else if (GetPower(UserInfo[shardey.data.id].power).rank > GetPower(UserInfo[camrin.id].power).rank) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذا المستخدم اعلى منك رتبة",
                    user: ""
                  });
                  return;
                }
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "",
                  force: 1,
                  msg: "تم تغيير رابط اليوتيوب",
                  user: ""
                });
                SaveStats({
                  state: "تعديل رابط يوتيوب",
                  topic: UserInfo[camrin.id].topic,
                  ip: UserInfo[camrin.id].ip,
                  username: UserInfo[shardey.data.id].topic,
                  room: UserInfo[shardey.data.id].idroom ? GetRoomList(UserInfo[shardey.data.id].idroom).topic : "out room",
                  time: new Date().getTime()
                });
                const leellen = OnlineUser.findIndex(damiah => damiah.id == shardey.data.id);
                if (leellen != -1) {
                  UserInfo[shardey.data.id].youtube = ReplaceEktisar(shardey.data.youtube);
                  OnlineUser[leellen].youtube = ReplaceEktisar(shardey.data.youtube);
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "u^",
                    data: OnlineUser[leellen]
                  });
                  if (UserInfo[shardey.data.id].uid) {
                    UsersRepo.updateBy({
                      state: "updateYoutube",
                      uid: UserInfo[shardey.data.id].uid,
                      youtube: ReplaceEktisar(shardey.data.youtube)
                    });
                  }
                }
              } else if (shardey.data.cmd == "unick") {
                if (typeof shardey.data.nick != "string") {
                  return;
                } else if (!GetPower(UserInfo[camrin.id].power).unick) {
                  return;
                } else if (GetPower(UserInfo[shardey.data.id].power).rank > GetPower(UserInfo[camrin.id].power).rank) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذا المستخدم اعلى منك رتبة",
                    user: ""
                  });
                  return;
                } else if (shardey.data.nick.length < 2 && shardey.data.nick.length > 30) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "لا يجب ان تكون الزخرفة اكثر من 30 حرف او اقل من 2 حرف",
                    user: ""
                  });
                  return;
                } else if (isNaN(shardey.data.nick) == false || !shardey.data.nick.trim()) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "الرجاء التاكد من الزخرفة",
                    user: ""
                  });
                  return;
                }
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "",
                  force: 1,
                  msg: "تم تغيير زخرفتك الى > " + shardey.data.nick,
                  user: ""
                });
                SaveStats({
                  state: "تعديل زخرفة",
                  topic: UserInfo[camrin.id].topic,
                  ip: UserInfo[camrin.id].ip,
                  username: UserInfo[shardey.data.id].topic,
                  room: shardey.data.nick.split("<").join("&#x3C;"),
                  time: new Date().getTime()
                });
                const jojuan = OnlineUser.findIndex(zera => zera.id == shardey.data.id);
                if (jojuan != -1) {
                  UserInfo[shardey.data.id].topic = shardey.data.nick.split("<").join("&#x3C;");
                  OnlineUser[jojuan].topic = shardey.data.nick.split("<").join("&#x3C;");
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "u^",
                    data: OnlineUser[jojuan]
                  });
                  if (UserInfo[shardey.data.id].uid) {
                    UsersRepo.updateBy({
                      state: "updateName",
                      uid: UserInfo[shardey.data.id].uid,
                      topic: shardey.data.nick.split("<").join("&#x3C;")
                    });
                  }
                }
              } else if (shardey.data.cmd == "bnr") {
                if (!GetPower(UserInfo[camrin.id].power).ureport) {
                  return;
                }
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "",
                  force: 1,
                  msg: shardey.data.bnr ? "بنر <img src=/sico/" + shardey.data.bnr + ">" : "تم إزالة البنر",
                  user: camrin.id
                });
                SaveStats({
                  state: shardey.data.bnr ? "إعطاء بنر " : "إزالة بنر",
                  topic: UserInfo[camrin.id].topic,
                  ip: UserInfo[camrin.id].ip,
                  username: UserInfo[shardey.data.id].topic,
                  room: "",
                  time: new Date().getTime()
                });
                const evelise = OnlineUser.findIndex(karre => karre.id == shardey.data.id);
                if (evelise != -1) {
                  UserInfo[shardey.data.id].ico = shardey.data.bnr ? "/sico/" + shardey.data.bnr : "";
                  OnlineUser[evelise].ico = shardey.data.bnr ? "/sico/" + shardey.data.bnr : "";
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "u^",
                    data: OnlineUser[evelise]
                  });
                  if (UserInfo[shardey.data.id].uid) {
                    UsersRepo.updateBy({
                      state: "updateIco",
                      ico: shardey.data.bnr ? "/sico/" + shardey.data.bnr : "",
                      uid: UserInfo[shardey.data.id].uid
                    });
                  }
                }
              } else if (shardey.data.cmd == "gift") {
                if (typeof shardey.data.gift != "string") {
                  return;
                } else if (!GetPower(UserInfo[camrin.id].power).upgrades) {
                  return;
                } else if (UserInfo[shardey.data.id].power != "") {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "لا يمكنك ارسال هديه للسوبر",
                    user: ""
                  });
                  return;
                }
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "",
                  force: 1,
                  msg: shardey.data.gift ? "هديه <img src=/dro3/" + shardey.data.gift + ">" : "تم إزالة الهدية",
                  user: camrin.id
                });
                SaveStats({
                  state: shardey.data.gift ? "إعطاء هديه " : "إزالة الهدية",
                  topic: UserInfo[camrin.id].topic,
                  ip: UserInfo[camrin.id].ip,
                  username: UserInfo[shardey.data.id].topic,
                  room: "",
                  time: new Date().getTime()
                });
                const kodiak = OnlineUser.findIndex(jimette => jimette.id == shardey.data.id);
                if (kodiak != -1) {
                  UserInfo[shardey.data.id].ico = shardey.data.gift ? "/dro3/" + shardey.data.gift : "";
                  OnlineUser[kodiak].ico = shardey.data.gift ? "/dro3/" + shardey.data.gift : "";
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "u^",
                    data: OnlineUser[kodiak]
                  });
                  if (UserInfo[shardey.data.id].uid) {
                    UsersRepo.updateBy({
                      state: "updateIco",
                      ico: shardey.data.gift ? "/dro3/" + shardey.data.gift : "",
                      uid: UserInfo[shardey.data.id].uid
                    });
                  }
                  // إرسال تنبيه للجميع عند إعطاء هدية
                  const senderName = UserInfo[camrin.id] && UserInfo[camrin.id].topic ? UserInfo[camrin.id].topic : camrin.id;
                  const receiverName = UserInfo[shardey.data.id] && UserInfo[shardey.data.id].topic ? UserInfo[shardey.data.id].topic : shardey.data.id;
                  const allNames = OnlineUser.map(u => u.topic || u.nick || u.id).join('، ');
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "gift_alert",
                    data: {
                      msg: `قام ${senderName} بإرسال هدية إلى ${receiverName}`,
                      allNames: allNames
                    }
                  });
                }
              } else if (shardey.data.cmd == "rinvite") {
                if (typeof shardey.data.rid != "string") {
                  return;
                } else if (!GetPower(UserInfo[camrin.id].power).loveu) {
                  return;
                } else if (GetPower(UserInfo[shardey.data.id].power).rank > GetPower(UserInfo[camrin.id].power).rank) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذا المستخدم اعلى منك رتبة",
                    user: ""
                  });
                  return;
                } else if (shardey.data.id == camrin.id) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "لا يمكنك نقل نفسك",
                    user: ""
                  });
                  return;
                } else if (GetRoomList(shardey.data.rid).needpass) {
                  if (GetRoomList(shardey.data.rid).pass != shardey.data.pwd) {
                    aiva({
                      state: "me",
                      topic: "",
                      force: 1,
                      msg: "الرقم السري لدخول الغرفة خاطئ",
                      user: ""
                    });
                    return;
                  }
                }
                SaveStats({
                  state: "نقل إلى غرفة",
                  topic: UserInfo[camrin.id].topic,
                  ip: UserInfo[camrin.id].ip,
                  username: UserInfo[shardey.data.id].topic,
                  room: GetRoomList(shardey.data.rid).topic,
                  time: new Date().getTime()
                });
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "",
                  force: 1,
                  msg: " تم نقلك الى  " + GetRoomList(shardey.data.rid).topic,
                  user: ""
                });
                camrin.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "rjoinad",
                  data: {
                    rid: shardey.data.rid,
                    pwd: shardey.data.pwd
                  }
                });
              } else if (shardey.data.cmd == "roomkick") {
                if (!GetPower(UserInfo[camrin.id].power).kick) {
                  return;
                } else if (GetPower(UserInfo[shardey.data.id].power).rank > GetPower(UserInfo[camrin.id].power).rank) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذا المستخدم اعلى منك رتبة",
                    user: ""
                  });
                  return;
                }
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "",
                  force: 1,
                  msg: "تم طردك من الغرفه",
                  user: ""
                });
                MessagesList({
                  state: "LogsMsg",
                  bg: "none",
                  copic: "none",
                  class: "hmsg",
                  id: shardey.data.id,
                  topic: UserInfo[shardey.data.id].topic,
                  msg: "( هذا المستخدم تم طرده من الغرفة )",
                  idroom: UserInfo[shardey.data.id].idroom,
                  pic: UserInfo[shardey.data.id].pic
                });
                SaveStats({
                  state: "طرد من الغرفة",
                  topic: UserInfo[camrin.id].topic,
                  ip: UserInfo[camrin.id].ip,
                  username: UserInfo[shardey.data.id].topic,
                  room: UserInfo[shardey.data.id].idroom ? GetRoomList(UserInfo[shardey.data.id].idroom).topic : "out room",
                  time: new Date().getTime()
                });
                UserInfo[shardey.data.id].kiked = true;
                BandRoom.push({
                  device: UserInfo[shardey.data.id].device,
                  room: UserInfo[shardey.data.id].idroom
                });
                camrin.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "lavedon",
                  data: {}
                });
              } else if (shardey.data.cmd == "delpic") {} else if (shardey.data.cmd == "reportes") {
                if (typeof shardey.data.msg != "string") {
                  return;
                }
                if (UserInfo[camrin.id]) {
                  MesgRepo.create({
                    v: "تبليغ",
                    msg: shardey.data.msg,
                    topic: UserInfo[camrin.id].topic,
                    topic2: UserInfo[shardey.data.id].topic
                  });
                  eloni(shardey.data.msg);
                  return;
                }
              } else if (shardey.data.cmd == "not") {
                if (typeof shardey.data.msg != "string") {
                  return;
                } else if (UserInfo[camrin.id].ismuted) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "إسكات",
                    user: ""
                  });
                  return;
                } else if (UserInfo[camrin.id].rep < SiteSetting.maxlikealert) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: SiteSetting.maxlikealert + " عدد الايكات المطلوبة لارسال تنبيه ",
                    user: ""
                  });
                  return;
                }
                eloni(shardey.data.msg);
                aiva({
                  id: shardey.data.id,
                  state: "to",
                  topic: "",
                  force: GetPower(UserInfo[camrin.id].power).alert,
                  msg: ReplaceEktisar(shardey.data.msg).slice(0, SiteSetting.lengthroom),
                  user: camrin.id
                });
              }
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_ADD_ROOM") {
          if (UserInfo[camrin.id]) {
            if (typeof shardey.data.broadcast == "boolean" && typeof shardey.data.delete == "boolean" && typeof shardey.data.nohide == "boolean" && typeof shardey.data.camera == "boolean" && typeof shardey.data.pic == "string" && typeof shardey.data.topic == "string" && typeof shardey.data.welcome == "string" && typeof shardey.data.max == "number") {
              const derra = RoomsList.findIndex(darthea => darthea.topic == shardey.data.topic);
              if (Config.maxRooms < RoomsList.length) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "تم إنشاء الحد الاقصى لرومات",
                  user: ""
                });
                return;
              } else if (!GetPower(UserInfo[camrin.id].power).createroom) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "لا تملك صلاحية",
                  user: ""
                });
                return;
              } else if (shardey.data.max > 1000 || shardey.data.max < 2) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "يجب ان يكون عدداعظاء الروم لا يزيد عن 40 او اقل من 2",
                  user: ""
                });
                return;
              } else if (derra != -1) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "يوجد غرفة تحمل نفس الاسم",
                  user: ""
                });
                return;
              }
              const lamisa = stringGen(10);
              CreateRooms({
                id: lamisa,
                about: shardey.data.about ? shardey.data.about.split("<").join("&#x3C;") : "",
                user: UserInfo[camrin.id].username,
                pass: shardey.data.pass,
                color: shardey.data.color.split("<").join("&#x3C;") || "#FFFFFF",
                colorpicroom: shardey.data.colorpicroom.split("<").join("&#x3C;") || "#FFFFFF",
                colormsgroom: shardey.data.colormsgroom.split("<").join("&#x3C;") || "#FFFFFF",
                baccolor: shardey.data.baccolor.split("<").join("&#x3C;") || "#FFFFFF",
                needpass: shardey.data.pass ? true : false,
                camera: false,
                broadcast: shardey.data.broadcast,
                nohide: shardey.data.nohide,
                deleted: shardey.data.delete,
                owner: UserInfo[camrin.id].idreg,
                rmli: shardey.data.like,
                topic: shardey.data.topic.split("<").join("&#x3C;"),
                pic: shardey.data.pic,
				
////////////////////////////////
				
				backroom: shardey.data.backroom,
				bordroom: shardey.data.bordroom,

                welcome: shardey.data.welcome ? shardey.data.welcome.split("<").join("&#x3C;") : "",
                max: shardey.data.max,
                has: shardey.data.has
              });
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: "تم إنشاء غرفة",
                user: ""
              });
              SaveStats({
                state: "إنشاء غرفة",
                topic: UserInfo[camrin.id].topic,
                ip: UserInfo[camrin.id].ip,
                username: UserInfo[camrin.id].username,
                room: UserInfo[camrin.id].idroom ? GetRoomList(UserInfo[camrin.id].idroom).topic : "out room",
                time: new Date().getTime()
              });
            } else {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: "الرجاء التأكد من البيانات المدخولة",
                user: ""
              });
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_EDIT_ROOM") {
          if (UserInfo[camrin.id]) {
            if (typeof shardey.data.broadcast == "boolean" && typeof shardey.data.nohide == "boolean" && typeof shardey.data.camera == "boolean" && typeof shardey.data.topic == "string" && typeof shardey.data.pic == "string" && typeof shardey.data.id == "string" && typeof shardey.data.max == "number" && typeof shardey.data.has == "number") {
              if (!GetPower(UserInfo[camrin.id].power).createroom) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "لا تملك صلاحية",
                  user: ""
                });
                return;
              } else if (shardey.data.max > 1000 || shardey.data.max < 2) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "يجب ان يكون عدداعضاء الروم لا يزيد عن 40 او اقل من 2",
                  user: ""
                });
                return;
              } else if (shardey.data.has > 100 || shardey.data.has < 1) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "يجب ان يكون هاشتاق الروم لا يزيد عن 100 او اقل من 1",
                  user: ""
                });
                return;
              }
              RoomsRepo.updateBy({
                state: "updateRoom",
                topic: shardey.data.topic.split("<").join("&#x3C;"),
                broadcast: shardey.data.broadcast,
                nohide: shardey.data.nohide,
                camera: shardey.data.camera,
                pic: shardey.data.pic,
				
				///////////////
				
				backroom: shardey.data.backroom,
				backroom: shardey.data.backroom,
				
				
				
                color: shardey.data.color.split("<").join("&#x3C;") || "#FFFFFF",
                colorpicroom: shardey.data.colorpicroom.split("<").join("&#x3C;") || "#FFFFFF",
                colormsgroom: shardey.data.colormsgroom.split("<").join("&#x3C;") || "#FFFFFF",
                baccolor: shardey.data.baccolor.split("<").join("&#x3C;") || "#FFFFFF",
                about: shardey.data.about ? shardey.data.about.split("<").join("&#x3C;") : "",
                welcome: shardey.data.welcome ? shardey.data.welcome.split("<").join("&#x3C;") : "",
                pass: shardey.data.pass,
                rmli: shardey.data.like || 0,
                needpass: shardey.data.pass ? true : false,
                max: shardey.data.max,
                has: shardey.data.has,
                id: shardey.data.id
              }).then(shagun => {
                if (shagun) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "تم التعديل على الغرفة",
                    user: ""
                  });
                  SaveStats({
                    state: "تعديل غرفة",
                    topic: UserInfo[camrin.id].topic,
                    ip: UserInfo[camrin.id].ip,
                    username: UserInfo[camrin.id].username,
                    room: UserInfo[camrin.id].idroom ? GetRoomList(UserInfo[camrin.id].idroom).topic : "out room",
                    time: new Date().getTime()
                  });
                  RefreshRooms(1);
                  RoomsRepo.getBy({
                    state: "getByID",
                    id: shardey.data.id
                  }).then(camir => {
                    if (camir) {
                      io.emit("SEND_EVENT_EMIT_SERVER", {
                        cmd: "r^",
                        data: {
                          id: shardey.data.id,
                          topic: shardey.data.topic,
                          needpass: shardey.data.pass ? true : false,
                          owner: camir.owner,
                          pic: camir.pic,
						  
						  /////////////////
						  
						  backroom: camir.backroom,
						  bordroom: camir.bordroom,
						  
                          color: shardey.data.color,
                          colorpicroom: shardey.data.colorpicroom,
                          colormsgroom: shardey.data.colormsgroom,
                          baccolor: shardey.data.baccolor,
                          broadcast: shardey.data.broadcast,
                          nohide: shardey.data.nohide,
                          user: camir.user,
                          rmli: shardey.data.like || 0,
                          about: shardey.data.about,
                          welcome: shardey.data.welcome,
                          max: shardey.data.max,
                          has: shardey.data.has
                        }
                      });
                      if (camir.broadcast) {
                        io.to(shardey.data.id).emit("SEND_EVENT_EMIT_BROADCASTING", {
                          cmd: "rjoin",
                          user: camrin.id
                        });
                        io.to(shardey.data.id).emit("SEND_EVENT_EMIT_BROADCASTING", {
                          cmd: "all",
                          room: shardey.data.id,
                          data: PeerRoom[shardey.data.id]
                        });
                      }
                    }
                  });
                }
              });
            } else {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: "الرجاء التأكد من البيانات المدخولة",
                user: ""
              });
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_REMOVE_USER") {
          const aabid = OnlineUser.findIndex(shrita => shrita.id == shardey.data.id);
          if (aabid != -1) {
            io.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "u-",
              data: shardey.data.id
            });
            io.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "ur",
              data: [shardey.data.id, null]
            });
            OnlineUser.splice(aabid, 1);
            if (UserInfo[shardey.data.id]) {
              UserDisconnect({
                id: shardey.data.id,
                state: 1
              });
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_REMOVE_ROOM") {
          if (UserInfo[camrin.id]) {
            if (typeof shardey.data.id == "string") {
              if (shardey.data.id == "3ihxjl18it") {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "لا يمكنك حذف هذه الغرفة",
                  user: ""
                });
                return;
              } else if (!GetPower(UserInfo[camrin.id].power).createroom) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "لا تملك صلاحية",
                  user: ""
                });
                return;
              }
              io.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "lavedon",
                data: {}
              });
              SaveStats({
                state: "حذف غرفه",
                topic: UserInfo[camrin.id].topic,
                ip: UserInfo[camrin.id].ip,
                username: UserInfo[camrin.id].username,
                room: UserInfo[camrin.id].idroom ? GetRoomList(UserInfo[camrin.id].idroom).topic : "out room",
                time: new Date().getTime()
              });
              RoomsRepo.deleted(shardey.data.id).then(chairty => {
                if (chairty) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "تم حذف الغرفة",
                    user: ""
                  });
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "r-",
                    data: shardey.data.id
                  });
                  RefreshRooms(1);
                  MessagesList({
                    state: "LogsMsg",
                    bg: UserInfo[camrin.id].bg,
                    copic: UserInfo[camrin.id].copic,
                    class: "hmsg",
                    id: UserInfo[camrin.id].id,
                    topic: UserInfo[camrin.id].topic,
                    msg: "( تم حذف الغرفة الحاليه )",
                    idroom: shardey.data.id,
                    pic: UserInfo[camrin.id].pic
                  });
                }
              });
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_BUSY") {
          if (typeof shardey.data.busy == "boolean") {
            if (UserInfo[camrin.id]) {
              if (shardey.data.busy) {
                cadden(2);
                setTimeout(() => {
                  if (UserInfo[camrin.id]) {
                    UserInfo[camrin.id].busy = true;
                  }
                }, 500);
              } else {
                UserInfo[camrin.id].busy = false;
                cadden(0);
              }
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_PIC") {
          if (typeof shardey.data.pic == "string") {
            if (!NoTa5(shardey.data.pic)) {
              if (UserInfo[camrin.id].rep < SiteSetting.maxlikepic) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: SiteSetting.maxlikepic + " لرفع او حذف صورة يجب ان يكون عدد اللايكات",
                  user: ""
                });
                return;
              }
              fs.unlink("uploads" + UserInfo[camrin.id].pic, seibert => {
                if (seibert) {}
              });
              fs.unlink("uploads" + UserInfo[camrin.id].pic + ".jpg", kindsey => {
                if (kindsey) {}
              });
              const amarae = OnlineUser.findIndex(kayson => kayson.id == camrin.id);
              if (amarae != -1) {
                UserInfo[camrin.id].pic = shardey.data.pic;
                OnlineUser[amarae].pic = shardey.data.pic;
                io.emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "u^",
                  data: OnlineUser[amarae]
                });
                if (UserInfo[camrin.id].uid) {
                  UsersRepo.updateBy({
                    state: "updatePic",
                    uid: UserInfo[camrin.id].uid,
                    pic: shardey.data.pic
                  });
                }
              }
            }
          }
        } else if (shardey.cmd == "PROFILE_ADD_YOUTUBE") {
          if (!NoTa5(shardey.data.youtube)) {
            if (UserInfo[camrin.id].rep < SiteSetting.maxlikeyot) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: SiteSetting.maxlikeyot + "  يجب أن يكون عدد اللايكات",
                user: ""
              });
              return;
            }
            ;
            const darresha = OnlineUser.findIndex(tayla => tayla.id == camrin.id);
            if (darresha != -1) {
              OnlineUser[darresha].youtube = shardey.data.youtube;
              io.emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "u^",
                data: OnlineUser[darresha]
              });
              if (UserInfo[camrin.id].uid) {
                if (shardey.data.youtube) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "تم إظافة رابط يوتوب",
                    user: ""
                  });
                } else {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "تم إزالة رابط يوتوب",
                    user: ""
                  });
                }
                ;
                UsersRepo.updateBy({
                  state: "updateYoutube",
                  uid: UserInfo[camrin.id].uid,
                  youtube: shardey.data.youtube
                });
              }
              ;
            }
            ;
          }
          ;
        } else if (shardey.cmd == "cheangback") {
          if (typeof shardey.data != "object") {
            return;
          }
          if (!shardey.data.back) {
            return;
          }
          if (!shardey.data.num) {
            return;
          }
          if (typeof shardey.data.back != "string") {
            return;
          }
          if (typeof shardey.data.num != "number") {
            return;
          }
          if (UserInfo[camrin.id]) {
            if (shardey.data.num == 1) {
              UsersRepo.updateBck({
                back: shardey.data.back,
                idreg: UserInfo[camrin.id].idreg.split("#")[1]
              }).then(jorrin => {
                if (jorrin) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "تم تغير الخلفية بنجاح ",
                    user: ""
                  });
                }
              });
              const valek = OnlineUser.findIndex(keldyn => keldyn.id == camrin.id);
              if (valek != -1) {
                OnlineUser[valek].back = shardey.data.back;
                io.emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "u^",
                  data: OnlineUser[valek]
                });
              }
            } else if (shardey.data.num == 2) {
              UsersRepo.updateAtar({
                atar: shardey.data.back,
                idreg: UserInfo[camrin.id].idreg.split("#")[1]
              }).then(aviona => {
                if (aviona) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "تم تغير الاطار بنجاح ",
                    user: ""
                  });
                }
              });
              const traeger = OnlineUser.findIndex(leahann => leahann.id == camrin.id);
              if (traeger != -1) {
                OnlineUser[traeger].atar = shardey.data.back;
                io.emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "u^",
                  data: OnlineUser[traeger]
                });
              }
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_NO_PM") {
          if (typeof shardey.data.id == "string") {
            aiva({
              id: shardey.data.id,
              state: "to",
              topic: "",
              force: 1,
              msg: "<label class=\"fa fa-warning\">هذا المستخدم لا يقبل المحادثات الخاصه</label>",
              user: ""
            });
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_NO_NOTIFICATION") {
          if (typeof shardey.data.id == "string") {
            aiva({
              id: shardey.data.id,
              state: "to",
              topic: "",
              force: 1,
              msg: "<label class=\"fa fa-warning\">هذا المستخدم لا يقبل التنبيهات الخاصه</label>",
              user: ""
            });
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_VIEW_STORY") {
          if (UserInfo[camrin.id]) {
            if (typeof shardey.data.id != "number") {
              return;
            }
            StoryRepo.getBy({
              state: "getByID",
              id: shardey.data.id
            }).then(innocent => {
              if (innocent) {
                const kimisha = innocent.views ? JSON.parse(innocent.views) : [];
                const mariyah = kimisha.findIndex(kaede => kaede == UserInfo[camrin.id].idreg);
                if (mariyah == -1) {
                  kimisha.push(UserInfo[camrin.id].idreg);
                  StoryRepo.updateById({
                    views: JSON.stringify(kimisha),
                    id: shardey.data.id
                  });
                }
              }
            });
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_CHANGE_PASS") {
          if (typeof shardey.data.pass != "string") {
            return;
          } else if (shardey.data.pass.trim().length < 4) {
            camrin.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "removede",
              data: {}
            });
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "الرجاء التأكد من كلمة المرور",
              user: ""
            });
            return;
          }
          UsersRepo.updateBy({
            state: "updatePass",
            password: passwordHash.generate(shardey.data.pass),
            idreg: UserInfo[camrin.id].idreg.split("#")[1]
          }).then(aubri => {
            if (aubri) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: "تم تغيير كلمة المرور بنجاح",
                user: ""
              });
            }
          });
        } else if (shardey.cmd == "SEND_EVENT_EMIT_LEAVED_ROOM") {
          if (UserInfo[camrin.id]) {
            if (GetPower(UserInfo[camrin.id].power).stealth && UserInfo[camrin.id].stealth) {} else if (!UserInfo[camrin.id].kiked) {
              MessagesList({
                state: "LogsMsg",
                bg: UserInfo[camrin.id].bg,
                copic: UserInfo[camrin.id].copic,
                class: "hmsg",
                id: UserInfo[camrin.id].id,
                topic: UserInfo[camrin.id].topic,
                msg: "( هذا المستخدم غادر الغرفه )",
                idroom: UserInfo[camrin.id].idroom,
                pic: UserInfo[camrin.id].pic
              });
              UserInfo[camrin.id].kiked = false;
            }
            const idalys = OnlineUser.findIndex(hurtis => hurtis.id == camrin.id);
            if (idalys !== -1) {
              OnlineUser[idalys].roomid = null;
              io.emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "u^",
                data: OnlineUser[idalys]
              });
            }
            if (UserInfo[camrin.id].idroom) {
              if (GetRoomList(UserInfo[camrin.id].idroom).broadcast) {
                io.to(UserInfo[camrin.id].idroom).emit("SEND_EVENT_EMIT_BROADCASTING", {
                  cmd: "rleave",
                  user: camrin.id
                });
                for (var rittal = 1; rittal < 8; rittal++) {
                  if (PeerRoom[UserInfo[camrin.id].idroom][rittal].id == camrin.id) {
                    PeerRoom[UserInfo[camrin.id].idroom][rittal].id = "";
                    PeerRoom[UserInfo[camrin.id].idroom][rittal].ev = false;
                    PeerRoom[UserInfo[camrin.id].idroom][rittal].us = {};
                  }
                }
              }
            }
            camrin.leave(UserInfo[camrin.id].idroom);
            UserInfo[camrin.id].idroom = null;
            io.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "ur",
              data: [camrin.id, null]
            });
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_DEL_MSG") {
          if (UserInfo[camrin.id]) {
            if (typeof shardey.data.mi == "string" && typeof shardey.data.topic == "string") {
              if (GetPower(UserInfo[camrin.id].power).delmsg) {
                io.emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "delmsg",
                  data: shardey.data.mi
                });
                if (shardey.data.mi.length > 15) {
                  SaveStats({
                    state: "مسح إعلان",
                    topic: UserInfo[camrin.id].topic,
                    ip: UserInfo[camrin.id].ip,
                    username: shardey.data.topic,
                    room: UserInfo[camrin.id].idroom ? GetRoomList(UserInfo[camrin.id].idroom).topic : "out room",
                    time: new Date().getTime()
                  });
                } else {
                  SaveStats({
                    state: "مسح رسالة عامة",
                    topic: UserInfo[camrin.id].topic,
                    ip: UserInfo[camrin.id].ip,
                    username: shardey.data.topic,
                    room: UserInfo[camrin.id].idroom ? GetRoomList(UserInfo[camrin.id].idroom).topic : "out room",
                    time: new Date().getTime()
                  });
                }
              }
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_COMMENT_BC") {
          if (typeof shardey.data.msg != "string" && typeof shardey.data.bid != "string") {
            return;
          } else if (!shardey.data.msg.trim()) {
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: "الرجاء كتابة تعليق",
              user: ""
            });
            return;
          } else if (UserInfo[camrin.id].rep < SiteSetting.maxlikebc) {
            aiva({
              state: "me",
              topic: "",
              force: 1,
              msg: SiteSetting.maxlikebc + "عدد الايكات المطلوبة للتعليق على المنشور ",
              user: ""
            });
            return;
          }
          BarsRepo.getBy({
            state: "getByBid",
            bid: shardey.data.bid
          }).then(marsh => {
            if (marsh) {
              const frabian = marsh.bcc ? JSON.parse(marsh.bcc) : [];
              if (frabian.length > Config.MaxComment) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "تم الوصول الحد الاقصى لتعليقات",
                  user: ""
                });
                return;
              }
              const ranger = stringGen(10);
              const yehudit = {
                idc: ranger,
                id: camrin.id,
                time: new Date().getTime(),
                bid: shardey.data.bid,
                pic: UserInfo[camrin.id].pic,
                topic: UserInfo[camrin.id].topic,
                msg: shardey.data.msg.split("<").join("&#x3C;").slice(0, SiteSetting.lengthbc)
              };
              frabian.push(yehudit);
              BarsRepo.update({
                state: "updateComment",
                bid: shardey.data.bid,
                bcc: JSON.stringify(frabian)
              });
              BarsRepo.getBy({
                state: "getByBid",
                bid: shardey.data.bid
              }).then(sun => {
                if (sun) {
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "bcco",
                    data: {
                      allcooment: sun,
                      bid: shardey.data.bid,
                      bc: sun.bcc,
                      bcc: yehudit
                    }
                  });
                }
              });
              UsersRepo.getBy({
                state: "getByLid",
                lid: marsh.owner
              }).then(function (latrayvion) {
                if (latrayvion) {
                  if (UserInfo[latrayvion.id]) {
                    aiva({
                      id: latrayvion.id,
                      state: "to",
                      topic: UserInfo[camrin.id].topic,
                      force: 1,
                      msg: "هذا المستخدم قام بتعليق على منشورك في الحائط",
                      user: camrin.id
                    });
                  }
                }
              });
            }
          });
        } else if (shardey.cmd == "SEND_EVENT_EMIT_LIKE_BC") {
          if (UserInfo[camrin.id]) {
            if (typeof shardey.data.bid == "string") {
              BarsRepo.getBy({
                state: "getByBid",
                bid: shardey.data.bid
              }).then(avantika => {
                if (avantika) {
                  const salonge = avantika.likes ? JSON.parse(avantika.likes) : [];
                  var lucias = salonge.findIndex(carlitos => carlitos == UserInfo[camrin.id].idreg);
                  if (lucias == -1) {
                    salonge.push(UserInfo[camrin.id].idreg);
                    BarsRepo.update({
                      state: "updateLike",
                      bid: shardey.data.bid,
                      likes: JSON.stringify(salonge)
                    }).then(jozilyn => {
                      if (jozilyn) {
                        UsersRepo.getBy({
                          state: "getByLid",
                          lid: avantika.owner
                        }).then(function (lakeish) {
                          if (lakeish) {
                            BarsRepo.getBy({
                              state: "getByBid",
                              bid: shardey.data.bid
                            }).then(tarralyn => {
                              if (tarralyn) {
                                io.emit("SEND_EVENT_EMIT_SERVER", {
                                  cmd: "bc^",
                                  data: {
                                    bid: shardey.data.bid,
                                    likes: tarralyn.likes
                                  }
                                });
                              }
                            });
                            if (UserInfo[lakeish.id]) {}
                          }
                        });
                      }
                    });
                  }
                }
              });
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_DEL_BC") {
          if (UserInfo[camrin.id]) {
            if (typeof shardey.data.bid == "string") {
              BarsRepo.getBy({
                state: "getByBid",
                bid: shardey.data.bid
              }).then(kennyetta => {
                if (kennyetta) {
                  if (GetPower(UserInfo[camrin.id].power).delbc || kennyetta.owner == UserInfo[camrin.id].lid) {
                    SaveStats({
                      state: "حذف حائط",
                      topic: UserInfo[camrin.id].topic,
                      ip: UserInfo[camrin.id].ip,
                      username: UserInfo[camrin.id].username,
                      room: "",
                      time: new Date().getTime()
                    });
                    if (kennyetta.msg.includes("<a href=/sendfile")) {
                      fs.unlink("uploads/sendfile" + kennyetta.msg.split("sendfile")[2].replace("</a>", ""), elishia => {
                        if (elishia) {}
                      });
                    }
                    BarsRepo.deleted({
                      state: "deleteByBid",
                      bid: shardey.data.bid
                    }).then(jahliah => {
                      if (jahliah) {
                        io.emit("SEND_EVENT_EMIT_SERVER", {
                          cmd: "delbc",
                          data: {
                            bid: shardey.data.bid
                          }
                        });
                      }
                    });
                  }
                }
              });
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_BC") {
          if (UserInfo[camrin.id]) {
            if (UserInfo[camrin.id].ismutedbc) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: "إسكات",
                user: ""
              });
              return;
            } else if (UserInfo[camrin.id].rep < SiteSetting.maxlikebc) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: SiteSetting.maxlikebc + "عدد الايكات المطلوبة للنشر على الحائط ",
                user: ""
              });
              return;
            } else if (typeof shardey.data.msg != "string" || !shardey.data.msg.trim() && !shardey.data.link) {
              return;
            } else if (UserInfo[camrin.id].bar) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: " يمكنك النشر على الحائط كل  " + SiteSetting.bctime + " دقايق",
                user: ""
              });
              return;
            }
            if (shardey.data.link) {
              if (typeof shardey.data.link != "string") {
                return;
              } else if (NoTa5(shardey.data.link)) {
                return;
              }
            }
            UserInfo[camrin.id].bar = true;
            const janaa = stringGen(10);
            if (!SiteSetting.bars) {
              CreateBars({
                bg: UserInfo[camrin.id].bg,
                copic: UserInfo[camrin.id].copic,
                bid: janaa,
                owner: UserInfo[camrin.id].lid,
                mcol: UserInfo[camrin.id].mcol,
                pic: UserInfo[camrin.id].pic,
                msg: (ReplaceEktisar(shardey.data.msg.slice(0, SiteSetting.lengthbc)) ? ReplaceEktisar(shardey.data.msg.slice(0, SiteSetting.lengthbc)) : "") + (shardey.data.link ? "<br> <a href=" + shardey.data.link + " target=\"_blank\"  class=\"uplink\">" + shardey.data.link + "</a>" : ""),
                topic: UserInfo[camrin.id].topic,
                ucol: UserInfo[camrin.id].ucol,
                data: new Date().getTime().toFixed()
              });
            }
            eloni(shardey.data.msg);
            io.emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "bc",
              data: {
                numb: 1,
                bcc: JSON.stringify([]),
                likes: JSON.stringify([]),
                bg: UserInfo[camrin.id].bg,
                bid: janaa,
                uid: camrin.id,
                owner: UserInfo[camrin.id].lid,
                mcol: UserInfo[camrin.id].mcol,
                msg: (ReplaceEktisar(shardey.data.msg.slice(0, SiteSetting.lengthbc)) ? ReplaceEktisar(shardey.data.msg.slice(0, SiteSetting.lengthbc)) : "") + (shardey.data.link ? "<br> <a href=" + shardey.data.link + " target=\"_blank\"  class=\"uplink\">" + shardey.data.link + "</a>" : ""),
                pic: UserInfo[camrin.id].pic,
                topic: UserInfo[camrin.id].topic,
                ucol: UserInfo[camrin.id].ucol
              }
            });
            UserInfo[camrin.id].evaluation += 1;
            if (UserInfo[camrin.id].evaluation == 2000 || UserInfo[camrin.id].evaluation == 4000 || UserInfo[camrin.id].evaluation == 6000 || UserInfo[camrin.id].evaluation == 8000 || UserInfo[camrin.id].evaluation == 10000 || UserInfo[camrin.id].evaluation == 12000 || UserInfo[camrin.id].evaluation == 14000 || UserInfo[camrin.id].evaluation == 16000 || UserInfo[camrin.id].evaluation == 18000 || UserInfo[camrin.id].evaluation == 20000) {
              abrial();
            }
            ;
            if (shardey.data.msg.includes("برب") && BotBC.start && BotBC.isbot) {
              const payzleigh = BotBC.player.findIndex(kristyne => kristyne.topic == UserInfo[camrin.id].topic);
              if (payzleigh != -1) {
                BotBC.player[payzleigh].point += 1;
                io.emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "bc",
                  data: {
                    numb: 1,
                    bcc: JSON.stringify([]),
                    likes: JSON.stringify([]),
                    bg: "#fff",
                    mcol: "#9c7fcf",
                    msg: "<b>" + BotBC.player[payzleigh].topic + "<br><span style='color:#e53f3f'>" + BotBC.player[payzleigh].point + " عدد النقاط </span></b>",
                    pic: "imgs/bootbrb.png",
                    topic: "بوت مسابقات برب",
                    ucol: "#7a2fff"
                  }
                });
                if (BotBC.player[payzleigh].point == BotBC.nb) {
                  io.emit("SEND_EVENT_EMIT_SERVER", {
                    cmd: "bc",
                    data: {
                      numb: 1,
                      bcc: JSON.stringify([]),
                      likes: JSON.stringify([]),
                      bg: "#fff",
                      mcol: "#000",
                      msg: "<b>" + BotBC.player[payzleigh].topic + "<br><span style='color:#e53f3f'>مبروك فوز هذا المتسابق </span></b>",
                      pic: "imgs/bootbrb.png",
                      topic: "بوت مسابقات برب",
                      ucol: "#7a2fff"
                    }
                  });
                  StopBotBrb();
                } else {
                  setTimeout(() => {
                    BotBC.timestart = 0;
                    BotBC.start = false;
                  }, 2000);
                }
                ;
              } else {
                BotBC.player.push({
                  topic: UserInfo[camrin.id].topic,
                  point: 1
                });
                io.emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "bc",
                  data: {
                    numb: 1,
                    bcc: JSON.stringify([]),
                    likes: JSON.stringify([]),
                    bg: "#fff",
                    mcol: "#000",
                    msg: "<b>" + UserInfo[camrin.id].topic + "<br><span style='color:#e53f3f'>1 عدد النقاط </span></b>",
                    pic: "imgs/bootbrb.png",
                    topic: "بوت مسابقات برب",
                    ucol: "#7a2fff"
                  }
                });
                setTimeout(() => {
                  BotBC.timestart = 0;
                  BotBC.start = false;
                }, 1000);
              }
              ;
            }
            ;
            setTimeout(() => {
              if (UserInfo[camrin.id]) {
                UserInfo[camrin.id].bar = false;
              }
              ;
            }, SiteSetting.bctime * 60000);
          }
          ;
        } else if (shardey.cmd == "SEND_EVENT_EMIT_PM_DEL") {
          if (typeof shardey.data.pi == "string" && typeof shardey.data.owner == "string" && typeof shardey.data.pm == "string") {
            if (UserInfo[camrin.id]) {
              if (camrin.id == shardey.data.owner) {
                camrin.emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "delpm",
                  data: shardey.data
                });
                camrin.to(shardey.data.pm).emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "delpm",
                  data: shardey.data
                });
              }
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_PM") {
          if (typeof shardey.data.id == "string" && typeof shardey.data.msg == "string") {
            if (UserInfo[shardey.data.id] && UserInfo[camrin.id]) {
              if (!shardey.data.msg.trim() && !shardey.data.link) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "الرجاء كتابة الرسالة",
                  user: ""
                });
                return;
              } else if (UserInfo[camrin.id].rep < SiteSetting.maxlikepm) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: SiteSetting.maxlikepm + " عدد الايكات المطلوبة لارسال رسالة في الخاص ",
                  user: ""
                });
                return;
              } else if (UserInfo[camrin.id].ismuted) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "إسكات",
                  user: ""
                });
                return;
              }
              if (shardey.data.link) {
                if (typeof shardey.data.link != "string") {
                  return;
                } else if (NoTa5(shardey.data.link)) {
                  return;
                }
              }
              const ellalynn = stringGen(20);
              eloni(shardey.data.msg);
              camrin.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "pm",
                data: {
                  bg: UserInfo[camrin.id].bg,
                  copic: UserInfo[camrin.id].copic,
                  mcol: UserInfo[camrin.id].mcol,
                  ucol: UserInfo[camrin.id].ucol,
                  topic: UserInfo[camrin.id].topic,
                  msg: shardey.data.msg ? ReplaceEktisar(shardey.data.msg).slice(0, SiteSetting.lengthpm) : " <a href=" + shardey.data.link + " target=\"_blank\"  class=\"uplink\">" + shardey.data.link + "</a>",
                  pm: camrin.id,
                  force: GetPower(UserInfo[camrin.id].power).forcepm,
                  pic: UserInfo[camrin.id].pic,
                  owner: camrin.id,
                  pi: ellalynn,
                  uid: camrin.id
                }
              });
              camrin.emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "pm",
                data: {
                  bg: UserInfo[camrin.id].bg,
                  copic: UserInfo[camrin.id].copic,
                  mcol: UserInfo[camrin.id].mcol,
                  ucol: UserInfo[camrin.id].ucol,
                  topic: UserInfo[camrin.id].topic,
                  msg: shardey.data.msg ? ReplaceEktisar(shardey.data.msg).slice(0, SiteSetting.lengthpm) : " <a href=" + shardey.data.link + " target=\"_blank\"  class=\"uplink\">" + shardey.data.link + "</a>",
                  pm: shardey.data.id,
                  force: GetPower(UserInfo[camrin.id].power).forcepm,
                  pic: UserInfo[camrin.id].pic,
                  owner: camrin.id,
                  pi: ellalynn,
                  uid: camrin.id
                }
              });
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_MSG") {
          if (UserInfo[camrin.id]) {
            // السماح بنشر الرسالة إذا كان فيها نص أو صورة (link)
            const hasMsg = typeof shardey.data.msg === "string" && shardey.data.msg.trim() !== "";
            const hasLink = typeof shardey.data.link === "string" && shardey.data.link.trim() !== "";
            if (!hasMsg && !hasLink) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: "الرجاء كتابة الرسالة أو إرفاق صورة",
                user: ""
              });
              return;
            } else if (UserInfo[camrin.id].ismuted) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: "إسكات",
                user: ""
              });
              return;
            } else if (UserInfo[camrin.id].rep < SiteSetting.maxlikeroom) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: SiteSetting.maxlikeroom + " عدد الايكات المطلوبة لدردشة ",
                user: ""
              });
              return;
            }
            const tyanni = stringGen(10);
            if (hasMsg) eloni(shardey.data.msg);
            if (hasMsg && shardey.data.msg.includes("@")) {
              const hoa = OnlineUser.findIndex(simiyah => simiyah.topic == shardey.data.msg.split("@")[1].split(" ")[0]);
              if (hoa != -1) {
                if (UserInfo[OnlineUser[hoa].id]) {
                  if (UserInfo[OnlineUser[hoa].id].idroom == UserInfo[camrin.id].idroom && OnlineUser[hoa].id != camrin.id) {
                    aiva({
                      id: OnlineUser[hoa].id,
                      state: "to",
                      topic: UserInfo[camrin.id].topic,
                      force: 1,
                      msg: "هذا المستخدم قام بلاشارة اليك",
                      user: camrin.id
                    });
                    io.to(OnlineUser[hoa].id).emit("SEND_EVENT_EMIT_SERVER", {
                      cmd: "vib",
                      data: {}
                    });
                  }
                }
              }
            }
            io.to(UserInfo[camrin.id].idroom).emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "msg",
              data: {
                bg: UserInfo[camrin.id].bg,
                copic: UserInfo[camrin.id].copic,
                mi: tyanni,
                reply: SiteSetting.replay ? shardey.data.reply ? {
                  id: shardey.data.reply.id,
                  msg: shardey.data.reply.msg.slice(0, SiteSetting.lengthroom),
                  topic: shardey.data.reply.topic.split("<").join("&#x3C;")
                } : null : null,
                mcol: UserInfo[camrin.id].mcol,
                uid: UserInfo[camrin.id].id,
                msg: hasMsg ? ReplaceEktisar(shardey.data.msg).slice(0, SiteSetting.lengthroom) : "",
                link: hasLink ? shardey.data.link : "",
                pic: UserInfo[camrin.id].pic,
                topic: UserInfo[camrin.id].topic,
                ucol: UserInfo[camrin.id].ucol
              }
            });
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_PPMSG") {
          if (UserInfo[camrin.id]) {
            if (typeof shardey.data.msg == "string" && typeof shardey.data.state == "string") {
              if (!GetPower(UserInfo[camrin.id].power).publicmsg) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "ليس لديك صلاحية",
                  user: ""
                });
                return;
              } else if (UserInfo[camrin.id].ismuted) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "إسكات",
                  user: ""
                });
                return;
              }
              io.emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "ppmsg",
                data: {
                  bg: UserInfo[camrin.id].bg,
                  copic: UserInfo[camrin.id].copic,
                  id: UserInfo[camrin.id].id,
                  class: shardey.data.state == "all" ? "pmsgc" : "ppmsgc",
                  mcol: UserInfo[camrin.id].mcol,
                  topic: UserInfo[camrin.id].topic,
                  msg: ReplaceEktisar(shardey.data.msg).slice(0, SiteSetting.lengthroom),
                  roomid: UserInfo[camrin.id].idroom,
                  ucol: UserInfo[camrin.id].ucol,
                  mi: stringGen(20),
                  pic: UserInfo[camrin.id].pic,
                  uid: UserInfo[camrin.id].id
                }
              });
            }
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_PROFILE") {
          if (UserInfo[camrin.id]) {
            if (typeof shardey.data.bg != "string" || typeof shardey.data.copic != "string" || typeof shardey.data.ucol != "string" || typeof shardey.data.topic != "string" || typeof shardey.data.mcol != "string" || typeof shardey.data.mscol != "string") {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: "تأكد من صحة بياناتك",
                user: ""
              });
              return;
            } else if (!shardey.data.topic.trim() && shardey.data.topic.length < 2 && shardey.data.topic.length > 30) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: "الرجاء التاكد من الزخرفة",
                user: ""
              });
              return;
            } else if (isNaN(shardey.data.topic) == false) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: "الرجاء التاكد من الزخرفة",
                user: ""
              });
              return;
            } else if (UserInfo[camrin.id].rep < SiteSetting.maxlikename) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: SiteSetting.maxlikename + " لتعديل بياناتك يجب ان يكون عدد الايكات",
                user: ""
              });
              return;
            } else if (shardey.data.msg.length > 240) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: "لا يجب ان تتجاوز الحاله 240 حرفا",
                user: ""
              });
              return;
            } else if (UserInfo[camrin.id].rep < SiteSetting.maxlikename) {
              aiva({
                state: "me",
                topic: "",
                force: 1,
                msg: SiteSetting.maxlikename + " لتعديل بياناتك يجب ان يكون عدد الايكات",
                user: ""
              });
              return;
            } else {
              UsersRepo.getBy({
                state: "getByTopic",
                topic: shardey.data.topic.trim()
              }).then(function (kasiyah) {
                if (kasiyah && kasiyah.topic != UserInfo[camrin.id].topic && UserInfo[camrin.id].topic != shardey.data.topic.trim()) {
                  aiva({
                    state: "me",
                    topic: "",
                    force: 1,
                    msg: "هذه الزخرفة مستخدمه",
                    user: ""
                  });
                  return;
                } else {
                  if (UserInfo[camrin.id]) {
                    UserInfo[camrin.id].topic = shardey.data.topic.trim().split("<").join("&#x3C;");
                    UserInfo[camrin.id].ucol = shardey.data.ucol;
                    UserInfo[camrin.id].mcol = shardey.data.mcol;
                    UserInfo[camrin.id].mscol = shardey.data.mscol;
                    UserInfo[camrin.id].copic = shardey.data.copic;
                    UserInfo[camrin.id].bg = shardey.data.bg;
                    if (UserInfo[camrin.id].uid) {
                      UsersRepo.updateBy({
                        state: "updateProfile",
                        uid: UserInfo[camrin.id].uid,
                        bg: shardey.data.bg,
                        copic: shardey.data.copic,
                        ucol: shardey.data.ucol,
                        topic: shardey.data.topic.split("<").join("&#x3C;"),
                        mcol: shardey.data.mcol,
                        mscol: shardey.data.mscol,
                        msg: ReplaceEktisar(shardey.data.msg)
                      });
                    }
                  }
                  const voncil = OnlineUser.findIndex(jahid => jahid.id == camrin.id);
                  if (voncil != -1) {
                    OnlineUser[voncil].bg = shardey.data.bg;
                    OnlineUser[voncil].copic = shardey.data.copic;
                    OnlineUser[voncil].ucol = shardey.data.ucol;
                    OnlineUser[voncil].topic = shardey.data.topic.split("<").join("&#x3C;");
                    OnlineUser[voncil].mcol = shardey.data.mcol;
                    OnlineUser[voncil].mscol = shardey.data.mscol;
                    OnlineUser[voncil].msg = ReplaceEktisar(shardey.data.msg);
                    io.emit("SEND_EVENT_EMIT_SERVER", {
                      cmd: "u^",
                      data: OnlineUser[voncil]
                    });
                  }
                }
              });
            }
          }
        } else if (shardey.cmd == "botbrb") {
          if (UserInfo[camrin.id]) {
            if (!GetPower(UserInfo[camrin.id].power).bootedit) {
              return;
            }
            ;
            if (typeof shardey.data.l != "number" && typeof shardey.data.msg != "string") {
              return;
            }
            ;
            if (shardey.data.msg == "start") {
              if (BotBC.isbot) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "بوت مسابقات برب شغال الأن",
                  user: ""
                });
                return;
              }
              ;
              BotBC.isbot = true;
              BotBC.nb = shardey.data.l == 0 ? 5 : shardey.data.l;
              io.emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "bc",
                data: {
                  numb: 1,
                  bcc: JSON.stringify([]),
                  likes: JSON.stringify([]),
                  bg: "#fff",
                  mcol: "#e53f3f",
                  msg: "تم تشغيل بوت برب",
                  pic: "imgs/bootbrb.png",
                  topic: "بوت مسابقات برب",
                  ucol: "#7a2fff"
                }
              });
              bottime = setInterval(() => {
                if (BotBC.timestart == BotBC.timestop && !BotBC.start) {
                  BotBC.start = true;
                } else {
                  if (BotBC.timestart < 3) {
                    BotBC.timestart += 1;
                    io.emit("SEND_EVENT_EMIT_SERVER", {
                      cmd: "bc",
                      data: {
                        numb: 1,
                        bcc: JSON.stringify([]),
                        likes: JSON.stringify([]),
                        bg: "#fff",
                        mcol: "#9c7fcf",
                        msg: "<b>إستعداد لبدء برب<br><span style='color:#e53f3f'>" + BotBC.timestart + "</span></b>",
                        pic: "imgs/bootbrb.png",
                        topic: "بوت مسابقات برب",
                        ucol: "#7a2fff"
                      }
                    });
                  }
                  ;
                }
                ;
              }, 1000);
            } else if (shardey.data.msg == "stop") {
              if (!BotBC.isbot) {
                aiva({
                  state: "me",
                  topic: "",
                  force: 1,
                  msg: "بوت مسابقات برب لم يبدء بعد لإيقافه",
                  user: ""
                });
                return;
              }
              ;
              StopBotBrb();
              io.emit("SEND_EVENT_EMIT_SERVER", {
                cmd: "bc",
                data: {
                  numb: 1,
                  bcc: JSON.stringify([]),
                  likes: JSON.stringify([]),
                  bg: "#fff",
                  mcol: "#9c7fcf",
                  msg: "تم إيقاف بوت برب",
                  pic: "imgs/bootbrb.png",
                  topic: "بوت مسابقات برب",
                  ucol: "#7a2fff"
                }
              });
            }
            ;
          }
          ;
        } else if (shardey.cmd == "SEND_EVENT_EMIT_TYPING") {
          if (typeof shardey.data.id == "string") {
            camrin.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "typing",
              data: camrin.id
            });
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_STOP_TYPING") {
          if (typeof shardey.data.id == "string") {
            camrin.to(shardey.data.id).emit("SEND_EVENT_EMIT_SERVER", {
              cmd: "stopTyping",
              data: camrin.id
            });
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_YOUTUBE") {
          if (typeof shardey.data.search != "string") {
            return;
          }
          if (shardey.data.search.trim()) {
            searchYoutube(shardey.data.search || "", 1).then(function (eilidh) {
              if (eilidh) {
                camrin.emit("SEND_EVENT_EMIT_SERVER", {
                  cmd: "youtube",
                  data: eilidh[0].id
                });
              }
            });
          }
        } else if (shardey.cmd == "SEND_EVENT_EMIT_LOGOUT") {
          if (UserInfo[camrin.id]) {
            if (!UserInfo[camrin.id].ismsg) {
              if (GetPower(UserInfo[camrin.id].power).stealth && UserInfo[camrin.id].stealth) {} else {
                UserInfo[camrin.id].logout = true;
                MessagesList({
                  state: "LogsMsg",
                  bg: "none",
                  copic: "none",
                  class: "hmsg",
                  id: UserInfo[camrin.id].id,
                  topic: UserInfo[camrin.id].topic,
                  msg: "( تسجيل خروج )",
                  idroom: UserInfo[camrin.id].idroom,
                  pic: UserInfo[camrin.id].pic
                });
              }
              UserDisconnect({
                id: camrin.id,
                state: 1
              });
            }
          }
        }
      } catch (quanzell) {
        return;
      }
    }
  });
});
http.listen(Config.Port, function () {
  console.log("Server started on port " + Config.Port);
  StartServer();
  setInterval(function () {
    UserChecked = [];
  }, 86400000);
  setInterval(function () {
    BackUpDataBase();
  }, Config.Backup);
  setTimeout(() => {
    MessageDay();
    botauto();
  }, 10000);
  setInterval(function () {
    if (BandRoom.length > 0) {
      BandRoom = [];
    }
    if (ListWait.length > 0) {
      ListWait = [];
    }
    StoryRepo.getBy({
      state: "getAllIn"
    }).then(noralee => {
      for (var luzelena = 0; luzelena < noralee.length; luzelena++) {
        if (new Date(noralee[luzelena].date).toISOString().split("T")[0] < new Date().toISOString().split("T")[0]) {
          io.emit("SEND_EVENT_EMIT_SERVER", {
            cmd: "story-",
            data: noralee[luzelena].id
          });
          StoryRepo.deletedBy(noralee[luzelena].id);
          fs.unlink("uploads" + noralee[luzelena].url, viyansh => {
            if (viyansh) {}
          });
        }
      }
    });
  }, 300000);
});