// USE mobilehost101200
class GetRooms {
    constructor(dao) {
        this.dao = dao
    }

createTable() {
		const sql = `
			CREATE TABLE IF NOT EXISTS rooms (
				idroom INTEGER PRIMARY KEY AUTO_INCREMENT,
				about VARCHAR(255),
				user VARCHAR(255),
				pass VARCHAR(255),
				id VARCHAR(255),
				owner VARCHAR(255),
				topic VARCHAR(255),
				color VARCHAR(255),
				colorpicroom VARCHAR(255),
				colormsgroom VARCHAR(255),
				baccolor VARCHAR(255),
				pic VARCHAR(255),
				backroom VARCHAR(255),
				bordroom VARCHAR(255),
				banroom VARCHAR(255),
				rmli INTEGER DEFAULT 0,
				welcome VARCHAR(255),
				broadcast BOOLEAN DEFAULT false,
				nohide BOOLEAN DEFAULT false,
				camera BOOLEAN DEFAULT false,
				deleted BOOLEAN DEFAULT false,
				needpass BOOLEAN DEFAULT false,
				max INTEGER DEFAULT 0,
				has INTEGER DEFAULT 1,
				created TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`;
		return this.dao.run(sql)
};

create(data) {
	if(typeof data == 'object'){
		return this.dao.run(
	'INSERT INTO rooms (about,user,pass,id,owner,topic,color,colorpicroom,colormsgroom,baccolor,pic,backroom,bordroom,banroom,rmli,welcome,broadcast,nohide,camera,deleted,needpass,max,has) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
	[data['about'],data['user'],data['pass'],data['id'],data['owner'],data['topic'],data['color'],data['colorpicroom'],data['colormsgroom'],data['baccolor'],data['pic'],data['backroom'],data['bordroom'],data['banroom'],data['rmli'],data['welcome'],data['broadcast'],data['nohide'],
	data['camera'],data['deleted'],data['needpass'],data['max'],data['has']]);
	};
};


getBy(data){
	if(data){
		if(data['state'] == 'getAllWith'){
			return this.dao.all(`SELECT about,deleted,user,id,max,has,color,colorpicroom,colormsgroom,baccolor,needpass,owner,pic,topic,welcome,broadcast,nohide,camera,rmli,bordroom,banroom,backroom FROM rooms`);
		}else if(data['state'] == 'getByName'){
			return this.dao.get(`SELECT * FROM rooms WHERE topic = ?`,[data['topic']]);
		}else if(data['state'] == 'getAllLimit'){
			return this.dao.all(`SELECT pic,user,id,owner,topic,needpass,bordroom,banroom,backroom FROM rooms ORDER BY id DESC LIMIT 0, ?`,[data['limit']]);
		}else if(data['state'] == 'getAll'){
			return this.dao.all(`SELECT * FROM rooms`);
		}else if(data['state'] == 'getByID'){
			return this.dao.get(`SELECT * FROM rooms WHERE id = ?`,[data['id']]);
		};
	};
};


updateBy(data){
	if(data){
		if(data['state'] == 'updateRoom'){
			return this.dao.run(`UPDATE rooms SET color = ? , colorpicroom = ? , colormsgroom = ? , baccolor = ? , topic = ? , broadcast = ?, nohide = ?, camera = ?, about = ? , welcome = ? , pass = ? ,  needpass = ? , max = ?, has = ?, rmli = ?, pic = ?, backroom = ?, bordroom = ?, banroom = ? WHERE id = ?`, 
			[data['color'],data['colorpicroom'],data['colormsgroom'],data['baccolor'],data['topic'],data['broadcast'],data['nohide'],data['camera'],data['about'],data['welcome'],data['pass'],data['needpass'],data['max'],data['has'],data['rmli'],data['pic'],data['backroom'],data['bordroom'],data['banroom'],data['id']]
			);
		}else if(data['state'] == 'updatePass'){
			return this.dao.run(`UPDATE rooms SET pass = ?,needpass = ? WHERE id = ?`, ['',false,data['id']]);
		}else if(data['state'] == 'updatePic'){
			return this.dao.run(`UPDATE rooms SET pic = ? WHERE id = ?`, [data['pic'],data['id']]);
		}else if(data['state'] == 'updateBackroom'){
			return this.dao.run(`UPDATE rooms SET backroom = ? WHERE id = ?`, [data['backroom'],data['id']]);
		}else if(data['state'] == 'updateBordroom'){
			return this.dao.run(`UPDATE rooms SET bordroom = ? WHERE id = ?`, [data['bordroom'],data['id']]);
		}else if(data['state'] == 'updateBanroom'){
			return this.dao.run(`UPDATE rooms SET banroom = ? WHERE id = ?`, [data['banroom'],data['id']]);
		}
	};
};

deleted(id) {
	if(id){
        return this.dao.run(`DELETE FROM rooms WHERE id = ?`,[id]);
    };
};
	
}

module.exports = GetRooms;