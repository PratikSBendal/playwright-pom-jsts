import * as fs from 'fs';
import * as path from 'path';

export class ConfigManager {
    static load (env : String) {
        const configPath = path.resolve(`./config/env/${env}.json`);
        if(!fs.existsSync(configPath))
        {
            throw new Error(`Config file not found: ${configPath}`);
    }
    return JSON.parse(fs.readFileSync(configPath, 'utf-8'));
        }
    }
