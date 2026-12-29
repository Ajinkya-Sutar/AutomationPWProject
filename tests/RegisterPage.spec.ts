
import { test, expect } from '../src/fixture/pageFixture';
import { CSVHelper } from '../src/utils/CSVHelper';

const registerTestdata = CSVHelper.getCSVData('src/data/register.csv');





for (let row of registerTestdata) {
test(` verify register use ${ row.firstname} ` ,async ({registerPage})=>{
    await registerPage.gotoRegisterPage();
   await registerPage.registerUser(row.firstname! , row.lastname!, row.email!,row.telephone!,row.password!,row.password!);
    
})

}