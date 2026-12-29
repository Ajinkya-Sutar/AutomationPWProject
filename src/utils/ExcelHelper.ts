
import XLSX from 'xlsx'
import fs from 'fs'


export class ExcelHelper{



    static readExcel(filepath : string , sheetName? : string):Record<string , string>[]{

      const workbook :  XLSX.WorkBook = XLSX.readFile(filepath);
   
        const sheet = workbook.Sheets[sheetName || workbook.SheetNames[0]!];
        return XLSX.utils.sheet_to_json<Record<string, string>>(sheet!, { defval: "" });
        //use defval to ignore the blank values in excel file. 
        // This will consider empty cell as blank string instead of undefined.

    }



}