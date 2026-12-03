import sqlite3 from 'sqlite3';
const db = new sqlite3.Database('./database.db');

//Функция для добавления предложений в базу данных.
export function requestData(Resp, Link, Suggestion) {
    if (Link !== "suggestions")
        return Resp({msg:"Data request has been denied. Wrong link."})
    else if (Suggestion === undefined || Suggestion === null || Suggestion === "")
        return Resp({msg:"Data request has been denied. Message is empty."})
    else {
        db.serialize(() => {
            const insertSQL = `INSERT INTO Suggestions (suggestion) VALUES (?)`;
            const insertData = db.prepare(insertSQL);
            insertData.run(Suggestion);
            insertData.finalize();
        });
        return Resp({msg:"Suggestion has been added to the database."})
    }
}
export function close(Terminator){
    //Терминатор - тот, кто является уничтожителем (в этом случае сервера)
    db.close();
    Terminator();}
