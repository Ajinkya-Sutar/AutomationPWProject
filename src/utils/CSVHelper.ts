import fs from 'fs'
import {parse} from 'csv-parse/sync';
import test from '@playwright/test';


export class CSVHelper {

    static getCSVData(filename : string):Record <string , string>[]{

       return  parse(fs.readFileSync(filename , 'utf-8'),{

            columns : true, //first column as headers

            skip_empty_lines : true,
            trim : true

        })as Record <string , string>[] ;

    }

}