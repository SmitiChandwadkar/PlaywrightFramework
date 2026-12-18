const ExcelJs =require ('exceljs');
const {test, expect }= require('@playwright/test');

async function writeExcelTest(searchText,replaceText,change,filePath) //here we are using this function cause we used await keyword so await keyword is always come with async function
{
      
const workbook = new ExcelJs.Workbook(); //excel js is the one class we are importing throught the excel js package and here we are creating teh object of that class 
await workbook.xlsx.readFile(filePath);
const worksheet = workbook.getWorksheet('Sheet1') //here we are giving the infor that data is in sheet 1
const output = await  readExcel(worksheet,searchText); //here call the function //sending worksheet as an arugument //here const output is used cause the readexcel function return the output object 
const cell = worksheet.getCell(output.row,output.column+change.colChange);   //here we getting the cell row and column nuber for replacing the excel sheet data and enter new data on the place of that cell.
cell.value = replaceText;
await workbook.xlsx.writeFile(filePath);

}


async function readExcel(worksheet,searchText)
{

let output ={row:-1 ,column:-1};  //here output is one object and row and coloumn are the 2 properties and by default they are -1
worksheet.eachRow((row ,rowNumber)=>  //here we are using eachrow method to itrate through each row in the excel sheet 
{
    row.eachCell((cell,colNumber)=>  //here each cell is used cause we want to itrate throgh each cell in the row.
    {
       // console.log(cell.value);      //here we are printing the each cell value through itrating the each cell.
        if(cell.value === searchText)  //here we are specifically search for apple in the excel sheet 
        {
            //console.log(rowNumber);
            //console.log(colNumber);

            output.row = rowNumber;
            output.column= colNumber; // here we are feeding the rownumber into row property of output object 
        }
    
    }
    )
}
)
return output; //we have return the output so here output maens number of row and coloumn of the serchtext 
}

test('Upload download',async ({page})=> //here we are writing the palyawright code for reading and writing the excel files
{
    const textSearch = 'Banana';
    const updateValue = '350';
    await page.goto("https://rahulshettyacademy.com/upload-download-test/");  //first goto the upload download page
    const downloadPromise = page.waitForEvent('download'); //here we are waiting for file to download that's why we are using event for waiting 
    await page.getByRole('button',{name:'Download'}).click();  //here we are clicking on download button 
    await downloadPromise; //here we are calling wait promise 
    writeExcelTest(textSearch,updateValue,{rowChange:0,colChange:2},"/Users/Smiti/Downloads/download.xlsx"); //here we are giving the banann cause we ant to replace banana so banana is now stored in serchtext argumnet and that argument aw are passing through functions
    await page.locator("#fileinput").click(); //here we are uploading updated excel file
    await page.locator("#fileinput").setInputFiles("/Users/Smiti/Downloads/download.xlsx");
    //await page.screenshot({path: 'screen.png'});

    const textloactor = page.getByText(textSearch);  //here we are getby text special locator for serching the text which price we want to upadte
    const desriedRow = await page.getByRole('row').filter({has : textloactor}); //here we are serching that textsearch in the row insted of entrire page for this we are using filter method to select that row which has textserch from all rows.
    await expect(desriedRow.locator("#cell-4-undefined")).toContainText(updateValue);  //here we putting asseration to check that our value is updated or not 

}

)