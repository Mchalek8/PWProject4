import path from 'path';
import { testData } from '../interface/Module1TestData.interface';
import fs from 'fs';

export async function loadTestData() {
    const environment = `${process.env.TEST_EXECUTION_ENV}` || 'qa';
    const directoryPath = path.join(__dirname,`../../test-data`, environment);

    const jsonData: testData = {};
    fs.readdirSync(directoryPath).forEach((file) => {
        if (path.extname(file) === '.json') {
            const filePath = path.join(directoryPath, file);
            const fileContent: testData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
            Object.assign(jsonData, fileContent);
        }
    });
    return jsonData;
}