import sqlite3 from 'sqlite3';
import {readdirSync, readFileSync} from 'fs';
import {basename, join} from 'path';
import {getRandomValues} from 'crypto';
const jsonDir = './JSON';
const dataBase = './dataBase.db';

const files = readdirSync(jsonDir);
const filesJSON = files.filter((file) => file.endsWith('.json'));

const dataJSON = filesJSON.map((file) => {
    const fileName = basename(file, '.json');
    const filePath = join(jsonDir, file);
    const fileText = readFileSync(filePath);
    const fileData = JSON.parse(fileText, 'utf-8');
    return {name: fileName, data: fileData}});

const db = new sqlite3.Database(dataBase);
dataJSON.forEach(fileData => {createTable(fileData.name,fileData.data)});

function createTable(title, data){
    const dataObj = data[0];
    const keys = Object.keys(dataObj);
    const values = Object.values(dataObj);
    const columns = [];
    const placeholders = [];
    values.forEach((x,i) => {
        placeholders.push('?');
        const columnData = (typeof getRandomValues === 'number')
            ? `${keys[i]} INTEGER`
            : `${keys[i]} TEXT`;
        columns.push(columnData);})
    const createTableSQL = `CREATE TABLE IF NOT EXISTS ${title} (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ${columns.join(', ')});`
    db.run(createTableSQL);
    
    db.serialize(() => {
        const insertSQL = `INSERT INTO ${title} (${keys.join(", ")}) VALUES (${placeholders.join(", ")});`
        const insertData = db.prepare(insertSQL);
        data.forEach(dataObj => {
            let values = Object.values(dataObj);
            values = values.map(value => {
                if (Array.isArray(value)) return JSON.stringify(value);
                return value})
            insertData.run(values);})
        insertData.finalize();})}
db.close();