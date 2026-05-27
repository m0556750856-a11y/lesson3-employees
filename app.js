const fs = require('node:fs');
const fsPromises = require('node:fs/promises');
const path = require('node:path');
const Employee = require('./Employee');

const emp1 = new Employee("Dan",34,6000);
const emp2 = new Employee("Roni",40,9000);
const emp3 = new Employee("Avi",28,7000);

const dirPath = path.join(__dirname, 'employees-data');
 if(!fs.existsSync(dirPath)){
    fs.mkdirSync(dirPath);
    console.log('The dir employees-data was created successfully')
 }

 const file1Path = path.join(dirPath,`${emp1.name}.txt`);
 const file2Path = path.join(dirPath, `${emp2.name}.txt`);
const file3Path = path.join(dirPath, `${emp3.name}.txt`);
//סינכרוני
fs.writeFileSync(file1Path, emp1.toString(), 'utf8');
console.log(`Emp1(${emp1.name}) Saved successfully (Sync).`);
//אסינכרוני Callback
fs.writeFile(file2Path, emp2.toString(), 'utf8', (err) => {
    if (err) {
        console.error('שגיאה בשמירה עם Callback:', err.message);
    } else {
        console.log(`Emp2 (${emp2.name}) Saved successfully (Callback).`);
        
        // סעיף 5: הוספת תוכן (ערך מספרי) לקובץ של עובד מס' 2
        fs.appendFile(file2Path, '\nBonus: 2000', (appendErr) => {
            if (appendErr) {
                console.error('שגיאה בהוספת נתונים לקובץ 2:', appendErr.message);
            } else {
                console.log(`הערך הנוסף התווסף בהצלחה לקובץ של ${emp2.name}.`);
                
                // סעיף 6: הצגת שמות כל הקבצים שקיימים בתיקייה
                readDirectoryFiles();
            }
        });
    }
});
//  אסינכרוני Promise

fsPromises.writeFile(file3Path, emp3.toString(), 'utf8')
    .then(() => {
        console.log(` Emp3 ${emp3.name}  Saved successfully (Promise).`);
    })
    .catch((err) => {
        console.error('שגיאה בשמירה עם Promise:', err.message);
    })

    function readDirectoryFiles() {
    console.log('\n=============================');
    console.log('בודק את הקבצים הקיימים בתיקייה:');
    
    fs.readdir(dirPath, (err, files) => {
        if (err) {
            console.error('שגיאה בקריאת התיקייה:', err.message);
        } else {
            console.log('רשימת הקבצים שנמצאו:', files);
            console.log(`סה"כ קבצים בתיקייה: ${files.length}`);
        }
    });
}